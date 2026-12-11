---
description: Read when the task is logging, tracing and metrics.
---

# Logging, tracing and metrics

Export traces, logs and metrics, and inspect running programs.

- `effect/observability`: Otlp, OtlpTracer, OtlpLogger, OtlpMetrics, PrometheusMetrics. OTLP exporters for traces, logs and metrics, and a Prometheus endpoint, without the OpenTelemetry SDK. Use by default; it has no dependencies.
- `@effect/opentelemetry` (effect `^4.2.1`): Bridges Effect to the OpenTelemetry SDK for Node.js and the web. Use only when the OpenTelemetry SDK is needed, such as for its instrumentations.
- `effect/devtools`: DevTools. Sends spans and metrics to the Effect DevTools. Use during development.
- `effect-wide-event` (effect `>=4.0.0`): One structured event per request. Use for wide-event logging.
