---
description: Read when the task is logging, tracing and metrics.
---

# Logging, tracing and metrics

Export traces, logs and metrics, and inspect running programs.

- `effect`: Logger, LogLevel, Tracer, Metric, ErrorReporter. Structured logging with levels and annotations, spans and metrics built into every Effect, and reporting of failures to an error tracker. Use for every log line, span and metric. Choose an exporter below to send them out.
- `effect/observability`: Otlp, OtlpTracer, OtlpLogger, OtlpMetrics, PrometheusMetrics. OTLP exporters for traces, logs and metrics, and a Prometheus endpoint, without the OpenTelemetry SDK. Use by default; it has no dependencies.
- `@effect/opentelemetry`: Bridges Effect to the OpenTelemetry SDK for Node.js and the web. Use only when the OpenTelemetry SDK is needed, such as for its instrumentations.
- `effect/devtools`: DevTools. Sends spans and metrics to the Effect DevTools. Use during development.
- `effect-wide-event`: One structured event per request. Use for wide-event logging.
