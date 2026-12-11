import {
  Array as Arr,
  Effect,
  FileSystem,
  Option,
  Order,
  Record,
  Result,
  Schema,
  SemVer,
  pipe,
} from "effect";

import type { Entry } from "./catalog.ts";
import { packageNamesOf } from "./catalog.ts";
import { judge } from "./compatibility.ts";
import type { Published, PublishedPackage } from "./npm-registry.ts";
import { publishedIn } from "./npm-registry.ts";
import { TAGS_FILE } from "./paths.ts";

/** @hime5 catalog.tags.tag */
export const TagSchema = Schema.Literals(["pre-release", "behind-effect"]);

export type Tag = typeof TagSchema.Type;

/** @hime5 catalog.tags.tags */
export const TagsSchema = Schema.Record(Schema.String, Schema.Array(TagSchema));

export type Tags = typeof TagsSchema.Type;

/** @hime5 catalog.tags.tags-json */
export const TagsJson = Schema.fromJsonString(TagsSchema);

/** @hime5 catalog.tags.label */
const TAG_LABEL: Readonly<Record<Tag, string>> = {
  "pre-release": "pre-release",
  "behind-effect": "behind effect",
};

/** @hime5 catalog.tags.legend */
export const TAGS_LEGEND =
  "A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.";

const prerelease = (found: PublishedPackage): readonly Tag[] =>
  pipe(
    Result.getSuccess(SemVer.parse(found.latest)),
    Option.filter(SemVer.isPrerelease),
    Option.match({
      onNone: (): readonly Tag[] => [],
      onSome: (): readonly Tag[] => ["pre-release"],
    }),
  );

const behind = (found: PublishedPackage, effectVersions: readonly string[]): readonly Tag[] =>
  pipe(
    found.effectRange,
    Option.flatMap((range) => judge(range, effectVersions)),
    Option.filter((verdict) => verdict.effect4 && !verdict.acceptsLatest),
    Option.match({
      onNone: (): readonly Tag[] => [],
      onSome: (): readonly Tag[] => ["behind-effect"],
    }),
  );

export const tagsOf = (
  found: PublishedPackage,
  effectVersions: readonly string[],
): readonly Tag[] => [...prerelease(found), ...behind(found, effectVersions)];

export const tagsIn = (tags: Tags, name: string): readonly Tag[] =>
  pipe(
    Record.get(tags, name),
    Option.getOrElse((): readonly Tag[] => []),
  );

export const hasTags = (tags: Tags, names: readonly string[]): boolean =>
  pipe(
    names,
    Arr.some((name) => Arr.isReadonlyArrayNonEmpty(tagsIn(tags, name))),
  );

export const tagSuffix = (tags: Tags, name: string): string =>
  Arr.match(tagsIn(tags, name), {
    onEmpty: () => "",
    onNonEmpty: (found) =>
      ` (${pipe(
        found,
        Arr.map((tag) => TAG_LABEL[tag]),
        Arr.join(", "),
      )})`,
  });

const quoted = (text: string): string => `"${text}"`;

/** @hime5 catalog.tags.by-name */
const byName = Order.mapInput(Order.String, ([name]: readonly [string, unknown]) => name);

export const formatTags = (tags: Tags): string =>
  Arr.match(pipe(Record.toEntries(tags), Arr.sortBy(byName)), {
    onEmpty: () => "{}\n",
    onNonEmpty: (entries) =>
      `{\n${pipe(
        entries,
        Arr.map(
          ([name, found]) => `  ${quoted(name)}: [${pipe(found, Arr.map(quoted), Arr.join(", "))}]`,
        ),
        Arr.join(",\n"),
      )}\n}\n`,
  });

const tagsFor = (
  entries: readonly Entry[],
  published: Published,
  effectVersions: readonly string[],
): Tags =>
  pipe(
    entries,
    Arr.flatMap(packageNamesOf),
    Arr.dedupe,
    Arr.filterMap((name) =>
      pipe(
        publishedIn(published, name),
        Option.map((found) => tagsOf(found, effectVersions)),
        Option.filter(Arr.isReadonlyArrayNonEmpty),
        Option.map((found) => [name, found] as const),
        Result.fromOption(() => name),
      ),
    ),
    Record.fromEntries,
  );

/** @stability unstable */
export const writeTags = Effect.fn("writeTags")(function* writing(
  entries: readonly Entry[],
  published: Published,
  effectVersions: readonly string[],
) {
  const fs = yield* FileSystem.FileSystem;
  yield* fs.writeFileString(TAGS_FILE, formatTags(tagsFor(entries, published, effectVersions)));
});

/** @stability unstable */
export const readTags = Effect.fn("readTags")(function* reading() {
  const fs = yield* FileSystem.FileSystem;
  const text = yield* fs.readFileString(TAGS_FILE);
  return yield* Schema.decodeEffect(TagsJson)(text);
});
