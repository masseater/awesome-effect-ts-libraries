import { Array as Arr, Match, pipe } from "effect";

import type { Catalog, Replacement } from "./catalog.ts";
import { isModuleRef } from "./catalog.ts";
import type { Finding } from "./findings.ts";

/** @hime5 catalog.fit.dependencies-of */
export type DependenciesOf = (name: string) => readonly string[];

const packagesUsed = (replacement: Replacement): readonly string[] =>
  pipe(
    replacement.use,
    Arr.filter((ref) => !isModuleRef(ref)),
  );

const dependenciesUsed = (
  dependenciesOf: DependenciesOf,
  replacement: Replacement,
): readonly string[] => pipe(packagesUsed(replacement), Arr.flatMap(dependenciesOf), Arr.dedupe);

const error = (replacement: Replacement, message: string): Finding => ({
  severity: "error",
  entry: `"${replacement.need}"`,
  message,
});

const wrapped = (
  dependenciesOf: DependenciesOf,
  replacement: Replacement,
  library: string,
): boolean => {
  const used = dependenciesUsed(dependenciesOf, replacement);
  return (
    pipe(used, Arr.contains(library)) ||
    pipe(
      dependenciesOf(library),
      Arr.some((dependency) => pipe(used, Arr.contains(dependency))),
    )
  );
};

const wrapperFindings = (
  dependenciesOf: DependenciesOf,
  replacement: Replacement,
): readonly Finding[] =>
  pipe(
    replacement.instead,
    Arr.filter((library) => !wrapped(dependenciesOf, replacement, library)),
    Arr.map((library) =>
      error(
        replacement,
        `is a wrapper, but nothing it uses depends on ${library} or on a package that ${library} is built on`,
      ),
    ),
  );

const ownFindings = (
  dependenciesOf: DependenciesOf,
  replacement: Replacement,
): readonly Finding[] =>
  pipe(
    packagesUsed(replacement),
    Arr.flatMap((name) =>
      pipe(
        replacement.instead,
        Arr.filter((library) => pipe(dependenciesOf(name), Arr.contains(library))),
        Arr.map((library) =>
          error(
            replacement,
            `is ${replacement.fit}, but ${name} depends on ${library}, so it is a wrapper`,
          ),
        ),
      ),
    ),
  );

export const fitFindings = (catalog: Catalog, dependenciesOf: DependenciesOf): readonly Finding[] =>
  pipe(
    catalog.replacements,
    Arr.flatMap((replacement) =>
      Match.value(replacement.fit).pipe(
        Match.when("wrapper", () => wrapperFindings(dependenciesOf, replacement)),
        Match.when("none", (): readonly Finding[] => []),
        Match.orElse(() => ownFindings(dependenciesOf, replacement)),
      ),
    ),
  );
