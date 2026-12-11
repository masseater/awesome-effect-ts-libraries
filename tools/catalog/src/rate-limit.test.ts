import { Duration } from "effect";
import { Headers } from "effect/http";
import { describe, expect, it } from "vite-plus/test";

import { retryAfter } from "./rate-limit.ts";

const waitFor = (retryAfterHeader: string): string => {
  const headers = Headers.fromInput({ "retry-after": retryAfterHeader });
  return Duration.format(retryAfter(headers));
};

describe("retryAfter", () => {
  it("waits as many seconds as the response asks", () => {
    expect(waitFor("472")).toBe("7m 52s");
  });

  it("waits at most 15 minutes", () => {
    expect(waitFor("86400")).toBe("15m");
  });

  it("waits a minute when the response names no time", () => {
    expect(Duration.format(retryAfter(Headers.empty))).toBe("1m");
  });
});
