---
description: Read when the task is running programs on a runtime.
---

# Running programs on a runtime

Run an Effect program on Node.js, Bun, Deno, the browser or Cloudflare Workers, with the file system, processes and HTTP of that runtime.

- `@effect/platform-node`: Node.js services: NodeRuntime.runMain, file system, path, child processes, HTTP server and client, sockets. Use for any Node.js entry point. Provide NodeServices.layer and start with NodeRuntime.runMain.
- `@effect/platform-bun`: The same services for the Bun runtime, including Bun.serve as the HTTP server. Use when the program runs on Bun.
- `@effect/platform-deno`: The same services for the Deno runtime. Use when the program runs on Deno.
- `@effect/platform-browser`: Browser services: fetch, storage, clipboard, geolocation, permissions and web workers. Use in browser code that needs platform services beyond the core modules.
- `@effect/platform-cloudflare`: Cloudflare Workers and Durable Objects as Effect services and HTTP handlers. Use to write a Worker or a Durable Object as an Effect program.
