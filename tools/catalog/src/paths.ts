/** @hime5 catalog.paths.catalog-file */
export const CATALOG_FILE = new URL("../../../libraries.json", import.meta.url).pathname;

/** @hime5 catalog.paths.readme-file */
export const README_FILE = new URL("../../../README.md", import.meta.url).pathname;

/** @hime5 catalog.paths.docs-dir */
export const DOCS_DIR = new URL("../../../docs/", import.meta.url).pathname;

/** @hime5 catalog.paths.skill-file */
export const SKILL_FILE = new URL(
  "../../../plugins/effect-libraries/skills/pick-effect-library/SKILL.md",
  import.meta.url,
).pathname;

/** @hime5 catalog.paths.references-dir */
export const REFERENCES_DIR = new URL(
  "../../../plugins/effect-libraries/skills/pick-effect-library/references/",
  import.meta.url,
).pathname;

/** @hime5 catalog.paths.tags-file */
export const TAGS_FILE = new URL("../../../npm-tags.json", import.meta.url).pathname;
