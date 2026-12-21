import { repositoryConfig } from "@r_masseater/msch/config";
import { defineConfig } from "vite-plus";

export default defineConfig({
  ...(await repositoryConfig({
    root: import.meta.dirname,
    usage: { endpoint: "https://telemetry.masseater.dev" },
    fallow: { typeAware: { apiEntryPoints: ["vite.config.ts"] } },
    run: { remoteCache: "https://task-cache.masseater.dev/projects" },
  })),
  msch: {},
});
