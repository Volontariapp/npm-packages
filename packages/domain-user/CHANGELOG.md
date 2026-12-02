# Changelog

## 2.17.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/outbox@0.11.3

## 2.17.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.6.0
  - @volontariapp/auth@3.4.1
  - @volontariapp/contracts@4.13.3
  - @volontariapp/crypto@0.3.16
  - @volontariapp/database@3.15.1
  - @volontariapp/errors@0.7.2
  - @volontariapp/errors-nest@0.14.3
  - @volontariapp/outbox@0.11.2
  - @volontariapp/messaging@2.35.1

## 2.17.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.15.0
  - @volontariapp/outbox@0.11.1

## 2.17.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.14.0
  - @volontariapp/messaging@2.35.0
  - @volontariapp/outbox@0.11.0

## 2.17.13

### Patch Changes

- Load wave 2. auth: the internal token signed for an identity is reused for 30 s (never past its own exp minus 60 s, nor the access token exp), and verified internal and access tokens are cached by full token string for 30 s (never past exp, failures never cached); new options `internalTokenReuseSeconds`, `verifiedTokenCacheSeconds`, `tokenCacheMaxEntries` (0 disables). domain-social: `getSearchExclusions` sends one Cypher query returning one row with both lists instead of two queries in two sessions. domain-post: `listPaginated` reads the page without join (plain OFFSET/LIMIT) and media only for posts whose media status is not NONE, instead of TypeORM's two-query join mode. domain-user: `findById` reads the user and badges in one SQL query instead of two.

- Updated dependencies []:
  - @volontariapp/auth@3.4.0

## 2.17.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.5.0
  - @volontariapp/auth@3.3.29
  - @volontariapp/contracts@4.13.2
  - @volontariapp/crypto@0.3.15
  - @volontariapp/database@3.13.2
  - @volontariapp/errors@0.7.1
  - @volontariapp/errors-nest@0.14.2
  - @volontariapp/outbox@0.10.44
  - @volontariapp/messaging@2.34.7

## 2.17.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.13.1
  - @volontariapp/messaging@2.34.6
  - @volontariapp/database@3.13.1
  - @volontariapp/outbox@0.10.43

## 2.17.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.13.0
  - @volontariapp/outbox@0.10.42

## 2.17.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.13.0
  - @volontariapp/messaging@2.34.5
  - @volontariapp/database@3.12.15
  - @volontariapp/outbox@0.10.41

## 2.17.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.12.1
  - @volontariapp/messaging@2.34.4
  - @volontariapp/database@3.12.14
  - @volontariapp/outbox@0.10.40

## 2.17.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.12.0
  - @volontariapp/messaging@2.34.3
  - @volontariapp/database@3.12.13
  - @volontariapp/outbox@0.10.39

## 2.17.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.11.0
  - @volontariapp/messaging@2.34.2
  - @volontariapp/database@3.12.12
  - @volontariapp/outbox@0.10.38

## 2.17.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.10.1
  - @volontariapp/messaging@2.34.1
  - @volontariapp/database@3.12.11
  - @volontariapp/outbox@0.10.37

## 2.17.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.20.0
  - @volontariapp/messaging@2.34.0
  - @volontariapp/auth@3.3.28
  - @volontariapp/database@3.12.10
  - @volontariapp/outbox@0.10.36

## 2.17.3

### Patch Changes

- Updated dependencies [[`8e032c2`](https://github.com/Volontariapp/npm-packages/commit/8e032c276ecd624e84ef73ccf603732551070538)]:
  - @volontariapp/contracts@4.10.0
  - @volontariapp/messaging@2.33.0
  - @volontariapp/database@3.12.9
  - @volontariapp/outbox@0.10.35

## 2.17.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.9.1
  - @volontariapp/messaging@2.32.2
  - @volontariapp/database@3.12.8
  - @volontariapp/outbox@0.10.34

## 2.17.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.9.0
  - @volontariapp/messaging@2.32.1
  - @volontariapp/database@3.12.7
  - @volontariapp/outbox@0.10.33

## 2.17.0

### Minor Changes

- feat(badges): badge points catalogue and progress

  - shared: badge catalogue (13 badges, points x10, requirements), `BADGE_METRICS`, `BADGE_POINTS_VERSION` and the pure `computeBadgeProgress`.
  - domain-user: `BadgeModel.points`, `BadgePointCreditModel` (`badge_point_credits`) and `BadgeProgressDedupModel` (`badge_progress_dedup`).
  - messaging: optional `IBadgePayload.points` and `IPostLikedPayload.postAuthorId`.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.19.0
  - @volontariapp/messaging@2.32.0
  - @volontariapp/auth@3.3.27
  - @volontariapp/database@3.12.6
  - @volontariapp/outbox@0.10.32

## 2.16.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.7
  - @volontariapp/messaging@2.31.1
  - @volontariapp/database@3.12.5
  - @volontariapp/outbox@0.10.31

## 2.16.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.31.0
  - @volontariapp/database@3.12.4
  - @volontariapp/outbox@0.10.30

## 2.16.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.6
  - @volontariapp/messaging@2.30.4
  - @volontariapp/database@3.12.3
  - @volontariapp/outbox@0.10.29

## 2.16.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.5
  - @volontariapp/messaging@2.30.3
  - @volontariapp/database@3.12.2
  - @volontariapp/outbox@0.10.28

## 2.16.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.1
  - @volontariapp/outbox@0.10.27

## 2.16.0

### Minor Changes

- The user.created trigger now also targets the `user:created` stream (`ARRAY['social:user', 'user:created']`), the same convention as user.deleted. ws-service opens its user creation gather from that stream; without it the feedback of ms-social was ignored and the WebSocket `user.created` notification was never sent. `users.trigger.sql` is aligned on `USERS_TRIGGER` (payload wrapped in `after`). Consumers must re-apply `USERS_TRIGGER` in a migration (ms-user `1792400000000-RefreshUserCreatedTrigger`).

## 2.15.1

### Patch Changes

- Decrypt user emails on multi-row reads. BaseRepository.toEntities maps through the mapper directly and bypassed the toEntity override that decrypts the email, so findAll, findPage, findByIds (and saveMany) returned the encrypted value. PostgresUserRepository now overrides toEntities to go through toEntity.

## 2.15.0

### Minor Changes

- Ordered and bounded pagination, plus batch lookups. database: `paginate` normalizes page and limit (page < 1 becomes 1, limit < 1 becomes DEFAULT_PAGE_LIMIT, limit > MAX_PAGE_LIMIT is capped) and orders by primary key when no order is given. domain-user: `findPage` filters statuses in SQL before LIMIT/OFFSET and `findByIds` loads badges in one query. domain-event: `searchAdvanced` breaks ties by id and `findByIds` is added. domain-post: posts and comments order by createdAt DESC then id DESC. domain-social: every paginated Cypher query has a deterministic ORDER BY, and `countParticipantsByEventIds` and `getPostsLikeSummary` read in batches.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.0
  - @volontariapp/outbox@0.10.26

## 2.14.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.4
  - @volontariapp/messaging@2.30.2
  - @volontariapp/database@3.11.6
  - @volontariapp/outbox@0.10.25

## 2.14.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors@0.7.0
  - @volontariapp/auth@3.3.26
  - @volontariapp/crypto@0.3.14
  - @volontariapp/database@3.11.5
  - @volontariapp/errors-nest@0.14.1
  - @volontariapp/outbox@0.10.24

## 2.14.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.18.1
  - @volontariapp/auth@3.3.25
  - @volontariapp/database@3.11.4
  - @volontariapp/messaging@2.30.1
  - @volontariapp/outbox@0.10.23

## 2.14.0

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
  - @volontariapp/auth@3.3.24
  - @volontariapp/database@3.11.3
  - @volontariapp/outbox@0.10.22

## 2.13.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.3
  - @volontariapp/messaging@2.29.1
  - @volontariapp/database@3.11.2
  - @volontariapp/outbox@0.10.21

## 2.13.4

### Patch Changes

- Updated dependencies [[`9719a9d`](https://github.com/Volontariapp/npm-packages/commit/9719a9d9efff3ffbdbfbecd6d469880155825134)]:
  - @volontariapp/database@3.11.1
  - @volontariapp/outbox@0.10.20

## 2.13.3

### Patch Changes

- Updated dependencies [[`3b40ad8`](https://github.com/Volontariapp/npm-packages/commit/3b40ad8cbcfd747a24fdf0186247f2ce14e821bc)]:
  - @volontariapp/database@3.11.0
  - @volontariapp/outbox@0.10.19

## 2.13.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.29.0
  - @volontariapp/database@3.10.14
  - @volontariapp/outbox@0.10.18

## 2.13.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.2
  - @volontariapp/messaging@2.28.1
  - @volontariapp/database@3.10.13
  - @volontariapp/outbox@0.10.17

## 2.13.0

### Minor Changes

- Add the ranking foundation: ranking streams and USER_DELETED_RANKING (shared), ranking jobs, queues, purge events and the RANKING_READY notification (messaging), the ranking target of user.deleted (domain-user), the ListRecentPostsByAuthors, ListPostsByIds and ListCommentsByAuthor reads (domain-post) and GRPC_MICROSERVICES.RANKING (contracts-nest).

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.17.0
  - @volontariapp/messaging@2.28.0
  - @volontariapp/auth@3.3.23
  - @volontariapp/database@3.10.12
  - @volontariapp/outbox@0.10.16

## 2.12.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.1
  - @volontariapp/messaging@2.27.1
  - @volontariapp/database@3.10.11
  - @volontariapp/outbox@0.10.15

## 2.12.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.16.0
  - @volontariapp/messaging@2.27.0
  - @volontariapp/auth@3.3.22
  - @volontariapp/database@3.10.10
  - @volontariapp/outbox@0.10.14

## 2.12.0

### Minor Changes

- event.finished transporte awardedImpactScore pour crediter le score d'impact des participants. Ajout du modele ImpactScoreCreditModel (table impact_score_credits) pour dedupliquer le credit par couple (evenement, participant).

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.26.0
  - @volontariapp/database@3.10.9
  - @volontariapp/outbox@0.10.13

## 2.11.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.0
  - @volontariapp/messaging@2.25.8
  - @volontariapp/database@3.10.8
  - @volontariapp/outbox@0.10.12

## 2.11.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.7.0
  - @volontariapp/messaging@2.25.7
  - @volontariapp/database@3.10.7
  - @volontariapp/outbox@0.10.11

## 2.11.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.6.0
  - @volontariapp/messaging@2.25.6
  - @volontariapp/database@3.10.6
  - @volontariapp/outbox@0.10.10

## 2.11.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.5.0
  - @volontariapp/messaging@2.25.5
  - @volontariapp/database@3.10.5
  - @volontariapp/outbox@0.10.9

## 2.11.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.4.0
  - @volontariapp/messaging@2.25.4
  - @volontariapp/database@3.10.4
  - @volontariapp/outbox@0.10.8

## 2.11.0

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
  - @volontariapp/auth@3.3.21
  - @volontariapp/database@3.10.3
  - @volontariapp/messaging@2.25.3
  - @volontariapp/outbox@0.10.7

## 2.10.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.4.0
  - @volontariapp/auth@3.3.20
  - @volontariapp/contracts@4.3.16
  - @volontariapp/crypto@0.3.13
  - @volontariapp/database@3.10.2
  - @volontariapp/errors@0.6.5
  - @volontariapp/errors-nest@0.13.5
  - @volontariapp/outbox@0.10.6
  - @volontariapp/messaging@2.25.2

## 2.10.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.1
  - @volontariapp/auth@3.3.19
  - @volontariapp/contracts@4.3.15
  - @volontariapp/crypto@0.3.12
  - @volontariapp/database@3.10.1
  - @volontariapp/errors@0.6.4
  - @volontariapp/errors-nest@0.13.4
  - @volontariapp/outbox@0.10.5
  - @volontariapp/messaging@2.25.1

## 2.10.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.10.0
  - @volontariapp/outbox@0.10.4

## 2.10.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.9.0
  - @volontariapp/outbox@0.10.3

## 2.10.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.8.0
  - @volontariapp/outbox@0.10.2

## 2.10.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.7.0
  - @volontariapp/outbox@0.10.1

## 2.10.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.6.0
  - @volontariapp/messaging@2.25.0
  - @volontariapp/outbox@0.10.0

## 2.10.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.5.0
  - @volontariapp/outbox@0.9.70

## 2.10.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.24.0
  - @volontariapp/database@3.4.32
  - @volontariapp/outbox@0.9.69

## 2.10.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.14.0
  - @volontariapp/messaging@2.23.1
  - @volontariapp/auth@3.3.18
  - @volontariapp/database@3.4.31
  - @volontariapp/outbox@0.9.68

## 2.10.0

### Minor Changes

- Add the contracts and domain support for two-step user account deletion (PENDING_DELETION).

  - `@volontariapp/shared`: add `USER_DELETED_POST`, `USER_DELETED_EVENT` and `USER_DELETED_STORAGE` to `UserStream`, one fan-out stream per domain consuming `user.deleted`.
  - `@volontariapp/messaging`:
    - Add completion events `USER_POST_DELETED`, `USER_EVENT_DELETED`, `USER_STORAGE_DELETED` and their `*_DELETION_FAILED` counterparts, with payloads, registered in `EventRegistry`.
    - Add optional `errorReason` to `IUserSocialDeletionFailedPayload`.
  - `@volontariapp/domain-user`:
    - Add `UserStatus` (`ACTIVE`, `PENDING_DELETION`), `UserModel.status` and `UserModel.deletionRequestedAt` (`deletion_requested_at`). A migration is required in `ms-user`.
    - Add `requestDeletionWithUserDeleted` and `finalizeDeletion` to `IUserRepository` and `PostgresUserRepository`. The first marks the user and writes `user.deleted` to the outbox in one transaction, fanned out to the ws, social, post, event and storage streams.
    - Breaking: `UserService.delete` is replaced by `UserService.requestDeletion` and `UserService.finalizeDeletion`. `IUserRepository.delete` is kept for the base repository but must no longer be used to delete an account.
    - Add the `@volontariapp/outbox` dependency.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.13.0
  - @volontariapp/messaging@2.23.0
  - @volontariapp/auth@3.3.17
  - @volontariapp/database@3.4.30
  - @volontariapp/outbox@0.9.67

## 2.9.0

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
  - @volontariapp/auth@3.3.16
  - @volontariapp/database@3.4.29

## 2.8.48

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.21.0
  - @volontariapp/shared@0.11.0
  - @volontariapp/database@3.4.28
  - @volontariapp/auth@3.3.15

## 2.8.47

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.1
  - @volontariapp/database@3.4.27

## 2.8.46

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.0
  - @volontariapp/shared@0.10.0
  - @volontariapp/database@3.4.26
  - @volontariapp/auth@3.3.14

## 2.8.45

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.0
  - @volontariapp/auth@3.3.13
  - @volontariapp/contracts@4.3.14
  - @volontariapp/crypto@0.3.11
  - @volontariapp/database@3.4.25
  - @volontariapp/errors@0.6.3
  - @volontariapp/errors-nest@0.13.3
  - @volontariapp/messaging@2.19.1

## 2.8.44

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.19.0
  - @volontariapp/database@3.4.24

## 2.8.43

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.18.0
  - @volontariapp/database@3.4.23

## 2.8.42

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.13
  - @volontariapp/messaging@2.17.6
  - @volontariapp/database@3.4.22

## 2.8.41

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.12
  - @volontariapp/messaging@2.17.5
  - @volontariapp/database@3.4.21

## 2.8.40

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.11
  - @volontariapp/messaging@2.17.4
  - @volontariapp/database@3.4.20

## 2.8.39

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.10
  - @volontariapp/messaging@2.17.3
  - @volontariapp/database@3.4.19

## 2.8.38

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.9
  - @volontariapp/messaging@2.17.2
  - @volontariapp/database@3.4.18

## 2.8.37

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.8
  - @volontariapp/messaging@2.17.1
  - @volontariapp/database@3.4.17

## 2.8.36

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.0
  - @volontariapp/database@3.4.16

## 2.8.35

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.7
  - @volontariapp/messaging@2.16.0
  - @volontariapp/database@3.4.15

## 2.8.34

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.9.1
  - @volontariapp/auth@3.3.12
  - @volontariapp/database@3.4.14
  - @volontariapp/messaging@2.15.1

## 2.8.33

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.15.0
  - @volontariapp/database@3.4.13

## 2.8.32

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.14.0
  - @volontariapp/database@3.4.12

## 2.8.31

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.6
  - @volontariapp/messaging@2.13.2
  - @volontariapp/database@3.4.11

## 2.8.30

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.5
  - @volontariapp/messaging@2.13.1
  - @volontariapp/database@3.4.10

## 2.8.29

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.0
  - @volontariapp/shared@0.9.0
  - @volontariapp/database@3.4.9
  - @volontariapp/auth@3.3.11

## 2.8.28

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.2
  - @volontariapp/auth@3.3.10
  - @volontariapp/database@3.4.8
  - @volontariapp/messaging@2.12.1

## 2.8.27

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.11.0
  - @volontariapp/database@3.4.7

## 2.8.26

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.4
  - @volontariapp/messaging@2.10.3
  - @volontariapp/database@3.4.6

## 2.8.25

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.3
  - @volontariapp/messaging@2.10.2
  - @volontariapp/logger@0.2.7
  - @volontariapp/database@3.4.5
  - @volontariapp/auth@3.3.9
  - @volontariapp/crypto@0.3.10
  - @volontariapp/errors@0.6.2
  - @volontariapp/errors-nest@0.13.2

## 2.8.24

### Patch Changes

- README bump

- Updated dependencies []:
  - @volontariapp/auth@3.3.8
  - @volontariapp/contracts@4.3.2
  - @volontariapp/crypto@0.3.9
  - @volontariapp/database@3.4.4
  - @volontariapp/errors@0.6.1
  - @volontariapp/errors-nest@0.13.1
  - @volontariapp/logger@0.2.6
  - @volontariapp/messaging@2.10.1
  - @volontariapp/shared@0.8.1

## 2.8.23

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.0
  - @volontariapp/database@3.4.3

## 2.8.22

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.1
  - @volontariapp/messaging@2.9.5
  - @volontariapp/database@3.4.2

## 2.8.21

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.1

## 2.8.20

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.0

## 2.8.19

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.0
  - @volontariapp/messaging@2.9.4
  - @volontariapp/database@3.3.18

## 2.8.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.8
  - @volontariapp/messaging@2.9.3
  - @volontariapp/database@3.3.17

## 2.8.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.7
  - @volontariapp/messaging@2.9.2
  - @volontariapp/database@3.3.16

## 2.8.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.8.0
  - @volontariapp/auth@3.3.7
  - @volontariapp/database@3.3.15
  - @volontariapp/messaging@2.9.1

## 2.8.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.0
  - @volontariapp/database@3.3.14

## 2.8.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.2
  - @volontariapp/shared@0.7.1
  - @volontariapp/database@3.3.13
  - @volontariapp/auth@3.3.6

## 2.8.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.6
  - @volontariapp/messaging@2.8.1
  - @volontariapp/database@3.3.12

## 2.8.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.0
  - @volontariapp/database@3.3.11

## 2.8.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.5
  - @volontariapp/messaging@2.7.9
  - @volontariapp/database@3.3.10

## 2.8.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.4
  - @volontariapp/messaging@2.7.8
  - @volontariapp/database@3.3.9

## 2.8.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.7.0
  - @volontariapp/auth@3.3.5
  - @volontariapp/database@3.3.8
  - @volontariapp/messaging@2.7.7

## 2.8.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.6
  - @volontariapp/shared@0.6.4
  - @volontariapp/database@3.3.7
  - @volontariapp/auth@3.3.4

## 2.8.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.5
  - @volontariapp/shared@0.6.3
  - @volontariapp/database@3.3.6
  - @volontariapp/auth@3.3.3

## 2.8.6

### Patch Changes

- Updated dependencies [[`44e7a08`](https://github.com/Volontariapp/npm-packages/commit/44e7a0874947115ea18c2274c7f76d52df560ced)]:
  - @volontariapp/messaging@2.7.4
  - @volontariapp/shared@0.6.2
  - @volontariapp/contracts@4.2.3
  - @volontariapp/database@3.3.5
  - @volontariapp/auth@3.3.2

## 2.8.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.0
  - @volontariapp/messaging@2.7.3
  - @volontariapp/database@3.3.4

## 2.8.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.1.1
  - @volontariapp/messaging@2.7.2
  - @volontariapp/database@3.3.3

## 2.8.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.1.0
  - @volontariapp/messaging@2.7.1
  - @volontariapp/database@3.3.2

## 2.8.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors-nest@0.13.0
  - @volontariapp/messaging@2.7.0
  - @volontariapp/auth@3.3.1
  - @volontariapp/database@3.3.1

## 2.8.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.3.0

## 2.8.0

### Minor Changes

- fallback job + event WS

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.6.0
  - @volontariapp/shared@0.6.0
  - @volontariapp/auth@3.3.0
  - @volontariapp/database@3.2.13

## 2.7.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/auth@3.2.10

## 2.7.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.14
  - @volontariapp/messaging@2.5.7
  - @volontariapp/database@3.2.12

## 2.7.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.13
  - @volontariapp/messaging@2.5.6
  - @volontariapp/database@3.2.11

## 2.7.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.12
  - @volontariapp/messaging@2.5.5
  - @volontariapp/database@3.2.10

## 2.7.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.4
  - @volontariapp/database@3.2.9

## 2.7.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.8

## 2.7.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.3
  - @volontariapp/auth@3.2.9
  - @volontariapp/database@3.2.7
  - @volontariapp/messaging@2.5.3

## 2.7.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.2
  - @volontariapp/database@3.2.6

## 2.7.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.2.5

## 2.7.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.1
  - @volontariapp/database@3.2.4

## 2.7.0

### Minor Changes

- fix: trigger SQL create user + fix getRedisStreamFunction

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.5.0
  - @volontariapp/database@3.2.3

## 2.6.2

### Patch Changes

- fix: trigger SQL create user

## 2.6.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.4.0
  - @volontariapp/database@3.2.2

## 2.6.0

### Minor Changes

- mimgrations added -> new flow

## 2.5.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.5.2
  - @volontariapp/auth@3.2.8
  - @volontariapp/database@3.2.1

## 2.5.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/auth@3.2.7
  - @volontariapp/database@3.2.0
  - @volontariapp/shared@0.5.1

## 2.5.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.1.0
  - @volontariapp/shared@0.5.0
  - @volontariapp/auth@3.2.6

## 2.5.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.0.0

## 2.5.8

### Patch Changes

- bump migration

## 2.5.7

### Patch Changes

- migration jobs_outbox

## 2.5.6

### Patch Changes

- license package

- Updated dependencies []:
  - @volontariapp/errors-nest@0.11.2
  - @volontariapp/contracts@4.0.11
  - @volontariapp/database@1.17.1
  - @volontariapp/crypto@0.3.8
  - @volontariapp/errors@0.5.2
  - @volontariapp/logger@0.2.5
  - @volontariapp/shared@0.4.1
  - @volontariapp/auth@3.2.5

## 2.5.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.17.0

## 2.5.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.16.0

## 2.5.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.15.2

## 2.5.2

### Patch Changes

- testing lib added

- Updated dependencies []:
  - @volontariapp/database@1.15.1
  - @volontariapp/logger@0.2.4
  - @volontariapp/auth@3.2.4
  - @volontariapp/contracts@4.0.10
  - @volontariapp/crypto@0.3.7
  - @volontariapp/errors@0.5.1
  - @volontariapp/errors-nest@0.11.1

## 2.5.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.15.1
  - @volontariapp/shared@0.4.0
  - @volontariapp/auth@3.2.3

## 2.5.0

### Minor Changes

- refacto: email secret

## 2.4.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.14.0
  - @volontariapp/errors-nest@0.11.0
  - @volontariapp/auth@3.2.2

## 2.4.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.9

## 2.4.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/auth@3.2.1

## 2.4.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@1.13.0
  - @volontariapp/contracts@4.0.8

## 2.4.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/auth@3.2.0

## 2.4.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/shared@0.3.0
  - @volontariapp/auth@3.1.0

## 2.4.3

### Patch Changes

- update password fix

- Updated dependencies []:
  - @volontariapp/errors-nest@0.10.2
  - @volontariapp/auth@3.0.2

## 2.4.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.7

## 2.4.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.0.6

## 2.4.0

### Patch Changes

- Add repositories and services
- Updated dependencies []:
  - @volontariapp/errors-nest@0.10.1
  - @volontariapp/auth@2.1.16

## 2.3.5

### Patch Changes

- Updated typeORM version to match database package version
- Updated dependencies []:
  - @volontariapp/errors-nest@0.8.1

## 2.3.4

### Patch Changes

- Fix UserEntity in domain-user: Rename 'name' property into 'pseudo' and add 'role' property

- [#90](https://github.com/Volontariapp/npm-packages/pull/90) [`2bc8562`](https://github.com/Volontariapp/npm-packages/commit/2bc8562e92c70244864c6d4bcdfadc7da2962ca0) Thanks [@Dami1LD](https://github.com/Dami1LD)! - Changed UserEntity role property type to UserRoles

## 2.3.2

### Patch Changes

- Updated dependencies []:
  - remove @volontariapp/contracts

## 2.3.1

### Patch Changes

- Standardize test and coverage scripts across packages. Add test:coverage with json-summary reporter for CI reporting.

- Updated dependencies []:
  - @volontariapp/logger@0.2.3
  - @volontariapp/contracts@3.3.4

## 2.3.0

### Minor Changes

- add scripts for testing ci

## 2.2.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.3.3

## 2.2.0

### Minor Changes

- Add User and Badge models and entities

## 2.1.23

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.3.2

## 2.1.22

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.3.1

## 2.1.21

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.3.0

## 2.1.20

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.2.2

## 2.1.19

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.2.1

## 2.1.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.2.0

## 2.1.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.1.5

## 2.1.16

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.1.4

## 2.1.15

### Patch Changes

- bump global version

- Updated dependencies []:
  - @volontariapp/contracts@3.1.3
  - @volontariapp/logger@0.2.2

## 2.1.14

### Patch Changes

- bump ci

- Updated dependencies []:
  - @volontariapp/contracts@3.1.2
  - @volontariapp/logger@0.2.1

## 2.1.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.1.1

## 2.1.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.1.0

## 2.1.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.10

## 2.1.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.9

## 2.1.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.8

## 2.1.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.7

## 2.1.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.6

## 2.1.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.5

## 2.1.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.4

## 2.1.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.3

## 2.1.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.2

## 2.1.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.1

## 2.1.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@3.0.0

## 2.1.0

### Minor Changes

- logger added

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@2.2.0

## 2.0.4

### Patch Changes

- update version for exposing dist

- Updated dependencies []:
  - @volontariapp/contracts@2.1.1

## 2.0.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@2.1.0

## 2.0.2

### Patch Changes

- Cleaning triggers

## 2.0.1

### Patch Changes

- Linked with @volontariapp/contracts workspace package

## 2.0.0

### Major Changes

- CI done, so major release to flush previous trash versions
