import { Effect, Option, Record, Schema, pipe } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";

/** @hime5 catalog.npm-registry.registry */
const REGISTRY = "https://registry.npmjs.org/";

/** @hime5 catalog.npm-registry.dependencies */
const Dependencies = Schema.optional(Schema.Record(Schema.String, Schema.String));

/** @hime5 catalog.npm-registry.manifest */
const Manifest = Schema.Struct({
  deprecated: Schema.optional(Schema.String),
  dependencies: Dependencies,
  peerDependencies: Dependencies,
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
  publishedAt: Option.Option<Date>;
}>;

/** @hime5 catalog.npm-registry.not-found-status */
const NOT_FOUND = 404;

const publishedOf = (packument: typeof Packument.Type): PublishedPackage => {
  const latest = packument["dist-tags"].latest;
  const manifest = Record.get(packument.versions, latest);
  const rangeIn = (field: "dependencies" | "peerDependencies") =>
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
    ),
    effectRange: pipe(
      rangeIn("peerDependencies"),
      Option.orElse(() => rangeIn("dependencies")),
    ),
    publishedAt: pipe(
      Record.get(packument.time, latest),
      Option.map((time) => new Date(time)),
    ),
  };
};

export const fetchPackage = Effect.fn("fetchPackage")(function* fetching(name: string) {
  const client = yield* HttpClient.HttpClient;
  const response = yield* client.get(`${REGISTRY}${name.replace("/", "%2f")}`);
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
