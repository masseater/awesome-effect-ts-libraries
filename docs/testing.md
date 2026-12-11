# Testing

Test Effects with Vitest or another runner, control time, run documentation examples and drive browsers.

- [`@effect/vitest`](https://www.npmjs.com/package/@effect/vitest) - it.effect, it.layer and property tests for Vitest. Use for every test of Effect code. Depends on effect `^4.2.1`.
- **`effect/testing`** [`TestClock`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/testing/TestClock.ts), [`TestConsole`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/testing/TestConsole.ts), [`TestSchema`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/testing/TestSchema.ts) - A controllable clock, a captured console and Schema-driven test data. Use to test timeouts, schedules and output.
- [`@effect/doctest`](https://www.npmjs.com/package/@effect/doctest) - Runs the examples in JSDoc as Vitest tests. Use to keep documentation examples working. Depends on effect `^4.2.1`.
- [`effect-playwright`](https://www.npmjs.com/package/effect-playwright) - Playwright as Effect services and layers. Use for browser tests and scraping. Depends on effect `^4.0.0`.
- [`effect-bdd`](https://www.npmjs.com/package/effect-bdd) - Runs Gherkin feature files with steps written as Effects. Use when specifications are written in Gherkin. Depends on effect `^4.2.1`.
- [`effect-rstest`](https://www.npmjs.com/package/effect-rstest) - Effect helpers for Rstest. Use when the test runner is Rstest. Depends on effect `>=4.0.7 <5.0.0`.
- [`effect-bun-test`](https://www.npmjs.com/package/effect-bun-test) - Effect helpers for bun test. Use when the test runner is bun test. Depends on effect `^3.19.0 || ^4.0.0`.
