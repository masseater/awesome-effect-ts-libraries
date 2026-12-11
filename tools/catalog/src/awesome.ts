import { Array as Arr, Effect, Match, Option, String as Str, pipe } from "effect";
import { fromMarkdown } from "mdast-util-from-markdown";

import type { Latest } from "./npm-search.ts";
import { fetchLatest, fetchText } from "./npm-search.ts";

/** @hime5 catalog.awesome.awesome-list */
export type AwesomeList = Readonly<{
  name: string;
  readme: string;
  effectOnly: boolean;
}>;

/** @hime5 catalog.awesome.awesome-lists */
export const AWESOME_LISTS: readonly AwesomeList[] = [
  {
    name: "sindresorhus/awesome-nodejs",
    readme: "https://raw.githubusercontent.com/sindresorhus/awesome-nodejs/HEAD/readme.md",
    effectOnly: false,
  },
  {
    name: "dzharii/awesome-typescript",
    readme: "https://raw.githubusercontent.com/dzharii/awesome-typescript/HEAD/README.md",
    effectOnly: false,
  },
  {
    name: "Marve10s/awesome-effect",
    readme: "https://raw.githubusercontent.com/Marve10s/awesome-effect/HEAD/README.md",
    effectOnly: true,
  },
];

/** @hime5 catalog.awesome.github-hosts */
const GITHUB_HOSTS: ReadonlySet<string> = new Set(["github.com", "www.github.com"]);

/** @hime5 catalog.awesome.npm-hosts */
const NPM_HOSTS: ReadonlySet<string> = new Set(["npmjs.com", "www.npmjs.com"]);

/** @hime5 catalog.awesome.git-suffix */
const GIT_SUFFIX = ".git";

/** @hime5 catalog.awesome.package-segment */
const PACKAGE_SEGMENT = "package";

/** @hime5 catalog.awesome.guess */
export type Guess = Readonly<{
  names: readonly string[];
  repository: Option.Option<string>;
}>;

/** @hime5 catalog.awesome.resolved */
export type Resolved = Readonly<{ name: string; latest: Latest }>;

/** @hime5 catalog.awesome.markdown-node */
type MarkdownNode = Readonly<{
  type: string;
  url?: string;
  children?: readonly MarkdownNode[];
}>;

const urlsOf = (node: MarkdownNode): readonly string[] => [
  ...Option.toArray(Option.fromUndefinedOr(node.url)),
  ...pipe(node.children ?? [], Arr.flatMap(urlsOf)),
];

export const linkTargets = (markdown: string): readonly string[] =>
  Arr.dedupe(urlsOf(fromMarkdown(markdown)));

const pathOf = (url: URL): readonly string[] =>
  pipe(url.pathname, Str.split("/"), Arr.filter(Str.isNonEmpty), Arr.map(decodeURIComponent));

const npmNameOf = (rest: readonly string[]): Option.Option<string> =>
  Arr.matchLeft(rest, {
    onEmpty: () => Option.none(),
    onNonEmpty: (first, tail) =>
      Match.value(Str.startsWith("@")(first)).pipe(
        Match.when(true, () => Option.map(Arr.head(tail), (name) => `${first}/${name}`)),
        Match.orElse(() => Option.some(first)),
      ),
  });

const npmGuess = (segments: readonly string[]): Option.Option<Guess> =>
  Arr.matchLeft(segments, {
    onEmpty: () => Option.none(),
    onNonEmpty: (first, rest) =>
      pipe(
        npmNameOf(rest),
        Option.filter(() => first === PACKAGE_SEGMENT),
        Option.map((name): Guess => ({ names: [name], repository: Option.none() })),
      ),
  });

const githubGuess = (segments: readonly string[]): Option.Option<Guess> => {
  const [owner, repo] = segments;
  return pipe(
    Option.all([Option.fromUndefinedOr(owner), Option.fromUndefinedOr(repo)]),
    Option.map(([foundOwner, foundRepo]): Guess => {
      const lowerOwner = Str.toLowerCase(foundOwner);
      const lowerRepo = Str.toLowerCase(foundRepo);
      return {
        names: [lowerRepo, `@${lowerOwner}/${lowerRepo}`],
        repository: Option.some(`github.com/${lowerOwner}/${lowerRepo}`),
      };
    }),
  );
};

const guessOfUrl = (url: URL): Option.Option<Guess> =>
  Match.value(url.hostname).pipe(
    Match.when(
      (host) => GITHUB_HOSTS.has(host),
      () => githubGuess(pathOf(url)),
    ),
    Match.when(
      (host) => NPM_HOSTS.has(host),
      () => npmGuess(pathOf(url)),
    ),
    Match.orElse(() => Option.none()),
  );

export const guessOf = (target: string): Option.Option<Guess> =>
  pipe(Option.liftThrowable(() => new URL(target))(), Option.flatMap(guessOfUrl));

const pointsTo = (guess: Guess, latest: Latest): boolean =>
  Option.match(guess.repository, {
    onNone: () => true,
    onSome: (repository) =>
      Option.exists(latest.repository, (url) => {
        const lower = Str.toLowerCase(url);
        return Str.endsWith(repository)(lower) || Str.endsWith(`${repository}${GIT_SUFFIX}`)(lower);
      }),
  });

const resolveGuess = Effect.fn("resolveGuess")(function* resolving(guess: Guess) {
  const tried = yield* Effect.forEach(
    guess.names,
    (name) =>
      Effect.map(fetchLatest(name), (latest) =>
        pipe(
          latest,
          Option.map((found): Resolved => ({ name, latest: found })),
        ),
      ),
    { concurrency: 1 },
  );
  return pipe(
    Arr.getSomes(tried),
    Arr.findFirst((found) => pointsTo(guess, found.latest)),
  );
});

const belongs =
  (list: AwesomeList, supportsEffect4: (range: string) => boolean) =>
  (found: Resolved): boolean =>
    Option.match(found.latest.effectRange, {
      onNone: () => !list.effectOnly,
      onSome: supportsEffect4,
    });

/** @hime5 catalog.awesome.list-packages */
export type ListPackages = Readonly<{ links: number; packages: readonly string[] }>;

/** @stability unstable */
export const listPackages = Effect.fn("listPackages")(function* listing(
  list: AwesomeList,
  supportsEffect4: (range: string) => boolean,
  concurrency: number,
) {
  const markdown = yield* fetchText(list.readme);
  const guesses = pipe(linkTargets(markdown), Arr.map(guessOf), Arr.getSomes);
  const resolved = yield* Effect.forEach(guesses, resolveGuess, { concurrency });
  return {
    links: guesses.length,
    packages: pipe(
      Arr.getSomes(resolved),
      Arr.filter(belongs(list, supportsEffect4)),
      Arr.map((found) => found.name),
      Arr.dedupe,
    ),
  } satisfies ListPackages;
});
