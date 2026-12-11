import { Duration, Effect, Option, Schedule, pipe } from "effect";
import { Headers, HttpClient, HttpClientResponse } from "effect/http";

/** @hime5 catalog.rate-limit.not-found-status */
export const NOT_FOUND = 404;

/** @hime5 catalog.rate-limit.too-many-status */
const TOO_MANY = 429;

/** @hime5 catalog.rate-limit.retries */
const RETRIES = 8;

/** @hime5 catalog.rate-limit.first-delay */
const FIRST_DELAY = "2 seconds";

/** @hime5 catalog.rate-limit.unstated-wait */
const UNSTATED_WAIT = Duration.fromInputUnsafe("1 minute");

/** @hime5 catalog.rate-limit.longest-wait */
const LONGEST_WAIT = Duration.fromInputUnsafe("15 minutes");

/** @stability unstable */
export const retryAfter = (headers: Headers.Headers): Duration.Duration =>
  pipe(
    Headers.get(headers, "retry-after"),
    Option.map(Number),
    Option.filter(Number.isFinite),
    Option.map((seconds) => Duration.min(Duration.seconds(seconds), LONGEST_WAIT)),
    Option.getOrElse(() => UNSTATED_WAIT),
  );

const settled = (
  response: HttpClientResponse.HttpClientResponse,
): ReturnType<typeof HttpClientResponse.filterStatusOk> => {
  if (response.status === NOT_FOUND) {
    return Effect.succeed(response);
  }
  if (response.status === TOO_MANY) {
    const wait = retryAfter(response.headers);
    return pipe(
      Effect.logWarning(`${response.request.url} answered 429, waiting ${Duration.format(wait)}`),
      Effect.andThen(Effect.sleep(wait)),
      Effect.andThen(HttpClientResponse.filterStatusOk(response)),
    );
  }
  return HttpClientResponse.filterStatusOk(response);
};

/**
 * @hime5 catalog.rate-limit.fetch-response
 * @stability unstable
 */
export const fetchResponse = Effect.fn("fetchResponse")(function* fetching(url: string) {
  const client = yield* HttpClient.HttpClient;
  return yield* client
    .get(url)
    .pipe(
      Effect.flatMap(settled),
      Effect.retry({ schedule: Schedule.exponential(FIRST_DELAY), times: RETRIES }),
    );
});
