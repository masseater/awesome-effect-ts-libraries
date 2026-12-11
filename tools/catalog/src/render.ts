import { Array as Arr, Match, Option, Order, String as Str, pipe } from "effect";

import type { Capability, Catalog, Category, Entry, Replacement, Showcase } from "./catalog.ts";
import { findEntry, moduleDir, partlyLibraries } from "./catalog.ts";

/** @hime5 catalog.render.source-root */
const SOURCE_ROOT = "https://github.com/Effect-TS/effect/blob/main/packages/effect/src/";

/** @hime5 catalog.render.npm-root */
const NPM_ROOT = "https://www.npmjs.com/package/";

/** @hime5 catalog.render.repository */
const REPOSITORY = "https://github.com/masseater/awesome-effect-ts-libraries";

/** @hime5 catalog.render.not-in-anchor */
const NOT_IN_ANCHOR = /[^a-z0-9 -]/gu;

/** @hime5 catalog.render.replacements-title */
const REPLACEMENTS_TITLE = "Replacing common libraries";

/** @hime5 catalog.render.replacements-need */
const REPLACEMENTS_NEED =
  "Each row names libraries that TypeScript projects commonly use and what an Effect 4 program uses instead, with the modules of `effect` first. Native means the replacement is written in Effect, wrapper that it wraps the same library or service, build that you assemble it from the modules listed, and none that Effect has nothing for it.";

/** @hime5 catalog.render.capabilities-title */
const CAPABILITIES_TITLE = "What Effect makes possible";

/** @hime5 catalog.render.capabilities-need */
const CAPABILITIES_NEED =
  "Things an Effect 4 program can do with `effect` and the official packages that common TypeScript libraries do not give on their own, because they need errors, services, resources and concurrency to be tracked by one runtime. Each row names what becomes possible and the modules that do it. Where a library from the replacements does part of it, the row names that library and says what it leaves out.";

/** @hime5 catalog.render.showcase-title */
const SHOWCASE_TITLE = "Built with Effect";

/** @hime5 catalog.render.showcase-need */
const SHOWCASE_NEED =
  "Sites, apps and library families written with Effect 4, to read as examples of how real code puts the modules together.";

/** @hime5 catalog.render.fit-label */
const FIT_LABEL: Readonly<Record<Replacement["fit"], string>> = {
  native: "Native",
  wrapper: "Wrapper",
  build: "Build",
  none: "None",
};

const lines = (parts: readonly string[]): string => pipe(parts, Arr.join("\n"));

export const anchorOf = (title: string): string =>
  pipe(title, Str.toLowerCase, Str.replaceAll(NOT_IN_ANCHOR, ""), Str.replaceAll(" ", "-"));

export const pageOf = (category: Category): string => `${anchorOf(category.title)}.md`;

/** @hime5 catalog.render.replacements-page */
export const REPLACEMENTS_PAGE = `${anchorOf(REPLACEMENTS_TITLE)}.md`;

/** @hime5 catalog.render.capabilities-page */
export const CAPABILITIES_PAGE = `${anchorOf(CAPABILITIES_TITLE)}.md`;

/** @hime5 catalog.render.showcase-page */
export const SHOWCASE_PAGE = `${anchorOf(SHOWCASE_TITLE)}.md`;

const npmLink = (name: string): string => `[\`${name}\`](${NPM_ROOT}${name})`;

const moduleLink = (path: string, ref: string): string => {
  const prefix = `${path}/`;
  return `[\`${ref}\`](${SOURCE_ROOT}${moduleDir(path)}${pipe(ref, Str.slice(prefix.length))}.ts)`;
};

const linkOfUse =
  (catalog: Catalog) =>
  (ref: string): string =>
    pipe(
      findEntry(catalog, ref),
      Option.filter(
        (entry): entry is Extract<Entry, { kind: "module" }> => entry.kind === "module",
      ),
      Option.match({
        onNone: () => npmLink(ref),
        onSome: (entry) => moduleLink(entry.path, ref),
      }),
    );

const codes = (names: readonly string[]): string =>
  pipe(
    names,
    Arr.map((name) => `\`${name}\``),
    Arr.join(", "),
  );

const linkedModules = (path: string, modules: readonly string[]): string =>
  pipe(
    modules,
    Arr.map((module) => `[\`${module}\`](${SOURCE_ROOT}${moduleDir(path)}${module}.ts)`),
    Arr.join(", "),
  );

const linkedLine: (entry: Entry) => string = Match.type<Entry>().pipe(
  Match.discriminatorsExhaustive("kind")({
    module: (entry) =>
      `- **\`${entry.path}\`** ${linkedModules(entry.path, entry.modules)} - ${entry.summary} ${entry.pick}`,
    package: (entry) =>
      `- [\`${entry.name}\`](${NPM_ROOT}${entry.name}) - ${entry.summary} ${entry.pick}`,
    tool: (entry) =>
      `- [\`${entry.name}\`](${NPM_ROOT}${entry.name}) - ${entry.summary} ${entry.pick}`,
  }),
);

const plainLine: (entry: Entry) => string = Match.type<Entry>().pipe(
  Match.discriminatorsExhaustive("kind")({
    module: (entry) =>
      `- \`${entry.path}\`: ${pipe(entry.modules, Arr.join(", "))}. ${entry.summary} ${entry.pick}`,
    package: (entry) => `- \`${entry.name}\`: ${entry.summary} ${entry.pick}`,
    tool: (entry) => `- \`${entry.name}\`: ${entry.summary} ${entry.pick}`,
  }),
);

export const renderDoc = (category: Category): string =>
  lines([
    `# ${category.title}`,
    "",
    category.need,
    "",
    ...pipe(category.entries, Arr.map(linkedLine)),
    "",
  ]);

export const renderReference = (category: Category): string =>
  lines([
    "---",
    `description: Read when the task is ${Str.uncapitalize(category.title)}.`,
    "---",
    "",
    `# ${category.title}`,
    "",
    category.need,
    "",
    ...pipe(category.entries, Arr.map(plainLine)),
    "",
  ]);

export const renderReadme = (catalog: Catalog): string =>
  lines([
    "# Awesome Effect 4 libraries",
    "",
    "Modules of [Effect](https://effect.website) 4 and the packages that work with it, sorted by what you want to do. Each page lists the core module first, then the official `@effect/*` packages, then community packages.",
    "",
    `Only Effect 4 is listed. Every package here depends on an \`effect\` range that includes a stable Effect 4 release, and every module exists in the current \`effect\` release. The [refresh workflow](${REPOSITORY}/actions/workflows/refresh.yml) checks this against npm every week and lets Claude fix, add and remove entries.`,
    "",
    "## Use cases",
    "",
    ...pipe(
      catalog.categories,
      Arr.map((category) => `- [${category.title}](docs/${pageOf(category)})`),
    ),
    "",
    `## ${REPLACEMENTS_TITLE}`,
    "",
    `The [replacement table](docs/${REPLACEMENTS_PAGE}) maps libraries that TypeScript projects commonly use, such as zod, Hono, Drizzle, better-auth, Pulumi and agent frameworks, to the Effect module or package to use instead, and says where Effect has none.`,
    "",
    `## ${CAPABILITIES_TITLE}`,
    "",
    `[${CAPABILITIES_TITLE}](docs/${CAPABILITIES_PAGE}) lists what Effect adds rather than replaces, such as interruption, structured concurrency, scoped resources, in-memory transactions, durable workflows and test time, with the modules that do it.`,
    "",
    `## ${SHOWCASE_TITLE}`,
    "",
    `[${SHOWCASE_TITLE}](docs/${SHOWCASE_PAGE}) lists sites, apps and library families written with Effect 4.`,
    "",
    "## Using the list from Claude Code",
    "",
    "The same list is the `pick-effect-library` skill of the `effect-libraries` plugin in this repository's marketplace.",
    "",
    "```sh",
    "/plugin marketplace add masseater/awesome-effect-ts-libraries",
    "/plugin install effect-libraries@awesome-effect-ts-libraries",
    "```",
    "",
    "## Editing the list",
    "",
    "Every page here is written from `libraries.json`. Edit that file, not the pages.",
    "",
  ]);

export const renderSkill = (catalog: Catalog): string =>
  lines([
    "---",
    "name: pick-effect-library",
    "description: Use when adding a dependency to Effect 4 code or choosing which Effect module or package does a task, such as HTTP, SQL, schemas, AI, CLI, UI, workflows or testing.",
    "---",
    "",
    "# pick-effect-library",
    "",
    "Pick what an Effect 4 program uses for a task in this order: a module of `effect` itself, an official `@effect/*` package, then a community package. Effect 4 merged the former `@effect/platform`, `@effect/rpc`, `@effect/cluster`, `@effect/sql`, `@effect/ai` and `@effect/workflow` into `effect`, so import those from the subpaths the pages give and never install the Effect 3 packages.",
    "",
    "Every package listed depends on an `effect` range that includes a stable Effect 4 release.",
    "",
    `When the project uses or is about to add a common library such as zod, Hono, Drizzle, pino or the Vercel AI SDK, read [${REPLACEMENTS_TITLE}](references/${REPLACEMENTS_PAGE}) first.`,
    "",
    `When deciding whether Effect is worth it for a part of the program, or looking for what Effect adds beyond replacing a library, read [${CAPABILITIES_TITLE}](references/${CAPABILITIES_PAGE}).`,
    "",
    "Read the page of the task at hand:",
    "",
    ...pipe(
      catalog.categories,
      Arr.map(
        (category) => `- [${category.title}](references/${pageOf(category)}): ${category.need}`,
      ),
    ),
    "",
  ]);

const replacementCells =
  (catalog: Catalog) =>
  (replacement: Replacement): readonly string[] => [
    replacement.need,
    pipe(replacement.instead, Arr.map(npmLink), Arr.join(", ")),
    pipe(replacement.use, Arr.map(linkOfUse(catalog)), Arr.join(", ")),
    FIT_LABEL[replacement.fit],
    replacement.pick,
  ];

/** @hime5 catalog.render.replacements-head */
const REPLACEMENTS_HEAD = ["Need", "Instead of", "Use", "Fit", "How"];

/** @hime5 catalog.render.capabilities-head */
const CAPABILITIES_HEAD = ["What you can do", "Partly done by", "Use", "How"];

const tableRow = (cells: readonly string[]): string => `| ${pipe(cells, Arr.join(" | "))} |`;

const table = (
  heads: readonly string[],
  rows: readonly (readonly string[])[],
): readonly string[] => {
  const widths = pipe(
    heads,
    Arr.map((head, column) => {
      const cellOf = (row: readonly string[]): string =>
        pipe(
          row,
          Arr.get(column),
          Option.getOrElse(() => ""),
        );
      const lengths = pipe(
        rows,
        Arr.map((row) => cellOf(row).length),
      );
      return Arr.max(Arr.append(lengths, head.length), Order.Number);
    }),
  );
  const padded = (cells: readonly string[]): readonly string[] =>
    Arr.zipWith(cells, widths, (cell, width) => pipe(cell, Str.padEnd(width)));
  const rule = pipe(
    widths,
    Arr.map((width) => pipe("-", Str.repeat(width))),
  );
  return [
    tableRow(padded(heads)),
    tableRow(rule),
    ...pipe(rows, Arr.map(padded), Arr.map(tableRow)),
  ];
};

export const renderReplacementsDoc = (catalog: Catalog): string => {
  const rows = pipe(catalog.replacements, Arr.map(replacementCells(catalog)));
  return lines([
    `# ${REPLACEMENTS_TITLE}`,
    "",
    REPLACEMENTS_NEED,
    "",
    ...table(REPLACEMENTS_HEAD, rows),
    "",
  ]);
};

const replacementLine = (replacement: Replacement): string =>
  Arr.match(replacement.use, {
    onEmpty: () =>
      `- ${replacement.need} (${FIT_LABEL[replacement.fit]}): nothing in Effect replaces ${codes(replacement.instead)}. ${replacement.pick}`,
    onNonEmpty: (use) =>
      `- ${replacement.need} (${FIT_LABEL[replacement.fit]}): instead of ${codes(replacement.instead)}, use ${codes(use)}. ${replacement.pick}`,
  });

export const renderReplacementsReference = (catalog: Catalog): string =>
  lines([
    "---",
    "description: Read when a project already uses or is about to add a common TypeScript library, to find what an Effect 4 program uses instead.",
    "---",
    "",
    `# ${REPLACEMENTS_TITLE}`,
    "",
    REPLACEMENTS_NEED,
    "",
    ...pipe(catalog.replacements, Arr.map(replacementLine)),
    "",
  ]);

const capabilityCells =
  (catalog: Catalog) =>
  (capability: Capability): readonly string[] => [
    capability.need,
    pipe(partlyLibraries(catalog, capability), Arr.map(npmLink), Arr.join(", ")),
    pipe(capability.use, Arr.map(linkOfUse(catalog)), Arr.join(", ")),
    capability.pick,
  ];

export const renderCapabilitiesDoc = (catalog: Catalog): string => {
  const rows = pipe(catalog.capabilities, Arr.map(capabilityCells(catalog)));
  return lines([
    `# ${CAPABILITIES_TITLE}`,
    "",
    CAPABILITIES_NEED,
    "",
    ...table(CAPABILITIES_HEAD, rows),
    "",
  ]);
};

const capabilityLine =
  (catalog: Catalog) =>
  (capability: Capability): string =>
    Arr.match(partlyLibraries(catalog, capability), {
      onEmpty: () => `- ${capability.need}: use ${codes(capability.use)}. ${capability.pick}`,
      onNonEmpty: (partly) =>
        `- ${capability.need}: use ${codes(capability.use)}. Part of it is done by ${codes(partly)}. ${capability.pick}`,
    });

export const renderCapabilitiesReference = (catalog: Catalog): string => {
  const capabilityLines = pipe(catalog.capabilities, Arr.map(capabilityLine(catalog)));
  return lines([
    "---",
    "description: Read when deciding whether Effect is worth it for part of a program, or when looking for what Effect adds beyond replacing a library.",
    "---",
    "",
    `# ${CAPABILITIES_TITLE}`,
    "",
    CAPABILITIES_NEED,
    "",
    ...capabilityLines,
    "",
  ]);
};

const showcaseLine = (showcase: Showcase): string =>
  `- [${showcase.name}](${showcase.url}) - ${showcase.summary}`;

export const renderShowcaseDoc = (catalog: Catalog): string =>
  lines([
    `# ${SHOWCASE_TITLE}`,
    "",
    SHOWCASE_NEED,
    "",
    ...pipe(catalog.showcase, Arr.map(showcaseLine)),
    "",
  ]);
