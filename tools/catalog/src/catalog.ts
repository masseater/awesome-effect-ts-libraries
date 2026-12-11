import { Effect, FileSystem, Schema } from "effect";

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
export const Entry = Schema.Union([ModuleEntry, PackageEntry, ToolEntry]);

export type Entry = typeof Entry.Type;

/** @hime5 catalog.catalog.category */
export const Category = Schema.Struct({
  title: Schema.String,
  need: Schema.String,
  entries: Schema.Array(Entry),
});

export type Category = typeof Category.Type;

/** @hime5 catalog.catalog.catalog */
export const Catalog = Schema.Struct({ categories: Schema.Array(Category) });

export type Catalog = typeof Catalog.Type;

/** @hime5 catalog.catalog.catalog-json */
const CatalogJson = Schema.fromJsonString(Catalog);

export const readCatalog = Effect.fn("readCatalog")(function* reading(file: string) {
  const fs = yield* FileSystem.FileSystem;
  const text = yield* fs.readFileString(file);
  return yield* Schema.decodeUnknownEffect(CatalogJson)(text);
});

export const writeCatalog = Effect.fn("writeCatalog")(function* writing(
  file: string,
  catalog: Catalog,
) {
  const fs = yield* FileSystem.FileSystem;
  yield* fs.writeFileString(file, `${JSON.stringify(catalog, null, 2)}\n`);
});
