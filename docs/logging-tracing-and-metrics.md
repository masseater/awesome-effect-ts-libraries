# Logging, tracing and metrics

Export traces, logs and metrics, and inspect running programs.

- **`effect/observability`** [`Otlp`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/Otlp.ts), [`OtlpTracer`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/OtlpTracer.ts), [`OtlpLogger`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/OtlpLogger.ts), [`OtlpMetrics`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/OtlpMetrics.ts), [`PrometheusMetrics`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/observability/PrometheusMetrics.ts) - OTLP exporters for traces, logs and metrics, and a Prometheus endpoint, without the OpenTelemetry SDK. Use by default; it has no dependencies.
- [`@effect/opentelemetry`](https://www.npmjs.com/package/@effect/opentelemetry) - Bridges Effect to the OpenTelemetry SDK for Node.js and the web. Use only when the OpenTelemetry SDK is needed, such as for its instrumentations. Depends on effect `^4.2.1`.
- **`effect/devtools`** [`DevTools`](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/devtools/DevTools.ts) - Sends spans and metrics to the Effect DevTools. Use during development.
- [`effect-wide-event`](https://www.npmjs.com/package/effect-wide-event) - One structured event per request. Use for wide-event logging. Depends on effect `>=4.0.0`.
