import { Array as Arr, Match, Option, Schema, String as Str, pipe } from "effect";

/** @hime5 catalog.catalog.module-entry */
export const ModuleEntry = Schema.Struct({
  kind: Schema.Literal("module"),
  path: Schema.String,
  modules: Schema.Array(Schema.String),
  summary: Schema.String,
  pick: Schema.String,
});

/** @hime5 catalog.catalog.package-entry */
export const PackageEntry = Schema.Struct({
  kind: Schema.Literal("package"),
  name: Schema.String,
  summary: Schema.String,
  pick: Schema.String,
});

/** @hime5 catalog.catalog.tool-entry */
export const ToolEntry = Schema.Struct({
  kind: Schema.Literal("tool"),
  name: Schema.String,
  summary: Schema.String,
  pick: Schema.String,
});

/** @hime5 catalog.catalog.entry */
export const EntrySchema = Schema.Union([ModuleEntry, PackageEntry, ToolEntry]);

export type Entry = typeof EntrySchema.Type;

/** @hime5 catalog.catalog.category */
export const CategorySchema = Schema.Struct({
  title: Schema.String,
  need: Schema.String,
  entries: Schema.Array(EntrySchema),
});

export type Category = typeof CategorySchema.Type;

/** @hime5 catalog.catalog.replacement */
export const ReplacementSchema = Schema.Struct({
  need: Schema.String,
  instead: Schema.Array(Schema.String),
  use: Schema.Array(Schema.String),
  fit: Schema.Literals(["native", "wrapper", "build", "none"]),
  pick: Schema.String,
});

export type Replacement = typeof ReplacementSchema.Type;

/** @hime5 catalog.catalog.catalog */
export const CatalogSchema = Schema.Struct({
  categories: Schema.Array(CategorySchema),
  replacements: Schema.Array(ReplacementSchema),
});

export type Catalog = typeof CatalogSchema.Type;

/** @hime5 catalog.catalog.json-indent */
const JSON_INDENT = 2;

/** @hime5 catalog.catalog.catalog-json */
export const CatalogJson = Schema.fromJsonString(CatalogSchema, { space: JSON_INDENT });

/** @hime5 catalog.catalog.effect-prefix */
const EFFECT_PREFIX = "effect/";

export const moduleDir = (path: string): string =>
  pipe(Str.concat(path, "/"), Str.slice(EFFECT_PREFIX.length));

export const refsOf: (entry: Entry) => readonly string[] = Match.type<Entry>().pipe(
  Match.discriminatorsExhaustive("kind")({
    module: (entry) =>
      pipe(
        entry.modules,
        Arr.map((module) => `${entry.path}/${module}`),
      ),
    package: (entry) => [entry.name],
    tool: (entry) => [entry.name],
  }),
);

export const findEntry = (catalog: Catalog, ref: string): Option.Option<Entry> =>
  pipe(
    catalog.categories,
    Arr.flatMap((category) => category.entries),
    Arr.findFirst((entry) => pipe(refsOf(entry), Arr.contains(ref))),
  );

const fitProblems = (replacement: Replacement): readonly string[] =>
  Match.value((replacement.fit === "none") === Arr.isReadonlyArrayNonEmpty(replacement.use)).pipe(
    Match.when(true, () => [
      `"${replacement.need}" must list replacements unless its fit is none, and none otherwise`,
    ]),
    Match.orElse(() => []),
  );

const unlistedProblems = (catalog: Catalog, replacement: Replacement): readonly string[] =>
  pipe(
    replacement.use,
    Arr.filter((ref) => Option.isNone(findEntry(catalog, ref))),
    Arr.map((ref) => `"${replacement.need}" uses ${ref}, which no entry lists`),
  );

export const replacementProblems = (catalog: Catalog): readonly string[] =>
  pipe(
    catalog.replacements,
    Arr.flatMap((replacement) =>
      Arr.appendAll(fitProblems(replacement), unlistedProblems(catalog, replacement)),
    ),
  );
