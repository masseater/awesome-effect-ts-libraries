import { Array as Arr, Duration, Option, pipe } from "effect";

import type { PublishedPackage } from "./npm-registry.ts";
import { judge } from "./compatibility.ts";

/** @hime5 catalog.findings.finding */
export type Finding = Readonly<{
  severity: "error" | "warning";
  entry: string;
  message: string;
}>;

/** @hime5 catalog.findings.stale-after */
export const STALE_AFTER = Duration.days(365);

const error = (entry: string, message: string): Finding => ({ severity: "error", entry, message });

const warning = (entry: string, message: string): Finding => ({
  severity: "warning",
  entry,
  message,
});

const staleness = (name: string, published: PublishedPackage, now: Date): readonly Finding[] =>
  pipe(
    published.publishedAt,
    Option.filter(
      (date) => now.getTime() - date.getTime() > Duration.toMillis(STALE_AFTER),
    ),
    Option.match({
      onNone: () => [],
      onSome: (date) => [
        warning(name, `the latest release ${published.latest} is from ${date.toISOString().slice(0, 10)}`),
      ],
    }),
  );

const deprecation = (name: string, published: PublishedPackage): readonly Finding[] =>
  Option.match(published.deprecated, {
    onNone: () => [],
    onSome: (reason) => [error(name, `${published.latest} is deprecated: ${reason}`)],
  });

export const toolFindings = (
  name: string,
  published: Option.Option<PublishedPackage>,
  now: Date,
): readonly Finding[] =>
  Option.match(published, {
    onNone: () => [error(name, "is not on npm")],
    onSome: (found) => [...deprecation(name, found), ...staleness(name, found, now)],
  });

const rangeFindings = (
  name: string,
  recorded: string,
  found: PublishedPackage,
  effectVersions: readonly string[],
): readonly Finding[] =>
  Option.match(found.effectRange, {
    onNone: () => [error(name, `${found.latest} does not depend on effect`)],
    onSome: (range) =>
      Option.match(judge(range, effectVersions), {
        onNone: () => [error(name, `${found.latest} depends on effect ${range}, which is not a version range`)],
        onSome: (verdict) =>
          Arr.flatten([
            verdict.effect4 ? [] : [error(name, `${found.latest} depends on effect ${range}, which matches no stable Effect 4 release`)],
            verdict.effect4 && !verdict.acceptsLatest
              ? [warning(name, `${found.latest} depends on effect ${range}, which excludes the latest Effect 4 release`)]
              : [],
            range === recorded ? [] : [warning(name, `the catalog records effect ${recorded}, npm has ${range}`)],
          ]),
      }),
  });

export const packageFindings = (
  name: string,
  recorded: string,
  published: Option.Option<PublishedPackage>,
  effectVersions: readonly string[],
  now: Date,
): readonly Finding[] =>
  Option.match(published, {
    onNone: () => [error(name, "is not on npm")],
    onSome: (found) => [
      ...deprecation(name, found),
      ...rangeFindings(name, recorded, found, effectVersions),
      ...staleness(name, found, now),
    ],
  });
