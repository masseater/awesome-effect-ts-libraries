import { runMain } from "@r_masseater/node-repo/node-main";
import { Array as Arr, Effect, FileSystem, Match, pipe } from "effect";
import { Command, Flag } from "effect/cli";

import type { Catalog } from "./catalog.ts";
import { CONCURRENCY, CatalogFailed, checkCatalog, readCatalog } from "./check.ts";
import { DOCS_DIR, README_FILE, REFERENCES_DIR, SKILL_FILE } from "./paths.ts";
import { publishRun } from "./publish.ts";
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
import { writeRunReport } from "./run-report.ts";
import type { Tags } from "./tags.ts";
import { readTags } from "./tags.ts";

/** @hime5 catalog.cli.version */
const VERSION = "0.0.1";

/** @hime5 catalog.cli.output */
type Output = Readonly<{ file: string; text: string }>;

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
    Command.make("report", {}, () => writeRunReport),
    Command.make("publish", {}, () => publishRun),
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
