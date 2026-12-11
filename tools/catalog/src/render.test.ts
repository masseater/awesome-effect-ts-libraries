import { String as Str } from "effect";
import { describe, expect, it } from "vite-plus/test";

import type { Catalog, Category } from "./catalog.ts";
import {
  anchorOf,
  pageOf,
  renderDoc,
  renderCapabilitiesDoc,
  renderCapabilitiesReference,
  renderReadme,
  renderReference,
  renderReplacementsDoc,
  renderReplacementsReference,
  renderShowcaseDoc,
  renderSkill,
} from "./render.ts";
import type { Tags } from "./tags.ts";

/** @hime5 catalog.render-test.no-tags */
const noTags: Tags = {};

/** @hime5 catalog.render-test.tags */
const tags: Tags = { "@effect/platform-node": ["pre-release", "behind-effect"] };

/** @hime5 catalog.render-test.category */
const category: Category = {
  title: "Calling HTTP, GraphQL and RPC",
  need: "Call services.",
  entries: [
    {
      kind: "module",
      path: "effect/http",
      modules: ["HttpClient"],
      summary: "A client.",
      pick: "Use it.",
    },
    {
      kind: "package",
      name: "@effect/platform-node",
      summary: "Node.",
      pick: "Use on Node.",
    },
  ],
};

/** @hime5 catalog.render-test.catalog */
const catalog: Catalog = {
  categories: [category],
  replacements: [
    {
      need: "HTTP clients",
      instead: ["axios"],
      use: ["effect/http/HttpClient", "@effect/platform-node"],
      fit: "native",
      pick: "Use HttpClient.",
      search: "",
    },
    {
      need: "Payments",
      instead: ["stripe"],
      use: [],
      fit: "none",
      pick: "Keep it.",
      search: "payments",
    },
    {
      need: "Fetch",
      instead: ["axios"],
      use: ["effect/http/HttpClient"],
      fit: "native",
      pick: "Use HttpClient.",
      search: "",
    },
  ],
  capabilities: [
    {
      need: "Cancel a request",
      partly: ["HTTP clients", "Fetch"],
      use: ["effect/http/HttpClient", "@effect/platform-node"],
      pick: "Interrupt its fiber.",
    },
    {
      need: "Retry",
      partly: [],
      use: ["effect/http/HttpClient"],
      pick: "Use a Schedule.",
    },
  ],
  showcase: [{ name: "Yielded", url: "https://yielded.dev", summary: "Libraries." }],
  declined: {},
};

describe("anchorOf", () => {
  it("follows GitHub's heading anchors", () => {
    expect(anchorOf("Calling HTTP, GraphQL and RPC")).toBe("calling-http-graphql-and-rpc");
  });
});

describe("renderDoc", () => {
  it("links modules to their source and packages to npm", () => {
    const page = renderDoc(category, noTags);

    expect(Str.startsWith("# Calling HTTP, GraphQL and RPC\n")(page)).toBe(true);
    expect(page).toContain(
      "[`HttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClient.ts)",
    );
    expect(page).toContain(
      "[`@effect/platform-node`](https://www.npmjs.com/package/@effect/platform-node)",
    );
  });
});

describe("renderReadme", () => {
  it("links each use case to its page in docs", () => {
    expect(renderReadme(catalog)).toContain(
      "- [Calling HTTP, GraphQL and RPC](docs/calling-http-graphql-and-rpc.md)",
    );
  });
});

describe("renderReference", () => {
  it("writes a description and one unlinked line per entry", () => {
    const page = renderReference(category, noTags);

    expect(
      Str.startsWith(
        "---\ndescription: Read when the task is calling HTTP, GraphQL and RPC.\n---\n",
      )(page),
    ).toBe(true);
    expect(page).toContain("- `effect/http`: HttpClient. A client. Use it.");
  });
});

describe("renderSkill", () => {
  it("writes the skill front matter and one link per use case", () => {
    const skill = renderSkill(catalog);

    expect(Str.startsWith("---\nname: pick-effect-library\n")(skill)).toBe(true);
    expect(skill).toContain(
      `- [Calling HTTP, GraphQL and RPC](references/${pageOf(category)}): Call services.`,
    );
  });
});

describe("renderReplacementsDoc", () => {
  it("writes an aligned table with modules linked to source and packages to npm", () => {
    const page = renderReplacementsDoc(catalog, noTags);

    expect(page).toContain("| Need         | Instead of ");
    expect(page).toContain("| ------------ | ------------------------------------------------ |");
    expect(page).toContain(
      "| HTTP clients | [`axios`](https://www.npmjs.com/package/axios)   | [`effect/http/HttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClient.ts), [`@effect/platform-node`](https://www.npmjs.com/package/@effect/platform-node) | Native | Use HttpClient. |",
    );
  });
});

describe("renderReplacementsReference", () => {
  it("says when nothing in Effect replaces a library", () => {
    const page = renderReplacementsReference(catalog, noTags);

    expect(page).toContain(
      "- HTTP clients (Native): instead of `axios`, use `effect/http/HttpClient`, `@effect/platform-node`. Use HttpClient.",
    );
    expect(page).toContain("- Payments (None): nothing in Effect replaces `stripe`. Keep it.");
  });
});

describe("renderCapabilitiesDoc", () => {
  it("writes a table that links what to use", () => {
    const page = renderCapabilitiesDoc(catalog, noTags);

    expect(Str.startsWith("# What Effect makes possible\n")(page)).toBe(true);
    expect(page).toContain(
      "| Cancel a request | [`axios`](https://www.npmjs.com/package/axios) | [`effect/http/HttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClient.ts), [`@effect/platform-node`](https://www.npmjs.com/package/@effect/platform-node) | Interrupt its fiber. |",
    );
  });
});

describe("renderCapabilitiesReference", () => {
  it("writes one unlinked line per capability", () => {
    expect(renderCapabilitiesReference(catalog, noTags)).toContain(
      "- Cancel a request: use `effect/http/HttpClient`, `@effect/platform-node`. Part of it is done by `axios`. Interrupt its fiber.",
    );
    expect(renderCapabilitiesReference(catalog, noTags)).toContain(
      "- Retry: use `effect/http/HttpClient`. Use a Schedule.",
    );
  });
});

describe("renderShowcaseDoc", () => {
  it("links each project", () => {
    expect(renderShowcaseDoc(catalog)).toContain("- [Yielded](https://yielded.dev) - Libraries.");
  });
});

describe("renderSkill and renderReadme", () => {
  it("point to the capabilities page", () => {
    expect(renderSkill(catalog)).toContain("(references/what-effect-makes-possible.md)");
    expect(renderReadme(catalog)).toContain("(docs/what-effect-makes-possible.md)");
    expect(renderReadme(catalog)).toContain("(docs/built-with-effect.md)");
  });
});

describe("tags", () => {
  it("mark a tagged package on its page and explain the marks once", () => {
    const page = renderDoc(category, tags);

    expect(page).toContain(
      "- [`@effect/platform-node`](https://www.npmjs.com/package/@effect/platform-node) (pre-release, behind effect) - Node. Use on Node.",
    );
    expect(page).toContain("A package marked pre-release");
    expect(renderDoc(category, noTags)).not.toContain("A package marked pre-release");
  });

  it("mark a tagged package wherever a replacement or capability uses it", () => {
    expect(renderReplacementsReference(catalog, tags)).toContain(
      "use `effect/http/HttpClient`, `@effect/platform-node` (pre-release, behind effect).",
    );
    expect(renderCapabilitiesDoc(catalog, tags)).toContain(
      "[`@effect/platform-node`](https://www.npmjs.com/package/@effect/platform-node) (pre-release, behind effect)",
    );
    expect(renderReference(category, tags)).toContain(
      "- `@effect/platform-node` (pre-release, behind effect): Node. Use on Node.",
    );
  });
});
