# Awesome Effect 4 libraries

Modules of [Effect](https://effect.website) 4 and the packages that work with it, sorted by what you want to do. Each section lists the core module first, then the official `@effect/*` packages, then community packages.

Only Effect 4 is listed. Every package here depends on an `effect` range that includes a stable Effect 4 release, and every module exists in the current `effect` release. The [refresh workflow](https://github.com/masseater/awesome-effect-ts-libraries/actions/workflows/refresh.yml) checks this against npm every week and lets Claude fix, add and remove entries. The same list is the `effect-libraries` skill of this repository's Claude Code plugin.

## Contents

- [Running programs on a runtime](#running-programs-on-a-runtime)
- [Validating and encoding data](#validating-and-encoding-data)
- [Calling HTTP and GraphQL APIs](#calling-http-and-graphql-apis)
- [Serving HTTP, RPC and GraphQL](#serving-http-rpc-and-graphql)
- [Using SQL databases](#using-sql-databases)
- [Using document stores and BaaS](#using-document-stores-and-baas)
- [Caching, rate limiting and key-value storage](#caching-rate-limiting-and-key-value-storage)
- [Running jobs, workflows and actors](#running-jobs-workflows-and-actors)
- [Syncing data between devices](#syncing-data-between-devices)
- [Calling language models and building agents](#calling-language-models-and-building-agents)
- [Building chat bots](#building-chat-bots)
- [Building user interfaces and client state](#building-user-interfaces-and-client-state)
- [Integrating with web frameworks](#integrating-with-web-frameworks)
- [Writing command-line tools](#writing-command-line-tools)
- [Testing](#testing)
- [Logging, tracing and metrics](#logging-tracing-and-metrics)
- [Authentication, authorization and cryptography](#authentication-authorization-and-cryptography)
- [Deploying infrastructure and calling cloud APIs](#deploying-infrastructure-and-calling-cloud-apis)
- [Service SDKs](#service-sdks)
- [Streams, concurrency and scheduling](#streams-concurrency-and-scheduling)
- [Editor, lint and documentation tooling](#editor-lint-and-documentation-tooling)

## Running programs on a runtime

Run an Effect program on Node.js, Bun, Deno, the browser or Cloudflare Workers, with the file system, processes and HTTP of that runtime.

- [`@effect/platform-node`](https://www.npmjs.com/package/@effect/platform-node) - Node.js services: NodeRuntime.runMain, file system, path, child processes, HTTP server and client, sockets. Use for any Node.js entry point. Provide NodeServices.layer and start with NodeRuntime.runMain. <sub>effect `^4.2.1`</sub>
- [`@effect/platform-bun`](https://www.npmjs.com/package/@effect/platform-bun) - The same services for the Bun runtime, including Bun.serve as the HTTP server. Use when the program runs on Bun. <sub>effect `^4.2.1`</sub>
- [`@effect/platform-deno`](https://www.npmjs.com/package/@effect/platform-deno) - The same services for the Deno runtime. Use when the program runs on Deno. <sub>effect `^4.2.1`</sub>
- [`@effect/platform-browser`](https://www.npmjs.com/package/@effect/platform-browser) - Browser services: fetch, storage, clipboard, geolocation, permissions and web workers. Use in browser code that needs platform services beyond the core modules. <sub>effect `^4.2.1`</sub>
- [`@effect/platform-cloudflare`](https://www.npmjs.com/package/@effect/platform-cloudflare) - Cloudflare Workers and Durable Objects as Effect services and HTTP handlers. Use to write a Worker or a Durable Object as an Effect program. <sub>effect `^4.2.1`</sub>

## Validating and encoding data

Describe data once and decode, validate, encode or convert it to and from JSON, YAML, TOML, CSV, XML and binary formats.

- **`effect`** [`Schema`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Schema.ts), [`SchemaGetter`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/SchemaGetter.ts), [`SchemaTransformation`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/SchemaTransformation.ts), [`JsonSchema`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/JsonSchema.ts) - Schemas that decode, encode and validate values, derive JSON Schema and Standard Schema, and back errors and classes. Use for every boundary where untyped data enters. Do not add zod or another validator next to it.
- **`effect/encoding`** [`Yaml`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Yaml.ts), [`Toml`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Toml.ts), [`Jsonc`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Jsonc.ts), [`Json5`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Json5.ts), [`Csv`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Csv.ts), [`Xml`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Xml.ts), [`Ini`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Ini.ts), [`Ndjson`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Ndjson.ts), [`Base64`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Base64.ts), [`Hex`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Hex.ts), [`Tar`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Tar.ts), [`Zip`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/encoding/Zip.ts) - Readers and writers for common text and archive formats that plug into Schema. Use before reaching for js-yaml, toml, csv-parse or an archive library.
- **`effect/schema`** [`Model`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/schema/Model.ts), [`VariantSchema`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/schema/VariantSchema.ts) - Domain models with variants for the database, JSON input and JSON output of the same entity. Use when one entity needs different shapes for insert, update and API responses.
- [`@thomasfosterau/effect-parse`](https://www.npmjs.com/package/@thomasfosterau/effect-parse) - Parser combinators ported from Rust's nom and winnow, for text and bytes. Use to parse a custom text or binary format that no encoding module covers. <sub>effect `^4.0.0`</sub>
- [`effect-grammar`](https://www.npmjs.com/package/effect-grammar) - Bidirectional grammar combinators that become Schema codecs, so one grammar both parses and prints. Use when a text format must round-trip through parse and print. <sub>effect `>=4.0.0-rc.112 <5`</sub>
- [`effect-units`](https://www.npmjs.com/package/effect-units) - Quantities with units whose conversions are checked by the type system. Use when values carry physical or monetary units. <sub>effect `^4.0.0`</sub>

## Calling HTTP and GraphQL APIs

Call REST, OpenAPI or GraphQL services with typed requests, retries and decoded responses.

- **`effect/http`** [`HttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClient.ts), [`HttpClientRequest`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClientRequest.ts), [`HttpClientResponse`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpClientResponse.ts), [`FetchHttpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/FetchHttpClient.ts) - An HTTP client with middleware, retries, tracing and Schema decoding of responses. Use for every outgoing HTTP call instead of fetch or axios.
- **`effect/http-api`** [`HttpApiClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiClient.ts) - A client derived from an HttpApi definition, with no code generation. Use when the server is also written with HttpApi.
- [`@effect/openapi-generator`](https://www.npmjs.com/package/@effect/openapi-generator) - Generates Schema types, HttpClient clients and HttpApi modules from an OpenAPI document. Use for a third-party REST API that publishes OpenAPI. <sub>effect `^4.2.1`</sub>
- **`effect/graphql`** [`GraphQLClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/graphql/GraphQLClient.ts) - A GraphQL client whose operations are typed by Schema. Use to call a GraphQL API.
- [`@effect/graphql-generator`](https://www.npmjs.com/package/@effect/graphql-generator) - Generates GraphQL operations and Schema types from GraphQL documents. Use with GraphQLClient when the operations live in .graphql files. <sub>effect `^4.2.1`</sub>

## Serving HTTP, RPC and GraphQL

Serve an API with typed endpoints, middleware, OpenAPI documentation, RPC or GraphQL.

- **`effect/http-api`** [`HttpApi`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApi.ts), [`HttpApiGroup`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiGroup.ts), [`HttpApiEndpoint`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiEndpoint.ts), [`HttpApiBuilder`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiBuilder.ts), [`HttpApiMiddleware`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiMiddleware.ts), [`HttpApiSecurity`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiSecurity.ts), [`HttpApiScalar`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiScalar.ts), [`OpenApi`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/OpenApi.ts) - Declares an API once and derives the server, the client and OpenAPI documentation from it. Use for a public or REST-shaped API. Prefer it over hand-written routes.
- **`effect/http`** [`HttpRouter`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpRouter.ts), [`HttpServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpServer.ts), [`HttpMiddleware`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpMiddleware.ts), [`HttpServerResponse`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpServerResponse.ts), [`HttpStaticServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http/HttpStaticServer.ts) - A router and server for handlers that do not fit an HttpApi, such as webhooks, static files and streaming. Use for low-level routes next to an HttpApi.
- **`effect/rpc`** [`Rpc`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/rpc/Rpc.ts), [`RpcGroup`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/rpc/RpcGroup.ts), [`RpcServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/rpc/RpcServer.ts), [`RpcClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/rpc/RpcClient.ts), [`RpcSerialization`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/rpc/RpcSerialization.ts) - Typed procedure calls over HTTP, WebSocket, workers or sockets, with streaming responses. Use between services or a frontend and backend that are both written with Effect.
- **`effect/graphql`** [`GraphQL`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/graphql/GraphQL.ts), [`GraphQLGroup`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/graphql/GraphQLGroup.ts), [`GraphQLResolver`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/graphql/GraphQLResolver.ts), [`GraphQLMiddleware`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/graphql/GraphQLMiddleware.ts) - A code-first GraphQL server built from Schema. Use when clients need GraphQL.
- [`effect-orpc`](https://www.npmjs.com/package/effect-orpc) - Runs oRPC procedures as Effects. Use only when an existing oRPC API has to stay; new APIs use HttpApi or Rpc. <sub>effect `>=4.0.0`</sub>

## Using SQL databases

Query and migrate a SQL database with typed rows, transactions and batched requests.

- **`effect/sql`** [`SqlClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/sql/SqlClient.ts), [`SqlSchema`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/sql/SqlSchema.ts), [`SqlResolver`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/sql/SqlResolver.ts), [`SqlModel`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/sql/SqlModel.ts), [`Migrator`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/sql/Migrator.ts), [`MigratorFileSystem`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/sql/MigratorFileSystem.ts) - The SQL client interface, tagged-template statements, Schema-typed queries, request batching and migrations. Use as the only SQL layer; pick one of the drivers below for the database.
- [`@effect/sql-pg`](https://www.npmjs.com/package/@effect/sql-pg) - PostgreSQL driver for SqlClient. Use for PostgreSQL. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-pglite`](https://www.npmjs.com/package/@effect/sql-pglite) - PGlite driver, PostgreSQL in WebAssembly. Use for PostgreSQL in the browser or in tests without a server. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-sqlite-node`](https://www.npmjs.com/package/@effect/sql-sqlite-node) - SQLite driver for Node.js. Use for SQLite on Node.js. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-sqlite-bun`](https://www.npmjs.com/package/@effect/sql-sqlite-bun) - SQLite driver for bun:sqlite. Use for SQLite on Bun. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-sqlite-wasm`](https://www.npmjs.com/package/@effect/sql-sqlite-wasm) - SQLite in WebAssembly for the browser. Use for SQLite in the browser. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-sqlite-react-native`](https://www.npmjs.com/package/@effect/sql-sqlite-react-native) - SQLite driver for React Native. Use for SQLite in a React Native app. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-sqlite-do`](https://www.npmjs.com/package/@effect/sql-sqlite-do) - SQLite storage of Cloudflare Durable Objects. Use inside a Durable Object. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-d1`](https://www.npmjs.com/package/@effect/sql-d1) - Cloudflare D1 driver. Use for D1. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-libsql`](https://www.npmjs.com/package/@effect/sql-libsql) - libSQL and Turso driver. Use for libSQL or Turso. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-mysql2`](https://www.npmjs.com/package/@effect/sql-mysql2) - MySQL driver on mysql2. Use for MySQL or MariaDB. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-mssql`](https://www.npmjs.com/package/@effect/sql-mssql) - Microsoft SQL Server driver. Use for SQL Server. <sub>effect `^4.2.1`</sub>
- [`@effect/sql-clickhouse`](https://www.npmjs.com/package/@effect/sql-clickhouse) - ClickHouse driver. Use for ClickHouse. <sub>effect `^4.2.1`</sub>
- [`effect-qb`](https://www.npmjs.com/package/effect-qb) - A typed query builder that renders per dialect and runs through SqlClient. Use when queries are built dynamically and tagged templates get hard to type. <sub>effect `>=4.0.0 <5.0.0`</sub>

## Using document stores and BaaS

Work with DynamoDB, Firebase or Supabase from Effect.

- [`effect-dynamodb`](https://www.npmjs.com/package/effect-dynamodb) - A Schema-driven DynamoDB ORM with single-table design and geo queries. Use for DynamoDB. <sub>effect `^4.2.0`</sub>
- [`effect-firebase`](https://www.npmjs.com/package/effect-firebase) - Firestore schemas, models and Firebase adapters. Use for Firebase and Firestore. <sub>effect `^4.0.0`</sub>
- [`supabase-effect`](https://www.npmjs.com/package/supabase-effect) - A wrapper around the Supabase JS client. Use for Supabase. <sub>effect `^4.0.0`</sub>

## Caching, rate limiting and key-value storage

Cache results, persist queues, limit request rates, break circuits or store keys and values.

- **`effect`** [`Cache`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Cache.ts), [`ScopedCache`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ScopedCache.ts), [`RcMap`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/RcMap.ts), [`Pool`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Pool.ts), [`Semaphore`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Semaphore.ts) - In-memory caches, reference-counted resources, pools and semaphores. Use for caching and limiting concurrency inside one process.
- **`effect/persistence`** [`KeyValueStore`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/persistence/KeyValueStore.ts), [`PersistedCache`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/persistence/PersistedCache.ts), [`PersistedQueue`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/persistence/PersistedQueue.ts), [`RateLimiter`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/persistence/RateLimiter.ts), [`CircuitBreaker`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/persistence/CircuitBreaker.ts), [`Redis`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/persistence/Redis.ts) - Key-value stores, caches and queues that survive restarts, a distributed rate limiter, a circuit breaker and a Redis backend. Use when the state must outlive the process or be shared between processes.

## Running jobs, workflows and actors

Run background jobs, durable workflows that survive restarts, cron jobs or sharded actors.

- **`effect/workflow`** [`Workflow`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workflow/Workflow.ts), [`Activity`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workflow/Activity.ts), [`DurableClock`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workflow/DurableClock.ts), [`DurableDeferred`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workflow/DurableDeferred.ts), [`DurableQueue`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workflow/DurableQueue.ts), [`WorkflowEngine`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workflow/WorkflowEngine.ts) - Durable workflows whose steps are replayed after a crash. Use for long-running processes that must resume where they stopped.
- **`effect/cluster`** [`Entity`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cluster/Entity.ts), [`Sharding`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cluster/Sharding.ts), [`ClusterCron`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cluster/ClusterCron.ts), [`Singleton`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cluster/Singleton.ts), [`ClusterWorkflowEngine`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cluster/ClusterWorkflowEngine.ts), [`SqlMessageStorage`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cluster/SqlMessageStorage.ts) - Sharded entities (actors), singletons and cron across a cluster, with messages stored in SQL. Use when work is spread over several machines.
- [`effect-mq`](https://www.npmjs.com/package/effect-mq) - Background jobs with Schema definitions, a worker runtime and a PostgreSQL store. Use for a job queue on PostgreSQL without running a cluster. <sub>effect `^4.0.4`</sub>
- [`@wmaurer/effect-sql-pg-boss`](https://www.npmjs.com/package/@wmaurer/effect-sql-pg-boss) - Sends and works pg-boss jobs inside @effect/sql-pg transactions. Use when pg-boss is already the job queue. <sub>effect `^4.0.6`</sub>
- [`effect-inngest`](https://www.npmjs.com/package/effect-inngest) - Inngest functions whose steps are Effects. Use when Inngest runs the workflows. <sub>effect `^4.0.0`</sub>
- [`effect-hatchet`](https://www.npmjs.com/package/effect-hatchet) - Hatchet bindings with an in-memory implementation for tests. Use when Hatchet runs the workflows. <sub>effect `^4.0.0`</sub>
- [`@t0ster/restate-effect`](https://www.npmjs.com/package/@t0ster/restate-effect) - Restate services whose handlers are Effects with typed errors across calls. Use when Restate runs the workflows. <sub>effect `^4.1.0`</sub>
- [`effect-workflow-lambda`](https://www.npmjs.com/package/effect-workflow-lambda) - A WorkflowEngine on AWS Lambda and SQS. Use to run effect/workflow on AWS Lambda. <sub>effect `^4.0.0`</sub>
- [`effect-encore`](https://www.npmjs.com/package/effect-encore) - Declarative actors and durable workflows on top of effect/cluster. Use when effect/cluster entities feel too low level. <sub>effect `>=4.1.0 <5`</sub>
- [`effect-cqrs`](https://www.npmjs.com/package/effect-cqrs) - CQRS and event sourcing with aggregates, commands and SQL event stores. Use for event-sourced aggregates. <sub>effect `^4.0.6`</sub>

## Syncing data between devices

Keep an append-only log of events in sync between clients and a server, encrypted or not.

- **`effect/eventlog`** [`EventLog`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLog.ts), [`EventGroup`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventGroup.ts), [`EventJournal`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventJournal.ts), [`EventLogRemote`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLogRemote.ts), [`EventLogServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/EventLogServer.ts), [`SqlEventJournal`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/eventlog/SqlEventJournal.ts) - An event log replicated between clients and a server, with optional end-to-end encryption. Use for local-first apps.

## Calling language models and building agents

Call language models, give them tools, stream responses, build agents and MCP servers or clients.

- **`effect/ai`** [`LanguageModel`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/LanguageModel.ts), [`Chat`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/Chat.ts), [`Tool`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/Tool.ts), [`Toolkit`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/Toolkit.ts), [`Prompt`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/Prompt.ts), [`EmbeddingModel`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/EmbeddingModel.ts), [`DecisionModel`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/DecisionModel.ts), [`Skill`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/Skill.ts) - A provider-independent interface for text generation, structured output, tool calls, embeddings and agent skills. Use for every model call; choose a provider package below.
- **`effect/ai`** [`McpServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/McpServer.ts), [`McpClient`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ai/McpClient.ts) - Model Context Protocol servers and clients whose tools and resources are Schema-typed. Use to expose or consume MCP tools.
- [`@effect/ai-anthropic`](https://www.npmjs.com/package/@effect/ai-anthropic) - Anthropic provider for effect/ai. Use for Claude models. <sub>effect `^4.2.1`</sub>
- [`@effect/ai-openai`](https://www.npmjs.com/package/@effect/ai-openai) - OpenAI provider for effect/ai. Use for OpenAI models. <sub>effect `^4.2.1`</sub>
- [`@effect/ai-openai-compat`](https://www.npmjs.com/package/@effect/ai-openai-compat) - Provider for any API compatible with OpenAI. Use for local or third-party servers that speak the OpenAI API. <sub>effect `^4.2.1`</sub>
- [`@effect/ai-openrouter`](https://www.npmjs.com/package/@effect/ai-openrouter) - OpenRouter provider for effect/ai. Use to reach many models through OpenRouter. <sub>effect `^4.2.1`</sub>
- [`@effect/ai-amazon-bedrock`](https://www.npmjs.com/package/@effect/ai-amazon-bedrock) - Amazon Bedrock provider for effect/ai. Use for models on Bedrock. <sub>effect `^4.2.1`</sub>
- [`@effect/ai-cloudflare`](https://www.npmjs.com/package/@effect/ai-cloudflare) - Cloudflare Workers AI provider for DecisionModel. Use for decisions made by Workers AI models. <sub>effect `^4.2.1`</sub>
- [`@effect/ai-typesafe`](https://www.npmjs.com/package/@effect/ai-typesafe) - TypeSafe provider for DecisionModel. Use for decisions made by TypeSafe models. <sub>effect `^4.2.1`</sub>
- [`ai-effect`](https://www.npmjs.com/package/ai-effect) - The Vercel AI SDK wrapped in Effects and Streams with typed errors. Use only when a project already depends on the Vercel AI SDK. <sub>effect `^4`</sub>
- [`@gjermundgaraba/effect-actions`](https://www.npmjs.com/package/@gjermundgaraba/effect-actions) - Defines an action once with Schema and serves it over HTTP, MCP, an AI toolkit and a CLI. Use when the same operation must be reachable by people, programs and agents. <sub>effect `~4.2.0`</sub>
- [`@jpowersdev/effect-agent`](https://www.npmjs.com/package/@jpowersdev/effect-agent) - Drives the Claude Code and Codex CLIs with resumable sessions and one event stream. Use to run coding agents from an Effect program. <sub>effect `^4.1.0`</sub>
- [`effect-claudecode`](https://www.npmjs.com/package/effect-claudecode) - Claude Code plugins written with Effect: hooks, skills, settings and MCP servers. Use to write a Claude Code plugin in Effect. <sub>effect `^4.0.0-beta.80`</sub>

## Building chat bots

Build a bot for Discord, Slack, Microsoft Teams, Telegram or WhatsApp.

- **`effect/chat`** [`Chat`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/Chat.ts), [`ChatHandler`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatHandler.ts), [`ChatThread`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatThread.ts), [`ChatMessage`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatMessage.ts), [`ChatMarkdown`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/chat/ChatMarkdown.ts) - A chat bot written once for every platform adapter. Use for a bot; add the adapter for each platform.
- [`@effect/chat-discord`](https://www.npmjs.com/package/@effect/chat-discord) - Discord adapter for effect/chat. Use for Discord through effect/chat. <sub>effect `^4.2.1`</sub>
- [`@effect/chat-slack`](https://www.npmjs.com/package/@effect/chat-slack) - Slack adapter for effect/chat. Use for Slack. <sub>effect `^4.2.1`</sub>
- [`@effect/chat-teams`](https://www.npmjs.com/package/@effect/chat-teams) - Microsoft Teams adapter for effect/chat. Use for Teams. <sub>effect `^4.2.1`</sub>
- [`@effect/chat-telegram`](https://www.npmjs.com/package/@effect/chat-telegram) - Telegram Bot API adapter for effect/chat. Use for Telegram. <sub>effect `^4.2.1`</sub>
- [`@effect/chat-whatsapp`](https://www.npmjs.com/package/@effect/chat-whatsapp) - WhatsApp Cloud API adapter for effect/chat. Use for WhatsApp. <sub>effect `^4.2.1`</sub>
- [`dfx`](https://www.npmjs.com/package/dfx) - A full Discord library with the gateway, REST and interactions. Use when a Discord bot needs gateway events or API calls that effect/chat does not cover. <sub>effect `^4.0.0`</sub>

## Building user interfaces and client state

Build a frontend, hold reactive client state or bind Effect to React, Solid, Vue or Svelte.

- **`effect/ui`** [`Component`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Component.ts), [`View`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/View.ts), [`Router`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Router.ts), [`Query`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Query.ts), [`Validation`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/Validation.ts) - Effect UI, a frontend library whose components, routing and data loading are Effects, rendered to HTML by effect/ui/html. Use for a new frontend written entirely in Effect.
- **`effect/reactivity`** [`Atom`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/Atom.ts), [`AtomRegistry`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AtomRegistry.ts), [`AsyncResult`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AsyncResult.ts), [`AtomHttpApi`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AtomHttpApi.ts), [`AtomRpc`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/reactivity/AtomRpc.ts) - Atoms: reactive state that can run Effects and call HttpApi or Rpc. Use for client state in any framework; bind it with an atom package below.
- [`@effect/atom-react`](https://www.npmjs.com/package/@effect/atom-react) - React hooks for effect/reactivity atoms. Use in React. <sub>effect `^4.2.1`</sub>
- [`@effect/atom-solid`](https://www.npmjs.com/package/@effect/atom-solid) - SolidJS bindings for atoms. Use in Solid. <sub>effect `^4.2.1`</sub>
- [`@effect/atom-vue`](https://www.npmjs.com/package/@effect/atom-vue) - Vue bindings for atoms. Use in Vue. <sub>effect `^4.2.1`</sub>
- [`effect-atom-svelte`](https://www.npmjs.com/package/effect-atom-svelte) - Svelte 5 bindings for atoms, with async atoms awaitable in markup. Use in Svelte. <sub>effect `~4.1.0 || ~4.2.0`</sub>
- [`@effect/ui-native`](https://www.npmjs.com/package/@effect/ui-native) - Renders Effect UI on React Native's Fabric without React. Use for a mobile app in Effect UI. <sub>effect `^4.2.1`</sub>
- [`@effect/ui-devtools`](https://www.npmjs.com/package/@effect/ui-devtools) - An inspector, overlay and MCP server for Effect UI's message log. Use while developing an Effect UI app. <sub>effect `^4.2.1`</sub>
- [`foldkit`](https://www.npmjs.com/package/foldkit) - A frontend framework in the Elm Architecture whose commands are Effects. Use when an Elm-style model and update loop is wanted instead of Effect UI. <sub>effect `~4.1.0`</sub>
- [`@lucas-barake/effect-form`](https://www.npmjs.com/package/@lucas-barake/effect-form) - Forms validated with Schema, with React bindings. Use for forms in React. <sub>effect `^4.0.0`</sub>
- [`effect-machine`](https://www.npmjs.com/package/effect-machine) - Schema-first state machines with transitions checked at compile time. Use for flows with explicit states, such as checkouts and wizards. <sub>effect `>=4.0.0 <5`</sub>

## Integrating with web frameworks

Run Effect inside React Router, SvelteKit, TanStack Query or Zero.

- [`react-router-effect`](https://www.npmjs.com/package/react-router-effect) - React Router framework-mode loaders and actions written as Effects. Use in a React Router app. <sub>effect `^4.1.0`</sub>
- [`svelte-effect-runtime`](https://www.npmjs.com/package/svelte-effect-runtime) - An Effect runtime for Svelte components and SvelteKit. Use in a Svelte or SvelteKit app. <sub>effect `^4.0.0`</sub>
- [`effect-query`](https://www.npmjs.com/package/effect-query) - TanStack Query adapters for Rpc and HttpApi clients. Use when TanStack Query already manages server state. <sub>effect `^4.0.0-beta.23`</sub>
- [`effect-zero`](https://www.npmjs.com/package/effect-zero) - Zero mutators written as Effects. Use with Rocicorp Zero. <sub>effect `^4.0.0`</sub>
- [`effect-start`](https://www.npmjs.com/package/effect-start) - A declarative full-stack app framework on Effect. Use to start a full-stack app with routing and server code in one place. <sub>effect `^4.0.7`</sub>

## Writing command-line tools

Parse arguments, prompt, run subprocesses and draw terminal output.

- **`effect/cli`** [`Command`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cli/Command.ts), [`Argument`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cli/Argument.ts), [`Flag`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cli/Flag.ts), [`Prompt`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cli/Prompt.ts), [`Completions`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/cli/Completions.ts) - Commands, arguments, flags, prompts, help and shell completions. Use for every CLI instead of commander or yargs.
- **`effect/process`** [`ChildProcess`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/process/ChildProcess.ts), [`CommandLine`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/process/CommandLine.ts) - Spawns subprocesses with streamed output and parses command lines. Use instead of execa or child_process.
- **`effect`** [`Terminal`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Terminal.ts), [`Stdio`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Stdio.ts), [`Glob`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Glob.ts), [`IgnoreFile`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/IgnoreFile.ts), [`FileSystem`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/FileSystem.ts), [`Path`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Path.ts) - Terminal input and output, file system, glob and ignore files. Use for file and terminal work in a CLI.
- [`@effect/ui-opentui`](https://www.npmjs.com/package/@effect/ui-opentui) - Renders Effect UI in the terminal through OpenTUI. Use for an interactive terminal UI. <sub>effect `^4.2.1`</sub>
- [`effect-boxes`](https://www.npmjs.com/package/effect-boxes) - Flex, container and grid layout for terminal text. Use for static terminal layouts and reports. <sub>effect `>=4.0.0`</sub>
- [`effective-progress`](https://www.npmjs.com/package/effective-progress) - Nested progress bars for CLIs. Use to show progress of long tasks. <sub>effect `^4.0.0-rc.112`</sub>

## Testing

Test Effects with Vitest or another runner, control time, run documentation examples and drive browsers.

- [`@effect/vitest`](https://www.npmjs.com/package/@effect/vitest) - it.effect, it.layer and property tests for Vitest. Use for every test of Effect code. <sub>effect `^4.2.1`</sub>
- **`effect/testing`** [`TestClock`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/testing/TestClock.ts), [`TestConsole`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/testing/TestConsole.ts), [`TestSchema`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/testing/TestSchema.ts) - A controllable clock, a captured console and Schema-driven test data. Use to test timeouts, schedules and output.
- [`@effect/doctest`](https://www.npmjs.com/package/@effect/doctest) - Runs the examples in JSDoc as Vitest tests. Use to keep documentation examples working. <sub>effect `^4.2.1`</sub>
- [`effect-playwright`](https://www.npmjs.com/package/effect-playwright) - Playwright as Effect services and layers. Use for browser tests and scraping. <sub>effect `^4.0.0`</sub>
- [`effect-bdd`](https://www.npmjs.com/package/effect-bdd) - Runs Gherkin feature files with steps written as Effects. Use when specifications are written in Gherkin. <sub>effect `^4.2.1`</sub>
- [`effect-rstest`](https://www.npmjs.com/package/effect-rstest) - Effect helpers for Rstest. Use when the test runner is Rstest. <sub>effect `>=4.0.7 <5.0.0`</sub>
- [`effect-bun-test`](https://www.npmjs.com/package/effect-bun-test) - Effect helpers for bun test. Use when the test runner is bun test. <sub>effect `^3.19.0 || ^4.0.0`</sub>

## Logging, tracing and metrics

Export traces, logs and metrics, and inspect running programs.

- **`effect/observability`** [`Otlp`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/Otlp.ts), [`OtlpTracer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/OtlpTracer.ts), [`OtlpLogger`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/OtlpLogger.ts), [`OtlpMetrics`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/OtlpMetrics.ts), [`PrometheusMetrics`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/PrometheusMetrics.ts) - OTLP exporters for traces, logs and metrics, and a Prometheus endpoint, without the OpenTelemetry SDK. Use by default; it has no dependencies.
- [`@effect/opentelemetry`](https://www.npmjs.com/package/@effect/opentelemetry) - Bridges Effect to the OpenTelemetry SDK for Node.js and the web. Use only when the OpenTelemetry SDK is needed, such as for its instrumentations. <sub>effect `^4.2.1`</sub>
- **`effect/devtools`** [`DevTools`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/devtools/DevTools.ts) - Sends spans and metrics to the Effect DevTools. Use during development.
- [`effect-wide-event`](https://www.npmjs.com/package/effect-wide-event) - One structured event per request. Use for wide-event logging. <sub>effect `>=4.0.0`</sub>

## Authentication, authorization and cryptography

Sign and verify tokens, hash passwords, check permissions and sign users in.

- **`effect/jose`** [`Jwt`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/jose/Jwt.ts), [`Jws`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/jose/Jws.ts), [`Jwe`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/jose/Jwe.ts), [`Jwk`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/jose/Jwk.ts), [`Jwks`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/jose/Jwks.ts) - JWT, JWS, JWE and JWK on WebCrypto. Use instead of jose or jsonwebtoken.
- **`effect/crypto`** [`Password`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/crypto/Password.ts), [`Digest`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/crypto/Digest.ts), [`SecureRandom`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/crypto/SecureRandom.ts), [`Signature`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/crypto/Signature.ts), [`Aead`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/crypto/Aead.ts), [`Mac`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/crypto/Mac.ts) - Password hashing, digests, random values, signatures and authenticated encryption. Use instead of bcrypt or node:crypto.
- **`effect/http-api`** [`HttpApiSecurity`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiSecurity.ts), [`HttpApiMiddleware`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/http-api/HttpApiMiddleware.ts) - Bearer, API key, basic and cookie security for HttpApi endpoints. Use to protect HttpApi endpoints.
- [`gatehouse-effect`](https://www.npmjs.com/package/gatehouse-effect) - RBAC, ABAC and ReBAC authorization policies. Use for authorization rules. <sub>effect `^4.2.0`</sub>
- [`@qadi/core`](https://www.npmjs.com/package/@qadi/core) - An authorization engine with explainable decisions and field-level permissions. Use when decisions must be explained or limited to fields. <sub>effect `^4.0.0`</sub>
- [`@yielded/auth`](https://www.npmjs.com/package/@yielded/auth) - Authentication, sessions and identity workflows. Use to build sign-in and sessions. <sub>effect `^4.0.0-rc.112`</sub>
- [`effect-logto`](https://www.npmjs.com/package/effect-logto) - A Logto client for the Management, Account and Experience APIs. Use with Logto. <sub>effect `^4.0.0`</sub>

## Deploying infrastructure and calling cloud APIs

Define cloud resources as code and call Cloudflare, AWS or Vercel APIs.

- [`alchemy`](https://www.npmjs.com/package/alchemy) - Infrastructure as code written as Effect programs. Use to define Cloudflare, AWS and other resources. <sub>effect `~4.2.0`</sub>
- [`@distilled.cloud/cloudflare`](https://www.npmjs.com/package/@distilled.cloud/cloudflare) - A generated Cloudflare API client with typed errors. Use to call the Cloudflare API. <sub>effect `~4.1.7`</sub>
- [`@distilled.cloud/aws`](https://www.npmjs.com/package/@distilled.cloud/aws) - A generated AWS API client with typed errors. Use to call AWS APIs. <sub>effect `~4.1.7`</sub>
- [`effect-cf`](https://www.npmjs.com/package/effect-cf) - Primitives for Cloudflare Workers bindings. Use for bindings that @effect/platform-cloudflare does not wrap. <sub>effect `^4.1.0`</sub>
- [`effect-vercel`](https://www.npmjs.com/package/effect-vercel) - Vercel AI Gateway, OIDC, OTLP flushing and Postgres pools. Use on Vercel. <sub>effect `^4.1.0`</sub>

## Service SDKs

Call a specific third-party service with an SDK written in Effect.

- [`@timmo001/effect-gh`](https://www.npmjs.com/package/@timmo001/effect-gh) - GitHub REST and GraphQL APIs with typed errors. Use for GitHub. <sub>effect `^4.1.0`</sub>
- [`effect-attio`](https://www.npmjs.com/package/effect-attio) - The Attio REST API on HttpClient. Use for Attio. <sub>effect `^4.0.0`</sub>
- [`@putdotio/sdk`](https://www.npmjs.com/package/@putdotio/sdk) - The put.io API. Use for put.io. <sub>effect `^4.2.0`</sub>

## Streams, concurrency and scheduling

Process streams, run work concurrently, retry, schedule and coordinate fibers.

- **`effect`** [`Stream`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Stream.ts), [`Sink`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Sink.ts), [`Channel`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Channel.ts), [`Queue`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Queue.ts), [`PubSub`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/PubSub.ts), [`Schedule`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Schedule.ts), [`Cron`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Cron.ts), [`FiberSet`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/FiberSet.ts), [`FiberMap`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/FiberMap.ts), [`Deferred`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Deferred.ts), [`Latch`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Latch.ts) - Streams, queues, publish and subscribe, retries and schedules, cron expressions and fiber collections. Use instead of RxJS, p-limit, p-retry or node-cron.
- **`effect/workers`** [`Worker`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workers/Worker.ts), [`WorkerRunner`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/workers/WorkerRunner.ts) - Runs Effects in web workers and worker threads. Use to move CPU-bound work off the main thread.
- **`effect/socket`** [`Socket`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/socket/Socket.ts), [`SocketServer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/socket/SocketServer.ts) - WebSocket and TCP sockets as Effects and streams. Use for raw socket connections.

## Editor, lint and documentation tooling

Get Effect diagnostics in the editor and type checker, format Effect code and generate documentation.

- [`@effect/tsgo`](https://www.npmjs.com/package/@effect/tsgo) - Effect diagnostics and refactors for TypeScript-Go (tsgo). Use with TypeScript 7.
- [`@effect/language-service`](https://www.npmjs.com/package/@effect/language-service) - Effect diagnostics and refactors as a TypeScript language service plugin. Use with TypeScript 5 and 6.
- [`@effect/dprint`](https://www.npmjs.com/package/@effect/dprint) - A dprint plugin that stacks fluent chains and groups imports for Effect code. Use when dprint formats the code.
- [`@effect/docgen`](https://www.npmjs.com/package/@effect/docgen) - Generates documentation from JSDoc and checks its examples. Use for documentation sites of libraries. <sub>effect `^4.2.1`</sub>
- [`effect-analyzer`](https://www.npmjs.com/package/effect-analyzer) - Static analysis that extracts structure, complexity and diagrams from Effect code. Use to visualize or measure an Effect codebase. <sub>effect `^4.0.7`</sub>

## Using the list from Claude Code

```sh
/plugin marketplace add masseater/awesome-effect-ts-libraries
/plugin install effect-libraries@awesome-effect-ts-libraries
```

## Editing the list

Edit `catalog.json`, then run `vp run render` to write this README and the skill, and `vp run catalog` to check every entry against npm and the installed `effect`.
