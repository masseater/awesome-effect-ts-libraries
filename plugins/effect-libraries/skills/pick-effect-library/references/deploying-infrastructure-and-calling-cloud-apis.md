---
description: Read when the task is deploying infrastructure and calling cloud APIs.
---

# Deploying infrastructure and calling cloud APIs

Define cloud resources as code and call Cloudflare, AWS, Vercel or Neon APIs.

- `alchemy`: Infrastructure as code written as Effect programs. Use to define Cloudflare, AWS and other resources.
- `@distilled.cloud/cloudflare`: A generated Cloudflare API client with typed errors. Use to call the Cloudflare API.
- `@distilled.cloud/aws`: A generated AWS API client with typed errors. Use to call AWS APIs.
- `effect-cf`: Primitives for Cloudflare Workers bindings. Use for bindings that @effect/platform-cloudflare does not wrap.
- `effect-vercel`: Vercel AI Gateway, OIDC, OTLP flushing and Postgres pools. Use on Vercel.
- `@neon/effect`: Neon's own Effect bindings for @neon/sdk: calls return Effects, paginated lists return Streams and errors are tagged. Use to manage Neon projects, branches and databases. Connect to the database itself with @effect/sql-pg.
