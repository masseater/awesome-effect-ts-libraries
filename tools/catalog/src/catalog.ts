import { Schema, String as Str, pipe } from "effect";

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
  effectRange: Schema.String,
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

/** @hime5 catalog.catalog.catalog */
export const CatalogSchema = Schema.Struct({ categories: Schema.Array(CategorySchema) });

export type Catalog = typeof CatalogSchema.Type;

/** @hime5 catalog.catalog.json-indent */
const JSON_INDENT = 2;

/** @hime5 catalog.catalog.catalog-json */
export const CatalogJson = Schema.fromJsonString(CatalogSchema, { space: JSON_INDENT });

/** @hime5 catalog.catalog.effect-prefix */
const EFFECT_PREFIX = "effect/";

export const moduleDir = (path: string): string =>
  pipe(Str.concat(path, "/"), Str.slice(EFFECT_PREFIX.length));
