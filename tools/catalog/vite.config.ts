import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      catalog: { command: "node bin/catalog.ts check", cache: false },
      "catalog:sync": {
        command:
          "node bin/catalog.ts sync && (cd ../.. && vp fmt libraries.json) && node bin/catalog.ts check",
        cache: false,
      },
      render: { command: "node bin/catalog.ts render", cache: false },
      verify: { command: "node bin/catalog.ts render --check" },
    },
  },
});
