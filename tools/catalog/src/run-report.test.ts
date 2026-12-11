import { Array as Arr, pipe } from "effect";
import { describe, expect, it } from "vite-plus/test";

import { REPORT_HEADINGS, missingHeadings } from "./run-report.ts";

describe("missingHeadings", () => {
  it("accepts a report with every section", () => {
    const report = Arr.join(REPORT_HEADINGS, "\n\nNothing new.\n");

    expect(missingHeadings(report)).toStrictEqual([]);
  });

  it("names the sections a report leaves out, without counting a heading inside a line", () => {
    const report = Arr.join(["## Pull request", "None.", "Skipped ## Candidates."], "\n");

    expect(missingHeadings(report)).toStrictEqual(
      pipe(
        REPORT_HEADINGS,
        Arr.filter((heading) => heading !== "## Pull request"),
      ),
    );
  });
});
