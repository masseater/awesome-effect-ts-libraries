import {
  Array as Arr,
  Config,
  Console,
  Effect,
  FileSystem,
  Schema,
  String as Str,
  pipe,
} from "effect";

import { CatalogFailed } from "./check.ts";

/** @hime5 catalog.run-report.headings */
export const REPORT_HEADINGS = [
  "## Commits",
  "## Check of the list",
  "## Candidates",
  "## Effect ecosystem",
  "## State of JS",
  "## Capabilities",
  "## Showcase",
];

/** @hime5 catalog.run-report.json-text */
const JsonText = Schema.Unknown.pipe(Schema.fromJsonString);

/** @hime5 catalog.run-report.denial */
const Denial = Schema.Struct({ tool_name: Schema.String, tool_input: Schema.Unknown });

/** @hime5 catalog.run-report.result-message */
const ResultMessage = Schema.Struct({
  type: Schema.Literal("result"),
  result: Schema.optional(Schema.String),
  permission_denials: Denial.pipe(Schema.Array, Schema.optional),
});

type ResultMessageType = typeof ResultMessage.Type;

/** @hime5 catalog.run-report.execution */
const Execution = Schema.Unknown.pipe(Schema.Array, Schema.fromJsonString);

/** @hime5 catalog.run-report.is-result */
const isResult = Schema.is(ResultMessage);

/** @hime5 catalog.run-report.encode-json */
const encodeJson = Schema.encodeEffect(JsonText);

export const missingHeadings = (report: string): readonly string[] => {
  const lines = new Set(pipe(report, Str.split("\n")));
  return pipe(
    REPORT_HEADINGS,
    Arr.filter((heading) => !lines.has(heading)),
  );
};

const reportOf = (results: readonly ResultMessageType[]): string =>
  pipe(
    results,
    Arr.map((message) => message.result ?? ""),
    Arr.join("\n"),
  );

const denialLines = Effect.fn("denialLines")(function* listing(
  results: readonly ResultMessageType[],
) {
  const denials = pipe(
    results,
    Arr.flatMap((message) => message.permission_denials ?? []),
  );
  return yield* Effect.forEach(
    denials,
    (denial) =>
      Effect.map(encodeJson(denial.tool_input), (input) => `- ${denial.tool_name}: ${input}`),
    { concurrency: 1 },
  );
});

const failOnMissing = (report: string): Effect.Effect<void, CatalogFailed> =>
  Arr.match(missingHeadings(report), {
    onEmpty: () => Effect.void,
    onNonEmpty: (missing) =>
      Effect.fail(
        CatalogFailed.make({ message: `the report has no ${Arr.join(missing, ", ")} section` }),
      ),
  });

/** @hime5 catalog.run-report.read-results */
const readResults = Effect.gen(function* reading() {
  const fs = yield* FileSystem.FileSystem;
  const executionFile = yield* Config.String("EXECUTION_FILE");
  const messages = yield* Effect.flatMap(
    fs.readFileString(executionFile),
    Schema.decodeEffect(Execution),
  );
  return pipe(messages, Arr.filter(isResult));
});

/**
 * @hime5 catalog.run-report.read-run-report
 * @stability unstable
 */
export const readRunReport = readResults.pipe(Effect.map(reportOf));

/**
 * @hime5 catalog.run-report.append-summary
 * @stability unstable
 */
export const appendSummary = Effect.fn("appendSummary")(function* appending(text: string) {
  const fs = yield* FileSystem.FileSystem;
  const summaryFile = yield* Config.String("GITHUB_STEP_SUMMARY");
  yield* Console.log(text);
  yield* fs.writeFileString(summaryFile, text, { flag: "a" });
});

/**
 * @hime5 catalog.run-report.write-run-report
 * @stability unstable
 */
export const writeRunReport = Effect.gen(function* writing() {
  const results = yield* readResults;
  const denials = yield* denialLines(results);
  const text = pipe([reportOf(results), "", "Denied:", ...denials, ""], Arr.join("\n"));
  yield* appendSummary(text);
  yield* failOnMissing(reportOf(results));
});
