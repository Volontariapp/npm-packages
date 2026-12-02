# Changelog

## 3.17.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/outbox@0.11.3

## 3.17.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.6.0
  - @volontariapp/contracts@4.13.3
  - @volontariapp/database@3.15.1
  - @volontariapp/errors@0.7.2
  - @volontariapp/errors-nest@0.14.3
  - @volontariapp/outbox@0.11.2
  - @volontariapp/messaging@2.35.1

## 3.17.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.15.0
  - @volontariapp/outbox@0.11.1

## 3.17.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.14.0
  - @volontariapp/messaging@2.35.0
  - @volontariapp/outbox@0.11.0

## 3.17.0

### Minor Changes

- Make `searchAdvanced` cheaper for the database. A new optional `knownTotal` option (`searchAdvanced(params, { knownTotal })`, on the repository and on `EventService`) skips the COUNT query when the caller already knows the total; without it, the page and a COUNT without order or pagination run in parallel instead of `getManyAndCount`. The `ids`, `excludedIds` and `excludedOrganizerIds` filters are now bound as a single `uuid[]` parameter (`= ANY` / `<> ALL`) instead of one parameter per id. `findByIds` loads its relations with separate queries (`relationLoadStrategy: 'query'`) instead of one join that multiplied the rows read.

## 3.16.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.5.0
  - @volontariapp/contracts@4.13.2
  - @volontariapp/database@3.13.2
  - @volontariapp/errors@0.7.1
  - @volontariapp/errors-nest@0.14.2
  - @volontariapp/outbox@0.10.44
  - @volontariapp/messaging@2.34.7

## 3.16.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.13.1
  - @volontariapp/messaging@2.34.6
  - @volontariapp/database@3.13.1
  - @volontariapp/outbox@0.10.43

## 3.16.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.13.0
  - @volontariapp/outbox@0.10.42

## 3.16.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.13.0
  - @volontariapp/messaging@2.34.5
  - @volontariapp/database@3.12.15
  - @volontariapp/outbox@0.10.41

## 3.16.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.12.1
  - @volontariapp/messaging@2.34.4
  - @volontariapp/database@3.12.14
  - @volontariapp/outbox@0.10.40

## 3.16.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.12.0
  - @volontariapp/messaging@2.34.3
  - @volontariapp/database@3.12.13
  - @volontariapp/outbox@0.10.39

## 3.16.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.11.0
  - @volontariapp/messaging@2.34.2
  - @volontariapp/database@3.12.12
  - @volontariapp/outbox@0.10.38

## 3.16.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.10.1
  - @volontariapp/messaging@2.34.1
  - @volontariapp/database@3.12.11
  - @volontariapp/outbox@0.10.37

## 3.16.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.20.0
  - @volontariapp/messaging@2.34.0
  - @volontariapp/database@3.12.10
  - @volontariapp/outbox@0.10.36

## 3.16.0

### Minor Changes

- [#301](https://github.com/Volontariapp/npm-packages/pull/301) [`8e032c2`](https://github.com/Volontariapp/npm-packages/commit/8e032c276ecd624e84ef73ccf603732551070538) Thanks [@VictorAgahi](https://github.com/VictorAgahi)! - Add the `endAtFrom` event search filter (gateway query type, `SearchAdvancedVO`, `searchAdvanced` repository filter on `event.endAt`) and the live websocket contracts in `messaging` (`LiveWebsocketMessagingType`, `LiveClientMessageType`, `LiveClientMessageRegistry`, live payloads and gateway to ws-service request types).

### Patch Changes

- Updated dependencies [[`8e032c2`](https://github.com/Volontariapp/npm-packages/commit/8e032c276ecd624e84ef73ccf603732551070538)]:
  - @volontariapp/contracts@4.10.0
  - @volontariapp/messaging@2.33.0
  - @volontariapp/database@3.12.9
  - @volontariapp/outbox@0.10.35

## 3.15.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.9.1
  - @volontariapp/messaging@2.32.2
  - @volontariapp/database@3.12.8
  - @volontariapp/outbox@0.10.34

## 3.15.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.9.0
  - @volontariapp/messaging@2.32.1
  - @volontariapp/database@3.12.7
  - @volontariapp/outbox@0.10.33

## 3.15.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.19.0
  - @volontariapp/messaging@2.32.0
  - @volontariapp/database@3.12.6
  - @volontariapp/outbox@0.10.32

## 3.15.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.7
  - @volontariapp/messaging@2.31.1
  - @volontariapp/database@3.12.5
  - @volontariapp/outbox@0.10.31

## 3.15.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.31.0
  - @volontariapp/database@3.12.4
  - @volontariapp/outbox@0.10.30

## 3.15.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.6
  - @volontariapp/messaging@2.30.4
  - @volontariapp/database@3.12.3
  - @volontariapp/outbox@0.10.29

## 3.15.0

### Minor Changes

- SearchAdvancedVO takes excludedOrganizerIds (last optional parameter) and searchAdvanced leaves out the events organized by these users (organizerId NOT IN). Replaces the per-user AdminGetUserEvent calls of the gateway (excludeBlockedUsers) and worker-ranking.

## 3.14.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.5
  - @volontariapp/messaging@2.30.3
  - @volontariapp/database@3.12.2
  - @volontariapp/outbox@0.10.28

## 3.14.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.1
  - @volontariapp/outbox@0.10.27

## 3.14.0

### Minor Changes

- Ordered and bounded pagination, plus batch lookups. database: `paginate` normalizes page and limit (page < 1 becomes 1, limit < 1 becomes DEFAULT_PAGE_LIMIT, limit > MAX_PAGE_LIMIT is capped) and orders by primary key when no order is given. domain-user: `findPage` filters statuses in SQL before LIMIT/OFFSET and `findByIds` loads badges in one query. domain-event: `searchAdvanced` breaks ties by id and `findByIds` is added. domain-post: posts and comments order by createdAt DESC then id DESC. domain-social: every paginated Cypher query has a deterministic ORDER BY, and `countParticipantsByEventIds` and `getPostsLikeSummary` read in batches.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.0
  - @volontariapp/outbox@0.10.26

## 3.13.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.4
  - @volontariapp/messaging@2.30.2
  - @volontariapp/database@3.11.6
  - @volontariapp/outbox@0.10.25

## 3.13.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors@0.7.0
  - @volontariapp/database@3.11.5
  - @volontariapp/errors-nest@0.14.1
  - @volontariapp/outbox@0.10.24

## 3.13.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.18.1
  - @volontariapp/database@3.11.4
  - @volontariapp/messaging@2.30.1
  - @volontariapp/outbox@0.10.23

## 3.13.0

### Minor Changes

- Add event points scoring system core:
  - shared: pure computeEventScoring function, duration tiers alpha, power-law distribution, first attendee capping (+100%), largest remainder method (Hare-Niemeyer), and anti-Sybil protection (N >= 3)
  - messaging: enrich IEventFinishedPayload with startAt, endAt, maxParticipants, organizerId, scoringVersion; enrich IUserImpactScoreCreditedPayload with role and rank
  - domain-social: add registeredAt on PARTICIPATE relationship, implement setEventAttendance and getEventAttendees
  - domain-user: extend ImpactScoreCreditModel with role, rank, formula_version, and event_pool
  - domain-event: add scoringVersion on EventEntity and EventModel, enrich event.finished payload

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.18.0
  - @volontariapp/messaging@2.30.0
  - @volontariapp/database@3.11.3
  - @volontariapp/outbox@0.10.22

## 3.12.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.3
  - @volontariapp/messaging@2.29.1
  - @volontariapp/database@3.11.2
  - @volontariapp/outbox@0.10.21

## 3.12.7

### Patch Changes

- Updated dependencies [[`9719a9d`](https://github.com/Volontariapp/npm-packages/commit/9719a9d9efff3ffbdbfbecd6d469880155825134)]:
  - @volontariapp/database@3.11.1
  - @volontariapp/outbox@0.10.20

## 3.12.6

### Patch Changes

- Updated dependencies [[`3b40ad8`](https://github.com/Volontariapp/npm-packages/commit/3b40ad8cbcfd747a24fdf0186247f2ce14e821bc)]:
  - @volontariapp/database@3.11.0
  - @volontariapp/outbox@0.10.19

## 3.12.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.29.0
  - @volontariapp/database@3.10.14
  - @volontariapp/outbox@0.10.18

## 3.12.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.2
  - @volontariapp/messaging@2.28.1
  - @volontariapp/database@3.10.13
  - @volontariapp/outbox@0.10.17

## 3.12.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.17.0
  - @volontariapp/messaging@2.28.0
  - @volontariapp/database@3.10.12
  - @volontariapp/outbox@0.10.16

## 3.12.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.1
  - @volontariapp/messaging@2.27.1
  - @volontariapp/database@3.10.11
  - @volontariapp/outbox@0.10.15

## 3.12.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.16.0
  - @volontariapp/messaging@2.27.0
  - @volontariapp/database@3.10.10
  - @volontariapp/outbox@0.10.14

## 3.12.0

### Minor Changes

- event.finished transporte awardedImpactScore pour crediter le score d'impact des participants. Ajout du modele ImpactScoreCreditModel (table impact_score_credits) pour dedupliquer le credit par couple (evenement, participant).

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.26.0
  - @volontariapp/database@3.10.9
  - @volontariapp/outbox@0.10.13

## 3.11.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.0
  - @volontariapp/messaging@2.25.8
  - @volontariapp/database@3.10.8
  - @volontariapp/outbox@0.10.12

## 3.11.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.7.0
  - @volontariapp/messaging@2.25.7
  - @volontariapp/database@3.10.7
  - @volontariapp/outbox@0.10.11

## 3.11.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.6.0
  - @volontariapp/messaging@2.25.6
  - @volontariapp/database@3.10.6
  - @volontariapp/outbox@0.10.10

## 3.11.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.5.0
  - @volontariapp/messaging@2.25.5
  - @volontariapp/database@3.10.5
  - @volontariapp/outbox@0.10.9

## 3.11.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.4.0
  - @volontariapp/messaging@2.25.4
  - @volontariapp/database@3.10.4
  - @volontariapp/outbox@0.10.8

## 3.11.0

### Minor Changes

- Storage Wave 2 implementation:
  - shared: add StorageStream enum (outbox success/failure, file scanned/rejected, attachment rejected) and event/user replacement streams
  - domain-post: add post_media entity & model, PostMediaStatus, PostMediaScanStatus, reader visibility filtering, and updateMediaScanStatus
  - domain-event: add cover_file_id & cover_status (CoverStatus enum), idempotent creation, and updateCover with event.cover_replaced outbox emission
  - domain-user: add avatar_file_id, updateAvatar with user.avatar_replaced outbox emission, and deprecate logoPath
  - errors-nest: add storage domain errors (FILE_NOT_FOUND, STORAGE_ATTACHMENT_FAILED, STORAGE_TIMEOUT, INVALID_FILE_ATTACHMENT)
  - storage-client: new package providing NestJS StorageClientService, StorageClientModule, WithMetadata typing, and ConfirmFileAttachment helper

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.15.0
  - @volontariapp/errors-nest@0.14.0
  - @volontariapp/database@3.10.3
  - @volontariapp/messaging@2.25.3
  - @volontariapp/outbox@0.10.7

## 3.10.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.4.0
  - @volontariapp/contracts@4.3.16
  - @volontariapp/database@3.10.2
  - @volontariapp/errors@0.6.5
  - @volontariapp/errors-nest@0.13.5
  - @volontariapp/outbox@0.10.6
  - @volontariapp/messaging@2.25.2

## 3.10.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.1
  - @volontariapp/contracts@4.3.15
  - @volontariapp/database@3.10.1
  - @volontariapp/errors@0.6.4
  - @volontariapp/errors-nest@0.13.4
  - @volontariapp/outbox@0.10.5
  - @volontariapp/messaging@2.25.1

## 3.10.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.10.0
  - @volontariapp/outbox@0.10.4

## 3.10.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.9.0
  - @volontariapp/outbox@0.10.3

## 3.10.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.8.0
  - @volontariapp/outbox@0.10.2

## 3.10.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.7.0
  - @volontariapp/outbox@0.10.1

## 3.10.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.6.0
  - @volontariapp/messaging@2.25.0
  - @volontariapp/outbox@0.10.0

## 3.10.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.5.0
  - @volontariapp/outbox@0.9.70

## 3.10.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.24.0
  - @volontariapp/database@3.4.32
  - @volontariapp/outbox@0.9.69

## 3.10.0

### Minor Changes

- EventService.delete now enforces ownership: it takes `actorId` and `actorRole` (both required) and throws ForbiddenError unless the actor is the event organizer or an ADMIN. Callers must pass the authenticated user identity.

## 3.9.0

### Minor Changes

- Domain purge and completion contract updates for two-step user account deletion:
  - shared: export DELETED_USER_ID sentinel (UUID v4) and USER_DELETION_SUCCESS completion stream in UserStream.
  - messaging: reference USER_DELETION_SUCCESS and USER_DELETION_SUCCESSFULL in SAGA_GATHER_COMPLETION_MAPPING.USER_DELETION.
  - domain-social: add idempotent purgeUser to ISocialUserRepository, Neo4jSocialUserRepository, and SocialUserService.
  - domain-post: add purgePostsByAuthor to IPostRepository/PostgresPostRepository/PostService, anonymizeCommentsByAuthor to ICommentRepository/PostgresCommentRepository/CommentService, and export DELETED_COMMENT_PLACEHOLDER.
  - domain-event: add deleteAllByOrganizerWithEventDeleted to IEventRepository/PostgresEventRepository and deleteAllByOrganizer to EventService with event.deleted outbox re-emission.
  - domain-storage: add markFilesForDeletionByOwner to IFileRepository and PostgresFileRepository.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.14.0
  - @volontariapp/messaging@2.23.1
  - @volontariapp/database@3.4.31
  - @volontariapp/outbox@0.9.68

## 3.8.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.13.0
  - @volontariapp/messaging@2.23.0
  - @volontariapp/database@3.4.30
  - @volontariapp/outbox@0.9.67

## 3.8.0

### Minor Changes

- Add event.finished event contracts, streams, badge progress models, and outbox emission for event finished badge flow.

  - `@volontariapp/shared`: add `EVENT_FINISHED = 'event:finished'` to `EventStream` and `Streams`.
  - `@volontariapp/messaging`:
    - Add `EVENT_FINISHED = 'event.finished'` to `EventEventMessagingType`.
    - Expose `IEventFinishedPayload` and register in `EventRegistry`.
  - `@volontariapp/domain-user`:
    - Add `BadgeProgressModel` (table `badge_progress` tracking `(user_id, metric, value)`).
    - Add `BadgeProgressEventModel` (table `badge_progress_events` for deduplication `(event_id, user_id)`).
  - `@volontariapp/domain-event`:
    - Add `changeStateWithEventFinished` to `IEventRepository` and `PostgresEventRepository`.
    - Update `EventService.changeState` to emit `event.finished` in outbox on transition to `EVENT_STATE_FINISHED` and reject transitions from `FINISHED`.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.12.0
  - @volontariapp/messaging@2.22.0
  - @volontariapp/database@3.4.29
  - @volontariapp/outbox@0.9.66

## 3.7.22

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.21.0
  - @volontariapp/shared@0.11.0
  - @volontariapp/database@3.4.28
  - @volontariapp/outbox@0.9.65

## 3.7.21

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.1
  - @volontariapp/database@3.4.27
  - @volontariapp/outbox@0.9.64

## 3.7.20

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.0
  - @volontariapp/shared@0.10.0
  - @volontariapp/database@3.4.26
  - @volontariapp/outbox@0.9.63

## 3.7.19

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.0
  - @volontariapp/contracts@4.3.14
  - @volontariapp/database@3.4.25
  - @volontariapp/errors@0.6.3
  - @volontariapp/errors-nest@0.13.3
  - @volontariapp/outbox@0.9.62
  - @volontariapp/messaging@2.19.1

## 3.7.18

### Patch Changes

- Emitter adapted to the enriched `event.created` payload of `@volontariapp/messaging` 2.19.0: it now carries `userId` (the organizer). `coverFileId` is optional and not emitted yet: the cover photo is handled by the domain-event ticket 1.17.

- Updated dependencies []:
  - @volontariapp/messaging@2.19.0
  - @volontariapp/database@3.4.24
  - @volontariapp/outbox@0.9.61

## 3.7.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.18.0
  - @volontariapp/database@3.4.23
  - @volontariapp/outbox@0.9.60

## 3.7.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.13
  - @volontariapp/messaging@2.17.6
  - @volontariapp/database@3.4.22
  - @volontariapp/outbox@0.9.59

## 3.7.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.12
  - @volontariapp/messaging@2.17.5
  - @volontariapp/database@3.4.21
  - @volontariapp/outbox@0.9.58

## 3.7.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.11
  - @volontariapp/messaging@2.17.4
  - @volontariapp/database@3.4.20
  - @volontariapp/outbox@0.9.57

## 3.7.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.10
  - @volontariapp/messaging@2.17.3
  - @volontariapp/database@3.4.19
  - @volontariapp/outbox@0.9.56

## 3.7.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.9
  - @volontariapp/messaging@2.17.2
  - @volontariapp/database@3.4.18
  - @volontariapp/outbox@0.9.55

## 3.7.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.8
  - @volontariapp/messaging@2.17.1
  - @volontariapp/database@3.4.17
  - @volontariapp/outbox@0.9.54

## 3.7.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.0
  - @volontariapp/database@3.4.16
  - @volontariapp/outbox@0.9.53

## 3.7.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.7
  - @volontariapp/messaging@2.16.0
  - @volontariapp/database@3.4.15
  - @volontariapp/outbox@0.9.52

## 3.7.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.9.1
  - @volontariapp/database@3.4.14
  - @volontariapp/messaging@2.15.1
  - @volontariapp/outbox@0.9.51

## 3.7.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.15.0
  - @volontariapp/database@3.4.13
  - @volontariapp/outbox@0.9.50

## 3.7.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.14.0
  - @volontariapp/database@3.4.12
  - @volontariapp/outbox@0.9.49

## 3.7.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.6
  - @volontariapp/messaging@2.13.2
  - @volontariapp/database@3.4.11
  - @volontariapp/outbox@0.9.48

## 3.7.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.5
  - @volontariapp/messaging@2.13.1
  - @volontariapp/database@3.4.10
  - @volontariapp/outbox@0.9.47

## 3.7.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.0
  - @volontariapp/shared@0.9.0
  - @volontariapp/database@3.4.9
  - @volontariapp/outbox@0.9.46

## 3.7.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.2
  - @volontariapp/database@3.4.8
  - @volontariapp/messaging@2.12.1
  - @volontariapp/outbox@0.9.45

## 3.7.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.11.0
  - @volontariapp/database@3.4.7
  - @volontariapp/outbox@0.9.44

## 3.7.0

### Patch Changes

Event Searching V2

- Updated dependencies []:
  - @volontariapp/contracts@4.3.4
  - @volontariapp/messaging@2.10.3
  - @volontariapp/database@3.4.6
  - @volontariapp/outbox@0.9.43

## 3.6.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.3
  - @volontariapp/messaging@2.10.2
  - @volontariapp/logger@0.2.7
  - @volontariapp/database@3.4.5
  - @volontariapp/outbox@0.9.42
  - @volontariapp/errors@0.6.2
  - @volontariapp/errors-nest@0.13.2

## 3.6.14

### Patch Changes

- README bump

- Updated dependencies []:
  - @volontariapp/contracts@4.3.2
  - @volontariapp/database@3.4.4
  - @volontariapp/errors@0.6.1
  - @volontariapp/errors-nest@0.13.1
  - @volontariapp/logger@0.2.6
  - @volontariapp/messaging@2.10.1
  - @volontariapp/outbox@0.9.41
  - @volontariapp/shared@0.8.1

## 3.6.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.0
  - @volontariapp/database@3.4.3
  - @volontariapp/outbox@0.9.40

## 3.6.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.1
  - @volontariapp/messaging@2.9.5
  - @volontariapp/database@3.4.2
  - @volontariapp/outbox@0.9.39

## 3.6.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.1
  - @volontariapp/outbox@0.9.38

## 3.6.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.0
  - @volontariapp/outbox@0.9.37

## 3.6.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.0
  - @volontariapp/messaging@2.9.4
  - @volontariapp/database@3.3.18
  - @volontariapp/outbox@0.9.36

## 3.6.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.8
  - @volontariapp/messaging@2.9.3
  - @volontariapp/database@3.3.17
  - @volontariapp/outbox@0.9.35

## 3.6.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.7
  - @volontariapp/messaging@2.9.2
  - @volontariapp/database@3.3.16
  - @volontariapp/outbox@0.9.34

## 3.6.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.0
  - @volontariapp/database@3.3.15
  - @volontariapp/messaging@2.9.1
  - @volontariapp/outbox@0.9.33

## 3.6.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.0
  - @volontariapp/database@3.3.14
  - @volontariapp/outbox@0.9.32

## 3.6.4

### Patch Changes

- geolocalisation removed on event creation

- Updated dependencies []:
  - @volontariapp/messaging@2.8.2
  - @volontariapp/outbox@0.9.31
  - @volontariapp/shared@0.7.1
  - @volontariapp/database@3.3.13

## 3.6.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.6
  - @volontariapp/messaging@2.8.1
  - @volontariapp/database@3.3.12
  - @volontariapp/outbox@0.9.30

## 3.6.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.0
  - @volontariapp/database@3.3.11
  - @volontariapp/outbox@0.9.29

## 3.6.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.5
  - @volontariapp/messaging@2.7.9
  - @volontariapp/database@3.3.10
  - @volontariapp/outbox@0.9.28

## 3.6.0

### Minor Changes

- [`b913c22`](https://github.com/Volontariapp/npm-packages/commit/b913c228ed92b72f2eb45bb7cba7a5c024cabf96) Thanks [@VictorAgahi](https://github.com/VictorAgahi)! - Add saga_status to Event, Post, and Comment models with updating capabilities.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.4
  - @volontariapp/messaging@2.7.8
  - @volontariapp/database@3.3.9
  - @volontariapp/outbox@0.9.27

## 3.5.0

### Minor Changes

- saga status added

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.7.0
  - @volontariapp/database@3.3.8
  - @volontariapp/messaging@2.7.7
  - @volontariapp/outbox@0.9.26

## 3.4.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.6
  - @volontariapp/shared@0.6.4
  - @volontariapp/database@3.3.7
  - @volontariapp/outbox@0.9.25

## 3.4.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.5
  - @volontariapp/shared@0.6.3
  - @volontariapp/database@3.3.6
  - @volontariapp/outbox@0.9.24

## 3.4.4

### Patch Changes

- Updated dependencies [[`44e7a08`](https://github.com/Volontariapp/npm-packages/commit/44e7a0874947115ea18c2274c7f76d52df560ced)]:
  - @volontariapp/messaging@2.7.4
  - @volontariapp/shared@0.6.2
  - @volontariapp/contracts@4.2.3
  - @volontariapp/database@3.3.5
  - @volontariapp/outbox@0.9.23

## 3.4.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.0
  - @volontariapp/messaging@2.7.3
  - @volontariapp/database@3.3.4
  - @volontariapp/outbox@0.9.22

## 3.4.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.1.1
  - @volontariapp/messaging@2.7.2
  - @volontariapp/database@3.3.3
  - @volontariapp/outbox@0.9.21

## 3.4.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.1.0
  - @volontariapp/messaging@2.7.1
  - @volontariapp/database@3.3.2
  - @volontariapp/outbox@0.9.20

## 3.4.0

### Minor Changes

- geolocode event

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors-nest@0.13.0
  - @volontariapp/messaging@2.7.0
  - @volontariapp/database@3.3.1
  - @volontariapp/outbox@0.9.19

## 3.3.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.3.0
  - @volontariapp/outbox@0.9.18

## 3.3.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.6.0
  - @volontariapp/shared@0.6.0
  - @volontariapp/database@3.2.13
  - @volontariapp/outbox@0.9.17

## 3.3.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.14
  - @volontariapp/messaging@2.5.7
  - @volontariapp/database@3.2.12
  - @volontariapp/outbox@0.9.16

## 3.3.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.13
  - @volontariapp/messaging@2.5.6
  - @volontariapp/database@3.2.11
  - @volontariapp/outbox@0.9.15

## 3.3.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.11
  - @volontariapp/messaging@2.5.6
  - @volontariapp/outbox@0.9.15
  - @volontariapp/contracts@4.0.13

## 3.3.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.12
  - @volontariapp/messaging@2.5.5
  - @volontariapp/database@3.2.10
  - @volontariapp/outbox@0.9.14

## 3.3.0

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.4
  - @volontariapp/database@3.2.9
  - @volontariapp/outbox@0.9.13
- trigger SQL on event create

## 3.2.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.8

## 3.2.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.3
  - @volontariapp/database@3.2.7
  - @volontariapp/messaging@2.5.3

## 3.2.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.2
  - @volontariapp/database@3.2.6

## 3.2.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.5

## 3.2.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.1
  - @volontariapp/database@3.2.4

## 3.2.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.0
  - @volontariapp/database@3.2.3

## 3.2.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.4.0
  - @volontariapp/database@3.2.2

## 3.2.0

### Minor Changes

- mimgrations added -> new flow

## 3.1.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.2
  - @volontariapp/database@3.2.1
  - @volontariapp/messaging@2.3.1

## 3.1.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.2
  - @volontariapp/messaging@2.3.0
  - @volontariapp/shared@0.5.1

## 3.1.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.3

## 3.1.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.2

## 3.1.0

### Minor Changes

- refacto ServiceType --> STREAMS

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.1.0
  - @volontariapp/shared@0.5.0
  - @volontariapp/messaging@2.2.1

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.2.0

## 3.0.0

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.0.0
  - @volontariapp/messaging@2.1.1

## 2.8.0

### Minor Changes

- adding transactionnal create event

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.1.0

## 2.7.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.0.0

## 2.7.1

### Patch Changes

- bump migration

## 2.7.0

### Minor Changes

- bump migration

## 2.6.11

### Patch Changes

- license package

- Updated dependencies []:
  - @volontariapp/errors-nest@0.11.2
  - @volontariapp/contracts@4.0.11
  - @volontariapp/messaging@1.2.3
  - @volontariapp/database@1.17.1
  - @volontariapp/errors@0.5.2
  - @volontariapp/logger@0.2.5

## 2.6.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.17.0
  - @volontariapp/messaging@1.2.2

## 2.6.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.16.0
  - @volontariapp/messaging@1.2.1

## 2.6.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@1.2.0

## 2.6.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.15.2
  - @volontariapp/messaging@1.1.2

## 2.6.6

### Patch Changes

- testing lib added

- Updated dependencies []:
  - @volontariapp/messaging@1.1.1
  - @volontariapp/database@1.15.1
  - @volontariapp/logger@0.2.4
  - @volontariapp/contracts@4.0.10
  - @volontariapp/errors@0.5.1
  - @volontariapp/errors-nest@0.11.1

## 2.6.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.15.1
  - @volontariapp/messaging@1.1.1

## 2.6.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@1.0.4

## 2.6.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.14.0
  - @volontariapp/messaging@1.0.3

## 2.6.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.9
  - @volontariapp/messaging@1.0.2

## 2.6.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.13.0
  - @volontariapp/contracts@4.0.8
  - @volontariapp/messaging@1.0.1

## 2.6.0

### Minor Changes

- trigger SQL

## 2.5.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors-nest@0.10.2

## 2.5.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.7

## 2.5.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.6

## 2.5.0

### Minor Changes

- adding traceId in event model + tests
- Updated dependencies []:
  - @volontariapp/database@1.12.0

## 2.4.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.11.0

## 2.4.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.5

## 2.4.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.4

## 2.4.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.3

## 2.4.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.10.0

## 2.4.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.9.0

## 2.4.10

### Patch Changes

- Updated typeORM version to match database package version

- Updated dependencies []:
  - @volontariapp/errors-nest@0.10.0
  - @volontariapp/errors@0.5.0`
  - @volontariapp/database@1.8.1
  - @volontariapp/errors-nest@0.9.1

## 2.4.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.7.0

## 2.4.8

### Patch Changes

- patch localisationName

## 2.4.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.2

## 2.4.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.6.0
  - @volontariapp/errors-nest@0.9.0

## 2.4.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors-nest@0.8.0

## 2.4.4

### Patch Changes

- merging coverage

- Updated dependencies []:
  - @volontariapp/contracts@4.0.1

## 2.4.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.0

## 2.4.2

### Patch Changes

- Standardize test and coverage scripts across packages. Add test:coverage with json-summary reporter for CI reporting.

- Updated dependencies []:
  - @volontariapp/database@1.5.1
  - @volontariapp/errors-nest@0.7.4
  - @volontariapp/logger@0.2.3
  - @volontariapp/contracts@3.3.4
  - @volontariapp/errors@0.4.4

## 2.4.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.5.0

## 2.4.0

### Minor Changes

- adding test solide AAA pattern unit + int

## 2.3.3

### Patch Changes

- update entity & models according to proto contract

## 2.3.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.3.3

## 2.3.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.4.0

## 2.3.0

### Minor Changes

- adding organizerId

## 2.2.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.3.1

## 2.2.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors@0.4.3
  - @volontariapp/errors-nest@0.7.3

## 2.2.7

### Patch Changes

- including google GRPC timestamps + update mappers
- Updated dependencies
  - @volontariapp/errors-nest@0.7.2

## 2.2.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors-nest@0.7.1

## 2.2.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.3.0

## 2.2.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.2.2

## 2.2.3

### Patch Changes

New version au domain event including repository & services

- Updated dependencies []:
  - @volontariapp/contracts@3.2.1

## 2.2.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.2.1

## 2.2.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.2.0

## 2.2.0

### Minor Changes

- Setup Domain Event Basis

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors-nest@0.7.0

## 2.1.2

### Patch Changes

- bump global version

- Updated dependencies []:
  - @volontariapp/logger@0.2.2

## 2.1.1

### Patch Changes

- bump ci

- Updated dependencies []:
  - @volontariapp/logger@0.2.1

## 2.1.0

### Minor Changes

- logger added

## 2.0.2

### Patch Changes

- Cleaning triggers

## 2.0.1

### Patch Changes

- trigger CI

## 2.0.0

### Major Changes

- CI done, so major release to flush previous trash versions
