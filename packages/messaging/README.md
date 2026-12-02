# @volontariapp/messaging

Typed contracts for every asynchronous message of the platform: jobs, events, WebSocket messages and saga gathers. Producers and consumers import the same types, so a payload change is caught at compile time across repositories.

## How messages flow (transactional outbox)

1. **Write**: in the same database transaction as the business change, a row is inserted into an outbox table: `event_queue` for events, `jobs_outbox` for jobs. Most rows are created in code with `EventQueueEntity.createEvent` / `JobsOutboxEntity.createJob` (from `@volontariapp/database`), mainly in domain repositories and services. A few events come from SQL triggers: the CDC triggers of `domain-event` and the `user.created` trigger of `domain-user`.
2. **Status**: the row stores the payload and an `OutboxStatus` (`PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`).
3. **Dispatch**: the outbox runners read pending rows and push events to Redis Streams and jobs to BullMQ, then mark the rows as completed.
4. **Consume**: post-processors read the streams (1:N), workers process the jobs (1:1).

## Package layout

| Folder | Content | Main exports |
| :--- | :--- | :--- |
| `events/` | Event payloads per domain (`event`, `user`, `post`, `social`, `storage`, `ranking`, `common`) | `EventMessagingType`, `EventRegistry`, `EventChangedPayload`, `RedisEventMessage`, `StreamEvent`, `getEventStreamName` |
| `jobs/` | Job payloads per domain | `JobMessagingType`, `JobRegistry` |
| `websockets/` | Messages pushed to clients through ws-service | `WebsocketMessagingType`, `WebsocketEventRegistry` |
| `sagas/` | Scatter-gather definitions | `SagaGatherType`, `SAGA_GATHER_COMPLETION_MAPPING`, `getGatherCompletionConfig` |
| `helpers/` | Cross mappings | `JOB_TO_EVENT_MAPPING`, `getEventForJob`, `EVENT_TO_WS_EVENT_MAPPING`, `getWsEventForEvent` |

## Usage

### Change events

Events produced by change data capture use `EventChangedPayload`:

```typescript
export interface EventChangedPayload<T> {
  before: T | null; // state before the change (null for an INSERT)
  after: T | null; // state after the change (null for a DELETE)
}
```

### Type safety

Look up the payload of an event type through `EventRegistry` (`JobRegistry` works the same way for jobs):

```typescript
import { EventMessagingType, type EventRegistry } from '@volontariapp/messaging';

type EventCreated = EventRegistry[typeof EventMessagingType.EVENT_CREATED];
```

## Adding a new event

1. Define the payload interface in `src/events/<domain>/payloads.ts` and add the event type to that domain's enum.
2. Register the mapping in the `EventRegistry` interface in `src/events/index.ts`.
3. In the producing service, write the outbox row with `EventQueueEntity.createEvent` in the same transaction as the change (or, for CDC events, in a SQL trigger).
4. Release a new version of this package, then update producers and consumers.
