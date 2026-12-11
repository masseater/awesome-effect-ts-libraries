import { describe, expect, it } from "@effect/vitest";
import { Option } from "effect";

import type { PublishedPackage } from "./npm-registry.ts";
import { packageFindings, toolFindings } from "./findings.ts";

/** @hime5 catalog.findings-test.effect-versions */
const effectVersions = ["3.22.6", "4.0.0", "4.1.7", "4.2.1"];

/** @hime5 catalog.findings-test.now */
const now = new Date("2026-12-11T00:00:00Z");

const published = (overrides: Partial<PublishedPackage>): Option.Option<PublishedPackage> =>
  Option.some({
    latest: "1.0.0",
    versions: ["1.0.0"],
    deprecated: Option.none(),
    effectRange: Option.some("^4.0.0"),
    publishedAt: Option.some(new Date("2026-12-01T00:00:00Z")),
    ...overrides,
  });

describe("packageFindings", () => {
  it("finds nothing for a current package", () => {
    expect(packageFindings("ok", "^4.0.0", published({}), effectVersions, now)).toStrictEqual([]);
  });

  it("reports a package missing from npm", () => {
    expect(packageFindings("gone", "^4.0.0", Option.none(), effectVersions, now)).toStrictEqual([
      { severity: "error", entry: "gone", message: "is not on npm" },
    ]);
  });

  it("reports a package that only supports Effect 3", () => {
    const findings = packageFindings("old", "^3.0.0", published({ effectRange: Option.some("^3.0.0") }), effectVersions, now);
    expect(findings.map(({ severity }) => severity)).toStrictEqual(["error"]);
  });

  it("warns about a range pinned below the latest release and a changed range", () => {
    const findings = packageFindings("pinned", "^4.0.0", published({ effectRange: Option.some("~4.1.0") }), effectVersions, now);
    expect(findings.map(({ severity }) => severity)).toStrictEqual(["warning", "warning"]);
  });

  it("reports deprecation and staleness", () => {
    const findings = packageFindings(
      "dead",
      "^4.0.0",
      published({ deprecated: Option.some("use x"), publishedAt: Option.some(new Date("2025-01-01T00:00:00Z")) }),
      effectVersions,
      now,
    );
    expect(findings.map(({ severity }) => severity)).toStrictEqual(["error", "warning"]);
  });
});

describe("toolFindings", () => {
  it("does not ask a tool for an effect range", () => {
    expect(toolFindings("tool", published({ effectRange: Option.none() }), now)).toStrictEqual([]);
  });
});
