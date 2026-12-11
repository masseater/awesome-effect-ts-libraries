import { describe, expect, it } from "vite-plus/test";

import type { Catalog, Category } from "./catalog.ts";
import { catalogProblems } from "./catalog.ts";

/** @hime5 catalog.catalog-test.category */
const category: Category = {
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
};

/** @hime5 catalog.catalog-test.catalog */
const catalog: Catalog = {
  categories: [category],
  replacements: [
    {
      need: "HTTP clients",
      instead: ["axios"],
      use: ["effect/http/HttpClient"],
      fit: "native",
      pick: "Use it.",
      search: "http client",
    },
  ],
  capabilities: [
    {
      need: "Cancel requests",
      partly: [],
      use: ["effect/http/HttpClient"],
      pick: "Interrupt it.",
    },
  ],
  showcase: [],
  declined: {},
};

describe("catalogProblems", () => {
  it("accepts replacements that name listed entries", () => {
    expect(catalogProblems(catalog)).toStrictEqual([]);
  });

  it("reports a replacement that no entry lists and a fit that contradicts the list", () => {
    const broken: Catalog = {
      ...catalog,
      replacements: [
        {
          need: "Clients",
          instead: ["got"],
          use: ["effect/http/Missing"],
          fit: "none",
          pick: "",
          search: "http client",
        },
      ],
    };

    expect(catalogProblems(broken)).toStrictEqual([
      '"Clients" must list replacements unless its fit is none, and none otherwise',
      '"Clients" uses effect/http/Missing, which no entry lists',
    ]);
  });
});

describe("catalogProblems on capabilities and order", () => {
  it("reports a capability that names nothing or something unlisted", () => {
    const broken: Catalog = {
      ...catalog,
      capabilities: [
        { need: "Nothing", partly: [], use: [], pick: "" },
        { need: "Missing", partly: ["got"], use: ["effect/Missing"], pick: "" },
        { need: "Compared", partly: ["HTTP clients"], use: ["effect/http/HttpClient"], pick: "" },
      ],
    };

    expect(catalogProblems(broken)).toStrictEqual([
      '"Nothing" must name what to use',
      '"Missing" uses effect/Missing, which no entry lists',
      '"Missing" names got, which no replacement is called',
    ]);
  });

  it("reports entries and uses that put community or official packages before modules", () => {
    const broken: Catalog = {
      ...catalog,
      categories: [
        {
          ...category,
          entries: [
            { kind: "package", name: "@effect/vitest", summary: "", pick: "" },
            ...category.entries,
          ],
        },
      ],
      replacements: [
        {
          need: "Tests",
          instead: ["jest"],
          use: ["@effect/vitest", "effect/http/HttpClient"],
          fit: "wrapper",
          pick: "",
          search: "http client",
        },
      ],
    };
    const message =
      "must list effect modules first, then @effect/* packages, then community packages";

    expect(catalogProblems(broken)).toStrictEqual([
      `"Calling HTTP" ${message}`,
      `"Tests" ${message}`,
    ]);
  });
});

describe("catalogProblems on replacement names", () => {
  it("reports replacements that share a name", () => {
    const broken: Catalog = {
      ...catalog,
      replacements: [...catalog.replacements, ...catalog.replacements],
    };

    expect(catalogProblems(broken)).toStrictEqual([
      'more than one replacement is called "HTTP clients"',
    ]);
  });
});

describe("catalogProblems on npm searches and declined libraries", () => {
  it("reports a replacement without a search and a declined library that the list names", () => {
    const broken: Catalog = {
      ...catalog,
      replacements: [
        {
          need: "HTTP clients",
          instead: ["axios"],
          use: ["effect/http/HttpClient"],
          fit: "native",
          pick: "Use it.",
          search: " ",
        },
      ],
      declined: { axios: "Not a library." },
    };

    expect(catalogProblems(broken)).toStrictEqual([
      "axios is declined but the list names it",
      '"HTTP clients" must give the npm search for its need',
    ]);
  });
});
