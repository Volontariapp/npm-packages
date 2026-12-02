# @volontariapp/outbox

Concrete Transactional Outbox classes for the two outbox tables of Volontariapp: `jobs_outbox` (BullMQ jobs) and `event_queue` (Redis Streams events).

## Overview

The outbox solves the dual write problem: a business change and the message that announces it are written to PostgreSQL in the same transaction, and a separate runner pushes the message to Redis afterwards.

The generic engine (`OutboxWriter`, `OutboxConsumer`, `OutboxDispatcher`, `OutboxRunner`, `OutboxReaper`, `OutboxStatus`, the `JobsOutboxEntity` / `EventQueueEntity` models) lives in [`@volontariapp/database`](../database/README.md). This package binds it to the two tables and adds the Redis pushers. It has no NestJS dependency.

| Export | Role |
| :--- | :--- |
| `JobsOutboxRepository`, `EventQueueRepository` | TypeORM repositories for `jobs_outbox` and `event_queue` (built from a `DataSource` or a TypeORM `Repository`) |
| `JobsOutboxWriter`, `EventQueueWriter` | `OutboxWriter` bound to each table: `create`, `createMany`, `update`, `delete`; rejects rows with an invalid or future `createdAt` |
| `JobsOutboxConsumer`, `EventQueueConsumer` | `OutboxConsumer` bound to each table: claims a batch of `PENDING` rows and pushes them one by one |
| `JobsOutboxDispatcher`, `EventQueueDispatcher` | Status transitions: `PENDING` to `PROCESSING` to `COMPLETED` or `FAILED` |
| `JobsOutboxPusher` | Adds each job to the BullMQ queue named by the row `target` (`jobId` = row id, 3 attempts with exponential backoff by default, overridden by `getJobDeliveryOptions` from `@volontariapp/messaging`, delay from `scheduledAt`) |
| `EventQueuePusher` | `XADD` of each event to the stream of every service in `targetServices` (`getEventStreamName`, `MAXLEN ~ 10000`), in one Redis pipeline |

Both pushers propagate the W3C `traceparent` stored on the row.

## Flow

```mermaid
sequenceDiagram
    participant MS as Microservice (e.g. ms-event)
    participant DB as PostgreSQL
    participant Runner as Outbox runner (outbox-runners)
    participant Redis as Redis (BullMQ / Streams)

    MS->>DB: BEGIN
    MS->>DB: business write
    MS->>DB: INSERT jobs_outbox / event_queue (status PENDING)
    MS->>DB: COMMIT
    loop every batch interval
        Runner->>DB: UPDATE ... SET status = PROCESSING (FOR UPDATE SKIP LOCKED, oldest first)
        Runner->>Redis: queue.add / XADD
        Runner->>DB: status = COMPLETED (or FAILED with lastError)
    end
```

`FAILED` rows and rows stuck in `PROCESSING` are put back to `PENDING` by the `OutboxReaper` of `@volontariapp/database`.

## Usage

### Writing a job from a microservice

Services build the row with the static factory of the entity and store it with the repository (`ms-event`, `src/modules/event/controllers/commands/base.command.controller.ts`):

```typescript
import { JobsOutboxEntity, JobsOutboxModel } from '@volontariapp/database';
import { JobsOutboxRepository } from '@volontariapp/outbox';

const repo = new JobsOutboxRepository(dataSource.getRepository(JobsOutboxModel));
const job = JobsOutboxEntity.createJob({
  type: jobType,
  emitter: 'ms-event',
  emitterId: userId,
  target: EventsQueue.FALLBACK_EVENTS,
  payload,
});
await repo.create(job);
```

Events are written the same way with `EventQueueEntity.createEvent({ type, emitter, emitterId, payload, targetServices })`, usually inside the repository transaction of the domain package.

### Pushing rows (runner side)

```typescript
import { OutboxRunner } from '@volontariapp/database';
import { EventQueueDispatcher, EventQueuePusher, EventQueueRepository } from '@volontariapp/outbox';

const repo = new EventQueueRepository(dataSource);
const runner = new OutboxRunner(
  repo,
  config, // OutboxRunnerConfig from @volontariapp/config
  new EventQueueDispatcher(logger, repo),
  new EventQueuePusher(logger, redis),
);
runner.start();
```

## Project structure

```text
src/
├── writers/       # JobsOutboxWriter, EventQueueWriter
├── consumers/     # JobsOutboxConsumer, EventQueueConsumer
├── dispatchers/   # JobsOutboxDispatcher, EventQueueDispatcher
├── pushers/       # JobsOutboxPusher (BullMQ), EventQueuePusher (Redis Streams)
├── repositories/  # JobsOutboxRepository, EventQueueRepository
└── test/          # unit and integration tests, see src/test/README.md
```

## Scripts

```bash
yarn build
yarn lint
yarn test        # integration tests need PostgreSQL and Redis, see src/test/README.md
yarn db:up       # starts the test Redis from ci-tools/testing/docker-compose.yml
yarn db:down
```

See [src/test/README.md](src/test/README.md) for the integration test setup.
