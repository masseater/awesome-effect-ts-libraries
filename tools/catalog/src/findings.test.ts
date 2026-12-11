import { DateTime, Option, pipe, Array as Arr } from "effect";
import { describe, expect, it } from "vite-plus/test";

import type { PackageCheck } from "./findings.ts";
import { packageFindings, toolFindings } from "./findings.ts";
import type { PublishedPackage } from "./npm-registry.ts";

/** @hime5 catalog.findings-test.effect-versions */
const effectVersions = ["3.22.6", "4.0.0", "4.1.7", "4.2.1"];

/** @hime5 catalog.findings-test.now */
const now = DateTime.makeUnsafe("2026-12-11T00:00:00Z");

/** @hime5 catalog.findings-test.recent */
const recent = DateTime.makeUnsafe("2026-12-01T00:00:00Z");

/** @hime5 catalog.findings-test.long-ago */
const longAgo = DateTime.makeUnsafe("2025-01-01T00:00:00Z");

const published = (overrides: Partial<PublishedPackage>): Option.Option<PublishedPackage> =>
  Option.some({
    latest: "1.0.0",
    versions: ["1.0.0"],
    deprecated: Option.none(),
    effectRange: Option.some("^4.0.0"),
    publishedAt: Option.some(recent),
    ...overrides,
  });

const checkOf = (overrides: Partial<PackageCheck>): PackageCheck => ({
  name: "pkg",
  recorded: "^4.0.0",
  published: published({}),
  effectVersions,
  now,
  ...overrides,
});

const severities = (check: PackageCheck): readonly string[] =>
  pipe(
    packageFindings(check),
    Arr.map(({ severity }) => severity),
  );

describe("packageFindings", () => {
  it("finds nothing for a current package", () => {
    expect(packageFindings(checkOf({}))).toStrictEqual([]);
  });

  it("reports a package missing from npm", () => {
    const check = checkOf({ name: "gone", published: Option.none() });

    expect(packageFindings(check)).toStrictEqual([
      { severity: "error", entry: "gone", message: "is not on npm" },
    ]);
  });

  it("reports a package that only supports Effect 3", () => {
    const check = checkOf({
      recorded: "^3.0.0",
      published: published({ effectRange: Option.some("^3.0.0") }),
    });

    expect(severities(check)).toStrictEqual(["error"]);
  });

  it("warns about a range pinned below the latest release and a changed range", () => {
    const check = checkOf({ published: published({ effectRange: Option.some("~4.1.0") }) });

    expect(severities(check)).toStrictEqual(["warning", "warning"]);
  });

  it("reports deprecation and staleness", () => {
    const check = checkOf({
      published: published({ deprecated: Option.some("use x"), publishedAt: Option.some(longAgo) }),
    });

    expect(severities(check)).toStrictEqual(["error", "warning"]);
  });
});

describe("toolFindings", () => {
  it("does not ask a tool for an effect range", () => {
    const check = { name: "tool", published: published({ effectRange: Option.none() }), now };

    expect(toolFindings(check)).toStrictEqual([]);
  });
});
