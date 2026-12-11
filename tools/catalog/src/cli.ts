import { runMain } from "@r_masseater/node-repo/node-main";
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
import { Command, Flag } from "effect/cli";

import type { Catalog, Entry } from "./catalog.ts";
import {
  CatalogJson,
  catalogProblems,
  entriesOf,
  moduleDir,
  publishedNames,
  replacedLibraries,
} from "./catalog.ts";
import type { Finding } from "./findings.ts";
import { packageFindings, toolFindings } from "./findings.ts";
import { fitFindings } from "./fit.ts";
import type { Published } from "./npm-registry.ts";
import { dependenciesIn, fetchPackages, publishedIn } from "./npm-registry.ts";
import { CATALOG_FILE, DOCS_DIR, README_FILE, REFERENCES_DIR, SKILL_FILE } from "./paths.ts";
import {
  CAPABILITIES_PAGE,
  REPLACEMENTS_PAGE,
  SHOWCASE_PAGE,
  pageOf,
  renderCapabilitiesDoc,
  renderCapabilitiesReference,
  renderDoc,
  renderReadme,
  renderReference,
  renderReplacementsDoc,
  renderReplacementsReference,
  renderShowcaseDoc,
  renderSkill,
} from "./render.ts";
import type { Tags } from "./tags.ts";
import { readTags, writeTags } from "./tags.ts";

/** @hime5 catalog.cli.version */
const VERSION = "0.0.1";

/** @hime5 catalog.cli.effect */
const EFFECT = "effect";

/** @hime5 catalog.cli.concurrency */
const CONCURRENCY = 8;

const taggedError = Schema.TaggedError;

class CatalogFailed extends taggedError<CatalogFailed, { readonly brand: unique symbol }>()(
  "CatalogFailed",
  { message: Schema.String },
) {}

/** @hime5 catalog.cli.output */
type Output = Readonly<{ file: string; text: string }>;

/** @hime5 catalog.cli.check-context */
type CheckContext = Readonly<{ effectVersions: readonly string[]; now: DateTime.Utc }>;

/** @hime5 catalog.cli.effect-dist */
const effectDist = new URL(".", import.meta.resolve("effect")).pathname;

/** @hime5 catalog.cli.read-catalog */
const readCatalog = Effect.gen(function* reading() {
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
  yield* Console.log(summary);
  yield* Arr.match(errors, {
    onEmpty: () => Effect.void,
    onNonEmpty: () => Effect.fail(CatalogFailed.make({ message: summary })),
  });
});

/** @hime5 catalog.cli.check-catalog */
const checkCatalog = Effect.gen(function* checking() {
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
  const replacedNested = pipe(replaced, Arr.flatMap(replacedFindings(published)));
  yield* writeTags(entries, published, effectVersions);
  yield* report(entries.length + replaced.length, [
    ...Arr.flatten(nested),
    ...replacedNested,
    ...fitFindings(catalog, dependenciesIn(published)),
  ]);
});

const outputsOf = (catalog: Catalog, tags: Tags): readonly Output[] => [
  { file: README_FILE, text: renderReadme(catalog) },
  { file: SKILL_FILE, text: renderSkill(catalog) },
  { file: `${DOCS_DIR}${REPLACEMENTS_PAGE}`, text: renderReplacementsDoc(catalog, tags) },
  {
    file: `${REFERENCES_DIR}${REPLACEMENTS_PAGE}`,
    text: renderReplacementsReference(catalog, tags),
  },
  { file: `${DOCS_DIR}${CAPABILITIES_PAGE}`, text: renderCapabilitiesDoc(catalog, tags) },
  {
    file: `${REFERENCES_DIR}${CAPABILITIES_PAGE}`,
    text: renderCapabilitiesReference(catalog, tags),
  },
  { file: `${DOCS_DIR}${SHOWCASE_PAGE}`, text: renderShowcaseDoc(catalog) },
  ...pipe(
    catalog.categories,
    Arr.map((category) => ({
      file: `${DOCS_DIR}${pageOf(category)}`,
      text: renderDoc(category, tags),
    })),
  ),
  ...pipe(
    catalog.categories,
    Arr.map((category) => ({
      file: `${REFERENCES_DIR}${pageOf(category)}`,
      text: renderReference(category, tags),
    })),
  ),
];

const staleIn = Effect.fn("staleIn")(function* listing(dir: string, outputs: readonly Output[]) {
  const fs = yield* FileSystem.FileSystem;
  const names = yield* Effect.orElseSucceed(fs.readDirectory(dir), (): readonly string[] => []);
  return pipe(
    names,
    Arr.map((name) => `${dir}${name}`),
    Arr.filter(
      (file) =>
        !pipe(
          outputs,
          Arr.some((output) => output.file === file),
        ),
    ),
  );
});

const writeRendered = Effect.fn("writeRendered")(function* writing(
  outputs: readonly Output[],
  stale: readonly string[],
) {
  const fs = yield* FileSystem.FileSystem;
  yield* Effect.forEach(stale, (file) => fs.remove(file), { concurrency: 1, discard: true });
  yield* Effect.forEach(
    [DOCS_DIR, REFERENCES_DIR],
    (dir) => fs.makeDirectory(dir, { recursive: true }),
    {
      concurrency: 1,
      discard: true,
    },
  );
  yield* Effect.forEach(outputs, ({ file, text }) => fs.writeFileString(file, text), {
    concurrency: 1,
    discard: true,
  });
});

const checkRendered = Effect.fn("checkRendered")(function* checking(
  outputs: readonly Output[],
  stale: readonly string[],
) {
  const fs = yield* FileSystem.FileSystem;
  const outdated = yield* Effect.filter(
    outputs,
    ({ file, text }) =>
      fs.readFileString(file).pipe(
        Effect.orElseSucceed(() => ""),
        Effect.map((current) => current !== text),
      ),
    { concurrency: CONCURRENCY },
  );
  const files = [
    ...pipe(
      outdated,
      Arr.map(({ file }) => file),
    ),
    ...stale,
  ];
  const message = `run vp run catalog#render, because these files differ from libraries.json: ${pipe(files, Arr.join(", "))}`;
  yield* Arr.match(files, {
    onEmpty: () => Effect.void,
    onNonEmpty: () => Effect.fail(CatalogFailed.make({ message })),
  });
});

const renderCatalog = Effect.fn("renderCatalog")(function* rendering({
  check,
}: Readonly<{ check: boolean }>) {
  const catalog = yield* readCatalog;
  const tags = yield* readTags();
  const outputs = outputsOf(catalog, tags);
  const docsStale = yield* staleIn(DOCS_DIR, outputs);
  const referencesStale = yield* staleIn(REFERENCES_DIR, outputs);
  const stale = [...docsStale, ...referencesStale];
  yield* Match.value(check).pipe(
    Match.when(true, () => checkRendered(outputs, stale)),
    Match.orElse(() => writeRendered(outputs, stale)),
  );
});

/** @hime5 catalog.cli.check-flag */
const checkFlag = Flag.Boolean("check").pipe(
  Flag.withDescription("Fail instead of writing when a file differs"),
  Flag.withDefault(false),
);

/** @hime5 catalog.cli.command */
const command = Command.make("catalog").pipe(
  Command.withSubcommands([
    Command.make("check", {}, () => checkCatalog),
    Command.make(
      "render",
      {
        check: checkFlag,
      },
      renderCatalog,
    ),
  ]),
);

export const runCli = (): void => {
  command.pipe(Command.run({ version: VERSION }), runMain("catalog"));
};
