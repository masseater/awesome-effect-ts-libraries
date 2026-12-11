# catalog

This workspace reads `catalog.json` at the repository root, checks every entry and writes `README.md` and the `effect-libraries` skill from it.

- `vp run catalog` fails when a package is not on npm, is deprecated, or depends on an `effect` range that matches no stable Effect 4 release, and when a module is missing from the installed `effect`. It warns when a range excludes the latest Effect 4 release, when the range in the catalog differs from npm, and when a package has not been released for a year.
- `vp run catalog:sync` copies each package's `effect` range from npm into the catalog before checking.
- `vp run render` writes the README and the skill. `vp run render:check` fails when either differs from what the catalog renders. Never edit those two files by hand.
