# awesome-effect-ts-libraries

Follow `mstyle`, a skill in the `mstyle` plugin of [masseater/agent-plugins](github:masseater/agent-plugins) that says which skills to load in each situation. The project settings of Claude Code enable that plugin and `mstyle-principles`, and `vp install` puts the other skills in `.agents/skills/`.

Each workspace has its own AGENTS.md describing it and the rules that apply only there. Read it before changing that workspace.

This repository holds masseater's list of Effect 4 modules and packages by use case. `libraries.json` is the list. Every page in `README.md`, `docs/` and the Claude Code plugin of this repository's marketplace is written from it, so change the list there and never edit those pages by hand. The owner chose to keep the plugin here, next to its list, rather than in masseater/agent-plugins.

## Tech stack

The base stack is TypeScript 7, Effect and Vite+.

## Commands

- `vp run verify` runs every check in this repository except the tests. The pre-push hook and the stop hook run it.
- `vp run ci` runs verify and every test. The `verify` workflow runs it on each push to main; tests do not run before a push.
- To run one test, run `vp test run <file>` in that package's directory.

## Rules

- List only Effect 4. A package stays only while its `effect` range matches a stable Effect 4 release, and a module only while it exists in the current `effect`.
- In each category, list the `effect` module first, then official `@effect/*` packages, then community packages. Add a community package only when it covers something the modules and official packages do not, and say in `pick` when to choose it over them.
- `replacements` in `libraries.json` maps libraries that TypeScript projects commonly use to what an Effect 4 program uses instead. Put in one row only libraries that do the same job, so that its `use` and `pick` hold for each of them, and give a library that does two jobs a row for each. Name the modules of `effect` first, then official `@effect/*` packages, then community packages, and list in `use` only entries of the list. Give each row a `fit`: `native` when the replacement is written in Effect and depends on none of the libraries, even when it calls the same service, `wrapper` when it depends on each library or on the package that library is built on, `build` when it has to be assembled from the entries listed, and `none` with an empty `use` when Effect has nothing for it. Give a library whose only Effect counterpart wraps another library a `none` row, and name that wrapper in `pick`. Write `pick` from the package's source, not from its name.
- Give each row of `replacements` a `search`, the npm search text that finds the libraries doing its job. The check of the list fails on every library in the first results of that search that is downloaded at least as often as the least used library of the row, and on every npm package that sindresorhus/awesome-nodejs, dzharii/awesome-typescript and Marve10s/awesome-effect link to (in awesome-effect only Effect 4 packages), until libraries.json decides it. Decide it by listing it, by naming it in the row's `unrelated` when it does not do that row's job, or by giving it in `declined` the reason no program would replace it, a reason that holds for every need. Sharpen a `search` whose results are mostly unrelated rather than growing `unrelated`.
- `capabilities` in `libraries.json` lists what an Effect 4 program can do with `effect` and the official `@effect/*` packages that common libraries do not give on their own, such as interruption, scoped resources, in-memory transactions or test time. Name each by what becomes possible, list in `use` only entries of the list, modules of `effect` first, and say in `pick` how it is done. When libraries that `replacements` lists do part of it, name their rows in `partly` by `need`, and say in `pick` what they leave out; the pages list every library in `instead` of those rows, so split a row whose libraries do different things before naming it.
- `showcase` in `libraries.json` lists sites, apps and library families written with Effect 4. Add one only after reading its dependencies and finding an Effect 4 release there.
- Never write in `summary` or `pick` that a package is in beta, a release candidate or behind `effect`. The check of the list reads that from npm into `npm-tags.json`, and every page marks the package from it.
- The `refresh` workflow runs Claude with the owner's token every week to fix what the check of the list reports, including every undecided candidate, and to add new modules, packages, capabilities and showcase entries. The job fails when Claude's report lacks a section of its prompt or when the check of the list still fails after the run, and each run writes its report to the job summary. Claude only commits, because the GitHub token it starts with expires after an hour and a run takes hours: the job pushes the commits afterwards with a fresh token and opens the pull request, titled with the Japanese Conventional Commit subject of the last commit and carrying the report, which the merge queue merges without review.
