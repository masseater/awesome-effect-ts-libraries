import { runMain } from "@r_masseater/node-repo/node-main";
import { Array as Arr, Effect, FileSystem, Schema } from "effect";

import { readCatalog } from "./catalog.ts";
import { CATALOG_FILE, README_FILE, SKILL_FILE } from "./paths.ts";
import { renderReadme, renderSkill } from "./render.ts";

/** @hime5 catalog.render-catalog.check-flag */
const CHECK = process.argv.includes("--check");

class RenderedOutdated extends Schema.TaggedError<RenderedOutdated>()("RenderedOutdated", {
  files: Schema.Array(Schema.String),
}) {}

const render = Effect.gen(function* rendering() {
  const fs = yield* FileSystem.FileSystem;
  const catalog = yield* readCatalog(CATALOG_FILE);
  const outputs = [
    { file: README_FILE, text: renderReadme(catalog) },
    { file: SKILL_FILE, text: renderSkill(catalog) },
  ];
  if (!CHECK) {
    yield* Effect.forEach(outputs, ({ file, text }) => fs.writeFileString(file, text), { discard: true });
    return;
  }
  const outdated = yield* Effect.filter(outputs, ({ file, text }) =>
    Effect.map(
      Effect.orElseSucceed(fs.readFileString(file), () => ""),
      (current) => current !== text,
    ),
  );
  if (Arr.isReadonlyArrayNonEmpty(outdated)) {
    return yield* new RenderedOutdated({ files: Arr.map(outdated, ({ file }) => file) });
  }
});

runMain("render-catalog")(render);
