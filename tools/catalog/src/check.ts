import {
  Array as Arr,
  Console,
  DateTime,
  Effect,
  FileSystem,
  Match,
  Option,
  Schema,
  pipe,
} from "effect";
import type { PlatformError } from "effect";

import { candidateReport } from "./candidates.ts";
import type { Entry } from "./catalog.ts";
import {
  CatalogJson,
  catalogProblems,
  entriesOf,
  moduleDir,
  publishedNames,
  replacedLibraries,
} from "./catalog.ts";
import type { Finding } from "./findings.ts";
import { packageFindings, supportsEffect4, toolFindings } from "./findings.ts";
import { fitFindings } from "./fit.ts";
import type { Published } from "./npm-registry.ts";
import { dependenciesIn, fetchPackages, publishedIn } from "./npm-registry.ts";
import { CATALOG_FILE } from "./paths.ts";
import { writeTags } from "./tags.ts";

/** @hime5 catalog.check.effect */
const EFFECT = "effect";

/** @hime5 catalog.check.concurrency */
export const CONCURRENCY = 8;

const taggedError = Schema.TaggedError;

export class CatalogFailed extends taggedError<CatalogFailed, { readonly brand: unique symbol }>()(
  "CatalogFailed",
  { message: Schema.String },
) {}

/** @hime5 catalog.check.check-context */
type CheckContext = Readonly<{ effectVersions: readonly string[]; now: DateTime.Utc }>;

/** @hime5 catalog.check.effect-dist */
const effectDist = new URL(".", import.meta.resolve("effect")).pathname;

/**
 * @hime5 catalog.check.read-catalog
 * @stability unstable
 */
export const readCatalog = Effect.gen(function* reading() {
  const fs = yield* FileSystem.FileSystem;
  const text = yield* fs.readFileString(CATALOG_FILE);
  const catalog = yield* Schema.decodeEffect(CatalogJson)(text);
  const problems = catalogProblems(catalog);
  const message = pipe(problems, Arr.join("; "));
  yield* Arr.match(problems, {
    onEmpty: () => Effect.void,
    onNonEmpty: () => Effect.fail(CatalogFailed.make({ message })),
  });
  return catalog;
});

const replacedFindings =
  (published: Published) =>
  (name: string): readonly Finding[] =>
    Option.match(publishedIn(published, name), {
      onNone: (): readonly Finding[] => [
        { severity: "error", entry: name, message: "is replaced in the list but is not on npm" },
      ],
      onSome: (): readonly Finding[] => [],
    });

const findingsOfReplaced = (
  published: Published,
  replaced: readonly string[],
): readonly Finding[] => pipe(replaced, Arr.flatMap(replacedFindings(published)));

const moduleFindings = Effect.fn("moduleFindings")(function* checking(
  path: string,
  modules: readonly string[],
) {
  const fs = yield* FileSystem.FileSystem;
  const missing = yield* Effect.filter(
    modules,
    (module) =>
      Effect.map(fs.exists(`${effectDist}${moduleDir(path)}${module}.js`), (exists) => !exists),
    { concurrency: CONCURRENCY },
  );
  return pipe(
    missing,
    Arr.map((module): Finding => ({
      severity: "error",
      entry: `${path}/${module}`,
      message: "is not a module of the installed effect",
    })),
  );
});

const entryFindings =
  (context: CheckContext, published: Published) =>
  (
    entry: Entry,
  ): Effect.Effect<readonly Finding[], PlatformError.PlatformError, FileSystem.FileSystem> =>
    Match.value(entry).pipe(
      Match.discriminatorsExhaustive("kind")({
        module: (found) => moduleFindings(found.path, found.modules),
        package: (found) =>
          Effect.succeed(
            packageFindings({
              ...context,
              name: found.name,
              published: publishedIn(published, found.name),
            }),
          ),
        tool: (found) =>
          Effect.succeed(
            toolFindings({
              name: found.name,
              published: publishedIn(published, found.name),
              now: context.now,
            }),
          ),
      }),
    );

const report = Effect.fn("report")(function* reporting(
  count: number,
  findings: readonly Finding[],
  candidates: readonly string[],
) {
  yield* Effect.forEach(
    findings,
    (finding) => Console.log(`${finding.severity}: ${finding.entry} ${finding.message}`),
    { concurrency: 1, discard: true },
  );
  const errors = pipe(
    findings,
    Arr.filter((finding) => finding.severity === "error"),
  );
  const summary = `${count} entries, ${errors.length} errors, ${findings.length - errors.length} warnings`;
  yield* Effect.forEach(candidates, (line) => Console.log(line), {
    concurrency: 1,
    discard: true,
  });
  yield* Console.log(summary);
  yield* Arr.match(errors, {
    onEmpty: () => Effect.void,
    onNonEmpty: () => Effect.fail(CatalogFailed.make({ message: summary })),
  });
});

/**
 * @hime5 catalog.check.check-catalog
 * @stability unstable
 */
export const checkCatalog = Effect.gen(function* checking() {
  const catalog = yield* readCatalog;
  const published = yield* fetchPackages([EFFECT, ...publishedNames(catalog)], CONCURRENCY);
  const now = yield* DateTime.now;
  const effectVersions = pipe(
    publishedIn(published, EFFECT),
    Option.map((found) => found.versions),
    Option.getOrElse((): readonly string[] => []),
  );
  const entries = entriesOf(catalog);
  const replaced = replacedLibraries(catalog);
  const nested = yield* Effect.forEach(entries, entryFindings({ effectVersions, now }, published), {
    concurrency: CONCURRENCY,
  });
  yield* writeTags(entries, published, effectVersions);
  const candidates = yield* candidateReport({
    catalog,
    supportsEffect4: supportsEffect4(effectVersions),
    concurrency: CONCURRENCY,
  });
  yield* report(
    entries.length + replaced.length,
    [
      ...Arr.flatten(nested),
      ...findingsOfReplaced(published, replaced),
      ...fitFindings(catalog, dependenciesIn(published)),
      ...candidates.findings,
    ],
    candidates.summary,
  );
});
