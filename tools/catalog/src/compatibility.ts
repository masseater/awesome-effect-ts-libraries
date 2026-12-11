import { Array as Arr, Option, Result, SemVer, SemVerRange, pipe } from "effect";

/** @hime5 catalog.compatibility.verdict */
export type Verdict = Readonly<{
  effect4: boolean;
  acceptsLatest: boolean;
}>;

/** @hime5 catalog.compatibility.effect-major */
const EFFECT_MAJOR = 4;

const stableEffect4 = (versions: readonly string[]): readonly SemVer.SemVer[] =>
  pipe(
    versions,
    Arr.filterMap((version) => SemVer.parse(version)),
    Arr.filter((version) => !SemVer.isPrerelease(version) && version.major === EFFECT_MAJOR),
    Arr.sortBy(SemVer.Order),
  );

export const latestEffect4 = (effectVersions: readonly string[]): Option.Option<string> =>
  pipe(stableEffect4(effectVersions), Arr.last, Option.map(SemVer.format));

export const judge = (range: string, effectVersions: readonly string[]): Option.Option<Verdict> =>
  pipe(
    Result.getSuccess(SemVerRange.parse(range)),
    Option.map((parsed): Verdict => {
      const stable = stableEffect4(effectVersions);
      return {
        effect4: pipe(
          stable,
          Arr.some((version) => SemVerRange.matches(parsed, version)),
        ),
        acceptsLatest: pipe(
          Arr.last(stable),
          Option.exists((latest) => SemVerRange.matches(parsed, latest)),
        ),
      };
    }),
  );
