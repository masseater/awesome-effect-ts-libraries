---
description: Read when the task is logging, tracing and metrics.
---

# Logging, tracing and metrics

Export traces, logs and metrics, and inspect running programs.

- `effect`: Logger, LogLevel, Tracer, Metric, ErrorReporter, Supervisor, FiberDiagnostics. Structured logging with levels and annotations, spans and metrics built into every Effect, reporting of failures to an error tracker, and a live view of the fibers a program runs and what each waits on. Use for every log line, span and metric. Choose an exporter below to send them out.
- `effect/observability`: Otlp, OtlpTracer, OtlpLogger, OtlpMetrics, PrometheusMetrics, OtlpProxy. OTLP exporters for traces, logs and metrics, and a Prometheus endpoint, without the OpenTelemetry SDK. Use by default; it has no dependencies.
- `effect/devtools`: DevTools. Sends spans and metrics to the Effect DevTools. Use during development.
- `@effect/opentelemetry`: Bridges Effect to the OpenTelemetry SDK for Node.js and the web. Use only when the OpenTelemetry SDK is needed, such as for its instrumentations.
- `effect-wide-event`: One structured event per request. Use for wide-event logging.
- `livetrace`: Streams the spans of an Effect workflow to React as they start and end. Use to show a running workflow's progress to users; effect/devtools is for developers.
- `@sentry/effect`: Sentry's SDK for Effect: reports failures and traces of Effect programs to Sentry. Choose it to send errors and spans to Sentry; the official packages export to OpenTelemetry collectors, not to Sentry.
