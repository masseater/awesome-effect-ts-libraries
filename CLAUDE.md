# awesome-effect-ts-libraries

Follow `mstyle`, a skill in the `mstyle` plugin of [masseater/skills](github:masseater/skills) that says which skills to load in each situation. The project settings of Claude Code enable that plugin and `mstyle-principles`, and `vp install` puts the other skills in `.agents/skills/`.

Each workspace has its own AGENTS.md describing it and the rules that apply only there. Read it before changing that workspace.

This repository holds masseater's list of Effect 4 modules and packages by use case. `catalog.json` is the list; `tools/catalog` checks it against npm and renders `README.md` and the `effect-libraries` skill of the plugin in `plugins/effect-libraries`, which this repository's marketplace publishes. The owner chose to keep the skill here, next to its list, rather than in masseater/skills.

## Tech stack

The base stack is TypeScript 7, Effect and Vite+.

## Commands

- `vp run verify` runs every check in this repository except the tests. The pre-push hook and the stop hook run it.
- `vp run ci` runs verify and every test. The `verify` workflow runs it on each push to main; tests do not run before a push.
- To run one test, run `vp test run <file>` in that package's directory.
- `vp run catalog` checks the list against npm; `vp run render` writes the README and the skill from it.

## Rules

- List only Effect 4. A package stays only while its `effect` range matches a stable Effect 4 release, and a module only while it exists in the current `effect`.
- In each category, list the `effect` module first, then official `@effect/*` packages, then community packages. Add a community package only when it covers something the modules and official packages do not, and say in `pick` when to choose it over them.
- The `refresh` workflow runs Claude with the owner's token every week to fix what `vp run catalog` reports and to add new modules and packages. Its pull requests go through the merge queue without review.
