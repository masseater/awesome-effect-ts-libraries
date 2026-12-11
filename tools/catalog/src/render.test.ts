import { describe, expect, it } from "@effect/vitest";

import type { Catalog } from "./catalog.ts";
import { anchorOf, renderReadme, renderSkill } from "./render.ts";

/** @hime5 catalog.render-test.catalog */
const catalog: Catalog = {
  categories: [
    {
      title: "Calling HTTP, GraphQL and RPC",
      need: "Call services.",
      entries: [
        { kind: "module", path: "effect/http", modules: ["HttpClient"], summary: "A client.", pick: "Use it." },
        { kind: "package", name: "@effect/platform-node", effectRange: "^4.2.1", summary: "Node.", pick: "Use on Node." },
      ],
    },
  ],
};

describe("anchorOf", () => {
  it("follows GitHub's heading anchors", () => {
    expect(anchorOf("Calling HTTP, GraphQL and RPC")).toBe("calling-http-graphql-and-rpc");
  });
});

describe("renderReadme", () => {
  it("links modules to their source and packages to npm", () => {
    const readme = renderReadme(catalog);
    expect(readme).toContain("[`HttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClient.ts)");
    expect(readme).toContain("[`@effect/platform-node`](https://www.npmjs.com/package/@effect/platform-node)");
    expect(readme).toContain("- [Calling HTTP, GraphQL and RPC](#calling-http-graphql-and-rpc)");
  });
});

describe("renderSkill", () => {
  it("writes the skill front matter and one line per entry", () => {
    const skill = renderSkill(catalog);
    expect(skill.startsWith("---\nname: effect-libraries\n")).toBe(true);
    expect(skill).toContain("- `effect/http`: HttpClient. A client. Use it.");
  });
});
