# Testing the outbox

How to set up and run the integration tests of `@volontariapp/outbox`.

## Overview

In production an `OutboxRunner` (from `@volontariapp/database`) polls the outbox tables for `PENDING` rows and hands them to a pusher (Redis Streams for events, BullMQ for jobs).

The integration tests wrap the runner, the dispatcher and the pusher in **harnesses** (`src/test/utils/helpers/shared/outbox-runner.helper.ts`) to keep the setup short.

## Prerequisites

The tests need, on the local machine:

- PostgreSQL on `127.0.0.1:5433`, user `testuser`, password `testpassword`, database `volontariapp_test` (`src/test/data-source.ts`). The schema is dropped and synchronized on each run.
- Redis on `127.0.0.1:6379` with password `password` (`src/test/redis-config.ts`).

`src/test/global-setup.ts` waits for both (up to 20 attempts) and fails with "Test database or Redis is not reachable" otherwise.

`yarn db:up` starts **only Redis**, from `ci-tools/testing/docker-compose.yml`. Provide the PostgreSQL instance yourself.

```bash
yarn db:up
yarn test
```

## Setup in a test file

### 1. Database and Redis

```typescript
import { Redis } from 'ioredis';
import { testDataSource, initializeTestDb, closeTestDb } from '../../data-source.js';
import { clearTestRedis, testRedisOptions } from '../../redis-config.js';

let redis: Redis;

beforeAll(async () => {
  await initializeTestDb();
  redis = new Redis({ ...testRedisOptions, lazyConnect: true });
  await redis.connect();
});

afterAll(async () => {
  await redis.quit();
  await closeTestDb();
});

beforeEach(async () => {
  await clearTestRedis();
});
```

### 2. Event harness

`EventOutboxRunnerHarness` drives the `event_queue` flow.

```typescript
import { EventQueueModel, OutboxStatus } from '@volontariapp/database';
import {
  EventOutboxRunnerHarness,
  waitForStatus,
} from '../../utils/helpers/shared/outbox-runner.helper.js';
import { TestEventQueueRepository } from '../../utils/repositories/event-queue-test.repository.js';

const modelRepo = testDataSource.getRepository(EventQueueModel);
const harness = new EventOutboxRunnerHarness(new TestEventQueueRepository(modelRepo), redis);

// 1. Insert a PENDING row with modelRepo.save(...)
// 2. Process it
await harness.runCycle();
// 3. Check the status
await waitForStatus(modelRepo, [eventId], OutboxStatus.COMPLETED);
```

### 3. Job harness

`JobOutboxRunnerHarness` drives the `jobs_outbox` flow (BullMQ).

```typescript
import { JobsOutboxModel, OutboxStatus } from '@volontariapp/database';
import {
  JobOutboxRunnerHarness,
  waitForStatus,
} from '../../utils/helpers/shared/outbox-runner.helper.js';
import { TestJobsOutboxRepository } from '../../utils/repositories/jobs-outbox-test.repository.js';

const modelRepo = testDataSource.getRepository(JobsOutboxModel);
const harness = new JobOutboxRunnerHarness(new TestJobsOutboxRepository(modelRepo), redis);

await harness.runCycle();
await waitForStatus(modelRepo, [jobId], OutboxStatus.COMPLETED);
await harness.stop(); // also closes the BullMQ queues
```

`EventOutboxRunnerHarness.createWithBrokenRedis` and `JobOutboxRunnerHarness.createWithBrokenQueue` build harnesses whose Redis connection is closed, to test the `FAILED` path.

## Step by step or continuous

Use `harness.runCycle()` to process one batch in a step-by-step test, and `harness.start()` then `harness.stop()` to let the runner poll in the background (see `src/test/runners/event/outbox-runner.event.int.spec.ts`).

A row becomes `COMPLETED` as soon as it is pushed to Redis. Whether a worker then processes the job is outside this package: workers record their own progress in `job_audit` (`@volontariapp/workers`).
