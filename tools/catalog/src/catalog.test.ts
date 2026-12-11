import { describe, expect, it } from "vite-plus/test";

import type { Catalog } from "./catalog.ts";
import { replacementProblems } from "./catalog.ts";

/** @hime5 catalog.catalog-test.catalog */
const catalog: Catalog = {
  categories: [
    {
      title: "Calling HTTP",
      need: "Call services.",
      entries: [
        {
          kind: "module",
          path: "effect/http",
          modules: ["HttpClient"],
          summary: "A client.",
          pick: "Use it.",
        },
      ],
    },
  ],
  replacements: [
    {
      need: "HTTP clients",
      instead: ["axios"],
      use: ["effect/http/HttpClient"],
      fit: "native",
      pick: "Use it.",
    },
  ],
};

describe("replacementProblems", () => {
  it("accepts replacements that name listed entries", () => {
    expect(replacementProblems(catalog)).toStrictEqual([]);
  });

  it("reports a replacement that no entry lists and a fit that contradicts the list", () => {
    const broken: Catalog = {
      ...catalog,
      replacements: [
        { need: "Clients", instead: ["got"], use: ["effect/http/Missing"], fit: "none", pick: "" },
      ],
    };

    expect(replacementProblems(broken)).toStrictEqual([
      '"Clients" must list replacements unless its fit is none, and none otherwise',
      '"Clients" uses effect/http/Missing, which no entry lists',
    ]);
  });
});
