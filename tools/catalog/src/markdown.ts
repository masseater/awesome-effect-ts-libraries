import { Array as Arr, Match, Option, Order, String as Str, pipe } from "effect";

import type { Catalog, Entry } from "./catalog.ts";
import { findEntry, moduleDir } from "./catalog.ts";
import type { Tags } from "./tags.ts";
import { TAGS_LEGEND, hasTags, tagSuffix } from "./tags.ts";

/** @hime5 catalog.markdown.source-root */
export const SOURCE_ROOT = "https://github.com/Effect-TS/effect/blob/main/packages/effect/src/";

/** @hime5 catalog.markdown.npm-root */
export const NPM_ROOT = "https://www.npmjs.com/package/";

export const lines = (parts: readonly string[]): string => pipe(parts, Arr.join("\n"));

export const npmLink = (name: string): string => `[\`${name}\`](${NPM_ROOT}${name})`;

export const moduleLink = (path: string, ref: string): string => {
  const prefix = `${path}/`;
  return `[\`${ref}\`](${SOURCE_ROOT}${moduleDir(path)}${pipe(ref, Str.slice(prefix.length))}.ts)`;
};

export const linkOfUse =
  (catalog: Catalog, tags: Tags) =>
  (ref: string): string =>
    pipe(
      findEntry(catalog, ref),
      Option.filter(
        (entry): entry is Extract<Entry, { kind: "module" }> => entry.kind === "module",
      ),
      Option.match({
        onNone: () => `${npmLink(ref)}${tagSuffix(tags, ref)}`,
        onSome: (entry) => moduleLink(entry.path, ref),
      }),
    );

export const codeOfUse =
  (tags: Tags) =>
  (ref: string): string =>
    `\`${ref}\`${tagSuffix(tags, ref)}`;

export const legend = (tags: Tags, names: readonly string[]): readonly string[] =>
  Match.value(hasTags(tags, names)).pipe(
    Match.when(true, () => [TAGS_LEGEND, ""]),
    Match.orElse((): readonly string[] => []),
  );

export const codes = (names: readonly string[]): string =>
  pipe(
    names,
    Arr.map((name) => `\`${name}\``),
    Arr.join(", "),
  );

export const linkedModules = (path: string, modules: readonly string[]): string =>
  pipe(
    modules,
    Arr.map((module) => `[\`${module}\`](${SOURCE_ROOT}${moduleDir(path)}${module}.ts)`),
    Arr.join(", "),
  );

const tableRow = (cells: readonly string[]): string => `| ${pipe(cells, Arr.join(" | "))} |`;

const tableCell = (cell: string): string => pipe(cell, Str.replaceAll("|", String.raw`\|`));

export const table = (
  heads: readonly string[],
  cellRows: readonly (readonly string[])[],
): readonly string[] => {
  const rows = pipe(cellRows, Arr.map(Arr.map(tableCell)));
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

export const usedCodes = (tags: Tags, use: readonly string[]): string =>
  pipe(use, Arr.map(codeOfUse(tags)), Arr.join(", "));
