import { describe, expect, it } from "vite-plus/test";

import { table } from "./markdown.ts";

describe("table", () => {
  it("escapes a pipe in a cell so the row keeps its columns", () => {
    expect(table(["Need", "Pick"], [["Indenting text", "Strips up to a | margin."]])).toStrictEqual(
      [
        "| Need           | Pick                      |",
        "| -------------- | ------------------------- |",
        String.raw`| Indenting text | Strips up to a \| margin. |`,
      ],
    );
  });
});
