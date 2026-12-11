import { Array as Arr, Option, Result, SemVer, SemVerRange, pipe } from "effect";

/** @hime5 catalog.compatibility.verdict */
export type Verdict = Readonly<{
  effect4: boolean;
  acceptsLatest: boolean;
}>;

const stableEffect4 = (versions: readonly string[]): readonly SemVer.SemVer[] =>
  pipe(
    versions,
    Arr.filterMap((version) => SemVer.parse(version)),
    Arr.filter((version) => !SemVer.isPrerelease(version) && version.major === 4),
    Arr.sort(SemVer.Order),
  );

export const latestEffect4 = (effectVersions: readonly string[]): Option.Option<string> =>
  pipe(stableEffect4(effectVersions), Arr.last, Option.map(SemVer.format));

export const judge = (
  range: string,
  effectVersions: readonly string[],
): Option.Option<Verdict> =>
  pipe(
    Result.getSuccess(SemVerRange.parse(range)),
    Option.map((parsed) => {
      const stable = stableEffect4(effectVersions);
      return {
        effect4: Arr.some(stable, (version) => SemVerRange.matches(parsed, version)),
        acceptsLatest: pipe(
          Arr.last(stable),
          Option.exists((latest) => SemVerRange.matches(parsed, latest)),
        ),
      };
    }),
  );
