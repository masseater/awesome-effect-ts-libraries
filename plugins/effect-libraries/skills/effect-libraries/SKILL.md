---
name: effect-libraries
description: Read before adding a dependency to Effect 4 code or choosing which Effect module or package does a task, such as HTTP, SQL, schemas, AI, CLI, UI, workflows or testing.
---

# effect-libraries

Pick what an Effect 4 program uses for a task from this list, in this order: a module of `effect` itself, an official `@effect/*` package, then a community package. Effect 4 merged the former `@effect/platform`, `@effect/rpc`, `@effect/cluster`, `@effect/sql`, `@effect/ai` and `@effect/workflow` into `effect`, so import those from the subpaths below and never install the Effect 3 packages.

Every package below depends on an `effect` range that includes a stable Effect 4 release. A range that stops below the `effect` in the project means the package lags behind; check its npm page before adding it.

## Running programs on a runtime

Run an Effect program on Node.js, Bun, Deno, the browser or Cloudflare Workers, with the file system, processes and HTTP of that runtime.

- `@effect/platform-node` (effect `^4.2.1`): Node.js services: NodeRuntime.runMain, file system, path, child processes, HTTP server and client, sockets. Use for any Node.js entry point. Provide NodeServices.layer and start with NodeRuntime.runMain.
- `@effect/platform-bun` (effect `^4.2.1`): The same services for the Bun runtime, including Bun.serve as the HTTP server. Use when the program runs on Bun.
- `@effect/platform-deno` (effect `^4.2.1`): The same services for the Deno runtime. Use when the program runs on Deno.
- `@effect/platform-browser` (effect `^4.2.1`): Browser services: fetch, storage, clipboard, geolocation, permissions and web workers. Use in browser code that needs platform services beyond the core modules.
- `@effect/platform-cloudflare` (effect `^4.2.1`): Cloudflare Workers and Durable Objects as Effect services and HTTP handlers. Use to write a Worker or a Durable Object as an Effect program.

## Validating and encoding data

Describe data once and decode, validate, encode or convert it to and from JSON, YAML, TOML, CSV, XML and binary formats.

- `effect`: Schema, SchemaGetter, SchemaTransformation, JsonSchema. Schemas that decode, encode and validate values, derive JSON Schema and Standard Schema, and back errors and classes. Use for every boundary where untyped data enters. Do not add zod or another validator next to it.
- `effect/encoding`: Yaml, Toml, Jsonc, Json5, Csv, Xml, Ini, Ndjson, Base64, Hex, Tar, Zip. Readers and writers for common text and archive formats that plug into Schema. Use before reaching for js-yaml, toml, csv-parse or an archive library.
- `effect/schema`: Model, VariantSchema. Domain models with variants for the database, JSON input and JSON output of the same entity. Use when one entity needs different shapes for insert, update and API responses.
- `@thomasfosterau/effect-parse` (effect `^4.0.0`): Parser combinators ported from Rust's nom and winnow, for text and bytes. Use to parse a custom text or binary format that no encoding module covers.
- `effect-grammar` (effect `>=4.0.0-rc.112 <5`): Bidirectional grammar combinators that become Schema codecs, so one grammar both parses and prints. Use when a text format must round-trip through parse and print.
- `effect-units` (effect `^4.0.0`): Quantities with units whose conversions are checked by the type system. Use when values carry physical or monetary units.

## Calling HTTP and GraphQL APIs

Call REST, OpenAPI or GraphQL services with typed requests, retries and decoded responses.

- `effect/http`: HttpClient, HttpClientRequest, HttpClientResponse, FetchHttpClient. An HTTP client with middleware, retries, tracing and Schema decoding of responses. Use for every outgoing HTTP call instead of fetch or axios.
- `effect/http-api`: HttpApiClient. A client derived from an HttpApi definition, with no code generation. Use when the server is also written with HttpApi.
- `@effect/openapi-generator` (effect `^4.2.1`): Generates Schema types, HttpClient clients and HttpApi modules from an OpenAPI document. Use for a third-party REST API that publishes OpenAPI.
- `effect/graphql`: GraphQLClient. A GraphQL client whose operations are typed by Schema. Use to call a GraphQL API.
- `@effect/graphql-generator` (effect `^4.2.1`): Generates GraphQL operations and Schema types from GraphQL documents. Use with GraphQLClient when the operations live in .graphql files.

## Serving HTTP, RPC and GraphQL

Serve an API with typed endpoints, middleware, OpenAPI documentation, RPC or GraphQL.

- `effect/http-api`: HttpApi, HttpApiGroup, HttpApiEndpoint, HttpApiBuilder, HttpApiMiddleware, HttpApiSecurity, HttpApiScalar, OpenApi. Declares an API once and derives the server, the client and OpenAPI documentation from it. Use for a public or REST-shaped API. Prefer it over hand-written routes.
- `effect/http`: HttpRouter, HttpServer, HttpMiddleware, HttpServerResponse, HttpStaticServer. A router and server for handlers that do not fit an HttpApi, such as webhooks, static files and streaming. Use for low-level routes next to an HttpApi.
- `effect/rpc`: Rpc, RpcGroup, RpcServer, RpcClient, RpcSerialization. Typed procedure calls over HTTP, WebSocket, workers or sockets, with streaming responses. Use between services or a frontend and backend that are both written with Effect.
- `effect/graphql`: GraphQL, GraphQLGroup, GraphQLResolver, GraphQLMiddleware. A code-first GraphQL server built from Schema. Use when clients need GraphQL.
- `effect-orpc` (effect `>=4.0.0`): Runs oRPC procedures as Effects. Use only when an existing oRPC API has to stay; new APIs use HttpApi or Rpc.

## Using SQL databases

Query and migrate a SQL database with typed rows, transactions and batched requests.

- `effect/sql`: SqlClient, SqlSchema, SqlResolver, SqlModel, Migrator, MigratorFileSystem. The SQL client interface, tagged-template statements, Schema-typed queries, request batching and migrations. Use as the only SQL layer; pick one of the drivers below for the database.
- `@effect/sql-pg` (effect `^4.2.1`): PostgreSQL driver for SqlClient. Use for PostgreSQL.
- `@effect/sql-pglite` (effect `^4.2.1`): PGlite driver, PostgreSQL in WebAssembly. Use for PostgreSQL in the browser or in tests without a server.
- `@effect/sql-sqlite-node` (effect `^4.2.1`): SQLite driver for Node.js. Use for SQLite on Node.js.
- `@effect/sql-sqlite-bun` (effect `^4.2.1`): SQLite driver for bun:sqlite. Use for SQLite on Bun.
- `@effect/sql-sqlite-wasm` (effect `^4.2.1`): SQLite in WebAssembly for the browser. Use for SQLite in the browser.
- `@effect/sql-sqlite-react-native` (effect `^4.2.1`): SQLite driver for React Native. Use for SQLite in a React Native app.
- `@effect/sql-sqlite-do` (effect `^4.2.1`): SQLite storage of Cloudflare Durable Objects. Use inside a Durable Object.
- `@effect/sql-d1` (effect `^4.2.1`): Cloudflare D1 driver. Use for D1.
- `@effect/sql-libsql` (effect `^4.2.1`): libSQL and Turso driver. Use for libSQL or Turso.
- `@effect/sql-mysql2` (effect `^4.2.1`): MySQL driver on mysql2. Use for MySQL or MariaDB.
- `@effect/sql-mssql` (effect `^4.2.1`): Microsoft SQL Server driver. Use for SQL Server.
- `@effect/sql-clickhouse` (effect `^4.2.1`): ClickHouse driver. Use for ClickHouse.
- `effect-qb` (effect `>=4.0.0 <5.0.0`): A typed query builder that renders per dialect and runs through SqlClient. Use when queries are built dynamically and tagged templates get hard to type.

## Using document stores and BaaS

Work with DynamoDB, Firebase or Supabase from Effect.

- `effect-dynamodb` (effect `^4.2.0`): A Schema-driven DynamoDB ORM with single-table design and geo queries. Use for DynamoDB.
- `effect-firebase` (effect `^4.0.0`): Firestore schemas, models and Firebase adapters. Use for Firebase and Firestore.
- `supabase-effect` (effect `^4.0.0`): A wrapper around the Supabase JS client. Use for Supabase.

## Caching, rate limiting and key-value storage

Cache results, persist queues, limit request rates, break circuits or store keys and values.

- `effect`: Cache, ScopedCache, RcMap, Pool, Semaphore. In-memory caches, reference-counted resources, pools and semaphores. Use for caching and limiting concurrency inside one process.
- `effect/persistence`: KeyValueStore, PersistedCache, PersistedQueue, RateLimiter, CircuitBreaker, Redis. Key-value stores, caches and queues that survive restarts, a distributed rate limiter, a circuit breaker and a Redis backend. Use when the state must outlive the process or be shared between processes.

## Running jobs, workflows and actors

Run background jobs, durable workflows that survive restarts, cron jobs or sharded actors.

- `effect/workflow`: Workflow, Activity, DurableClock, DurableDeferred, DurableQueue, WorkflowEngine. Durable workflows whose steps are replayed after a crash. Use for long-running processes that must resume where they stopped.
- `effect/cluster`: Entity, Sharding, ClusterCron, Singleton, ClusterWorkflowEngine, SqlMessageStorage. Sharded entities (actors), singletons and cron across a cluster, with messages stored in SQL. Use when work is spread over several machines.
- `effect-mq` (effect `^4.0.4`): Background jobs with Schema definitions, a worker runtime and a PostgreSQL store. Use for a job queue on PostgreSQL without running a cluster.
- `@wmaurer/effect-sql-pg-boss` (effect `^4.0.6`): Sends and works pg-boss jobs inside @effect/sql-pg transactions. Use when pg-boss is already the job queue.
- `effect-inngest` (effect `^4.0.0`): Inngest functions whose steps are Effects. Use when Inngest runs the workflows.
- `effect-hatchet` (effect `^4.0.0`): Hatchet bindings with an in-memory implementation for tests. Use when Hatchet runs the workflows.
- `@t0ster/restate-effect` (effect `^4.1.0`): Restate services whose handlers are Effects with typed errors across calls. Use when Restate runs the workflows.
- `effect-workflow-lambda` (effect `^4.0.0`): A WorkflowEngine on AWS Lambda and SQS. Use to run effect/workflow on AWS Lambda.
- `effect-encore` (effect `>=4.1.0 <5`): Declarative actors and durable workflows on top of effect/cluster. Use when effect/cluster entities feel too low level.
- `effect-cqrs` (effect `^4.0.6`): CQRS and event sourcing with aggregates, commands and SQL event stores. Use for event-sourced aggregates.

## Syncing data between devices

Keep an append-only log of events in sync between clients and a server, encrypted or not.

- `effect/eventlog`: EventLog, EventGroup, EventJournal, EventLogRemote, EventLogServer, SqlEventJournal. An event log replicated between clients and a server, with optional end-to-end encryption. Use for local-first apps.

## Calling language models and building agents

Call language models, give them tools, stream responses, build agents and MCP servers or clients.

- `effect/ai`: LanguageModel, Chat, Tool, Toolkit, Prompt, EmbeddingModel, DecisionModel, Skill. A provider-independent interface for text generation, structured output, tool calls, embeddings and agent skills. Use for every model call; choose a provider package below.
- `effect/ai`: McpServer, McpClient. Model Context Protocol servers and clients whose tools and resources are Schema-typed. Use to expose or consume MCP tools.
- `@effect/ai-anthropic` (effect `^4.2.1`): Anthropic provider for effect/ai. Use for Claude models.
- `@effect/ai-openai` (effect `^4.2.1`): OpenAI provider for effect/ai. Use for OpenAI models.
- `@effect/ai-openai-compat` (effect `^4.2.1`): Provider for any API compatible with OpenAI. Use for local or third-party servers that speak the OpenAI API.
- `@effect/ai-openrouter` (effect `^4.2.1`): OpenRouter provider for effect/ai. Use to reach many models through OpenRouter.
- `@effect/ai-amazon-bedrock` (effect `^4.2.1`): Amazon Bedrock provider for effect/ai. Use for models on Bedrock.
- `@effect/ai-cloudflare` (effect `^4.2.1`): Cloudflare Workers AI provider for DecisionModel. Use for decisions made by Workers AI models.
- `@effect/ai-typesafe` (effect `^4.2.1`): TypeSafe provider for DecisionModel. Use for decisions made by TypeSafe models.
- `ai-effect` (effect `^4`): The Vercel AI SDK wrapped in Effects and Streams with typed errors. Use only when a project already depends on the Vercel AI SDK.
- `@gjermundgaraba/effect-actions` (effect `~4.2.0`): Defines an action once with Schema and serves it over HTTP, MCP, an AI toolkit and a CLI. Use when the same operation must be reachable by people, programs and agents.
- `@jpowersdev/effect-agent` (effect `^4.1.0`): Drives the Claude Code and Codex CLIs with resumable sessions and one event stream. Use to run coding agents from an Effect program.
- `effect-claudecode` (effect `^4.0.0-beta.80`): Claude Code plugins written with Effect: hooks, skills, settings and MCP servers. Use to write a Claude Code plugin in Effect.

## Building chat bots

Build a bot for Discord, Slack, Microsoft Teams, Telegram or WhatsApp.

- `effect/chat`: Chat, ChatHandler, ChatThread, ChatMessage, ChatMarkdown. A chat bot written once for every platform adapter. Use for a bot; add the adapter for each platform.
- `@effect/chat-discord` (effect `^4.2.1`): Discord adapter for effect/chat. Use for Discord through effect/chat.
- `@effect/chat-slack` (effect `^4.2.1`): Slack adapter for effect/chat. Use for Slack.
- `@effect/chat-teams` (effect `^4.2.1`): Microsoft Teams adapter for effect/chat. Use for Teams.
- `@effect/chat-telegram` (effect `^4.2.1`): Telegram Bot API adapter for effect/chat. Use for Telegram.
- `@effect/chat-whatsapp` (effect `^4.2.1`): WhatsApp Cloud API adapter for effect/chat. Use for WhatsApp.
- `dfx` (effect `^4.0.0`): A full Discord library with the gateway, REST and interactions. Use when a Discord bot needs gateway events or API calls that effect/chat does not cover.

## Building user interfaces and client state

Build a frontend, hold reactive client state or bind Effect to React, Solid, Vue or Svelte.

- `effect/ui`: Component, View, Router, Query, Validation. Effect UI, a frontend library whose components, routing and data loading are Effects, rendered to HTML by effect/ui/html. Use for a new frontend written entirely in Effect.
- `effect/reactivity`: Atom, AtomRegistry, AsyncResult, AtomHttpApi, AtomRpc. Atoms: reactive state that can run Effects and call HttpApi or Rpc. Use for client state in any framework; bind it with an atom package below.
- `@effect/atom-react` (effect `^4.2.1`): React hooks for effect/reactivity atoms. Use in React.
- `@effect/atom-solid` (effect `^4.2.1`): SolidJS bindings for atoms. Use in Solid.
- `@effect/atom-vue` (effect `^4.2.1`): Vue bindings for atoms. Use in Vue.
- `effect-atom-svelte` (effect `~4.1.0 || ~4.2.0`): Svelte 5 bindings for atoms, with async atoms awaitable in markup. Use in Svelte.
- `@effect/ui-native` (effect `^4.2.1`): Renders Effect UI on React Native's Fabric without React. Use for a mobile app in Effect UI.
- `@effect/ui-devtools` (effect `^4.2.1`): An inspector, overlay and MCP server for Effect UI's message log. Use while developing an Effect UI app.
- `foldkit` (effect `~4.1.0`): A frontend framework in the Elm Architecture whose commands are Effects. Use when an Elm-style model and update loop is wanted instead of Effect UI.
- `@lucas-barake/effect-form` (effect `^4.0.0`): Forms validated with Schema, with React bindings. Use for forms in React.
- `effect-machine` (effect `>=4.0.0 <5`): Schema-first state machines with transitions checked at compile time. Use for flows with explicit states, such as checkouts and wizards.

## Integrating with web frameworks

Run Effect inside React Router, SvelteKit, TanStack Query or Zero.

- `react-router-effect` (effect `^4.1.0`): React Router framework-mode loaders and actions written as Effects. Use in a React Router app.
- `svelte-effect-runtime` (effect `^4.0.0`): An Effect runtime for Svelte components and SvelteKit. Use in a Svelte or SvelteKit app.
- `effect-query` (effect `^4.0.0-beta.23`): TanStack Query adapters for Rpc and HttpApi clients. Use when TanStack Query already manages server state.
- `effect-zero` (effect `^4.0.0`): Zero mutators written as Effects. Use with Rocicorp Zero.
- `effect-start` (effect `^4.0.7`): A declarative full-stack app framework on Effect. Use to start a full-stack app with routing and server code in one place.

## Writing command-line tools

Parse arguments, prompt, run subprocesses and draw terminal output.

- `effect/cli`: Command, Argument, Flag, Prompt, Completions. Commands, arguments, flags, prompts, help and shell completions. Use for every CLI instead of commander or yargs.
- `effect/process`: ChildProcess, CommandLine. Spawns subprocesses with streamed output and parses command lines. Use instead of execa or child_process.
- `effect`: Terminal, Stdio, Glob, IgnoreFile, FileSystem, Path. Terminal input and output, file system, glob and ignore files. Use for file and terminal work in a CLI.
- `@effect/ui-opentui` (effect `^4.2.1`): Renders Effect UI in the terminal through OpenTUI. Use for an interactive terminal UI.
- `effect-boxes` (effect `>=4.0.0`): Flex, container and grid layout for terminal text. Use for static terminal layouts and reports.
- `effective-progress` (effect `^4.0.0-rc.112`): Nested progress bars for CLIs. Use to show progress of long tasks.

## Testing

Test Effects with Vitest or another runner, control time, run documentation examples and drive browsers.

- `@effect/vitest` (effect `^4.2.1`): it.effect, it.layer and property tests for Vitest. Use for every test of Effect code.
- `effect/testing`: TestClock, TestConsole, TestSchema. A controllable clock, a captured console and Schema-driven test data. Use to test timeouts, schedules and output.
- `@effect/doctest` (effect `^4.2.1`): Runs the examples in JSDoc as Vitest tests. Use to keep documentation examples working.
- `effect-playwright` (effect `^4.0.0`): Playwright as Effect services and layers. Use for browser tests and scraping.
- `effect-bdd` (effect `^4.2.1`): Runs Gherkin feature files with steps written as Effects. Use when specifications are written in Gherkin.
- `effect-rstest` (effect `>=4.0.7 <5.0.0`): Effect helpers for Rstest. Use when the test runner is Rstest.
- `effect-bun-test` (effect `^3.19.0 || ^4.0.0`): Effect helpers for bun test. Use when the test runner is bun test.

## Logging, tracing and metrics

Export traces, logs and metrics, and inspect running programs.

- `effect/observability`: Otlp, OtlpTracer, OtlpLogger, OtlpMetrics, PrometheusMetrics. OTLP exporters for traces, logs and metrics, and a Prometheus endpoint, without the OpenTelemetry SDK. Use by default; it has no dependencies.
- `@effect/opentelemetry` (effect `^4.2.1`): Bridges Effect to the OpenTelemetry SDK for Node.js and the web. Use only when the OpenTelemetry SDK is needed, such as for its instrumentations.
- `effect/devtools`: DevTools. Sends spans and metrics to the Effect DevTools. Use during development.
- `effect-wide-event` (effect `>=4.0.0`): One structured event per request. Use for wide-event logging.

## Authentication, authorization and cryptography

Sign and verify tokens, hash passwords, check permissions and sign users in.

- `effect/jose`: Jwt, Jws, Jwe, Jwk, Jwks. JWT, JWS, JWE and JWK on WebCrypto. Use instead of jose or jsonwebtoken.
- `effect/crypto`: Password, Digest, SecureRandom, Signature, Aead, Mac. Password hashing, digests, random values, signatures and authenticated encryption. Use instead of bcrypt or node:crypto.
- `effect/http-api`: HttpApiSecurity, HttpApiMiddleware. Bearer, API key, basic and cookie security for HttpApi endpoints. Use to protect HttpApi endpoints.
- `gatehouse-effect` (effect `^4.2.0`): RBAC, ABAC and ReBAC authorization policies. Use for authorization rules.
- `@qadi/core` (effect `^4.0.0`): An authorization engine with explainable decisions and field-level permissions. Use when decisions must be explained or limited to fields.
- `@yielded/auth` (effect `^4.0.0-rc.112`): Authentication, sessions and identity workflows. Use to build sign-in and sessions.
- `effect-logto` (effect `^4.0.0`): A Logto client for the Management, Account and Experience APIs. Use with Logto.

## Deploying infrastructure and calling cloud APIs

Define cloud resources as code and call Cloudflare, AWS or Vercel APIs.

- `alchemy` (effect `~4.2.0`): Infrastructure as code written as Effect programs. Use to define Cloudflare, AWS and other resources.
- `@distilled.cloud/cloudflare` (effect `~4.1.7`): A generated Cloudflare API client with typed errors. Use to call the Cloudflare API.
- `@distilled.cloud/aws` (effect `~4.1.7`): A generated AWS API client with typed errors. Use to call AWS APIs.
- `effect-cf` (effect `^4.1.0`): Primitives for Cloudflare Workers bindings. Use for bindings that @effect/platform-cloudflare does not wrap.
- `effect-vercel` (effect `^4.1.0`): Vercel AI Gateway, OIDC, OTLP flushing and Postgres pools. Use on Vercel.

## Service SDKs

Call a specific third-party service with an SDK written in Effect.

- `@timmo001/effect-gh` (effect `^4.1.0`): GitHub REST and GraphQL APIs with typed errors. Use for GitHub.
- `effect-attio` (effect `^4.0.0`): The Attio REST API on HttpClient. Use for Attio.
- `@putdotio/sdk` (effect `^4.2.0`): The put.io API. Use for put.io.

## Streams, concurrency and scheduling

Process streams, run work concurrently, retry, schedule and coordinate fibers.

- `effect`: Stream, Sink, Channel, Queue, PubSub, Schedule, Cron, FiberSet, FiberMap, Deferred, Latch. Streams, queues, publish and subscribe, retries and schedules, cron expressions and fiber collections. Use instead of RxJS, p-limit, p-retry or node-cron.
- `effect/workers`: Worker, WorkerRunner. Runs Effects in web workers and worker threads. Use to move CPU-bound work off the main thread.
- `effect/socket`: Socket, SocketServer. WebSocket and TCP sockets as Effects and streams. Use for raw socket connections.

## Editor, lint and documentation tooling

Get Effect diagnostics in the editor and type checker, format Effect code and generate documentation.

- `@effect/tsgo`: Effect diagnostics and refactors for TypeScript-Go (tsgo). Use with TypeScript 7.
- `@effect/language-service`: Effect diagnostics and refactors as a TypeScript language service plugin. Use with TypeScript 5 and 6.
- `@effect/dprint`: A dprint plugin that stacks fluent chains and groups imports for Effect code. Use when dprint formats the code.
- `@effect/docgen` (effect `^4.2.1`): Generates documentation from JSDoc and checks its examples. Use for documentation sites of libraries.
- `effect-analyzer` (effect `^4.0.7`): Static analysis that extracts structure, complexity and diagrams from Effect code. Use to visualize or measure an Effect codebase.
