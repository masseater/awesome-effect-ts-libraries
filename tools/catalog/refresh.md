# Refresh the list

A refresh brings `libraries.json` up to date with npm and the Effect ecosystem and puts the result on main. The rules for what the list holds are in the AGENTS.md files of the root and of this workspace.

## Steps

1. Run `vp run catalog#catalog` and keep its output. It takes about 20 minutes, because npm limits how often it answers searches and download counts. Run it in the background and do steps 3 to 5 meanwhile.
2. Fix every error it prints.
   - Remove a package that is not on npm, is deprecated or matches no stable Effect 4 release. Correct or remove a module that the installed `effect` no longer has. Remove from `replacements` a library that is not on npm.
   - Decide each undecided candidate from its README or source. Add it to the `instead` of the row that does the same job, add a row with its own `search` for a need the table lacks, add an Effect 4 package to its category, put it in the row's `unrelated`, or put it in `declined` with a reason that holds for every need, such as a dependency that programs never call themselves, a platform binary or an application.
   - For each warning, decide whether the entry stays.
3. Find what the Effect ecosystem released since the last commit that changed `libraries.json`. Read the posts on <https://effect.website/blog> newer than that commit, including This Week in Effect, and the packages under <https://github.com/Effect-TS/effect/tree/main/packages>, and search npm and the web. Add new modules, official packages and community packages that cover a need the list does not, after checking each on npm.
4. When a newer stable `effect` came out since that commit, read what it added and extend `capabilities` with what no library in `replacements` gives on its own. Add to `showcase` the sites, apps and library families found in step 3 whose dependencies include an Effect 4 release.
5. Read the State of JS results only when no merged pull request of this repository says that the latest edition was read. Add a row for each library it ranks that the table neither lists nor declines.
6. Run `vp run catalog#catalog` again only when `replacements` or the packages changed. Then run `vp run catalog#render` and `vp run verify`, and fix what fails until all pass.
7. Merge the latest main into the branch, keeping the entries of both sides, and open one pull request that goes to main without review. Write its title as a Conventional Commit with a Japanese subject.

## Report

The body of the pull request says, naming the source of each addition and removal:

- the summary lines of the last check
- every candidate and what was decided for it
- what each source of step 3 had, what was added and what was passed over and why
- the edition of State of JS, when step 5 read one

When nothing changed, open no pull request.
