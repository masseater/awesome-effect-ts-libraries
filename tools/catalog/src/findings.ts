import { Array as Arr, DateTime, Option, pipe } from "effect";

import { judge } from "./compatibility.ts";
import type { PublishedPackage } from "./npm-registry.ts";

/** @hime5 catalog.findings.finding */
export type Finding = Readonly<{
  severity: "error" | "warning";
  entry: string;
  message: string;
}>;

/** @hime5 catalog.findings.tool-check */
export type ToolCheck = Readonly<{
  name: string;
  published: Option.Option<PublishedPackage>;
  now: DateTime.Utc;
}>;

/** @hime5 catalog.findings.package-check */
export type PackageCheck = ToolCheck &
  Readonly<{
    recorded: string;
    effectVersions: readonly string[];
  }>;

/** @hime5 catalog.findings.stale-after-days */
const STALE_AFTER_DAYS = 365;

const error = (entry: string, message: string): Finding => ({ severity: "error", entry, message });

const warning = (entry: string, message: string): Finding => ({
  severity: "warning",
  entry,
  message,
});

const staleness = (check: ToolCheck, found: PublishedPackage): readonly Finding[] =>
  pipe(
    found.publishedAt,
    Option.filter((date) =>
      DateTime.isLessThan(date, DateTime.subtract(check.now, { days: STALE_AFTER_DAYS })),
    ),
    Option.match({
      onNone: (): readonly Finding[] => [],
      onSome: (date) => [
        warning(
          check.name,
          `the latest release ${found.latest} is from ${DateTime.formatIsoDate(date)}`,
        ),
      ],
    }),
  );

const deprecation = (name: string, found: PublishedPackage): readonly Finding[] =>
  Option.match(found.deprecated, {
    onNone: (): readonly Finding[] => [],
    onSome: (reason) => [error(name, `${found.latest} is deprecated: ${reason}`)],
  });

export const toolFindings = (check: ToolCheck): readonly Finding[] =>
  Option.match(check.published, {
    onNone: () => [error(check.name, "is not on npm")],
    onSome: (found) => [...deprecation(check.name, found), ...staleness(check, found)],
  });

/** @hime5 catalog.findings.range-check */
type RangeCheck = Readonly<{
  name: string;
  latest: string;
  range: string;
  recorded: string;
}>;

const verdictFindings = (
  check: RangeCheck,
  effect4: boolean,
  acceptsLatest: boolean,
): readonly Finding[] =>
  pipe(
    [
      {
        when: !effect4,
        finding: error(
          check.name,
          `${check.latest} depends on effect ${check.range}, which matches no stable Effect 4 release`,
        ),
      },
      {
        when: effect4 && !acceptsLatest,
        finding: warning(
          check.name,
          `${check.latest} depends on effect ${check.range}, which excludes the latest Effect 4 release`,
        ),
      },
      {
        when: check.range !== check.recorded,
        finding: warning(
          check.name,
          `the catalog records effect ${check.recorded}, npm has ${check.range}`,
        ),
      },
    ],
    Arr.filter(({ when }) => when),
    Arr.map(({ finding }) => finding),
  );

const rangeFindings = (check: PackageCheck, found: PublishedPackage): readonly Finding[] =>
  Option.match(found.effectRange, {
    onNone: () => [error(check.name, `${found.latest} does not depend on effect`)],
    onSome: (range) =>
      Option.match(judge(range, check.effectVersions), {
        onNone: () => [
          error(
            check.name,
            `${found.latest} depends on effect ${range}, which is not a version range`,
          ),
        ],
        onSome: (verdict) =>
          verdictFindings(
            { name: check.name, latest: found.latest, range, recorded: check.recorded },
            verdict.effect4,
            verdict.acceptsLatest,
          ),
      }),
  });

export const packageFindings = (check: PackageCheck): readonly Finding[] =>
  Option.match(check.published, {
    onNone: () => [error(check.name, "is not on npm")],
    onSome: (found) => [
      ...deprecation(check.name, found),
      ...rangeFindings(check, found),
      ...staleness(check, found),
    ],
  });
