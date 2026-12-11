import { String as Str, pipe } from "effect";
import { describe, expect, it } from "vite-plus/test";

import { bodyOf, branchOf } from "./publish.ts";

/** @hime5 catalog.publish-test.longest-pull-body */
const LONGEST_PULL_BODY = 65_536;

describe("bodyOf", () => {
  it("keeps a report that fits in a pull request", () => {
    expect(bodyOf("## Commits\nNone.")).toBe("## Commits\nNone.");
  });

  it("cuts a report too long for a pull request and says so", () => {
    const body = bodyOf(pipe("x", Str.repeat(LONGEST_PULL_BODY)));

    expect(body.length).toBeLessThan(LONGEST_PULL_BODY);
    expect(pipe(body, Str.endsWith("The job summary has all of it."))).toBe(true);
  });
});

describe("branchOf", () => {
  it("names the branch after the run", () => {
    expect(branchOf({ repository: "owner/repo", runId: "42" })).toBe("refresh/42");
  });
});
