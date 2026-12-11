import { String as Str } from "effect";
import { describe, expect, it } from "vite-plus/test";

import type { Catalog, Category } from "./catalog.ts";
import {
  anchorOf,
  pageOf,
  renderDoc,
  renderReadme,
  renderReference,
  renderSkill,
} from "./render.ts";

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
      effectRange: "^4.2.1",
      summary: "Node.",
      pick: "Use on Node.",
    },
  ],
};

/** @hime5 catalog.render-test.catalog */
const catalog: Catalog = { categories: [category] };

describe("anchorOf", () => {
  it("follows GitHub's heading anchors", () => {
    expect(anchorOf("Calling HTTP, GraphQL and RPC")).toBe("calling-http-graphql-and-rpc");
  });
});

describe("renderDoc", () => {
  it("links modules to their source and packages to npm", () => {
    const page = renderDoc(category);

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
    const page = renderReference(category);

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
