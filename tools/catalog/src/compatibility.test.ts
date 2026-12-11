import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";

import { judge, latestEffect4 } from "./compatibility.ts";

/** @hime5 catalog.compatibility-test.versions */
const versions = ["3.22.6", "4.0.0-rc.118", "4.0.0", "4.1.7", "4.2.1", "4.3.0-beta.1"];

describe("judge", () => {
  it("accepts a caret range on the current major", () => {
    expect(judge("^4.0.0", versions)).toStrictEqual(
      Option.some({ effect4: true, acceptsLatest: true }),
    );
  });

  it("marks a range pinned to an older minor", () => {
    expect(judge("~4.1.0", versions)).toStrictEqual(
      Option.some({ effect4: true, acceptsLatest: false }),
    );
  });

  it("rejects a range that only matches Effect 3", () => {
    expect(judge("^3.19.0", versions)).toStrictEqual(
      Option.some({ effect4: false, acceptsLatest: false }),
    );
  });

  it("rejects a range that only matches pre-releases", () => {
    expect(judge("4.0.0-rc.111", versions)).toStrictEqual(
      Option.some({ effect4: false, acceptsLatest: false }),
    );
  });

  it("accepts a pre-release floor that reaches stable releases", () => {
    expect(judge("^4.0.0-beta.80", versions)).toStrictEqual(
      Option.some({ effect4: true, acceptsLatest: true }),
    );
  });

  it("returns none for a range it cannot read", () => {
    expect(judge("workspace:^", versions)).toStrictEqual(Option.none());
  });
});

describe("latestEffect4", () => {
  it("skips pre-releases", () => {
    expect(latestEffect4(versions)).toStrictEqual(Option.some("4.2.1"));
  });
});
