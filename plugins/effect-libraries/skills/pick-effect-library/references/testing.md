---
description: Read when the task is testing.
---

# Testing

Test Effects with Vitest or another runner, control time, run documentation examples and drive browsers.

- `@effect/vitest` (effect `^4.2.1`): it.effect, it.layer and property tests for Vitest. Use for every test of Effect code.
- `effect/testing`: TestClock, TestConsole, TestSchema. A controllable clock, a captured console and Schema-driven test data. Use to test timeouts, schedules and output.
- `@effect/doctest` (effect `^4.2.1`): Runs the examples in JSDoc as Vitest tests. Use to keep documentation examples working.
- `effect-playwright` (effect `^4.0.0`): Playwright as Effect services and layers. Use for browser tests and scraping.
- `effect-bdd` (effect `^4.2.1`): Runs Gherkin feature files with steps written as Effects. Use when specifications are written in Gherkin.
- `effect-rstest` (effect `>=4.0.7 <5.0.0`): Effect helpers for Rstest. Use when the test runner is Rstest.
- `effect-bun-test` (effect `^3.19.0 || ^4.0.0`): Effect helpers for bun test. Use when the test runner is bun test.
