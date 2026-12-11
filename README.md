# Awesome Effect 4 libraries

Modules of [Effect](https://effect.website) 4 and the packages that work with it, sorted by what you want to do. Each page lists the core module first, then the official `@effect/*` packages, then community packages.

Only Effect 4 is listed. Every package here depends on an `effect` range that includes a stable Effect 4 release, and every module exists in the current `effect` release. The [refresh workflow](https://github.com/masseater/awesome-effect-ts-libraries/actions/workflows/refresh.yml) checks this against npm every week and lets Claude fix, add and remove entries.

## Use cases

- [Running programs on a runtime](docs/running-programs-on-a-runtime.md)
- [Modeling programs, errors and dependencies](docs/modeling-programs-errors-and-dependencies.md)
- [Working with collections, dates and numbers](docs/working-with-collections-dates-and-numbers.md)
- [Validating and encoding data](docs/validating-and-encoding-data.md)
- [Calling HTTP and GraphQL APIs](docs/calling-http-and-graphql-apis.md)
- [Serving HTTP, RPC and GraphQL](docs/serving-http-rpc-and-graphql.md)
- [Using SQL databases](docs/using-sql-databases.md)
- [Using document stores and BaaS](docs/using-document-stores-and-baas.md)
- [Caching, rate limiting and key-value storage](docs/caching-rate-limiting-and-key-value-storage.md)
- [Running jobs, workflows and actors](docs/running-jobs-workflows-and-actors.md)
- [Syncing data between devices](docs/syncing-data-between-devices.md)
- [Calling language models and building agents](docs/calling-language-models-and-building-agents.md)
- [Building chat bots](docs/building-chat-bots.md)
- [Building user interfaces and client state](docs/building-user-interfaces-and-client-state.md)
- [Integrating with web frameworks](docs/integrating-with-web-frameworks.md)
- [Writing command-line tools](docs/writing-command-line-tools.md)
- [Testing](docs/testing.md)
- [Logging, tracing and metrics](docs/logging-tracing-and-metrics.md)
- [Authentication, authorization and cryptography](docs/authentication-authorization-and-cryptography.md)
- [Deploying infrastructure and calling cloud APIs](docs/deploying-infrastructure-and-calling-cloud-apis.md)
- [Service SDKs](docs/service-sdks.md)
- [Streams, concurrency and scheduling](docs/streams-concurrency-and-scheduling.md)
- [Editor, lint and documentation tooling](docs/editor-lint-and-documentation-tooling.md)

## Replacing common libraries

The [replacement table](docs/replacing-common-libraries.md) maps libraries that TypeScript projects commonly use, such as zod, Hono, Drizzle, better-auth, Pulumi and agent frameworks, to the Effect module or package to use instead, and says where Effect has none.

## What Effect makes possible

[What Effect makes possible](docs/what-effect-makes-possible.md) lists what Effect adds rather than replaces, such as interruption, structured concurrency, scoped resources, in-memory transactions, durable workflows and test time, with the modules that do it.

## Built with Effect

[Built with Effect](docs/built-with-effect.md) lists sites, apps and library families written with Effect 4.

## Using the list from Claude Code

The same list is the `pick-effect-library` skill of the `effect-libraries` plugin in this repository's marketplace.

```sh
/plugin marketplace add masseater/awesome-effect-ts-libraries
/plugin install effect-libraries@awesome-effect-ts-libraries
```

## Editing the list

Every page here is written from `libraries.json`. Edit that file, not the pages.
