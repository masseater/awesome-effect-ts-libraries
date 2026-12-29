import {
  Array as Arr,
  Effect,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  pipe,
} from "effect";

import { NOT_FOUND, fetchResponse } from "./rate-limit.ts";

/** @hime5 catalog.npm-search.registry */
const REGISTRY = "https://registry.npmjs.org/";

/** @hime5 catalog.npm-search.downloads */
const DOWNLOADS = "https://api.npmjs.org/downloads/point/last-week/";

/** @hime5 catalog.npm-search.search-size */
export const SEARCH_SIZE = 10;

/** @hime5 catalog.npm-search.no-downloads */
const NO_DOWNLOADS = 0;

/** @hime5 catalog.npm-search.search-hit */
export type SearchHit = Readonly<{ name: string; weekly: number }>;

/** @hime5 catalog.npm-search.latest */
export type Latest = Readonly<{
  repository: Option.Option<string>;
  effectRange: Option.Option<string>;
}>;

/** @hime5 catalog.npm-search.dependencies */
const Dependencies = Schema.optional(Schema.Record(Schema.String, Schema.String));

/** @hime5 catalog.npm-search.repository */
const Repository = Schema.Union([
  Schema.String,
  Schema.Struct({ url: Schema.optional(Schema.String) }),
]);

/** @hime5 catalog.npm-search.latest-manifest */
const LatestManifest = Schema.Struct({
  repository: Schema.optional(Repository),
  dependencies: Dependencies,
  peerDependencies: Dependencies,
});

/** @hime5 catalog.npm-search.dist-tags */
const DistTags = Schema.Struct({ latest: Schema.OptionFromOptional(Schema.String) });

/** @hime5 catalog.npm-search.versions */
const Versions = Schema.Record(Schema.String, Schema.Unknown);

/** @hime5 catalog.npm-search.packument */
const Packument = Schema.Struct({
  "dist-tags": Schema.OptionFromOptional(DistTags),
  versions: Schema.OptionFromOptional(Versions),
});

/** @hime5 catalog.npm-search.search-object */
const SearchObject = Schema.Struct({
  package: Schema.Struct({ name: Schema.String }),
  downloads: Schema.optional(Schema.Struct({ weekly: Schema.Finite })),
});

/** @hime5 catalog.npm-search.search-result */
const SearchResult = Schema.Struct({ objects: Schema.Array(SearchObject) });

/** @hime5 catalog.npm-search.weekly-downloads */
const WeeklyDownloads = Schema.Struct({ downloads: Schema.Finite });

/** @hime5 catalog.npm-search.decode-latest */
const decodeLatest = Schema.decodeUnknownEffect(LatestManifest);

/** @hime5 catalog.npm-search.decode-packument */
const decodePackument = Schema.decodeUnknownEffect(Packument);

/** @hime5 catalog.npm-search.decode-weekly */
const decodeWeekly = Schema.decodeUnknownEffect(WeeklyDownloads);

/** @hime5 catalog.npm-search.bulk-weekly */
const BulkWeekly = Schema.Record(Schema.String, Schema.NullOr(WeeklyDownloads));

/** @hime5 catalog.npm-search.decode-bulk */
const decodeBulk = Schema.decodeUnknownEffect(BulkWeekly);

/** @hime5 catalog.npm-search.bulk-size */
const BULK_SIZE = 128;

/** @hime5 catalog.npm-search.scope-prefix */
const SCOPE_PREFIX = "@";

/** @hime5 catalog.npm-search.decode-search */
const decodeSearch = Schema.decodeUnknownEffect(SearchResult);

const repositoryOf = (repository: typeof Repository.Type | undefined): Option.Option<string> =>
  pipe(
    Option.fromUndefinedOr(repository),
    Option.flatMap((found): Option.Option<string> =>
      Match.value(found).pipe(
        Match.when(Predicate.isString, (url) => Option.some(url)),
        Match.orElse((object) => Option.fromUndefinedOr(object.url)),
      ),
    ),
  );

const effectIn = (
  dependencies: Record.ReadonlyRecord<string, string> | undefined,
): Option.Option<string> =>
  pipe(Option.fromUndefinedOr(dependencies), Option.flatMap(Record.get("effect")));

const latestOf = (manifest: typeof LatestManifest.Type): Latest => ({
  repository: repositoryOf(manifest.repository),
  effectRange: pipe(
    effectIn(manifest.peerDependencies),
    Option.orElse(() => effectIn(manifest.dependencies)),
  ),
});

const getJson = Effect.fn(function* getting(url: string) {
  const response = yield* fetchResponse(url);
  if (response.status === NOT_FOUND) {
    return Option.none<unknown>();
  }
  const json = yield* response.json;
  return Option.some(json);
});

/** @stability unstable */
export const fetchLatest = Effect.fn(function* fetching(name: string) {
  const found = yield* getJson(`${REGISTRY}${pipe(name, Str.replace("/", "%2f"))}`);
  const packument = yield* Effect.transposeOption(pipe(found, Option.map(decodePackument)));
  const latest = Option.gen(function* reading() {
    const { "dist-tags": tags, versions } = yield* packument;
    const { latest: version } = yield* tags;
    return yield* Record.get(yield* versions, yield* version);
  });
  const manifest = yield* Effect.transposeOption(pipe(latest, Option.map(decodeLatest)));
  return pipe(manifest, Option.map(latestOf));
});

const fetchOneWeekly = Effect.fn(function* fetching(name: string) {
  const found = yield* getJson(`${DOWNLOADS}${name}`);
  const weekly = yield* Effect.transposeOption(pipe(found, Option.map(decodeWeekly)));
  return Option.match(weekly, {
    onNone: () => NO_DOWNLOADS,
    onSome: (downloads) => downloads.downloads,
  });
});

/** @hime5 catalog.npm-search.weekly-pair */
export type WeeklyPair = readonly [string, number];

const fetchBulkWeekly = Effect.fn(function* fetching(names: readonly string[]) {
  const joined = pipe(names, Arr.join(","));
  const found = yield* getJson(`${DOWNLOADS}${joined}`);
  const bulk = yield* Effect.transposeOption(pipe(found, Option.map(decodeBulk)));
  const weeklyOf = (name: string): number =>
    pipe(
      bulk,
      Option.flatMap(Record.get(name)),
      Option.flatMap(Option.fromNullOr),
      Option.match({ onNone: () => NO_DOWNLOADS, onSome: (downloads) => downloads.downloads }),
    );
  return pipe(
    names,
    Arr.map((name): WeeklyPair => [name, weeklyOf(name)]),
  );
});

/**
 * @hime5 catalog.npm-search.fetch-weekly
 * @stability unstable
 */
export const fetchWeekly = Effect.fn(function* fetching(names: readonly string[]) {
  const isScoped = Str.startsWith(SCOPE_PREFIX);
  const scoped = pipe(names, Arr.filter(isScoped));
  const unscoped = pipe(
    names,
    Arr.filter((name) => !isScoped(name)),
  );
  const bulk = yield* Effect.forEach(pipe(unscoped, Arr.chunksOf(BULK_SIZE)), fetchBulkWeekly, {
    concurrency: 1,
  });
  const single = yield* Effect.forEach(
    scoped,
    (name) => Effect.map(fetchOneWeekly(name), (downloads): WeeklyPair => [name, downloads]),
    { concurrency: 1 },
  );
  return [...Arr.flatten(bulk), ...single];
});

const hitOf = (found: typeof SearchObject.Type): SearchHit => ({
  name: found.package.name,
  weekly: pipe(
    Option.fromUndefinedOr(found.downloads),
    Option.match({ onNone: () => NO_DOWNLOADS, onSome: (downloads) => downloads.weekly }),
  ),
});

/** @stability unstable */
export const searchNpm = Effect.fn(function* searching(text: string) {
  const query = new URLSearchParams({ text, size: String(SEARCH_SIZE) });
  const found = yield* getJson(`${REGISTRY}-/v1/search?${query.toString()}`);
  const result = yield* Effect.transposeOption(pipe(found, Option.map(decodeSearch)));
  return Option.match(result, {
    onNone: (): readonly SearchHit[] => [],
    onSome: (ok) => pipe(ok.objects, Arr.map(hitOf)),
  });
});

/** @stability unstable */
export const fetchText = Effect.fn(function* fetching(url: string) {
  const response = yield* fetchResponse(url);
  return yield* response.text;
});
