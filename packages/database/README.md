# @volontariapp/database

TypeORM building blocks shared by the domain packages and runners: the generic repository and
mapper, and the transactional outbox engine (`jobs_outbox`, `event_queue`), job audit and saga
gather state.

## Exports

| Area | Main exports |
| :--- | :--- |
| Core | `BaseRepository<TModel, TEntity, TId>` (find, pagination, create, update, upsert, soft delete...), `BaseModel`, `BaseEntity`, `MapperService` and its singleton `databaseMapper`, `DEFAULT_PAGE_LIMIT`, `MAX_PAGE_LIMIT`, `PaginationOptions`, `PaginatedResult` |
| Outbox tables | `JobsOutboxModel` (`jobs_outbox`), `EventQueueModel` (`event_queue`), entities `JobsOutboxEntity.createJob(...)` and `EventQueueEntity.createEvent(...)` / `createFollowUp(...)`, `OutboxStatus`, `EventStatus` |
| Outbox engine | `OutboxWriter`, `OutboxConsumer`, `OutboxDispatcher`, `OutboxPusher`, `OutboxRunner`, `OutboxPurger`, `OutboxReaper`, `OutboxRequeuer` |
| Workers | `JobAuditModel` (`job_audit`), `JobAuditStatus` |
| Gather | `GatherStateModel` (`gather_state`), `GatherStateEntity`, `GatherStateMetadata` |
| Tracing | `captureTraceparent`, `continueTraceparent`, `normalizeTraceparent` |
| TypeORM re-exports | types `Repository`, `ObjectLiteral`, `FindOptionsWhere`, `EntityManager`, `DataSource`; values `ILike`, `Like`, `In` |

Subpath `@volontariapp/database/testing` exposes test utilities.

## Writing an outbox row

Services create outbox rows inside the same transaction as the business write, so the job or event
is published if and only if the write commits. The outbox runners then push the rows to BullMQ
(jobs) or Redis Streams (events).

```typescript
import { EventQueueEntity, JobsOutboxEntity } from '@volontariapp/database';

const event = EventQueueEntity.createEvent({ type, emitter, emitterId, payload /* ... */ });
const job = JobsOutboxEntity.createJob({ type, emitter, emitterId, target, payload /* ... */ });
// save both with the same EntityManager as the business entity
```

## Requeue CLI

The package ships the `volontariapp-outbox-requeue` binary to put outbox rows back in the queue:

```bash
volontariapp-outbox-requeue --table <table> --type <type[,type]> --created-before <ISO date> [options]
```

Invalid or missing arguments print the full usage.
