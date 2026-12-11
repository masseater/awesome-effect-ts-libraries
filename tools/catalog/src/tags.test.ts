import { DateTime, Option } from "effect";
import { describe, expect, it } from "vite-plus/test";

import type { PublishedPackage } from "./npm-registry.ts";
import { formatTags, tagsOf } from "./tags.ts";

/** @hime5 catalog.tags-test.effect-versions */
const effectVersions = ["3.22.6", "4.0.0", "4.1.7", "4.2.0-beta.1", "4.2.1"];

const published = (latest: string, range: string): PublishedPackage => ({
  latest,
  versions: [latest],
  deprecated: Option.none(),
  effectRange: Option.some(range),
  publishedAt: Option.some(DateTime.makeUnsafe("2026-12-01T00:00:00Z")),
  dependencies: [],
});

describe("tagsOf", () => {
  it("tags nothing on a stable release that accepts the latest effect", () => {
    expect(tagsOf(published("1.2.0", "^4.0.0"), effectVersions)).toStrictEqual([]);
  });

  it("tags a pre-release as the latest version", () => {
    expect(tagsOf(published("0.1.0-beta.3", "^4.0.0"), effectVersions)).toStrictEqual([
      "pre-release",
    ]);
  });

  it("tags a range that leaves out the latest stable effect", () => {
    expect(tagsOf(published("1.0.0-rc.23", "~4.1.7"), effectVersions)).toStrictEqual([
      "pre-release",
      "behind-effect",
    ]);
  });

  it("does not tag a package without an effect range as behind", () => {
    expect(
      tagsOf({ ...published("1.0.0", "^4.0.0"), effectRange: Option.none() }, effectVersions),
    ).toStrictEqual([]);
  });
});

describe("formatTags", () => {
  it("writes one sorted line per package as the formatter would", () => {
    expect(
      formatTags({ "z-pkg": ["pre-release"], "a-pkg": ["pre-release", "behind-effect"] }),
    ).toBe('{\n  "a-pkg": ["pre-release", "behind-effect"],\n  "z-pkg": ["pre-release"]\n}\n');
  });

  it("writes an empty object when nothing is tagged", () => {
    expect(formatTags({})).toBe("{}\n");
  });
});
