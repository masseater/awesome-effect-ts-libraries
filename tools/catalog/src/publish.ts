import { Config, Effect, Redacted, Schema, String as Str, pipe } from "effect";
import { Base64 } from "effect/encoding";
import { HttpClient, HttpClientRequest, HttpClientResponse } from "effect/http";
import { ChildProcess, ChildProcessSpawner } from "effect/process";

import { CatalogFailed } from "./check.ts";
import { appendSummary, readRunReport } from "./run-report.ts";

/** @hime5 catalog.publish.longest-body */
const LONGEST_BODY = 60_000;

/** @hime5 catalog.publish.unfinished */
const UNFINISHED =
  "Claude stopped before writing its report, so these are the commits it made before the step timed out. The job log has the rest.";

/** @hime5 catalog.publish.success */
const SUCCESS = 0;

/** @hime5 catalog.publish.base-branch */
const BASE_BRANCH = "main";

/** @hime5 catalog.publish.created-pull */
const CreatedPull = Schema.Struct({ html_url: Schema.String });

/** @hime5 catalog.publish.target */
export type Target = Readonly<{ repository: string; runId: string }>;

export const branchOf = ({ runId }: Target): string => `refresh/${runId}`;

/** @hime5 catalog.publish.start */
const START = 0;

export const bodyOf = (report: string): string => {
  if (report.length <= LONGEST_BODY) {
    return report;
  }
  const kept = pipe(report, Str.slice(START, LONGEST_BODY));
  return `${kept}\n\nThe report is cut here. The job summary has all of it.`;
};

const exitedWell = (code: number): Effect.Effect<void, CatalogFailed> => {
  if (code === SUCCESS) {
    return Effect.void;
  }
  return Effect.fail(CatalogFailed.make({ message: `git push exited with ${code}` }));
};

const gitText = Effect.fn("gitText")(function* running(args: readonly string[]) {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const text = yield* spawner.string(ChildProcess.make("git", args));
  return Str.trim(text);
});

const authHeader = (token: Redacted.Redacted): string =>
  `AUTHORIZATION: basic ${Base64.encode(`x-access-token:${Redacted.value(token)}`)}`;

const push = Effect.fn("push")(function* pushing(target: Target, token: Redacted.Redacted) {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const code = yield* spawner.exitCode(
    ChildProcess.make(
      "git",
      [
        "-c",
        `http.https://github.com/.extraheader=${authHeader(token)}`,
        "push",
        `https://github.com/${target.repository}.git`,
        `HEAD:refs/heads/${branchOf(target)}`,
      ],
      { stdout: "inherit", stderr: "inherit" },
    ),
  );
  return yield* exitedWell(code);
});

const openPull = Effect.fn("openPull")(function* opening(
  target: Target,
  token: Redacted.Redacted,
  title: string,
) {
  const client = yield* HttpClient.HttpClient;
  const report = yield* Effect.orElseSucceed(readRunReport, () => UNFINISHED);
  const request = yield* pipe(
    HttpClientRequest.post(`https://api.github.com/repos/${target.repository}/pulls`),
    HttpClientRequest.bearerToken(token),
    HttpClientRequest.acceptJson,
    HttpClientRequest.bodyJson({
      title,
      head: branchOf(target),
      base: BASE_BRANCH,
      body: bodyOf(report),
    }),
  );
  const response = yield* client
    .execute(request)
    .pipe(Effect.flatMap(HttpClientResponse.filterStatusOk));
  const created = yield* response.json.pipe(
    Effect.flatMap(Schema.decodeUnknownEffect(CreatedPull)),
  );
  return created.html_url;
});

/**
 * @hime5 catalog.publish.publish-run
 * @stability unstable
 */
export const publishRun = Effect.gen(function* publishing() {
  const base = yield* Config.String("GITHUB_SHA");
  const target: Target = {
    repository: yield* Config.String("GITHUB_REPOSITORY"),
    runId: yield* Config.String("GITHUB_RUN_ID"),
  };
  const token = yield* Config.Redacted("GITHUB_APP_TOKEN");
  const count = yield* gitText(["rev-list", "--count", `${base}..HEAD`]);
  if (Number(count) === START) {
    return yield* appendSummary("\nNothing was committed, so no pull request was opened.\n");
  }
  yield* push(target, token);
  const title = yield* gitText(["log", "-1", "--format=%s"]);
  const url = yield* openPull(target, token, title);
  return yield* appendSummary(`\nPull request: ${url}\n`);
});
