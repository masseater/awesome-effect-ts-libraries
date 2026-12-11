# catalog

This workspace reads `libraries.json` at the repository root, checks every entry and writes the pages from it. Each use case becomes a page with links in `docs/`, which `README.md` lists, and a page without links in `references/` of the skill in the `effect-libraries` plugin, which its `SKILL.md` lists. A skill may link only to pinned commits and archived copies, so its pages name packages without linking them.

- `vp run catalog#catalog` fails when a package is not on npm, is deprecated, or depends on an `effect` range that matches no stable Effect 4 release, and when a module is missing from the installed `effect`. It warns when a range excludes the latest Effect 4 release, when the range in the list differs from npm, and when a package has not been released for a year.
- `vp run catalog#catalog:sync` copies each package's `effect` range from npm into the list, formats it and then checks it.
- `vp run catalog#render` writes the README, `docs/` and the skill. This workspace's `verify` fails when any of them differs from what the list renders. Never edit them by hand.
