import { definePlugin } from "@r_masseater/agent-effect-plugins";

/** @hime5 effect-libraries.plugin.plugin */
export const plugin = definePlugin({
  entry: import.meta.url,
  manifest: {
    author: { name: "masseater", url: "https://github.com/masseater" },
    homepage: "https://github.com/masseater/awesome-effect-ts-libraries",
    repository: "https://github.com/masseater/awesome-effect-ts-libraries",
    license: "AGPL-3.0-only",
  },
});
