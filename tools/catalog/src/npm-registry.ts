import { DEPENDENCY_SECTION } from "@r_masseater/node-repo/kestrion";
import {
  Array as Arr,
  DateTime,
  Effect,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  pipe,
} from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";

/** @hime5 catalog.npm-registry.registry */
const REGISTRY = "https://registry.npmjs.org/";

/** @hime5 catalog.npm-registry.dependencies */
const Dependencies = Schema.optional(Schema.Record(Schema.String, Schema.String));

/** @hime5 catalog.npm-registry.manifest */
const Manifest = Schema.Struct({
  deprecated: Schema.optional(Schema.Union([Schema.String, Schema.Boolean])),
  dependencies: Dependencies,
  peerDependencies: Dependencies,
  optionalDependencies: Dependencies,
});

/** @hime5 catalog.npm-registry.packument */
const Packument = Schema.Struct({
  "dist-tags": Schema.Struct({ latest: Schema.String }),
  versions: Schema.Record(Schema.String, Manifest),
  time: Schema.Record(Schema.String, Schema.String),
});

/** @hime5 catalog.npm-registry.published-package */
export type PublishedPackage = Readonly<{
  latest: string;
  versions: readonly string[];
  deprecated: Option.Option<string>;
  effectRange: Option.Option<string>;
  publishedAt: Option.Option<DateTime.Utc>;
  dependencies: readonly string[];
}>;

/** @hime5 catalog.npm-registry.not-found-status */
const NOT_FOUND = 404;

const namesIn = (
  dependencies: Record.ReadonlyRecord<string, string> | undefined,
): readonly string[] =>
  pipe(
    Option.fromUndefinedOr(dependencies),
    Option.map(Record.keys),
    Option.getOrElse((): readonly string[] => []),
  );

const publishedOf = (packument: typeof Packument.Type): PublishedPackage => {
  const { latest } = packument["dist-tags"];
  const manifest = Record.get(packument.versions, latest);
  const rangeIn = (
    field: typeof DEPENDENCY_SECTION.dependencies | typeof DEPENDENCY_SECTION.peerDependencies,
  ): Option.Option<string> =>
    pipe(
      manifest,
      Option.flatMap((found) => Option.fromUndefinedOr(found[field])),
      Option.flatMap((dependencies) => Record.get(dependencies, "effect")),
    );
  return {
    latest,
    versions: Record.keys(packument.versions),
    deprecated: pipe(
      manifest,
      Option.flatMap((found) => Option.fromUndefinedOr(found.deprecated)),
      Option.filter(Predicate.isString),
    ),
    effectRange: pipe(
      rangeIn(DEPENDENCY_SECTION.peerDependencies),
      Option.orElse(() => rangeIn(DEPENDENCY_SECTION.dependencies)),
    ),
    publishedAt: pipe(
      Record.get(packument.time, latest),
      Option.flatMap((time) => DateTime.make(time)),
      Option.map(DateTime.toUtc),
    ),
    dependencies: pipe(
      manifest,
      Option.map((found) =>
        Arr.dedupe([
          ...namesIn(found.dependencies),
          ...namesIn(found.peerDependencies),
          ...namesIn(found.optionalDependencies),
        ]),
      ),
      Option.getOrElse((): readonly string[] => []),
    ),
  };
};

const fetchPackage = Effect.fn("fetchPackage")(function* fetching(name: string) {
  const client = yield* HttpClient.HttpClient;
  const response = yield* client.get(`${REGISTRY}${pipe(name, Str.replace("/", "%2f"))}`);
  if (response.status === NOT_FOUND) {
    return Option.none<PublishedPackage>();
  }
  const packument = yield* pipe(
    response,
    HttpClientResponse.filterStatusOk,
    Effect.flatMap((ok) => ok.json),
    Effect.flatMap(Schema.decodeUnknownEffect(Packument)),
  );
  return Option.some(publishedOf(packument));
});

/** @hime5 catalog.npm-registry.published */
export type Published = Record.ReadonlyRecord<string, Option.Option<PublishedPackage>>;

export const publishedIn = (published: Published, name: string): Option.Option<PublishedPackage> =>
  pipe(Record.get(published, name), Option.flatten);

export const dependenciesIn =
  (published: Published) =>
  (name: string): readonly string[] =>
    Option.match(publishedIn(published, name), {
      onNone: (): readonly string[] => [],
      onSome: (found) => found.dependencies,
    });

/** @stability unstable */
export const fetchPackages = Effect.fn("fetchPackages")(function* fetching(
  names: readonly string[],
  concurrency: number,
) {
  const pairs = yield* Effect.forEach(
    names,
    (name) => Effect.map(fetchPackage(name), (found) => [name, found] as const),
    { concurrency },
  );
  return Record.fromEntries(pairs);
});
