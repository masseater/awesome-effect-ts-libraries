import { Array as Arr, Match, String as Str, pipe } from "effect";

import type { Catalog, Category, Entry } from "./catalog.ts";
import { moduleDir } from "./catalog.ts";

/** @hime5 catalog.render.source-root */
const SOURCE_ROOT = "https://github.com/Effect-TS/effect/blob/main/packages/effect/src/";

/** @hime5 catalog.render.npm-root */
const NPM_ROOT = "https://www.npmjs.com/package/";

/** @hime5 catalog.render.repository */
const REPOSITORY = "https://github.com/masseater/awesome-effect-ts-libraries";

/** @hime5 catalog.render.not-in-anchor */
const NOT_IN_ANCHOR = /[^a-z0-9 -]/gu;

const lines = (parts: readonly string[]): string => pipe(parts, Arr.join("\n"));

export const anchorOf = (title: string): string =>
  pipe(title, Str.toLowerCase, Str.replaceAll(NOT_IN_ANCHOR, ""), Str.replaceAll(" ", "-"));

export const pageOf = (category: Category): string => `${anchorOf(category.title)}.md`;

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
      `- [\`${entry.name}\`](${NPM_ROOT}${entry.name}) - ${entry.summary} ${entry.pick} Depends on effect \`${entry.effectRange}\`.`,
    tool: (entry) =>
      `- [\`${entry.name}\`](${NPM_ROOT}${entry.name}) - ${entry.summary} ${entry.pick}`,
  }),
);

const plainLine: (entry: Entry) => string = Match.type<Entry>().pipe(
  Match.discriminatorsExhaustive("kind")({
    module: (entry) =>
      `- \`${entry.path}\`: ${pipe(entry.modules, Arr.join(", "))}. ${entry.summary} ${entry.pick}`,
    package: (entry) =>
      `- \`${entry.name}\` (effect \`${entry.effectRange}\`): ${entry.summary} ${entry.pick}`,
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
    "Every package listed depends on an `effect` range that includes a stable Effect 4 release. A range that stops below the `effect` in the project means the package lags behind; check its npm page before adding it.",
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
