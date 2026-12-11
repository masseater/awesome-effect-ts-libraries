import { Array as Arr, Option } from "effect";
import { describe, expect, it } from "vite-plus/test";

import { guessOf, linkTargets } from "./awesome.ts";
import { MIN_WEEKLY_DOWNLOADS, floorOf, undecidedHits } from "./candidates.ts";

describe("linkTargets", () => {
  it("reads inline links and reference definitions once each", () => {
    const markdown = Arr.join(
      [
        "- [got](https://github.com/sindresorhus/got) - HTTP requests.",
        "- [ky][ky] and [got](https://github.com/sindresorhus/got) again.",
        "",
        "[ky]: https://www.npmjs.com/package/ky",
      ],
      "\n",
    );

    expect(linkTargets(markdown)).toStrictEqual([
      "https://github.com/sindresorhus/got",
      "https://www.npmjs.com/package/ky",
    ]);
  });
});

describe("guessOf", () => {
  it("guesses the package name of a GitHub repository and the repository it must point to", () => {
    expect(guessOf("https://github.com/Effect-TS/Effect-Kafka/tree/main")).toStrictEqual(
      Option.some({
        names: ["effect-kafka", "@effect-ts/effect-kafka"],
        repository: Option.some("github.com/effect-ts/effect-kafka"),
      }),
    );
  });

  it("reads a scoped name from an npm link", () => {
    expect(guessOf("https://www.npmjs.com/package/@effect/vitest")).toStrictEqual(
      Option.some({ names: ["@effect/vitest"], repository: Option.none() }),
    );
  });

  it("skips links that name no package", () => {
    expect(guessOf("https://github.com/sindresorhus")).toStrictEqual(Option.none());
    expect(guessOf("https://effect.website/blog")).toStrictEqual(Option.none());
    expect(guessOf("not a url")).toStrictEqual(Option.none());
  });
});

/** @hime5 catalog.candidates-test.minimum */
const MINIMUM = MIN_WEEKLY_DOWNLOADS;

/** @hime5 catalog.candidates-test.popular */
const POPULAR = MINIMUM + MINIMUM;

/** @hime5 catalog.candidates-test.unpopular */
const UNPOPULAR = MINIMUM - MINIMUM;

describe("floorOf", () => {
  it("asks for as many downloads as the least used library of the row, and never fewer than the minimum", () => {
    expect(floorOf([POPULAR + MINIMUM, POPULAR])).toBe(POPULAR);
    expect(floorOf([POPULAR, UNPOPULAR])).toBe(MINIMUM);
    expect(floorOf([])).toBe(MINIMUM);
  });
});

describe("undecidedHits", () => {
  it("keeps popular libraries that neither the list nor the row's unrelated names", () => {
    const hits = [
      { name: "neverthrow", weekly: POPULAR },
      { name: "better-result", weekly: POPULAR },
      { name: "graceful-fs", weekly: POPULAR },
      { name: "@types/neverthrow", weekly: POPULAR },
      { name: "tiny-result", weekly: UNPOPULAR },
    ];

    expect(
      undecidedHits({
        known: new Set(["neverthrow"]),
        unrelated: ["graceful-fs"],
        floor: MINIMUM,
        hits,
      }),
    ).toStrictEqual([{ name: "better-result", weekly: POPULAR }]);
  });
});
