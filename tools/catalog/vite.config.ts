import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      catalog: { command: "node bin/catalog.ts check", cache: false },
      render: { command: "node bin/catalog.ts render", cache: false },
      report: { command: "node bin/catalog.ts report", cache: false },
      publish: { command: "node bin/catalog.ts publish", cache: false },
      verify: { command: "node bin/catalog.ts render --check" },
    },
  },
});
