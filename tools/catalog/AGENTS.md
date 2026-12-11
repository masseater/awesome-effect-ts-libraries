# catalog

This workspace reads `libraries.json` at the repository root, checks every entry and writes the pages from it. Each use case becomes a page with links in `docs/`, which `README.md` lists, and a page without links in `references/` of the skill in the `effect-libraries` plugin, which its `SKILL.md` lists. The replacements become one more page in each: a table in `docs/` and a list in the skill. A skill may link only to pinned commits and archived copies, so its pages name packages without linking them.

- `vp run catalog#catalog` fails when a package is not on npm, is deprecated, or depends on an `effect` range that matches no stable Effect 4 release, and when a module is missing from the installed `effect`, and when a library that a replacement names is not on npm. Reading the list fails when a replacement uses something that no entry lists or has a `fit` that contradicts its `use`. It warns when a range excludes the latest Effect 4 release, and when a package has not been released for a year.
- `vp run catalog#render` writes the README, `docs/` and the skill. This workspace's `verify` fails when any of them differs from what the list renders. Never edit them by hand.
