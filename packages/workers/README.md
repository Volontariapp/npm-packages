# @volontariapp/workers

Base classes for the BullMQ workers of Volontariapp (NestJS, `@nestjs/bullmq`). The outbox (`@volontariapp/outbox`) produces the jobs, the workers of `workers-runners` consume them.

## Exports

| Export | Role |
| :--- | :--- |
| `BaseWorker<K>` | Abstract `WorkerHost`. Implement `processJob(job)`; the base handles tracing, idempotency and the `job_audit` record |
| `JobOf<K>` | Type of a BullMQ job carrying a `JobEnvelope` of the `@volontariapp/messaging` `JobRegistry` |
| `JobAuditRepository`, `JobAuditEntity` | Repository and entity of the `job_audit` table (`findByJobId`) |
| `createBullConfig(redis)` | `BullWorkerModuleConfig` from an `IRedisConfig` (3 attempts, exponential backoff from 1 s, `removeOnComplete: true`, `removeOnFail: false`) |
| `DiagnosticServer` | Small HTTP server answering `/health` (and `/`): 200 when PostgreSQL and Redis are up, 503 otherwise |
| `WorkerAppConfig`, `BullWorkerModuleConfig`, `BullConnectionConfig`, `BullDefaultJobOptions` | Configuration types |

## Job lifecycle in `BaseWorker`

```mermaid
stateDiagram-v2
    [*] --> Received : BullMQ delivers the job
    Received --> Skipped : job:completed:<id> in Redis, or job_audit COMPLETED
    Received --> PROCESSING : upsert job_audit
    PROCESSING --> COMPLETED : processJob resolves (job_audit updated, Redis key set for 24 h)
    PROCESSING --> FAILED : processJob throws (job_audit updated, error rethrown for BullMQ retry)
```

- Each job runs in a span that is a child of the `traceparent` carried by the envelope.
- The audit is optional: without a `JobAuditRepository` the worker still runs, with the Redis idempotency key only.
- `getPayload(job)` returns the typed business payload of the envelope.

## Usage

Workers usually route each job type to an `IJobHandler` declared in the worker repository (`workers-runners/worker-event/src/workers/event.worker.ts`):

```typescript
import { Inject, Injectable } from '@nestjs/common';
import { Processor } from '@nestjs/bullmq';
import { BaseWorker, JobAuditRepository, type JobOf } from '@volontariapp/workers';
import { EventsQueue, type JobMessagingType } from '@volontariapp/messaging';

@Injectable()
@Processor(EventsQueue.EVENTS)
export class EventWorker extends BaseWorker<JobMessagingType> {
  constructor(
    @Inject(JobAuditRepository) auditRepo: JobAuditRepository,
    @Inject(PublishEventHandler) private readonly publishEventHandler: PublishEventHandler,
  ) {
    super(auditRepo);
  }

  protected async processJob(job: JobOf<JobMessagingType>): Promise<unknown> {
    if (job.name !== this.publishEventHandler.jobType) {
      throw new Error(`Unhandled job type: ${job.name}`);
    }
    return this.publishEventHandler.handle(job);
  }
}
```

## Project structure

```text
src/
├── core/         # BaseWorker, DiagnosticServer
├── data/         # JobAuditEntity, JobAuditRepository
├── interfaces/   # configuration types
├── types/        # JobOf
└── utils/        # createBullConfig
```

## Scripts

```bash
yarn build
yarn lint
yarn test
yarn test:int    # integration tests (INTEGRATION=true)
yarn db:up       # test PostgreSQL and Redis from ci-tools/testing/docker-compose.yml
yarn db:down
```
