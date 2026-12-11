---
name: pick-effect-library
description: Use when adding a dependency to Effect 4 code or choosing which Effect module or package does a task, such as HTTP, SQL, schemas, AI, CLI, UI, workflows or testing.
---

# pick-effect-library

Pick what an Effect 4 program uses for a task in this order: a module of `effect` itself, an official `@effect/*` package, then a community package. Effect 4 merged the former `@effect/platform`, `@effect/rpc`, `@effect/cluster`, `@effect/sql`, `@effect/ai` and `@effect/workflow` into `effect`, so import those from the subpaths the pages give and never install the Effect 3 packages.

Every package listed depends on an `effect` range that includes a stable Effect 4 release.

When the project uses or is about to add a common library such as zod, Hono, Drizzle, pino or the Vercel AI SDK, read [Replacing common libraries](references/replacing-common-libraries.md) first.

When deciding whether Effect is worth it for a part of the program, or looking for what Effect adds beyond replacing a library, read [What Effect makes possible](references/what-effect-makes-possible.md).

Read the page of the task at hand:

- [Running programs on a runtime](references/running-programs-on-a-runtime.md): Run an Effect program on Node.js, Bun, Deno, the browser or Cloudflare Workers, with the file system, processes and HTTP of that runtime.
- [Modeling programs, errors and dependencies](references/modeling-programs-errors-and-dependencies.md): Write programs whose errors, dependencies and configuration are typed.
- [Working with collections, dates and numbers](references/working-with-collections-dates-and-numbers.md): Transform collections, dates, durations and numbers without a utility library.
- [Validating and encoding data](references/validating-and-encoding-data.md): Describe data once and decode, validate, encode or convert it to and from JSON, YAML, TOML, CSV, XML and binary formats.
- [Calling HTTP and GraphQL APIs](references/calling-http-and-graphql-apis.md): Call REST, OpenAPI or GraphQL services with typed requests, retries and decoded responses.
- [Serving HTTP, RPC and GraphQL](references/serving-http-rpc-and-graphql.md): Serve an API with typed endpoints, middleware, OpenAPI documentation, RPC or GraphQL.
- [Using SQL databases](references/using-sql-databases.md): Query and migrate a SQL database with typed rows, transactions and batched requests.
- [Using document stores and BaaS](references/using-document-stores-and-baas.md): Work with MongoDB, DynamoDB, Firebase, Supabase or Convex from Effect.
- [Caching, rate limiting and key-value storage](references/caching-rate-limiting-and-key-value-storage.md): Cache results, persist queues, limit request rates, break circuits or store keys and values.
- [Running jobs, workflows and actors](references/running-jobs-workflows-and-actors.md): Run background jobs, durable workflows that survive restarts, cron jobs or sharded actors, and talk to message brokers.
- [Syncing data between devices](references/syncing-data-between-devices.md): Keep an append-only log of events in sync between clients and a server, encrypted or not.
- [Calling language models and building agents](references/calling-language-models-and-building-agents.md): Call language models, give them tools, stream responses, build agents and MCP servers or clients.
- [Building chat bots](references/building-chat-bots.md): Build a bot for Discord, Slack, Microsoft Teams, Telegram or WhatsApp.
- [Building user interfaces and client state](references/building-user-interfaces-and-client-state.md): Build a frontend, hold reactive client state or bind Effect to React, Solid, Vue or Svelte.
- [Integrating with web frameworks](references/integrating-with-web-frameworks.md): Run Effect inside React Router, SvelteKit, TanStack Query or Zero.
- [Writing command-line tools](references/writing-command-line-tools.md): Parse arguments, prompt, run subprocesses and draw terminal output.
- [Testing](references/testing.md): Test Effects with Vitest or another runner, control time, run documentation examples and drive browsers.
- [Logging, tracing and metrics](references/logging-tracing-and-metrics.md): Export traces, logs and metrics, and inspect running programs.
- [Authentication, authorization and cryptography](references/authentication-authorization-and-cryptography.md): Sign and verify tokens, hash passwords, check permissions and sign users in.
- [Deploying infrastructure and calling cloud APIs](references/deploying-infrastructure-and-calling-cloud-apis.md): Define cloud resources as code and call Cloudflare, AWS, Vercel or Neon APIs.
- [Service SDKs](references/service-sdks.md): Call a specific third-party service with an SDK written in Effect.
- [Streams, concurrency and scheduling](references/streams-concurrency-and-scheduling.md): Process streams, run work concurrently, retry, schedule and coordinate fibers.
- [Editor, lint and documentation tooling](references/editor-lint-and-documentation-tooling.md): Get Effect diagnostics in the editor and type checker, format Effect code and generate documentation.
