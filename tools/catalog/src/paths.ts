/** @hime5 catalog.paths.catalog-file */
export const CATALOG_FILE = new URL("../../../catalog.json", import.meta.url).pathname;

/** @hime5 catalog.paths.readme-file */
export const README_FILE = new URL("../../../README.md", import.meta.url).pathname;

/** @hime5 catalog.paths.skill-file */
export const SKILL_FILE = new URL(
  "../../../plugins/effect-libraries/skills/effect-libraries/SKILL.md",
  import.meta.url,
).pathname;
