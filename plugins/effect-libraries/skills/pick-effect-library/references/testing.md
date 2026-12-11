---
description: Read when the task is testing.
---

# Testing

Test Effects with Vitest or another runner, control time, run documentation examples and drive browsers.

- `effect/testing`: TestClock, TestConsole, TestSchema, TestTerminal. A controllable clock, a captured console and terminal, and Schema-driven test data. Use to test timeouts, schedules and output.
- `effect`: Arbitrary. Generates and shrinks values from a Schema with its own engine and checks properties against them. Use for property-based tests instead of writing arbitraries by hand.
- `effect/ui/testing`: Story, Scene, Play, Locator, TestHost. Tests for Effect UI components: stories that drive update with messages, scenes that render without a host, and plays that act on them. Use to test Effect UI components instead of Testing Library.
- `effect/ui/html/testing`: HtmlLocator, HtmlPlay, Ssr, TestHtmlHost, BrowserCase. Finds elements by ARIA role and accessible name, plays user input on them and checks server-rendered HTML. Use for DOM tests of Effect UI.
- `effect/http-api`: HttpApiTest. Calls an HttpApi in memory with its typed client. Use to test HttpApi handlers without a server.
- `effect/rpc`: RpcTest. Calls an RpcGroup in memory with its typed client. Use to test Rpc handlers without a transport.
- `@effect/vitest`: it.effect, it.layer and property tests for Vitest. Use for every test of Effect code.
- `@effect/doctest`: Runs the examples in JSDoc as Vitest tests. Use to keep documentation examples working.
- `effect-playwright`: Playwright as Effect services and layers. Use for browser tests and scraping.
- `effect-bdd`: Runs Gherkin feature files with steps written as Effects. Use when specifications are written in Gherkin.
- `effect-rstest`: Effect helpers for Rstest. Use when the test runner is Rstest.
- `effect-bun-test`: Effect helpers for bun test. Use when the test runner is bun test.
