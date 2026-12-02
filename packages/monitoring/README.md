# @volontariapp/monitoring

OpenTelemetry tracing and metrics for Volontariapp services, exported over OTLP (Datadog in production).

## Tracing

```ts
import { initTracing } from '@volontariapp/monitoring';

initTracing({ serviceName: 'ms-user', serviceVersion: '1.0.0' });
```

`initTracing(options)` starts a `NodeSDK` with Node auto-instrumentations, an OTLP trace exporter and a periodic OTLP metric reader (every 15 s by default, `metricExportIntervalMs`). `buildInstrumentationConfig()` hardens the instrumentations: Postgres does not report query parameters, Redis and ioredis statements keep only the command name (`sanitizeRedisCommand`), `fs` and `dns` instrumentations are disabled.

| Setting | Option | Environment variable | Default |
| :--- | :--- | :--- | :--- |
| Ratio of root traces kept (0 to 1) | `sampleRatio` | `OTEL_TRACES_SAMPLER_ARG` | `1` (keep everything) |
| Environment (`deployment.environment`) | `environment` | `DD_ENV` | attribute omitted |
| OTLP exporter URL | `exporterUrl` | `OTEL_EXPORTER_OTLP_ENDPOINT` | `http://localhost:4317` |

- **Sampling**: `ParentBased(TraceIdRatioBased)`. The ratio applies only to root traces; a trace whose parent is sampled (or not) follows the parent's decision, including across asynchronous jobs and events. A value that is not a number between 0 and 1 falls back to `1` with a warning.
- **Environment**: never derived from `NODE_ENV`, to avoid tagging the wrong environment. Without `DD_ENV` or the option, the attribute is omitted.
- **Shutdown**: on SIGTERM the SDK is flushed (`sdk.shutdown()`) without `process.exit`. If another SIGTERM handler exists at signal time (NestJS `enableShutdownHooks`), that handler ends the process; otherwise the signal is re-sent after the flush so the process stops (Node no longer exits by itself once a SIGTERM listener exists). A NestJS application must call `app.enableShutdownHooks()` so in-flight requests complete before shutdown.

## Custom metrics

The raw helpers (`createCounter`, `createUpDownCounter`, `createHistogram`, `createGauge`, `createObservableGauge`, `getMeter`) accept any name. For every new metric, use `createDomainMetrics(domain)`.

```ts
import { createDomainMetrics } from '@volontariapp/monitoring';

const outbox = createDomainMetrics('outbox');
const processed = outbox.counter('jobs_processed', 'Jobs processed by the outbox');
processed.add(1, { status: 'success' }); // volontariapp.outbox.jobs_processed
```

- **Name**: `volontariapp.<domain>.<name>` (`buildMetricName`, `METRIC_NAME_PREFIX`). The domain is one segment (`outbox`, `redis_streams`); the name is one or more dot-separated segments. A segment uses lowercase letters, digits and `_`, and starts with a letter. An invalid name throws at startup.
- **Instruments**: `counter`, `upDownCounter`, `histogram`, `gauge`, `observableGauge`.
- **`service` and `env` tags**: do not pass them as attributes. They come from the Resource set by `initTracing` (`service.name`, `deployment.environment`), which Datadog turns into `service` and `env` tags.
- **Cardinality**: each distinct attribute value creates a series. Identifier attributes (`FORBIDDEN_ATTRIBUTE_KEYS`: `userId`, `user_id`, `email`, `username`, `sessionId`, `requestId`, `traceId`, `correlationId` and their snake_case forms) are dropped with a warning in the logs (`stripHighCardinalityAttributes`). Use bounded values (`status`, `queue`, `stream`). The filter does not apply to `observableGauge` callbacks.

The OpenTelemetry types (`Meter`, `Counter`, `Histogram`, `Attributes`...) and `ValueType` are re-exported.
