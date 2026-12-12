# Deploying infrastructure and calling cloud APIs

Define cloud resources as code and call Cloudflare, AWS, Vercel or Neon APIs.

A package marked pre-release has a pre-release as its latest version on npm. One marked behind effect depends on an `effect` range that leaves out the latest stable Effect 4 release, so installing it holds `effect` back.

- [`alchemy`](https://www.npmjs.com/package/alchemy) (pre-release) - Infrastructure as code written as Effect programs. Use to define Cloudflare, AWS and other resources.
- [`@distilled.cloud/cloudflare`](https://www.npmjs.com/package/@distilled.cloud/cloudflare) (pre-release, behind effect) - A generated Cloudflare API client with typed errors. Use to call the Cloudflare API.
- [`@distilled.cloud/aws`](https://www.npmjs.com/package/@distilled.cloud/aws) (pre-release, behind effect) - A generated AWS API client with typed errors. Use to call AWS APIs.
- [`effect-cf`](https://www.npmjs.com/package/effect-cf) - Primitives for Cloudflare Workers bindings. Use for bindings that @effect/platform-cloudflare does not wrap.
- [`effect-vercel`](https://www.npmjs.com/package/effect-vercel) - Vercel AI Gateway, OIDC, OTLP flushing and Postgres pools. Use on Vercel.
- [`@neon/effect`](https://www.npmjs.com/package/@neon/effect) - Neon's own Effect bindings for @neon/sdk: calls return Effects, paginated lists return Streams and errors are tagged. Use to manage Neon projects, branches and databases. Connect to the database itself with @effect/sql-pg.
- [`@bunny.net/api-client-effect-v4`](https://www.npmjs.com/package/@bunny.net/api-client-effect-v4) - Bunny.net's own Effect 4 client for its CDN, storage, DNS, Edge Scripting, Magic Containers and database APIs, generated from Bunny's OpenAPI descriptions on effect/http, with a typed error for each documented status. Use to call the Bunny.net API. Install one surface package, such as @bunny.net/api-client-effect-v4-core, when only one API is needed.
- [`effect-pulumi`](https://www.npmjs.com/package/effect-pulumi) - Pulumi resources and data sources as Effects with typed errors and structured deploy results. Use only when infrastructure stays in Pulumi; alchemy writes it in Effect.
