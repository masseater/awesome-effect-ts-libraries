import { Array as Arr, Option, Record, pipe } from "effect";
import { describe, expect, it } from "vite-plus/test";

import type { Catalog, Replacement } from "./catalog.ts";
import { fitFindings } from "./fit.ts";

/** @hime5 catalog.fit-test.dependencies */
const dependencies: Record.ReadonlyRecord<string, readonly string[]> = {
  "@effect/sql-pg": [],
  "@effect/sql-mysql2": ["mysql2"],
  "@effect/sql-mssql": ["tedious"],
  "effect-playwright": ["playwright-core"],
  mssql: ["tedious", "tarn"],
  playwright: ["playwright-core"],
  mysql: ["sqlstring"],
};

const dependenciesOf = (name: string): readonly string[] =>
  pipe(
    Record.get(dependencies, name),
    Option.getOrElse((): readonly string[] => []),
  );

const catalogOf = (replacement: Partial<Replacement>): Catalog => ({
  categories: [],
  replacements: [
    { need: "Drivers", instead: [], use: [], fit: "native", pick: "", search: "", ...replacement },
  ],
  capabilities: [],
  showcase: [],
  declined: {},
});

const messages = (replacement: Partial<Replacement>): readonly string[] =>
  pipe(
    fitFindings(catalogOf(replacement), dependenciesOf),
    Arr.map(({ message }) => message),
  );

describe("fitFindings of wrappers", () => {
  it("accepts a wrapper that depends on the library", () => {
    expect(
      messages({ instead: ["mysql2"], use: ["@effect/sql-mysql2"], fit: "wrapper" }),
    ).toStrictEqual([]);
  });

  it("accepts a wrapper of the package the library is built on", () => {
    expect(
      messages({
        instead: ["mssql", "playwright"],
        use: ["@effect/sql-mssql", "effect-playwright"],
        fit: "wrapper",
      }),
    ).toStrictEqual([]);
  });

  it("rejects a wrapper that does not depend on the library", () => {
    expect(
      messages({
        instead: ["pg", "mysql"],
        use: ["@effect/sql-pg", "@effect/sql-mysql2"],
        fit: "wrapper",
      }),
    ).toStrictEqual([
      "is a wrapper, but nothing it uses depends on pg or on a package that pg is built on",
      "is a wrapper, but nothing it uses depends on mysql or on a package that mysql is built on",
    ]);
  });

  it("rejects a wrapper that names only modules", () => {
    expect(
      messages({ instead: ["ioredis"], use: ["effect/persistence/Redis"], fit: "wrapper" }),
    ).toStrictEqual([
      "is a wrapper, but nothing it uses depends on ioredis or on a package that ioredis is built on",
    ]);
  });
});

describe("fitFindings of native and build", () => {
  it("rejects a native or build fit whose package depends on the library", () => {
    expect(
      messages({
        instead: ["mysql2"],
        use: ["effect/sql/SqlClient", "@effect/sql-mysql2"],
        fit: "build",
      }),
    ).toStrictEqual(["is build, but @effect/sql-mysql2 depends on mysql2, so it is a wrapper"]);
  });

  it("accepts a native fit that does not depend on the library", () => {
    expect(messages({ instead: ["pg"], use: ["@effect/sql-pg"], fit: "native" })).toStrictEqual([]);
  });

  it("ignores a fit of none", () => {
    expect(messages({ instead: ["mysql"], fit: "none" })).toStrictEqual([]);
  });
});
