# Changelog

## 0.11.3

### Patch Changes

- `JobsOutboxRepository` and `EventQueueRepository` register their model/entity mapping when loaded. Before, a consumer that loaded no domain package registering it (post-processors-runner user and social) failed every job failure status with `No mapping registered from JobsOutboxModel to JobsOutboxEntity`.

## 0.11.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.6.0
  - @volontariapp/config@3.6.1
  - @volontariapp/database@3.15.1
  - @volontariapp/errors@0.7.2
  - @volontariapp/messaging@2.35.1

## 0.11.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/config@3.6.0
  - @volontariapp/database@3.15.0

## 0.11.0

### Minor Changes

- `JobsOutboxPusher` applies the per-job-type delivery options of `@volontariapp/messaging` (`attempts` and `backoff`) in `pushElement` and `pushBulkElement`; other job types keep the queue defaults.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.14.0
  - @volontariapp/messaging@2.35.0

## 0.10.44

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.5.0
  - @volontariapp/config@3.5.0
  - @volontariapp/database@3.13.2
  - @volontariapp/errors@0.7.1
  - @volontariapp/messaging@2.34.7

## 0.10.43

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.6
  - @volontariapp/database@3.13.1

## 0.10.42

### Patch Changes

- Updated dependencies []:
  - @volontariapp/config@3.4.0
  - @volontariapp/database@3.13.0

## 0.10.41

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.5
  - @volontariapp/database@3.12.15

## 0.10.40

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.4
  - @volontariapp/database@3.12.14

## 0.10.39

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.3
  - @volontariapp/database@3.12.13

## 0.10.38

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.2
  - @volontariapp/database@3.12.12

## 0.10.37

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.1
  - @volontariapp/database@3.12.11

## 0.10.36

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.20.0
  - @volontariapp/messaging@2.34.0
  - @volontariapp/database@3.12.10

## 0.10.35

### Patch Changes

- Updated dependencies [[`8e032c2`](https://github.com/Volontariapp/npm-packages/commit/8e032c276ecd624e84ef73ccf603732551070538)]:
  - @volontariapp/messaging@2.33.0
  - @volontariapp/database@3.12.9

## 0.10.34

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.32.2
  - @volontariapp/database@3.12.8

## 0.10.33

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.32.1
  - @volontariapp/database@3.12.7

## 0.10.32

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.19.0
  - @volontariapp/messaging@2.32.0
  - @volontariapp/database@3.12.6

## 0.10.31

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.31.1
  - @volontariapp/database@3.12.5

## 0.10.30

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.31.0
  - @volontariapp/database@3.12.4

## 0.10.29

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.30.4
  - @volontariapp/database@3.12.3

## 0.10.28

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.30.3
  - @volontariapp/database@3.12.2

## 0.10.27

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.1

## 0.10.26

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.0

## 0.10.25

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.30.2
  - @volontariapp/database@3.11.6

## 0.10.24

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors@0.7.0
  - @volontariapp/database@3.11.5

## 0.10.23

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.18.1
  - @volontariapp/database@3.11.4
  - @volontariapp/messaging@2.30.1

## 0.10.22

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.18.0
  - @volontariapp/messaging@2.30.0
  - @volontariapp/database@3.11.3

## 0.10.21

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.29.1
  - @volontariapp/database@3.11.2

## 0.10.20

### Patch Changes

- Updated dependencies [[`9719a9d`](https://github.com/Volontariapp/npm-packages/commit/9719a9d9efff3ffbdbfbecd6d469880155825134)]:
  - @volontariapp/database@3.11.1

## 0.10.19

### Patch Changes

- [#276](https://github.com/Volontariapp/npm-packages/pull/276) [`3b40ad8`](https://github.com/Volontariapp/npm-packages/commit/3b40ad8cbcfd747a24fdf0186247f2ce14e821bc) Thanks [@VictorAgahi](https://github.com/VictorAgahi)! - Trace async hops as a chain instead of siblings of the original request. `continueTraceparent` returns the active span when it belongs to the trace of the message, so the outbox pushers parent the stream message or job on the `outbox` span, and `EventQueueEntity.createFollowUp` parents the follow-up event on the post-processor span. A batch post-processor keeps the previous behaviour (its root span lives in another trace), so a message never leaves the trace of its request.

- Updated dependencies [[`3b40ad8`](https://github.com/Volontariapp/npm-packages/commit/3b40ad8cbcfd747a24fdf0186247f2ce14e821bc)]:
  - @volontariapp/database@3.11.0

## 0.10.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.29.0
  - @volontariapp/database@3.10.14

## 0.10.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.28.1
  - @volontariapp/database@3.10.13

## 0.10.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.17.0
  - @volontariapp/messaging@2.28.0
  - @volontariapp/database@3.10.12

## 0.10.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.27.1
  - @volontariapp/database@3.10.11

## 0.10.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.16.0
  - @volontariapp/messaging@2.27.0
  - @volontariapp/database@3.10.10

## 0.10.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.26.0
  - @volontariapp/database@3.10.9

## 0.10.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.8
  - @volontariapp/database@3.10.8

## 0.10.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.7
  - @volontariapp/database@3.10.7

## 0.10.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.6
  - @volontariapp/database@3.10.6

## 0.10.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.5
  - @volontariapp/database@3.10.5

## 0.10.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.25.4
  - @volontariapp/database@3.10.4

## 0.10.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.15.0
  - @volontariapp/database@3.10.3
  - @volontariapp/messaging@2.25.3

## 0.10.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.4.0
  - @volontariapp/config@3.3.2
  - @volontariapp/database@3.10.2
  - @volontariapp/errors@0.6.5
  - @volontariapp/messaging@2.25.2

## 0.10.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.1
  - @volontariapp/config@3.3.1
  - @volontariapp/database@3.10.1
  - @volontariapp/errors@0.6.4
  - @volontariapp/messaging@2.25.1

## 0.10.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/config@3.3.0
  - @volontariapp/database@3.10.0

## 0.10.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.9.0

## 0.10.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.8.0

## 0.10.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.7.0

## 0.10.0

### Minor Changes

- Capture the active OpenTelemetry context into `traceparent` when an outbox row is created (`EventQueueEntity.createEvent`, `JobsOutboxEntity.createJob`), and carry it in Redis Stream fields / event JSON and in the BullMQ job envelope. Adds `captureTraceparent`, `normalizeTraceparent` and `EventQueueEntity.createFollowUp`, which copies `traceId`, `traceparent` and `correlationId` from the consumed event. `traceparent` is optional on `JobEnvelope` but required on `RedisEventMessage` and `RedisEventStreamFields` (empty string when there is no trace context): code that builds these types must now provide it. Messages already in a stream may lack it at runtime. Without an active span the field stays empty.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.6.0
  - @volontariapp/messaging@2.25.0

## 0.9.70

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.5.0

## 0.9.69

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.24.0
  - @volontariapp/database@3.4.32

## 0.9.68

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.14.0
  - @volontariapp/messaging@2.23.1
  - @volontariapp/database@3.4.31

## 0.9.67

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.13.0
  - @volontariapp/messaging@2.23.0
  - @volontariapp/database@3.4.30

## 0.9.66

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.12.0
  - @volontariapp/messaging@2.22.0
  - @volontariapp/database@3.4.29

## 0.9.65

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.21.0
  - @volontariapp/shared@0.11.0
  - @volontariapp/database@3.4.28

## 0.9.64

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.1
  - @volontariapp/database@3.4.27

## 0.9.63

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.0
  - @volontariapp/shared@0.10.0
  - @volontariapp/database@3.4.26

## 0.9.62

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.0
  - @volontariapp/config@3.2.3
  - @volontariapp/database@3.4.25
  - @volontariapp/errors@0.6.3
  - @volontariapp/messaging@2.19.1

## 0.9.61

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.19.0
  - @volontariapp/database@3.4.24

## 0.9.60

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.18.0
  - @volontariapp/database@3.4.23

## 0.9.59

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.6
  - @volontariapp/database@3.4.22

## 0.9.58

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.5
  - @volontariapp/database@3.4.21

## 0.9.57

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.4
  - @volontariapp/database@3.4.20

## 0.9.56

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.3
  - @volontariapp/database@3.4.19

## 0.9.55

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.2
  - @volontariapp/database@3.4.18

## 0.9.54

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.1
  - @volontariapp/database@3.4.17

## 0.9.53

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.0
  - @volontariapp/database@3.4.16

## 0.9.52

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.16.0
  - @volontariapp/database@3.4.15

## 0.9.51

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.9.1
  - @volontariapp/database@3.4.14
  - @volontariapp/messaging@2.15.1

## 0.9.50

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.15.0
  - @volontariapp/database@3.4.13

## 0.9.49

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.14.0
  - @volontariapp/database@3.4.12

## 0.9.48

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.2
  - @volontariapp/database@3.4.11

## 0.9.47

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.1
  - @volontariapp/database@3.4.10

## 0.9.46

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.0
  - @volontariapp/shared@0.9.0
  - @volontariapp/database@3.4.9

## 0.9.45

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.2
  - @volontariapp/database@3.4.8
  - @volontariapp/messaging@2.12.1

## 0.9.44

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.11.0
  - @volontariapp/database@3.4.7

## 0.9.43

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.3
  - @volontariapp/database@3.4.6

## 0.9.42

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.2
  - @volontariapp/testing@1.0.3
  - @volontariapp/logger@0.2.7
  - @volontariapp/database@3.4.5
  - @volontariapp/config@3.2.2
  - @volontariapp/errors@0.6.2

## 0.9.41

### Patch Changes

- README bump

- Updated dependencies []:
  - @volontariapp/config@3.2.1
  - @volontariapp/database@3.4.4
  - @volontariapp/errors@0.6.1
  - @volontariapp/logger@0.2.6
  - @volontariapp/messaging@2.10.1
  - @volontariapp/shared@0.8.1
  - @volontariapp/testing@1.0.2

## 0.9.40

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.0
  - @volontariapp/database@3.4.3

## 0.9.39

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.5
  - @volontariapp/database@3.4.2

## 0.9.38

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.1

## 0.9.37

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.0

## 0.9.36

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.4
  - @volontariapp/database@3.3.18

## 0.9.35

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.3
  - @volontariapp/database@3.3.17

## 0.9.34

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.2
  - @volontariapp/database@3.3.16

## 0.9.33

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.0
  - @volontariapp/database@3.3.15
  - @volontariapp/messaging@2.9.1

## 0.9.32

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.0
  - @volontariapp/database@3.3.14

## 0.9.31

### Patch Changes

- geolocalisation removed on event creation

- Updated dependencies []:
  - @volontariapp/messaging@2.8.2
  - @volontariapp/shared@0.7.1
  - @volontariapp/database@3.3.13

## 0.9.30

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.1
  - @volontariapp/database@3.3.12

## 0.9.29

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.0
  - @volontariapp/database@3.3.11

## 0.9.28

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.9
  - @volontariapp/database@3.3.10

## 0.9.27

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.8
  - @volontariapp/database@3.3.9

## 0.9.26

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.7.0
  - @volontariapp/database@3.3.8
  - @volontariapp/messaging@2.7.7

## 0.9.25

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.6
  - @volontariapp/shared@0.6.4
  - @volontariapp/database@3.3.7

## 0.9.24

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.5
  - @volontariapp/shared@0.6.3
  - @volontariapp/database@3.3.6

## 0.9.23

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.4
  - @volontariapp/shared@0.6.2
  - @volontariapp/database@3.3.5

## 0.9.22

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.3
  - @volontariapp/database@3.3.4

## 0.9.21

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.2
  - @volontariapp/database@3.3.3

## 0.9.20

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.1
  - @volontariapp/database@3.3.2

## 0.9.19

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.0
  - @volontariapp/database@3.3.1

## 0.9.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.3.0

## 0.9.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.6.0
  - @volontariapp/shared@0.6.0
  - @volontariapp/database@3.2.13

## 0.9.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.7
  - @volontariapp/database@3.2.12

## 0.9.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.6
  - @volontariapp/database@3.2.11

## 0.9.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.5
  - @volontariapp/database@3.2.10

## 0.9.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.4
  - @volontariapp/database@3.2.9

## 0.9.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/config@3.2.0
  - @volontariapp/database@3.2.8

## 0.9.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.3
  - @volontariapp/database@3.2.7
  - @volontariapp/messaging@2.5.3

## 0.9.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.2
  - @volontariapp/database@3.2.6

## 0.9.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.5

## 0.9.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.1
  - @volontariapp/database@3.2.4

## 0.9.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.0
  - @volontariapp/database@3.2.3

## 0.9.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.4.0
  - @volontariapp/database@3.2.2

## 0.9.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.2
  - @volontariapp/database@3.2.1
  - @volontariapp/messaging@2.3.1

## 0.9.4

### Patch Changes

- edit type of event_queue repository -> generic

## 0.9.3

### Patch Changes

- Updated dependencies []:

  - @volontariapp/shared@0.5.1

- Updated dependencies []:
  - @volontariapp/messaging@2.3.0
  - @volontariapp/database@3.2.0

## 0.9.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.3

## 0.9.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.2

## 0.9.0

### Minor Changes

- refacto ServiceType --> STREAMS

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.1.0
  - @volontariapp/shared@0.5.0
  - @volontariapp/messaging@2.2.1

## 0.8.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.0

## 0.8.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.0.0
  - @volontariapp/messaging@2.1.1

## 0.8.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.1.0

## 0.8.0

### Minor Changes

- post-processors job outbox

## 0.7.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.0.0

## 0.7.0

### Minor Changes

- fix: update job audit emitter to be required

- Updated dependencies []:
  - @volontariapp/database@2.0.0
  - @volontariapp/messaging@1.3.0

## 0.6.7

### Patch Changes

- license package

- Updated dependencies []:
  - @volontariapp/messaging@1.2.3
  - @volontariapp/database@1.17.1
  - @volontariapp/testing@1.0.1
  - @volontariapp/config@3.1.1
  - @volontariapp/errors@0.5.2
  - @volontariapp/logger@0.2.5
  - @volontariapp/shared@0.4.1

## 0.6.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.17.0
  - @volontariapp/messaging@1.2.2

## 0.6.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.16.0
  - @volontariapp/messaging@1.2.1

## 0.6.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@1.2.0

## 0.6.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/config@3.1.0
  - @volontariapp/database@1.15.2
  - @volontariapp/messaging@1.1.2

## 0.6.2

### Patch Changes

- testing lib added

- Updated dependencies []:
  - @volontariapp/messaging@1.1.1
  - @volontariapp/database@1.15.1
  - @volontariapp/logger@0.2.4
  - @volontariapp/config@3.0.1
  - @volontariapp/errors@0.5.1

## 0.6.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.15.1
  - @volontariapp/messaging@1.1.1

## 0.6.0

### Minor Changes

- Event queue pusher added

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@1.1.0
  - @volontariapp/database@1.15.0
  - @volontariapp/shared@0.4.0

## 0.5.0

### Minor Changes

- Updated outboxDispatcher behavior: the attempts are now incremented on failure to push a Job

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.14.0

## 0.4.0

### Minor Changes

- Added outboxPusher, jobsOutboxPusher and updated outboxConsumer implementation & behavior

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.13.0

## 0.3.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.12.0

## 0.3.0

### Minor Changes

- Added outboxdispatcher, eventqueuedispatcher and jobsoutboxdispatcher

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.11.0

## 0.2.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.10.0

## 0.2.0

### Minor Changes

- Added outbox writers & consumers implementations

## 0.1.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors@0.5.0

## 0.1.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.8.0

## 0.1.0

### Minor Changes

- Initial package scaffold.
