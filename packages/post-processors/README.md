# @volontariapp/post-processors

Abstract base classes for the Redis Streams consumers of Volontariapp (the post-processors of `post-processors-runner`). They handle consumer groups, batching, retries with exponential backoff, a dead-letter stream, a circuit breaker, idempotency and metrics, so a subclass only implements the business handling.

## Exports

| Export | Role |
| :--- | :--- |
| `BasePostProcessor` | Abstract base: `start()`, `stop()`, background loops, acknowledgement, DLQ |
| `SinglePostProcessor<E>` | Implement `processEvent(event, messageId)`: events are handled one by one |
| `BatchPostProcessor<E>` | Implement `processEvents(items)`: events of a read are handled together |
| `JobOutboxSuccessPostProcessor`, `JobOutboxFailedPostProcessor` | Ready-made processors for the job outbox success and failure events |
| `BaseStorageEntityResultPostProcessor` | Base for the storage result events (`FILE_SCANNED`, `FILE_REJECTED`, `ATTACHMENT_REJECTED`) of one entity type; implement `applyResult` |
| `RedisStreamHelper`, `RetryHelper`, `CircuitBreaker`, `OptionsValidator` | Building blocks used by the base class |
| `StreamMetrics`, `REDIS_STREAMS_METRICS_DOMAIN` | Redis Streams metrics (see below) |
| `DiagnosticServer` | HTTP health endpoint for a post-processor process |
| `DEFAULT_POST_PROCESSOR_CONFIG` and the option interfaces | Defaults and types |

```mermaid
classDiagram
    class BasePostProcessor {
        <<abstract>>
        +start()
        +stop()
        #shouldProcess(eventType)
        #processEntries(entries)*
    }
    class SinglePostProcessor {
        <<abstract>>
        #processEvent(event, messageId)*
    }
    class BatchPostProcessor {
        <<abstract>>
        #processEvents(items)*
    }
    BasePostProcessor <|-- SinglePostProcessor
    BasePostProcessor <|-- BatchPostProcessor
```

Use `BatchPostProcessor` for I/O heavy handlers (database writes, bulk calls), `SinglePostProcessor` when each event must be isolated. Override `shouldProcess(eventType)` to filter the event types a processor accepts.

## Background loops

`start()` launches four loops:

- **Run loop**: reads new messages with `XREADGROUP` (blocking `blockMs` on a duplicated Redis connection). With `dynamicBatching.enabled`, the batch size moves between `minBatchSize` and `maxBatchSize` according to CPU, memory and processing latency.
- **Claim loop**: every `claimIntervalMs`, claims messages left pending for more than `claimMinIdleTimeMs` (a consumer that crashed before `XACK`).
- **Retry loop**: hands the messages whose backoff delay has expired back to the run loop.
- **DLQ sync loop**: every `claimIntervalMs * 10`, deletes entries of `<stream>-dlq` older than `idempotencyTtlSeconds`.

```mermaid
sequenceDiagram
    participant Stream as Redis Stream
    participant Processor as Post-processor
    participant Retry as RetryHelper
    participant DLQ as <stream>-dlq

    Stream->>Processor: XREADGROUP
    Processor->>Processor: idempotency lock
    Processor->>Processor: business handler
    alt success
        Processor->>Stream: XACK
    else infrastructure error
        Processor->>Processor: left pending, retried later
    else other error, retries left
        Processor->>Retry: schedule next attempt (exponential backoff)
    else retries exhausted
        Retry->>DLQ: XADD
        Processor->>Stream: XACK
    end
```

## Fault tolerance

- **Idempotency**: a Redis key per message (TTL `idempotencyTtlSeconds`, `0` disables it) prevents a redelivered message from being processed twice.
- **Retries**: `maxRetries` attempts, delay from `initialDelayMs` multiplied by `backoffMultiplier` up to `maxDelayMs`, then the dead-letter stream `<stream>-dlq` when `enableDlq` is true.
- **Circuit breaker**: after `failureThreshold` consecutive failures the circuit opens and the run loop stops reading; after `resetTimeoutMs` it goes half-open, and `successThreshold` successes close it again (a failure reopens it).
- **Shutdown**: by default each instance registers SIGTERM and SIGINT listeners that call `stop()`. Set `handleSignals: false` when the host process (for example NestJS shutdown hooks) awaits `stop()` itself.

## Options

`PostProcessorOptions` (`src/interfaces/processors/post-processor-options.interface.ts`), defaults from `src/constants/config.default.ts`:

| Option | Default |
| :--- | :--- |
| `streamName`, `groupName` | required |
| `consumerName` | `<hostname>-<class name>` |
| `batchSize` | 10 |
| `blockMs` | 2000 |
| `claimIntervalMs` | 30000 |
| `claimMinIdleTimeMs` | 60000 |
| `idempotencyTtlSeconds` | 86400 |
| `handleSignals` | true |
| `retry` | `{ maxRetries: 5, initialDelayMs: 1000, maxDelayMs: 60000, backoffMultiplier: 2, enableDlq: true }` |
| `circuitBreaker` | `{ failureThreshold: 3, resetTimeoutMs: 60000, successThreshold: 1 }` |
| `dynamicBatching` | `{ enabled: false, minBatchSize: 1, maxBatchSize: 100, targetLatencyMs: 1000 }` |

## Redis Streams metrics

Each processor publishes six metrics `volontariapp.redis_streams.<name>` through `@volontariapp/monitoring`, with the attributes `stream` and `group` (`service` and `env` come from the resource set by `initTracing`). Without a MeterProvider every call is a no-op.

| Metric | Type | Meaning |
| :--- | :--- | :--- |
| `length` | gauge | `XLEN` of the stream |
| `pending` | gauge | `XPENDING` total of the group (delivered, not acknowledged) |
| `dlq_length` | gauge | `XLEN` of `<stream>-dlq`; `stream` is the source stream name; absent when the DLQ is disabled |
| `retry_attempts` | counter | one per `recordRetry`, including the last attempt before the DLQ; infrastructure errors are not counted |
| `dlq_sent` | counter | message written to the DLQ |
| `processed` | counter | message processed successfully (per message, not per batch) |

```mermaid
flowchart LR
    R[Message read] --> H{Handler}
    H -->|success| P[processed +1]
    H -->|infrastructure error| K[stays pending, nothing counted]
    H -->|other error| A[retry_attempts +1]
    A --> M{Retries left?}
    M -->|yes| Q[retry queue]
    M -->|no| D[dlq_sent +1]
```

Rules:
- **Aggregation**: every instance publishes the same gauges. Aggregate them with `max by {stream, group}`, never `sum`. Counters aggregate with `sum`.
- **Cardinality**: `stream` and `group` come from configuration; never build them dynamically. No `consumer` attribute and no message id.
- **Robustness**: if Redis fails while a gauge is read, nothing is published for that cycle (never 0). Gauges are read at each metric export (15 s by default) on the `redis` connection, not the blocking one.

## Usage

The constructor takes the Redis client first, then the options. Example from `post-processors-runner/post-processor-event/src/post-processors/event-created.post-processor.ts` (simplified):

```typescript
import { EventEventMessagingType } from '@volontariapp/messaging';
import {
  BatchPostProcessor,
  type BatchEventItem,
  type PostProcessorOptions,
} from '@volontariapp/post-processors';
import type { DataSource } from 'typeorm';
import type { Redis } from 'ioredis';

export class EventCreatedPostProcessor extends BatchPostProcessor<EventEventMessagingType.EVENT_CREATED> {
  constructor(
    private readonly db: DataSource,
    redisDriver: Redis,
    options: PostProcessorOptions,
  ) {
    super(redisDriver, options);
  }

  protected async processEvents(
    items: BatchEventItem<EventEventMessagingType.EVENT_CREATED>[],
  ): Promise<void> {
    for (const { event } of items) {
      // business handling, e.g. geocode event.payload and write a follow-up event
    }
  }
}

// getEventStreamName from @volontariapp/messaging, Streams from @volontariapp/shared
const processor = new EventCreatedPostProcessor(db, redis, {
  streamName: getEventStreamName(Streams.EVENT_CREATED), // 'stream:event:created'
  groupName: 'event-created', // illustrative
});
await processor.start();
// on shutdown
await processor.stop();
```

## Scripts

```bash
yarn build
yarn lint
yarn test
yarn test:int    # integration tests (INTEGRATION=true), need Redis
```
