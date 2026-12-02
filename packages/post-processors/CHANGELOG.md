# Changelog

## 3.7.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/outbox@0.11.3

## 3.7.4

### Patch Changes

- JobOutboxFailedPostProcessor accepts the `<domain>:job:outbox:failure` events emitted by the job_audit trigger, and marks the job FAILED when the dispatcher already set it COMPLETED.

## 3.7.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.6.0
  - @volontariapp/database@3.15.1
  - @volontariapp/errors@0.7.2
  - @volontariapp/monitoring@2.5.2
  - @volontariapp/outbox@0.11.2
  - @volontariapp/health-check@1.0.15
  - @volontariapp/messaging@2.35.1

## 3.7.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.15.0
  - @volontariapp/health-check@1.0.14
  - @volontariapp/outbox@0.11.1

## 3.7.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.14.0
  - @volontariapp/messaging@2.35.0
  - @volontariapp/outbox@0.11.0

## 3.7.0

### Minor Changes

- Idempotency of post-processors on the event id (`fields.id`, the event_queue row id) instead of the Redis message id, so an event pushed twice by the outbox is processed once. Locks have two states (`processing` with the claim idle time as TTL, then `done` with `idempotencyTtlSeconds`); a `processing` lock leaves the message pending without acknowledgement. Batch locks are taken in a single Redis round trip, and the key of the previous version (Redis message id) is still read during the transition. The public API is unchanged.

## 3.6.0

### Minor Changes

- Add the `handleSignals` option (default `true`) so the host process can own the shutdown instead of one SIGTERM and SIGINT listener per instance. `stop()` now returns the stop in progress to every concurrent caller, so awaiting it always waits for the end of the consumption loop.

## 3.5.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.5.0
  - @volontariapp/database@3.13.2
  - @volontariapp/errors@0.7.1
  - @volontariapp/monitoring@2.5.1
  - @volontariapp/outbox@0.10.44
  - @volontariapp/health-check@1.0.13
  - @volontariapp/messaging@2.34.7

## 3.5.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.6
  - @volontariapp/database@3.13.1
  - @volontariapp/outbox@0.10.43

## 3.5.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.13.0
  - @volontariapp/health-check@1.0.12
  - @volontariapp/outbox@0.10.42

## 3.5.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.5
  - @volontariapp/database@3.12.15
  - @volontariapp/outbox@0.10.41

## 3.5.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.4
  - @volontariapp/database@3.12.14
  - @volontariapp/outbox@0.10.40

## 3.5.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.3
  - @volontariapp/database@3.12.13
  - @volontariapp/outbox@0.10.39

## 3.5.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.2
  - @volontariapp/database@3.12.12
  - @volontariapp/outbox@0.10.38

## 3.5.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.1
  - @volontariapp/database@3.12.11
  - @volontariapp/outbox@0.10.37

## 3.5.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.20.0
  - @volontariapp/messaging@2.34.0
  - @volontariapp/database@3.12.10
  - @volontariapp/outbox@0.10.36

## 3.5.7

### Patch Changes

- Updated dependencies [[`8e032c2`](https://github.com/Volontariapp/npm-packages/commit/8e032c276ecd624e84ef73ccf603732551070538)]:
  - @volontariapp/messaging@2.33.0
  - @volontariapp/database@3.12.9
  - @volontariapp/outbox@0.10.35

## 3.5.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.32.2
  - @volontariapp/database@3.12.8
  - @volontariapp/outbox@0.10.34

## 3.5.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.32.1
  - @volontariapp/database@3.12.7
  - @volontariapp/outbox@0.10.33

## 3.5.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.19.0
  - @volontariapp/messaging@2.32.0
  - @volontariapp/database@3.12.6
  - @volontariapp/outbox@0.10.32

## 3.5.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.31.1
  - @volontariapp/database@3.12.5
  - @volontariapp/outbox@0.10.31

## 3.5.2

### Patch Changes

- ranking.ready now says which list is ready. Both ranking computations map to the same notification, so the event list and the post feed were indistinguishable for the client. `IRankingReadyPayload` adds an optional `listKind` (`'EVENT' | 'POST'`), `withRankingListKind(jobType, payload)` derives it from the job type, and the job success post-processor adds it to the original payload that ws-service forwards. The field is optional: a missing value means an older emitter, and consumers must then refresh both lists.

- Updated dependencies []:
  - @volontariapp/messaging@2.31.0
  - @volontariapp/database@3.12.4
  - @volontariapp/outbox@0.10.30

## 3.5.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.30.4
  - @volontariapp/database@3.12.3
  - @volontariapp/outbox@0.10.29

## 3.5.0

### Minor Changes

- Add Redis Streams metrics (length, pending, dlq_length gauges; retry_attempts, dlq_sent, processed counters) published through `@volontariapp/monitoring`.

## 3.4.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.30.3
  - @volontariapp/database@3.12.2
  - @volontariapp/outbox@0.10.28

## 3.4.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.1
  - @volontariapp/outbox@0.10.27

## 3.4.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.0
  - @volontariapp/outbox@0.10.26

## 3.4.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.30.2
  - @volontariapp/database@3.11.6
  - @volontariapp/outbox@0.10.25

## 3.4.6

### Patch Changes

- Stop sending events to the DLQ when the failure comes from the infrastructure. `@volontariapp/errors` exposes the `isInfrastructureError` helper. `BatchPostProcessor` and `SinglePostProcessor` no longer ack a message nor count a retry attempt on an infrastructure error (database or Redis unreachable, timeout): the message stays pending and is retried later. Business errors keep the current behavior (retries, then DLQ). Also fixes the pending messages never being re-read after Redis was unreachable during the `XREADGROUP` call.

- Updated dependencies []:
  - @volontariapp/errors@0.7.0
  - @volontariapp/database@3.11.5
  - @volontariapp/health-check@1.0.11
  - @volontariapp/outbox@0.10.24

## 3.4.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.18.1
  - @volontariapp/database@3.11.4
  - @volontariapp/messaging@2.30.1
  - @volontariapp/outbox@0.10.23

## 3.4.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.18.0
  - @volontariapp/messaging@2.30.0
  - @volontariapp/database@3.11.3
  - @volontariapp/outbox@0.10.22

## 3.4.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.29.1
  - @volontariapp/database@3.11.2
  - @volontariapp/outbox@0.10.21

## 3.4.2

### Patch Changes

- Updated dependencies [[`9719a9d`](https://github.com/Volontariapp/npm-packages/commit/9719a9d9efff3ffbdbfbecd6d469880155825134)]:
  - @volontariapp/database@3.11.1
  - @volontariapp/outbox@0.10.20

## 3.4.1

### Patch Changes

- Updated dependencies [[`3b40ad8`](https://github.com/Volontariapp/npm-packages/commit/3b40ad8cbcfd747a24fdf0186247f2ce14e821bc)]:
  - @volontariapp/database@3.11.0
  - @volontariapp/outbox@0.10.19

## 3.4.0

### Minor Changes

- feat(post-processors): add BaseStorageEntityResultPostProcessor for standardized handling of storage result events

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.29.0
  - @volontariapp/database@3.10.14
  - @volontariapp/outbox@0.10.18

## 3.3.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.28.1
  - @volontariapp/database@3.10.13
  - @volontariapp/outbox@0.10.17

## 3.3.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.17.0
  - @volontariapp/messaging@2.28.0
  - @volontariapp/database@3.10.12
  - @volontariapp/outbox@0.10.16

## 3.3.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.27.1
  - @volontariapp/database@3.10.11
  - @volontariapp/outbox@0.10.15

## 3.3.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.16.0
  - @volontariapp/messaging@2.27.0
  - @volontariapp/database@3.10.10
  - @volontariapp/outbox@0.10.14

## 3.3.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.26.0
  - @volontariapp/database@3.10.9
  - @volontariapp/outbox@0.10.13

## 3.3.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.8
  - @volontariapp/database@3.10.8
  - @volontariapp/outbox@0.10.12

## 3.3.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.7
  - @volontariapp/database@3.10.7
  - @volontariapp/outbox@0.10.11

## 3.3.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.6
  - @volontariapp/database@3.10.6
  - @volontariapp/outbox@0.10.10

## 3.3.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.5
  - @volontariapp/database@3.10.5
  - @volontariapp/outbox@0.10.9

## 3.3.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.4
  - @volontariapp/database@3.10.4
  - @volontariapp/outbox@0.10.8

## 3.3.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.15.0
  - @volontariapp/database@3.10.3
  - @volontariapp/messaging@2.25.3
  - @volontariapp/outbox@0.10.7

## 3.3.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.4.0
  - @volontariapp/database@3.10.2
  - @volontariapp/outbox@0.10.6
  - @volontariapp/health-check@1.0.10
  - @volontariapp/messaging@2.25.2

## 3.3.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.1
  - @volontariapp/database@3.10.1
  - @volontariapp/outbox@0.10.5
  - @volontariapp/health-check@1.0.9
  - @volontariapp/messaging@2.25.1

## 3.3.2

### Patch Changes

- Reduce log noise and implement exponential backoff for outbox and stream polling

- Updated dependencies []:
  - @volontariapp/database@3.10.0
  - @volontariapp/health-check@1.0.8
  - @volontariapp/outbox@0.10.4

## 3.3.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.9.0
  - @volontariapp/outbox@0.10.3

## 3.3.0

### Minor Changes

- Restore the trace context of an asynchronous step. `BaseWorker.process`, `SinglePostProcessor` and `BatchPostProcessor` now extract the `traceparent` carried by the job or the event and run the handler in a child span (`job <type>` / `event <type>`, attributes `type`, `emitter`, `correlation_id`). A batch gets one span per message, in the trace of its own message, plus a batch span linked to them. Adds `runInTraceContext` and `runBatchInTraceContext` to `@volontariapp/database`. A message without a `traceparent` starts a new trace.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.8.0
  - @volontariapp/outbox@0.10.2

## 3.2.39

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.7.0
  - @volontariapp/outbox@0.10.1

## 3.2.38

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.6.0
  - @volontariapp/messaging@2.25.0
  - @volontariapp/outbox@0.10.0

## 3.2.37

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.5.0
  - @volontariapp/outbox@0.9.70

## 3.2.36

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.24.0
  - @volontariapp/database@3.4.32
  - @volontariapp/outbox@0.9.69

## 3.2.35

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.14.0
  - @volontariapp/messaging@2.23.1
  - @volontariapp/database@3.4.31
  - @volontariapp/outbox@0.9.68

## 3.2.34

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.13.0
  - @volontariapp/messaging@2.23.0
  - @volontariapp/database@3.4.30
  - @volontariapp/outbox@0.9.67

## 3.2.33

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.12.0
  - @volontariapp/messaging@2.22.0
  - @volontariapp/database@3.4.29
  - @volontariapp/outbox@0.9.66

## 3.2.32

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.21.0
  - @volontariapp/shared@0.11.0
  - @volontariapp/database@3.4.28
  - @volontariapp/outbox@0.9.65

## 3.2.31

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.1
  - @volontariapp/database@3.4.27
  - @volontariapp/outbox@0.9.64

## 3.2.30

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.0
  - @volontariapp/shared@0.10.0
  - @volontariapp/database@3.4.26
  - @volontariapp/outbox@0.9.63

## 3.2.29

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.0
  - @volontariapp/database@3.4.25
  - @volontariapp/outbox@0.9.62
  - @volontariapp/health-check@1.0.7
  - @volontariapp/messaging@2.19.1

## 3.2.28

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.19.0
  - @volontariapp/database@3.4.24
  - @volontariapp/outbox@0.9.61

## 3.2.27

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.18.0
  - @volontariapp/database@3.4.23
  - @volontariapp/outbox@0.9.60

## 3.2.26

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.6
  - @volontariapp/database@3.4.22
  - @volontariapp/outbox@0.9.59

## 3.2.25

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.5
  - @volontariapp/database@3.4.21
  - @volontariapp/outbox@0.9.58

## 3.2.24

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.4
  - @volontariapp/database@3.4.20
  - @volontariapp/outbox@0.9.57

## 3.2.23

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.3
  - @volontariapp/database@3.4.19
  - @volontariapp/outbox@0.9.56

## 3.2.22

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.2
  - @volontariapp/database@3.4.18
  - @volontariapp/outbox@0.9.55

## 3.2.21

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.1
  - @volontariapp/database@3.4.17
  - @volontariapp/outbox@0.9.54

## 3.2.20

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.0
  - @volontariapp/database@3.4.16
  - @volontariapp/outbox@0.9.53

## 3.2.19

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.16.0
  - @volontariapp/database@3.4.15
  - @volontariapp/outbox@0.9.52

## 3.2.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.9.1
  - @volontariapp/database@3.4.14
  - @volontariapp/messaging@2.15.1
  - @volontariapp/outbox@0.9.51

## 3.2.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.15.0
  - @volontariapp/database@3.4.13
  - @volontariapp/outbox@0.9.50

## 3.2.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.14.0
  - @volontariapp/database@3.4.12
  - @volontariapp/outbox@0.9.49

## 3.2.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.2
  - @volontariapp/database@3.4.11
  - @volontariapp/outbox@0.9.48

## 3.2.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.1
  - @volontariapp/database@3.4.10
  - @volontariapp/outbox@0.9.47

## 3.2.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.0
  - @volontariapp/shared@0.9.0
  - @volontariapp/database@3.4.9
  - @volontariapp/outbox@0.9.46

## 3.2.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.2
  - @volontariapp/database@3.4.8
  - @volontariapp/messaging@2.12.1
  - @volontariapp/outbox@0.9.45

## 3.2.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.11.0
  - @volontariapp/database@3.4.7
  - @volontariapp/outbox@0.9.44

## 3.2.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.3
  - @volontariapp/database@3.4.6
  - @volontariapp/outbox@0.9.43

## 3.2.9

### Patch Changes

- README bump

- Updated dependencies []:
  - @volontariapp/messaging@2.10.2
  - @volontariapp/logger@0.2.7
  - @volontariapp/database@3.4.5
  - @volontariapp/outbox@0.9.42
  - @volontariapp/health-check@1.0.6

## 3.2.8

### Patch Changes

- README bump

- Updated dependencies []:
  - @volontariapp/database@3.4.4
  - @volontariapp/health-check@1.0.5
  - @volontariapp/logger@0.2.6
  - @volontariapp/messaging@2.10.1
  - @volontariapp/outbox@0.9.41
  - @volontariapp/shared@0.8.1

## 3.2.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.0
  - @volontariapp/database@3.4.3
  - @volontariapp/outbox@0.9.40

## 3.2.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.5
  - @volontariapp/database@3.4.2
  - @volontariapp/outbox@0.9.39

## 3.2.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.1
  - @volontariapp/outbox@0.9.38

## 3.2.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.0
  - @volontariapp/outbox@0.9.37

## 3.2.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.4
  - @volontariapp/database@3.3.18
  - @volontariapp/outbox@0.9.36

## 3.2.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.3
  - @volontariapp/database@3.3.17
  - @volontariapp/outbox@0.9.35

## 3.2.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.2
  - @volontariapp/database@3.3.16
  - @volontariapp/outbox@0.9.34

## 3.2.0

### Minor Changes

- patch pp feedback

## 3.1.0

### Minor Changes

- post-processors job outbox mode batch

## 3.0.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.0
  - @volontariapp/database@3.3.15
  - @volontariapp/messaging@2.9.1
  - @volontariapp/outbox@0.9.33

## 3.0.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.0
  - @volontariapp/database@3.3.14
  - @volontariapp/outbox@0.9.32

## 3.0.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.2
  - @volontariapp/outbox@0.9.31
  - @volontariapp/shared@0.7.1
  - @volontariapp/database@3.3.13

## 3.0.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.1
  - @volontariapp/database@3.3.12
  - @volontariapp/outbox@0.9.30

## 3.0.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.0
  - @volontariapp/database@3.3.11
  - @volontariapp/outbox@0.9.29

## 3.0.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.9
  - @volontariapp/database@3.3.10
  - @volontariapp/outbox@0.9.28

## 3.0.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.8
  - @volontariapp/database@3.3.9
  - @volontariapp/outbox@0.9.27

## 3.0.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.7.0
  - @volontariapp/database@3.3.8
  - @volontariapp/messaging@2.7.7
  - @volontariapp/outbox@0.9.26

## 3.0.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.6
  - @volontariapp/shared@0.6.4
  - @volontariapp/database@3.3.7
  - @volontariapp/outbox@0.9.25

## 3.0.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.5
  - @volontariapp/shared@0.6.3
  - @volontariapp/database@3.3.6
  - @volontariapp/outbox@0.9.24

## 3.0.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.4
  - @volontariapp/shared@0.6.2
  - @volontariapp/database@3.3.5
  - @volontariapp/outbox@0.9.23

## 3.0.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.3
  - @volontariapp/database@3.3.4
  - @volontariapp/outbox@0.9.22

## 3.0.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.2
  - @volontariapp/database@3.3.3
  - @volontariapp/outbox@0.9.21

## 3.0.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.1
  - @volontariapp/database@3.3.2
  - @volontariapp/outbox@0.9.20

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.0
  - @volontariapp/database@3.3.1
  - @volontariapp/outbox@0.9.19

## 3.0.0

### Major Changes

- unlock redis

## 2.0.0

### Major Changes

- improve batching events

## 1.3.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.3.0
  - @volontariapp/outbox@0.9.18

## 1.3.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.6.0
  - @volontariapp/shared@0.6.0
  - @volontariapp/database@3.2.13
  - @volontariapp/outbox@0.9.17

## 1.3.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.7
  - @volontariapp/database@3.2.12
  - @volontariapp/outbox@0.9.16

## 1.3.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.6
  - @volontariapp/database@3.2.11
  - @volontariapp/outbox@0.9.15

## 1.3.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.5
  - @volontariapp/database@3.2.10
  - @volontariapp/outbox@0.9.14

## 1.3.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.4
  - @volontariapp/database@3.2.9
  - @volontariapp/outbox@0.9.13

## 1.3.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.8
  - @volontariapp/health-check@1.0.4
  - @volontariapp/outbox@0.9.12

## 1.3.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.3
  - @volontariapp/database@3.2.7
  - @volontariapp/messaging@2.5.3
  - @volontariapp/outbox@0.9.11

## 1.3.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.2
  - @volontariapp/database@3.2.6
  - @volontariapp/outbox@0.9.10

## 1.3.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.5
  - @volontariapp/outbox@0.9.9

## 1.3.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.1
  - @volontariapp/database@3.2.4
  - @volontariapp/outbox@0.9.8

## 1.3.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.0
  - @volontariapp/database@3.2.3
  - @volontariapp/outbox@0.9.7

## 1.3.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.4.0
  - @volontariapp/database@3.2.2
  - @volontariapp/outbox@0.9.6

## 1.3.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.2
  - @volontariapp/database@3.2.1
  - @volontariapp/messaging@2.3.1
  - @volontariapp/outbox@0.9.5

## 1.3.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/outbox@0.9.4

## 1.3.3

### Patch Changes

- Updated dependencies []:

  - @volontariapp/shared@0.5.1
  - @volontariapp/database@3.2.2
  - @volontariapp/messaging@2.3.2
  - @volontariapp/outbox@0.9.5

- Updated dependencies []:

  - @volontariapp/messaging@2.3.1
  - @volontariapp/database@3.2.1
  - @volontariapp/outbox@0.9.4

- Updated dependencies []:
  - @volontariapp/messaging@2.3.0
  - @volontariapp/database@3.2.0
  - @volontariapp/outbox@0.9.3

## 1.3.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.3
  - @volontariapp/outbox@0.9.2

## 1.3.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.2
  - @volontariapp/outbox@0.9.1

## 1.3.0

### Minor Changes

- refacto ServiceType --> STREAMS

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.1.0
  - @volontariapp/outbox@0.9.0
  - @volontariapp/shared@0.5.0
  - @volontariapp/messaging@2.2.1

## 1.2.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.0
  - @volontariapp/outbox@0.8.3

## 1.2.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.0.0
  - @volontariapp/messaging@2.1.1
  - @volontariapp/outbox@0.8.2

## 1.2.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.1.0
  - @volontariapp/outbox@0.8.1

## 1.2.0

### Minor Changes

- health check diagnostics server

## 1.1.0

### Minor Changes

- post-processors job outbox

### Patch Changes

- Updated dependencies []:
  - @volontariapp/outbox@0.8.0

## 1.0.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.0.0
  - @volontariapp/outbox@0.7.1

## 1.0.1

### Patch Changes

- license package

- Updated dependencies []:
  - @volontariapp/messaging@1.2.3
  - @volontariapp/database@1.17.1
  - @volontariapp/logger@0.2.5
  - @volontariapp/outbox@0.6.7
  - @volontariapp/shared@0.4.1

All notable changes to this project will be documented in this file.

## 1.0.0

### Major Changes

- Initial release of the post-processor library.

## 0.1.0

### Minor Changes

- Initial package scaffold.
