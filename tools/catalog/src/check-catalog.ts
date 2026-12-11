import { runMain } from "@r_masseater/node-repo/node-main";
import { Array as Arr, Console, Effect, FileSystem, Option, Schema, pipe } from "effect";

import type { Catalog, Entry } from "./catalog.ts";
import { readCatalog, writeCatalog } from "./catalog.ts";
import type { Finding } from "./findings.ts";
import { packageFindings, toolFindings } from "./findings.ts";
import { fetchPackage } from "./npm-registry.ts";
import { CATALOG_FILE } from "./paths.ts";

/** @hime5 catalog.check-catalog.concurrency */
const CONCURRENCY = 8;

/** @hime5 catalog.check-catalog.sync-flag */
const SYNC = process.argv.includes("--sync");

class CatalogInvalid extends Schema.TaggedError<CatalogInvalid>()("CatalogInvalid", {
  errors: Schema.Number,
}) {}

const effectDist = new URL(".", import.meta.resolve("effect")).pathname;

const moduleFile = (path: string, module: string): string =>
  path === "effect" ? `${effectDist}${module}.js` : `${effectDist}${path.slice("effect/".length)}/${module}.js`;

const moduleFindings = Effect.fn("moduleFindings")(function* checking(
  path: string,
  modules: readonly string[],
) {
  const fs = yield* FileSystem.FileSystem;
  const missing = yield* Effect.filter(modules, (module) =>
    Effect.map(fs.exists(moduleFile(path, module)), (exists) => !exists),
  );
  return Arr.map(
    missing,
    (module): Finding => ({ severity: "error", entry: `${path}/${module}`, message: "is not a module of the installed effect" }),
  );
});

const entryFindings = (effectVersions: readonly string[], now: Date) =>
  Effect.fn("entryFindings")(function* checking(entry: Entry) {
    switch (entry.kind) {
      case "module":
        return yield* moduleFindings(entry.path, entry.modules);
      case "package":
        return packageFindings(entry.name, entry.effectRange, yield* fetchPackage(entry.name), effectVersions, now);
      case "tool":
        return toolFindings(entry.name, yield* fetchPackage(entry.name), now);
    }
  });

const synced = Effect.fn("synced")(function* syncing(catalog: Catalog) {
  const categories = yield* Effect.forEach(catalog.categories, (category) =>
    Effect.map(
      Effect.forEach(
        category.entries,
        (entry) =>
          entry.kind === "package"
            ? Effect.map(fetchPackage(entry.name), (published) => ({
                ...entry,
                effectRange: pipe(
                  published,
                  Option.flatMap((found) => found.effectRange),
                  Option.getOrElse(() => entry.effectRange),
                ),
              }))
            : Effect.succeed(entry),
        { concurrency: CONCURRENCY },
      ),
      (entries) => ({ ...category, entries }),
    ),
  );
  return { categories };
});

const check = Effect.gen(function* checking() {
  const loaded = yield* readCatalog(CATALOG_FILE);
  const catalog = SYNC ? yield* synced(loaded) : loaded;
  if (SYNC) {
    yield* writeCatalog(CATALOG_FILE, catalog);
  }
  const effect = yield* fetchPackage("effect");
  const effectVersions = pipe(
    effect,
    Option.map((found) => found.versions),
    Option.getOrElse((): readonly string[] => []),
  );
  const entries = Arr.flatMap(catalog.categories, (category) => category.entries);
  const findings = Arr.flatten(
    yield* Effect.forEach(entries, entryFindings(effectVersions, new Date()), { concurrency: CONCURRENCY }),
  );
  yield* Effect.forEach(findings, (finding) => Console.log(`${finding.severity}: ${finding.entry} ${finding.message}`), {
    discard: true,
  });
  const errors = Arr.filter(findings, (finding) => finding.severity === "error").length;
  yield* Console.log(`${entries.length} entries, ${errors} errors, ${findings.length - errors} warnings`);
  if (errors > 0) {
    return yield* new CatalogInvalid({ errors });
  }
});

runMain("check-catalog")(check);
