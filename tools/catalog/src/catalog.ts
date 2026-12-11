import {
  Array as Arr,
  Equivalence,
  Match,
  Option,
  Order,
  Record,
  Schema,
  String as Str,
  pipe,
} from "effect";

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
  search: Schema.String,
  unrelated: Schema.Array(Schema.String).pipe(Schema.optional),
});

export type Replacement = typeof ReplacementSchema.Type;

/** @hime5 catalog.catalog.capability */
export const CapabilitySchema = Schema.Struct({
  need: Schema.String,
  partly: Schema.Array(Schema.String),
  use: Schema.Array(Schema.String),
  pick: Schema.String,
});

export type Capability = typeof CapabilitySchema.Type;

/** @hime5 catalog.catalog.showcase */
export const ShowcaseSchema = Schema.Struct({
  name: Schema.String,
  url: Schema.String,
  summary: Schema.String,
});

export type Showcase = typeof ShowcaseSchema.Type;

/** @hime5 catalog.catalog.catalog */
export const CatalogSchema = Schema.Struct({
  categories: Schema.Array(CategorySchema),
  replacements: Schema.Array(ReplacementSchema),
  capabilities: Schema.Array(CapabilitySchema),
  showcase: Schema.Array(ShowcaseSchema),
  declined: Schema.Record(Schema.String, Schema.String),
});

export type Catalog = typeof CatalogSchema.Type;

/** @hime5 catalog.catalog.json-indent */
const JSON_INDENT = 2;

/** @hime5 catalog.catalog.catalog-json */
export const CatalogJson = Schema.fromJsonString(CatalogSchema, { space: JSON_INDENT });

/** @hime5 catalog.catalog.effect-prefix */
const EFFECT_PREFIX = "effect/";

/** @hime5 catalog.catalog.official-prefix */
const OFFICIAL_PREFIX = "@effect/";

/** @hime5 catalog.catalog.rank */
const RANK = { module: 0, official: 1, community: 2 } as const;

/** @hime5 catalog.catalog.ranks-equal */
const ranksEqual = Arr.makeEquivalence(Equivalence.Number);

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

export const packageNamesOf: (entry: Entry) => readonly string[] = Match.type<Entry>().pipe(
  Match.discriminatorsExhaustive("kind")({
    module: (): readonly string[] => [],
    package: (entry) => [entry.name],
    tool: (entry) => [entry.name],
  }),
);

export const entriesOf = (catalog: Catalog): readonly Entry[] =>
  pipe(
    catalog.categories,
    Arr.flatMap((category) => category.entries),
  );

export const replacedLibraries = (catalog: Catalog): readonly string[] =>
  pipe(
    catalog.replacements,
    Arr.flatMap((replacement) => replacement.instead),
    Arr.dedupe,
  );

export const publishedNames = (catalog: Catalog): readonly string[] =>
  pipe(
    entriesOf(catalog),
    Arr.flatMap(packageNamesOf),
    Arr.appendAll(replacedLibraries(catalog)),
    Arr.dedupe,
  );

export const findEntry = (catalog: Catalog, ref: string): Option.Option<Entry> =>
  pipe(
    catalog.categories,
    Arr.flatMap((category) => category.entries),
    Arr.findFirst((entry) => pipe(refsOf(entry), Arr.contains(ref))),
  );

const rankOfName = (name: string): number =>
  Match.value(Str.startsWith(OFFICIAL_PREFIX)(name)).pipe(
    Match.when(true, () => RANK.official),
    Match.orElse(() => RANK.community),
  );

export const isModuleRef: (ref: string) => boolean = Str.startsWith(EFFECT_PREFIX);

const rankOfRef = (ref: string): number =>
  Match.value(isModuleRef(ref)).pipe(
    Match.when(true, () => RANK.module),
    Match.orElse(() => rankOfName(ref)),
  );

const rankOfEntry: (entry: Entry) => number = Match.type<Entry>().pipe(
  Match.discriminatorsExhaustive("kind")({
    module: () => RANK.module,
    package: (entry) => rankOfName(entry.name),
    tool: (entry) => rankOfName(entry.name),
  }),
);

const orderProblems = (label: string, ranks: readonly number[]): readonly string[] =>
  Match.value(ranksEqual(ranks, Arr.sort(ranks, Order.Number))).pipe(
    Match.when(false, () => [
      `"${label}" must list effect modules first, then @effect/* packages, then community packages`,
    ]),
    Match.orElse(() => []),
  );

const fitProblems = (replacement: Replacement): readonly string[] =>
  Match.value((replacement.fit === "none") === Arr.isReadonlyArrayNonEmpty(replacement.use)).pipe(
    Match.when(true, () => [
      `"${replacement.need}" must list replacements unless its fit is none, and none otherwise`,
    ]),
    Match.orElse(() => []),
  );

const unlistedProblems = (
  catalog: Catalog,
  need: string,
  use: readonly string[],
): readonly string[] =>
  pipe(
    use,
    Arr.filter((ref) => Option.isNone(findEntry(catalog, ref))),
    Arr.map((ref) => `"${need}" uses ${ref}, which no entry lists`),
  );

const usedProblems = (
  catalog: Catalog,
  need: string,
  use: readonly string[],
): readonly string[] => [
  ...unlistedProblems(catalog, need, use),
  ...orderProblems(need, pipe(use, Arr.map(rankOfRef))),
];

const replacementNeeds = (catalog: Catalog): readonly string[] =>
  pipe(
    catalog.replacements,
    Arr.map((replacement) => replacement.need),
  );

export const partlyLibraries = (catalog: Catalog, capability: Capability): readonly string[] =>
  pipe(
    capability.partly,
    Arr.flatMap((need) =>
      pipe(
        catalog.replacements,
        Arr.filter((replacement) => replacement.need === need),
        Arr.flatMap((replacement) => replacement.instead),
      ),
    ),
    Arr.dedupe,
  );

const partlyProblems = (catalog: Catalog, capability: Capability): readonly string[] =>
  pipe(
    capability.partly,
    Arr.filter((need) => !pipe(replacementNeeds(catalog), Arr.contains(need))),
    Arr.map((need) => `"${capability.need}" names ${need}, which no replacement is called`),
  );

const duplicateNeedProblems = (catalog: Catalog): readonly string[] =>
  pipe(
    replacementNeeds(catalog),
    Arr.filter((need, index) =>
      pipe(replacementNeeds(catalog), Arr.take(index), Arr.contains(need)),
    ),
    Arr.dedupe,
    Arr.map((need) => `more than one replacement is called "${need}"`),
  );

const capabilityProblems = (catalog: Catalog, capability: Capability): readonly string[] => [
  ...Arr.match(capability.use, {
    onEmpty: () => [`"${capability.need}" must name what to use`],
    onNonEmpty: () => [],
  }),
  ...usedProblems(catalog, capability.need, capability.use),
  ...partlyProblems(catalog, capability),
];

const declinedProblems = (catalog: Catalog): readonly string[] =>
  pipe(
    publishedNames(catalog),
    Arr.filter((name) => Record.has(catalog.declined, name)),
    Arr.map((name) => `${name} is declined but the list names it`),
  );

const searchProblems = (catalog: Catalog): readonly string[] =>
  pipe(
    catalog.replacements,
    Arr.flatMap((replacement) => [
      ...Match.value(Str.isEmpty(Str.trim(replacement.search))).pipe(
        Match.when(true, () => [`"${replacement.need}" must give the npm search for its need`]),
        Match.orElse((): readonly string[] => []),
      ),
      ...pipe(
        replacement.unrelated ?? [],
        Arr.filter((name) => Arr.contains(replacement.instead, name)),
        Arr.map((name) => `"${replacement.need}" names ${name} both in instead and in unrelated`),
      ),
    ]),
  );

export const catalogProblems = (catalog: Catalog): readonly string[] => [
  ...duplicateNeedProblems(catalog),
  ...declinedProblems(catalog),
  ...searchProblems(catalog),
  ...pipe(
    catalog.categories,
    Arr.flatMap((category) =>
      orderProblems(category.title, pipe(category.entries, Arr.map(rankOfEntry))),
    ),
  ),
  ...pipe(
    catalog.replacements,
    Arr.flatMap((replacement) => [
      ...fitProblems(replacement),
      ...usedProblems(catalog, replacement.need, replacement.use),
    ]),
  ),
  ...pipe(
    catalog.capabilities,
    Arr.flatMap((capability) => capabilityProblems(catalog, capability)),
  ),
];
