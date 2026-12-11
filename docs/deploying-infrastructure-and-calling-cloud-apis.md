# Deploying infrastructure and calling cloud APIs

Define cloud resources as code and call Cloudflare, AWS, Vercel or Neon APIs.

- [`alchemy`](https://www.npmjs.com/package/alchemy) - Infrastructure as code written as Effect programs. Use to define Cloudflare, AWS and other resources. Depends on effect `~4.2.0`.
- [`@distilled.cloud/cloudflare`](https://www.npmjs.com/package/@distilled.cloud/cloudflare) - A generated Cloudflare API client with typed errors. Use to call the Cloudflare API. Depends on effect `~4.1.7`.
- [`@distilled.cloud/aws`](https://www.npmjs.com/package/@distilled.cloud/aws) - A generated AWS API client with typed errors. Use to call AWS APIs. Depends on effect `~4.1.7`.
- [`effect-cf`](https://www.npmjs.com/package/effect-cf) - Primitives for Cloudflare Workers bindings. Use for bindings that @effect/platform-cloudflare does not wrap. Depends on effect `^4.1.0`.
- [`effect-vercel`](https://www.npmjs.com/package/effect-vercel) - Vercel AI Gateway, OIDC, OTLP flushing and Postgres pools. Use on Vercel. Depends on effect `^4.1.0`.
- [`@neon/effect`](https://www.npmjs.com/package/@neon/effect) - Neon's own Effect bindings for its API: calls return Effects, paginated lists return Streams and errors are tagged. Use to manage Neon projects, branches and databases. Connect to the database itself with @effect/sql-pg. Depends on effect `^4.0.0-rc.117`.
