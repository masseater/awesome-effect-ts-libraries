import {
  Array as Arr,
  Effect,
  Match,
  Option,
  Predicate,
  Record,
  Schedule,
  Schema,
  String as Str,
  pipe,
} from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";

/** @hime5 catalog.npm-search.registry */
const REGISTRY = "https://registry.npmjs.org/";

/** @hime5 catalog.npm-search.downloads */
const DOWNLOADS = "https://api.npmjs.org/downloads/point/last-week/";

/** @hime5 catalog.npm-search.search-size */
export const SEARCH_SIZE = 10;

/** @hime5 catalog.npm-search.not-found-status */
const NOT_FOUND = 404;

/** @hime5 catalog.npm-search.retries */
const RETRIES = 6;

/** @hime5 catalog.npm-search.first-delay */
const FIRST_DELAY = "2 seconds";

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

export const retried = <Value, Failure, Services>(
  effect: Effect.Effect<Value, Failure, Services>,
): Effect.Effect<Value, Failure, Services> =>
  Effect.retry(effect, { schedule: Schedule.exponential(FIRST_DELAY), times: RETRIES });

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

const getJson = Effect.fn("getJson")(function* getting(url: string) {
  const client = yield* HttpClient.HttpClient;
  const response = yield* client.get(url);
  if (response.status === NOT_FOUND) {
    return Option.none<unknown>();
  }
  const ok = yield* HttpClientResponse.filterStatusOk(response);
  const json = yield* ok.json;
  return Option.some(json);
});

/** @stability unstable */
export const fetchLatest = Effect.fn("fetchLatest")(function* fetching(name: string) {
  const found = yield* retried(getJson(`${REGISTRY}${name}/latest`));
  const manifest = yield* Effect.transposeOption(pipe(found, Option.map(decodeLatest)));
  return pipe(manifest, Option.map(latestOf));
});

const fetchOneWeekly = Effect.fn("fetchOneWeekly")(function* fetching(name: string) {
  const found = yield* retried(getJson(`${DOWNLOADS}${name}`));
  const weekly = yield* Effect.transposeOption(pipe(found, Option.map(decodeWeekly)));
  return Option.match(weekly, {
    onNone: () => NO_DOWNLOADS,
    onSome: (downloads) => downloads.downloads,
  });
});

/** @hime5 catalog.npm-search.weekly-pair */
export type WeeklyPair = readonly [string, number];

const fetchBulkWeekly = Effect.fn("fetchBulkWeekly")(function* fetching(names: readonly string[]) {
  const joined = pipe(names, Arr.join(","));
  const found = yield* retried(getJson(`${DOWNLOADS}${joined}`));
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
export const fetchWeekly = Effect.fn("fetchWeekly")(function* fetching(names: readonly string[]) {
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
export const searchNpm = Effect.fn("searchNpm")(function* searching(text: string) {
  const query = new URLSearchParams({ text, size: String(SEARCH_SIZE) });
  const found = yield* retried(getJson(`${REGISTRY}-/v1/search?${query.toString()}`));
  const result = yield* Effect.transposeOption(pipe(found, Option.map(decodeSearch)));
  return Option.match(result, {
    onNone: (): readonly SearchHit[] => [],
    onSome: (ok) => pipe(ok.objects, Arr.map(hitOf)),
  });
});

/** @stability unstable */
export const fetchText = Effect.fn("fetchText")(function* fetching(url: string) {
  const client = yield* HttpClient.HttpClient;
  const response = yield* retried(
    client.get(url).pipe(Effect.flatMap(HttpClientResponse.filterStatusOk)),
  );
  return yield* response.text;
});
