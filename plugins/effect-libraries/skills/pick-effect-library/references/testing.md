---
description: Read when the task is testing.
---

# Testing

Test Effects with Vitest or another runner, control time, run documentation examples and drive browsers.

- `effect/testing`: TestClock, TestConsole, TestSchema, TestTerminal. A controllable clock, a captured console and terminal, and Schema-driven test data. Use to test timeouts, schedules and output.
- `effect`: Arbitrary. Generates and shrinks values from a Schema with its own engine and checks properties against them. Use for property-based tests instead of writing arbitraries by hand.
- `effect/ui/testing`: Story, Scene, Play, Locator, TestHost, Case, TestQuery. Tests for Effect UI components: stories that drive update with messages, scenes that render without a host, and plays that act on them. Use to test Effect UI components instead of Testing Library.
- `effect/ui/html/testing`: HtmlLocator, HtmlPlay, Ssr, TestHtmlHost, BrowserCase, HtmlScene, TestFiles, TestMediaQueries, TestGlobalEvents, TestAnimationFrames, TestImages. Finds elements by ARIA role and accessible name, plays user input on them and checks server-rendered HTML. Use for DOM tests of Effect UI.
- `effect/http-api`: HttpApiTest. Calls an HttpApi in memory with its typed client. Use to test HttpApi handlers without a server.
- `effect/rpc`: RpcTest. Calls an RpcGroup in memory with its typed client. Use to test Rpc handlers without a transport.
- `effect/cluster`: TestRunner. A cluster runtime in memory: Sharding with in-memory message and runner storage. Use to test entities and cluster workflows without SQL or a network.
- `effect/ai`: McpTest. Runs an McpServer in memory and calls it with a client after the handshake. Use to test MCP tools, resources and prompts without a transport.
- `effect/chat`: ChatTest. A whole chat in memory with one fake adapter, for bots and adapters. Use to test a chat bot without Slack, Discord or another platform.
- `@effect/vitest`: it.effect, it.layer and property tests for Vitest. Use for every test of Effect code.
- `@effect/doctest`: Runs the examples in JSDoc as Vitest tests. Use to keep documentation examples working.
- `effect-playwright`: Playwright as Effect services and layers. Use for browser tests and scraping.
- `effect-bdd`: Runs Gherkin feature files with steps written as Effects. Use when specifications are written in Gherkin.
- `effect-rstest`: Effect helpers for Rstest. Use when the test runner is Rstest.
- `effect-bun-test`: Effect helpers for bun test. Use when the test runner is bun test.
- `@lucas-bur/effect-memfs`: An in-memory FileSystem service on memfs that runs on every platform. Use to test file system code without touching the disk; FileSystem.layerNoop only stubs the methods you give it.
- `@usestrider/browser`: Browser automation that speaks the Chrome DevTools Protocol, WebDriver BiDi and WebKit's inspector protocol directly, with pages scoped to Effect jobs, locators and expectations. Choose it to drive Chromium, Firefox or WebKit from Effect without Playwright or Puppeteer; effect-playwright wraps Playwright.
- `@evryg/effect-testcontainers`: Layers that start a testcontainers container or Docker Compose stack for a test and stop it when the scope closes. Choose it to run tests against real databases and services in Docker; @effect/vitest gives the Layer, not the containers.
