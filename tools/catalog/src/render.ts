import { Array as Arr, pipe } from "effect";

import type { Catalog, Category, Entry } from "./catalog.ts";

/** @hime5 catalog.render.source-root */
const SOURCE_ROOT = "https://github.com/Effect-TS/effect/blob/main/packages/effect/src/";

/** @hime5 catalog.render.npm-root */
const NPM_ROOT = "https://www.npmjs.com/package/";

/** @hime5 catalog.render.repository */
const REPOSITORY = "https://github.com/masseater/awesome-effect-ts-libraries";

export const anchorOf = (title: string): string =>
  title
    .toLowerCase()
    .replaceAll(/[^a-z0-9 -]/gu, "")
    .replaceAll(" ", "-");

const moduleUrl = (path: string, module: string): string =>
  path === "effect"
    ? `${SOURCE_ROOT}${module}.ts`
    : `${SOURCE_ROOT}${path.slice("effect/".length)}/${module}.ts`;

const readmeLine = (entry: Entry): string => {
  switch (entry.kind) {
    case "module": {
      const modules = pipe(
        entry.modules,
        Arr.map((module) => `[\`${module}\`](${moduleUrl(entry.path, module)})`),
        Arr.join(", "),
      );
      return `- **\`${entry.path}\`** ${modules} - ${entry.summary} ${entry.pick}`;
    }
    case "package":
      return `- [\`${entry.name}\`](${NPM_ROOT}${entry.name}) - ${entry.summary} ${entry.pick} <sub>effect \`${entry.effectRange}\`</sub>`;
    case "tool":
      return `- [\`${entry.name}\`](${NPM_ROOT}${entry.name}) - ${entry.summary} ${entry.pick}`;
  }
};

const readmeSection = (category: Category): string =>
  [`## ${category.title}`, "", category.need, "", ...Arr.map(category.entries, readmeLine)].join("\n");

export const renderReadme = (catalog: Catalog): string =>
  [
    "# Awesome Effect 4 libraries",
    "",
    "Modules of [Effect](https://effect.website) 4 and the packages that work with it, sorted by what you want to do. Each section lists the core module first, then the official `@effect/*` packages, then community packages.",
    "",
    `Only Effect 4 is listed. Every package here depends on an \`effect\` range that includes a stable Effect 4 release, and every module exists in the current \`effect\` release. The [refresh workflow](${REPOSITORY}/actions/workflows/refresh.yml) checks this against npm every week and lets Claude fix, add and remove entries. The same list is the \`effect-libraries\` skill of this repository's Claude Code plugin.`,
    "",
    "## Contents",
    "",
    ...Arr.map(catalog.categories, (category) => `- [${category.title}](#${anchorOf(category.title)})`),
    "",
    ...Arr.map(catalog.categories, (category) => `${readmeSection(category)}\n`),
    "## Using the list from Claude Code",
    "",
    "```sh",
    "/plugin marketplace add masseater/awesome-effect-ts-libraries",
    "/plugin install effect-libraries@awesome-effect-ts-libraries",
    "```",
    "",
    "## Editing the list",
    "",
    "Edit `catalog.json`, then run `vp run render` to write this README and the skill, and `vp run catalog` to check every entry against npm and the installed `effect`.",
    "",
  ].join("\n");

const skillLine = (entry: Entry): string => {
  switch (entry.kind) {
    case "module":
      return `- \`${entry.path}\`: ${Arr.join(entry.modules, ", ")}. ${entry.summary} ${entry.pick}`;
    case "package":
      return `- \`${entry.name}\` (effect \`${entry.effectRange}\`): ${entry.summary} ${entry.pick}`;
    case "tool":
      return `- \`${entry.name}\`: ${entry.summary} ${entry.pick}`;
  }
};

export const renderSkill = (catalog: Catalog): string =>
  [
    "---",
    "name: effect-libraries",
    "description: Read before adding a dependency to Effect 4 code or choosing which Effect module or package does a task, such as HTTP, SQL, schemas, AI, CLI, UI, workflows or testing.",
    "---",
    "",
    "# effect-libraries",
    "",
    "Pick what an Effect 4 program uses for a task from this list, in this order: a module of `effect` itself, an official `@effect/*` package, then a community package. Effect 4 merged the former `@effect/platform`, `@effect/rpc`, `@effect/cluster`, `@effect/sql`, `@effect/ai` and `@effect/workflow` into `effect`, so import those from the subpaths below and never install the Effect 3 packages.",
    "",
    "Every package below depends on an `effect` range that includes a stable Effect 4 release. A range that stops below the `effect` in the project means the package lags behind; check its npm page before adding it.",
    "",
    ...Arr.map(catalog.categories, (category) =>
      [`## ${category.title}`, "", category.need, "", ...Arr.map(category.entries, skillLine), ""].join("\n"),
    ),
  ].join("\n");
