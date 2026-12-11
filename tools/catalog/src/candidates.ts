import { Array as Arr, Effect, Option, Order, Record, String as Str, pipe } from "effect";

import type { AwesomeList } from "./awesome.ts";
import { AWESOME_LISTS, listPackages } from "./awesome.ts";
import type { Catalog, Replacement } from "./catalog.ts";
import { publishedNames, replacedLibraries } from "./catalog.ts";
import type { Finding } from "./findings.ts";
import type { SearchHit } from "./npm-search.ts";
import { SEARCH_SIZE, fetchWeekly, searchNpm } from "./npm-search.ts";

/** @hime5 catalog.candidates.min-weekly-downloads */
export const MIN_WEEKLY_DOWNLOADS = 100_000;

/** @hime5 catalog.candidates.types-prefix */
const TYPES_PREFIX = "@types/";

/** @hime5 catalog.candidates.no-downloads */
const NO_DOWNLOADS = 0;

/** @hime5 catalog.candidates.candidate-report */
export type CandidateReport = Readonly<{
  findings: readonly Finding[];
  summary: readonly string[];
}>;

/** @hime5 catalog.candidates.search-check */
export type SearchCheck = Readonly<{
  known: ReadonlySet<string>;
  unrelated: readonly string[];
  floor: number;
  hits: readonly SearchHit[];
}>;

/** @hime5 catalog.candidates.searched */
type Searched = Readonly<{
  replacement: Replacement;
  hits: readonly SearchHit[];
  floor: number;
}>;

/** @hime5 catalog.candidates.list-context */
export type ListContext = Readonly<{
  catalog: Catalog;
  supportsEffect4: (range: string) => boolean;
  concurrency: number;
}>;

export const knownNames = (catalog: Catalog): ReadonlySet<string> =>
  new Set(["effect", ...publishedNames(catalog), ...Record.keys(catalog.declined)]);

export const floorOf = (insteadWeekly: readonly number[]): number =>
  Arr.match(insteadWeekly, {
    onEmpty: () => MIN_WEEKLY_DOWNLOADS,
    onNonEmpty: (weekly) => Math.max(MIN_WEEKLY_DOWNLOADS, Arr.min(weekly, Order.Number)),
  });

export const undecidedHits = (check: SearchCheck): readonly SearchHit[] =>
  pipe(
    check.hits,
    Arr.take(SEARCH_SIZE),
    Arr.filter(
      (hit) =>
        hit.weekly >= check.floor &&
        !Str.startsWith(TYPES_PREFIX)(hit.name) &&
        !check.known.has(hit.name) &&
        !pipe(check.unrelated, Arr.contains(hit.name)),
    ),
  );

const undecided = (entry: string, message: string): Finding => ({
  severity: "error",
  entry,
  message: `${message}, but no entry, replacement or declined names it`,
});

const hitFindings =
  (known: ReadonlySet<string>) =>
  ({ replacement, hits, floor }: Searched): readonly Finding[] =>
    pipe(
      undecidedHits({ known, unrelated: replacement.unrelated ?? [], floor, hits }),
      Arr.map((hit) =>
        undecided(
          hit.name,
          `has ${hit.weekly} weekly downloads, at least ${floor}, in the first ${SEARCH_SIZE} of the npm search "${replacement.search}" of "${replacement.need}", whose unrelated does not name it`,
        ),
      ),
    );

const weeklyOf = Effect.fn("weeklyOf")(function* weighing(catalog: Catalog) {
  const pairs = yield* fetchWeekly(replacedLibraries(catalog));
  const weekly = Record.fromEntries(pairs);
  return (name: string): number =>
    pipe(
      Record.get(weekly, name),
      Option.getOrElse(() => NO_DOWNLOADS),
    );
});

const searchReport = Effect.fn("searchReport")(function* reporting(catalog: Catalog) {
  const weekly = yield* weeklyOf(catalog);
  const searched = yield* Effect.forEach(
    catalog.replacements,
    (replacement) =>
      Effect.map(searchNpm(replacement.search), (hits): Searched => ({
        replacement,
        hits,
        floor: floorOf(pipe(replacement.instead, Arr.map(weekly))),
      })),
    { concurrency: 1 },
  );
  const findOf = hitFindings(knownNames(catalog));
  const findings = pipe(searched, Arr.flatMap(findOf));
  return {
    findings,
    summary: [`npm search: ${searched.length} needs searched, ${findings.length} undecided`],
  } satisfies CandidateReport;
});

const listReport = Effect.fn("listReport")(function* reporting(
  context: ListContext,
  list: AwesomeList,
) {
  const listed = yield* listPackages(list, context.supportsEffect4, context.concurrency);
  const known = knownNames(context.catalog);
  const findings = pipe(
    listed.packages,
    Arr.filter((name) => !known.has(name)),
    Arr.map((name) => undecided(name, `is listed in ${list.name}`)),
  );
  return {
    findings,
    summary: [
      `${list.name}: ${listed.links} links read, ${listed.packages.length} npm packages found, ${findings.length} undecided`,
    ],
  } satisfies CandidateReport;
});

const mergedFinding = ([entry, group]: readonly [string, readonly Finding[]]): Finding => ({
  severity: "error",
  entry,
  message: pipe(
    group,
    Arr.map((finding) => finding.message),
    Arr.join("; "),
  ),
});

const merged = (findings: readonly Finding[]): readonly Finding[] =>
  pipe(
    Arr.groupBy(findings, (finding) => finding.entry),
    Record.toEntries,
    Arr.map(mergedFinding),
  );

/** @stability unstable */
export const candidateReport = Effect.fn("candidateReport")(function* reporting(
  context: ListContext,
) {
  const searched = yield* searchReport(context.catalog);
  const listed = yield* Effect.forEach(AWESOME_LISTS, (list) => listReport(context, list), {
    concurrency: 1,
  });
  const reports = [searched, ...listed];
  return {
    findings: merged(
      pipe(
        reports,
        Arr.flatMap((report) => report.findings),
      ),
    ),
    summary: pipe(
      reports,
      Arr.flatMap((report) => report.summary),
    ),
  } satisfies CandidateReport;
});
