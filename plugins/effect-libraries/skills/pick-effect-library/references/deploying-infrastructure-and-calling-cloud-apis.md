---
description: Read when the task is deploying infrastructure and calling cloud APIs.
---

# Deploying infrastructure and calling cloud APIs

Define cloud resources as code and call Cloudflare, AWS, Vercel or Neon APIs.

- `alchemy` (effect `~4.2.0`): Infrastructure as code written as Effect programs. Use to define Cloudflare, AWS and other resources.
- `@distilled.cloud/cloudflare` (effect `~4.1.7`): A generated Cloudflare API client with typed errors. Use to call the Cloudflare API.
- `@distilled.cloud/aws` (effect `~4.1.7`): A generated AWS API client with typed errors. Use to call AWS APIs.
- `effect-cf` (effect `^4.1.0`): Primitives for Cloudflare Workers bindings. Use for bindings that @effect/platform-cloudflare does not wrap.
- `effect-vercel` (effect `^4.1.0`): Vercel AI Gateway, OIDC, OTLP flushing and Postgres pools. Use on Vercel.
- `@neon/effect` (effect `^4.0.0-rc.117`): Neon's own Effect bindings for its API: calls return Effects, paginated lists return Streams and errors are tagged. Use to manage Neon projects, branches and databases. Connect to the database itself with @effect/sql-pg.
