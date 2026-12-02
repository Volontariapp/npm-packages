# Changelog

## 3.11.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/outbox@0.11.3

## 3.11.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.6.0
  - @volontariapp/contracts@4.13.3
  - @volontariapp/database@3.15.1
  - @volontariapp/errors@0.7.2
  - @volontariapp/errors-nest@0.14.3
  - @volontariapp/outbox@0.11.2
  - @volontariapp/messaging@2.35.1

## 3.11.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.15.0
  - @volontariapp/outbox@0.11.1

## 3.11.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.14.0
  - @volontariapp/messaging@2.35.0
  - @volontariapp/outbox@0.11.0

## 3.11.1

### Patch Changes

- Load wave 2. auth: the internal token signed for an identity is reused for 30 s (never past its own exp minus 60 s, nor the access token exp), and verified internal and access tokens are cached by full token string for 30 s (never past exp, failures never cached); new options `internalTokenReuseSeconds`, `verifiedTokenCacheSeconds`, `tokenCacheMaxEntries` (0 disables). domain-social: `getSearchExclusions` sends one Cypher query returning one row with both lists instead of two queries in two sessions. domain-post: `listPaginated` reads the page without join (plain OFFSET/LIMIT) and media only for posts whose media status is not NONE, instead of TypeORM's two-query join mode. domain-user: `findById` reads the user and badges in one SQL query instead of two.

## 3.11.0

### Minor Changes

- Load plan (300 req/s), phases 1 to 3:

  - logger: the default `minLevel` is read at each call, so loggers created at import time follow the level set at startup; new `isLevelEnabled(level)` and `minLevel` getter.
  - config: `configureLogger(config.logger, extra?)` applies the configured format and level (it was never passed, every service logged at debug); an unknown level falls back to `info` with a warning. `parseLogLevel` and `LOG_LEVELS` exported.
  - contracts-nest: `getGrpcOptions` sets channel options: client `round_robin` load balancing (no TXT service config lookup) and server max connection age of 5 minutes (30 s grace) so that clients re-resolve and pick up new replicas. Optional third argument to override channel options.
  - domain-post: `listPaginated` and `PostService.listPosts` accept `{ knownTotal }` to skip the COUNT query when the caller caches the total.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.5.0
  - @volontariapp/contracts@4.13.2
  - @volontariapp/database@3.13.2
  - @volontariapp/errors@0.7.1
  - @volontariapp/errors-nest@0.14.2
  - @volontariapp/outbox@0.10.44
  - @volontariapp/messaging@2.34.7

## 3.10.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.13.1
  - @volontariapp/messaging@2.34.6
  - @volontariapp/database@3.13.1
  - @volontariapp/outbox@0.10.43

## 3.10.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.13.0
  - @volontariapp/outbox@0.10.42

## 3.10.16

### Patch Changes

- `PostgresPostRepository.listPaginated` computes its total with a plain `COUNT(*)` (no join on `post_media`, no `DISTINCT`) run in parallel with the page query, instead of `getManyAndCount()`. The page, its order and the visibility rules are unchanged. On the prod `ms-post` database (about 29 000 posts) the old count cost 12 ms of execution against 0.2 ms for the page itself, and was the main CPU consumer of the posts list at 125 req/s.

## 3.10.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.13.0
  - @volontariapp/messaging@2.34.5
  - @volontariapp/database@3.12.15
  - @volontariapp/outbox@0.10.41

## 3.10.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.12.1
  - @volontariapp/messaging@2.34.4
  - @volontariapp/database@3.12.14
  - @volontariapp/outbox@0.10.40

## 3.10.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.12.0
  - @volontariapp/messaging@2.34.3
  - @volontariapp/database@3.12.13
  - @volontariapp/outbox@0.10.39

## 3.10.12

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.11.0
  - @volontariapp/messaging@2.34.2
  - @volontariapp/database@3.12.12
  - @volontariapp/outbox@0.10.38

## 3.10.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.10.1
  - @volontariapp/messaging@2.34.1
  - @volontariapp/database@3.12.11
  - @volontariapp/outbox@0.10.37

## 3.10.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.34.0
  - @volontariapp/database@3.12.10
  - @volontariapp/outbox@0.10.36

## 3.10.9

### Patch Changes

- Updated dependencies [[`8e032c2`](https://github.com/Volontariapp/npm-packages/commit/8e032c276ecd624e84ef73ccf603732551070538)]:
  - @volontariapp/contracts@4.10.0
  - @volontariapp/messaging@2.33.0
  - @volontariapp/database@3.12.9
  - @volontariapp/outbox@0.10.35

## 3.10.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.9.1
  - @volontariapp/messaging@2.32.2
  - @volontariapp/database@3.12.8
  - @volontariapp/outbox@0.10.34

## 3.10.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.9.0
  - @volontariapp/messaging@2.32.1
  - @volontariapp/database@3.12.7
  - @volontariapp/outbox@0.10.33

## 3.10.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.32.0
  - @volontariapp/database@3.12.6
  - @volontariapp/outbox@0.10.32

## 3.10.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.7
  - @volontariapp/messaging@2.31.1
  - @volontariapp/database@3.12.5
  - @volontariapp/outbox@0.10.31

## 3.10.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.31.0
  - @volontariapp/database@3.12.4
  - @volontariapp/outbox@0.10.30

## 3.10.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.6
  - @volontariapp/messaging@2.30.4
  - @volontariapp/database@3.12.3
  - @volontariapp/outbox@0.10.29

## 3.10.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.5
  - @volontariapp/messaging@2.30.3
  - @volontariapp/database@3.12.2
  - @volontariapp/outbox@0.10.28

## 3.10.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.1
  - @volontariapp/outbox@0.10.27

## 3.10.0

### Minor Changes

- Ordered and bounded pagination, plus batch lookups. database: `paginate` normalizes page and limit (page < 1 becomes 1, limit < 1 becomes DEFAULT_PAGE_LIMIT, limit > MAX_PAGE_LIMIT is capped) and orders by primary key when no order is given. domain-user: `findPage` filters statuses in SQL before LIMIT/OFFSET and `findByIds` loads badges in one query. domain-event: `searchAdvanced` breaks ties by id and `findByIds` is added. domain-post: posts and comments order by createdAt DESC then id DESC. domain-social: every paginated Cypher query has a deterministic ORDER BY, and `countParticipantsByEventIds` and `getPostsLikeSummary` read in batches.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.12.0
  - @volontariapp/outbox@0.10.26

## 3.9.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.4
  - @volontariapp/messaging@2.30.2
  - @volontariapp/database@3.11.6
  - @volontariapp/outbox@0.10.25

## 3.9.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/errors@0.7.0
  - @volontariapp/database@3.11.5
  - @volontariapp/errors-nest@0.14.1
  - @volontariapp/outbox@0.10.24

## 3.9.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.11.4
  - @volontariapp/messaging@2.30.1
  - @volontariapp/outbox@0.10.23

## 3.9.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.30.0
  - @volontariapp/database@3.11.3
  - @volontariapp/outbox@0.10.22

## 3.9.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.3
  - @volontariapp/messaging@2.29.1
  - @volontariapp/database@3.11.2
  - @volontariapp/outbox@0.10.21

## 3.9.4

### Patch Changes

- Updated dependencies [[`9719a9d`](https://github.com/Volontariapp/npm-packages/commit/9719a9d9efff3ffbdbfbecd6d469880155825134)]:
  - @volontariapp/database@3.11.1
  - @volontariapp/outbox@0.10.20

## 3.9.3

### Patch Changes

- Updated dependencies [[`3b40ad8`](https://github.com/Volontariapp/npm-packages/commit/3b40ad8cbcfd747a24fdf0186247f2ce14e821bc)]:
  - @volontariapp/database@3.11.0
  - @volontariapp/outbox@0.10.19

## 3.9.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.29.0
  - @volontariapp/database@3.10.14
  - @volontariapp/outbox@0.10.18

## 3.9.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.2
  - @volontariapp/messaging@2.28.1
  - @volontariapp/database@3.10.13
  - @volontariapp/outbox@0.10.17

## 3.9.0

### Minor Changes

- Add the ranking foundation: ranking streams and USER_DELETED_RANKING (shared), ranking jobs, queues, purge events and the RANKING_READY notification (messaging), the ranking target of user.deleted (domain-user), the ListRecentPostsByAuthors, ListPostsByIds and ListCommentsByAuthor reads (domain-post) and GRPC_MICROSERVICES.RANKING (contracts-nest).

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.28.0
  - @volontariapp/database@3.10.12
  - @volontariapp/outbox@0.10.16

## 3.8.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.1
  - @volontariapp/messaging@2.27.1
  - @volontariapp/database@3.10.11
  - @volontariapp/outbox@0.10.15

## 3.8.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.27.0
  - @volontariapp/database@3.10.10
  - @volontariapp/outbox@0.10.14

## 3.8.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.26.0
  - @volontariapp/database@3.10.9
  - @volontariapp/outbox@0.10.13

## 3.8.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.8.0
  - @volontariapp/messaging@2.25.8
  - @volontariapp/database@3.10.8
  - @volontariapp/outbox@0.10.12

## 3.8.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.7.0
  - @volontariapp/messaging@2.25.7
  - @volontariapp/database@3.10.7
  - @volontariapp/outbox@0.10.11

## 3.8.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.6.0
  - @volontariapp/messaging@2.25.6
  - @volontariapp/database@3.10.6
  - @volontariapp/outbox@0.10.10

## 3.8.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.5.0
  - @volontariapp/messaging@2.25.5
  - @volontariapp/database@3.10.5
  - @volontariapp/outbox@0.10.9

## 3.8.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.4.0
  - @volontariapp/messaging@2.25.4
  - @volontariapp/database@3.10.4
  - @volontariapp/outbox@0.10.8

## 3.8.0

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
  - @volontariapp/errors-nest@0.14.0
  - @volontariapp/database@3.10.3
  - @volontariapp/messaging@2.25.3
  - @volontariapp/outbox@0.10.7

## 3.7.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.4.0
  - @volontariapp/contracts@4.3.16
  - @volontariapp/database@3.10.2
  - @volontariapp/errors@0.6.5
  - @volontariapp/errors-nest@0.13.5
  - @volontariapp/outbox@0.10.6
  - @volontariapp/messaging@2.25.2

## 3.7.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.1
  - @volontariapp/contracts@4.3.15
  - @volontariapp/database@3.10.1
  - @volontariapp/errors@0.6.4
  - @volontariapp/errors-nest@0.13.4
  - @volontariapp/outbox@0.10.5
  - @volontariapp/messaging@2.25.1

## 3.7.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.10.0
  - @volontariapp/outbox@0.10.4

## 3.7.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.9.0
  - @volontariapp/outbox@0.10.3

## 3.7.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.8.0
  - @volontariapp/outbox@0.10.2

## 3.7.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.7.0
  - @volontariapp/outbox@0.10.1

## 3.7.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.6.0
  - @volontariapp/messaging@2.25.0
  - @volontariapp/outbox@0.10.0

## 3.7.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.5.0
  - @volontariapp/outbox@0.9.70

## 3.7.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.24.0
  - @volontariapp/database@3.4.32
  - @volontariapp/outbox@0.9.69

## 3.7.0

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
  - @volontariapp/messaging@2.23.1
  - @volontariapp/database@3.4.31
  - @volontariapp/outbox@0.9.68

## 3.6.38

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.23.0
  - @volontariapp/database@3.4.30
  - @volontariapp/outbox@0.9.67

## 3.6.37

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.22.0
  - @volontariapp/database@3.4.29
  - @volontariapp/outbox@0.9.66

## 3.6.36

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.21.0
  - @volontariapp/database@3.4.28
  - @volontariapp/outbox@0.9.65

## 3.6.35

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.1
  - @volontariapp/database@3.4.27
  - @volontariapp/outbox@0.9.64

## 3.6.34

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.20.0
  - @volontariapp/database@3.4.26
  - @volontariapp/outbox@0.9.63

## 3.6.33

### Patch Changes

- Updated dependencies []:
  - @volontariapp/logger@0.3.0
  - @volontariapp/contracts@4.3.14
  - @volontariapp/database@3.4.25
  - @volontariapp/errors@0.6.3
  - @volontariapp/errors-nest@0.13.3
  - @volontariapp/outbox@0.9.62
  - @volontariapp/messaging@2.19.1

## 3.6.32

### Patch Changes

- Emitter adapted to the enriched `post.created` payload of `@volontariapp/messaging` 2.19.0: it now carries `userId` (the author) and `fileIds`. `fileIds` is always `[]` for now, because `PostEntity` does not carry media yet: it is relayed by the domain-post ticket 1.15 (provided id, `post_media`, idempotent creation). Until then no image can be attached asynchronously from `post.created`, so the gateway must not relay `fileIds` before 1.15 is released.

- Updated dependencies []:
  - @volontariapp/messaging@2.19.0
  - @volontariapp/database@3.4.24
  - @volontariapp/outbox@0.9.61

## 3.6.31

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.18.0
  - @volontariapp/database@3.4.23
  - @volontariapp/outbox@0.9.60

## 3.6.30

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.13
  - @volontariapp/messaging@2.17.6
  - @volontariapp/database@3.4.22
  - @volontariapp/outbox@0.9.59

## 3.6.29

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.12
  - @volontariapp/messaging@2.17.5
  - @volontariapp/database@3.4.21
  - @volontariapp/outbox@0.9.58

## 3.6.28

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.11
  - @volontariapp/messaging@2.17.4
  - @volontariapp/database@3.4.20
  - @volontariapp/outbox@0.9.57

## 3.6.27

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.10
  - @volontariapp/messaging@2.17.3
  - @volontariapp/database@3.4.19
  - @volontariapp/outbox@0.9.56

## 3.6.26

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.9
  - @volontariapp/messaging@2.17.2
  - @volontariapp/database@3.4.18
  - @volontariapp/outbox@0.9.55

## 3.6.25

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.8
  - @volontariapp/messaging@2.17.1
  - @volontariapp/database@3.4.17
  - @volontariapp/outbox@0.9.54

## 3.6.24

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.17.0
  - @volontariapp/database@3.4.16
  - @volontariapp/outbox@0.9.53

## 3.6.23

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.7
  - @volontariapp/messaging@2.16.0
  - @volontariapp/database@3.4.15
  - @volontariapp/outbox@0.9.52

## 3.6.22

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.14
  - @volontariapp/messaging@2.15.1
  - @volontariapp/outbox@0.9.51

## 3.6.21

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.15.0
  - @volontariapp/database@3.4.13
  - @volontariapp/outbox@0.9.50

## 3.6.20

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.14.0
  - @volontariapp/database@3.4.12
  - @volontariapp/outbox@0.9.49

## 3.6.19

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.6
  - @volontariapp/messaging@2.13.2
  - @volontariapp/database@3.4.11
  - @volontariapp/outbox@0.9.48

## 3.6.18

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.5
  - @volontariapp/messaging@2.13.1
  - @volontariapp/database@3.4.10
  - @volontariapp/outbox@0.9.47

## 3.6.17

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.13.0
  - @volontariapp/database@3.4.9
  - @volontariapp/outbox@0.9.46

## 3.6.16

### Patch Changes

- delete comment, creation comment event

- Updated dependencies []:
  - @volontariapp/database@3.4.8
  - @volontariapp/messaging@2.12.1
  - @volontariapp/outbox@0.9.45

## 3.6.15

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.11.0
  - @volontariapp/database@3.4.7
  - @volontariapp/outbox@0.9.44

## 3.6.14

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.4
  - @volontariapp/messaging@2.10.3
  - @volontariapp/database@3.4.6
  - @volontariapp/outbox@0.9.43

## 3.6.13

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.3
  - @volontariapp/messaging@2.10.2
  - @volontariapp/logger@0.2.7
  - @volontariapp/database@3.4.5
  - @volontariapp/outbox@0.9.42
  - @volontariapp/errors@0.6.2
  - @volontariapp/errors-nest@0.13.2

## 3.6.12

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

## 3.6.11

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.10.0
  - @volontariapp/database@3.4.3
  - @volontariapp/outbox@0.9.40

## 3.6.10

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.1
  - @volontariapp/messaging@2.9.5
  - @volontariapp/database@3.4.2
  - @volontariapp/outbox@0.9.39

## 3.6.9

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.1
  - @volontariapp/outbox@0.9.38

## 3.6.8

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.4.0
  - @volontariapp/outbox@0.9.37

## 3.6.7

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.3.0
  - @volontariapp/messaging@2.9.4
  - @volontariapp/database@3.3.18
  - @volontariapp/outbox@0.9.36

## 3.6.6

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.8
  - @volontariapp/messaging@2.9.3
  - @volontariapp/database@3.3.17
  - @volontariapp/outbox@0.9.35

## 3.6.5

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.7
  - @volontariapp/messaging@2.9.2
  - @volontariapp/database@3.3.16
  - @volontariapp/outbox@0.9.34

## 3.6.4

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.3.15
  - @volontariapp/messaging@2.9.1
  - @volontariapp/outbox@0.9.33

## 3.6.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.9.0
  - @volontariapp/database@3.3.14
  - @volontariapp/outbox@0.9.32

## 3.6.2

### Minor Changes

- feat: add authorId filtering to list posts query.

## 3.6.1

### Minor Changes

- Updated dependencies: @volontariapp/shared@0.1.3

## 3.6.0

### Minor Changes

- Security: Enforce authorization checks for updating and deleting posts and comments.

## 3.5.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.2
  - @volontariapp/outbox@0.9.31
  - @volontariapp/database@3.3.13

## 3.5.2

### Patch Changes

- patch event id insertion

## 3.5.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.6
  - @volontariapp/messaging@2.8.1
  - @volontariapp/database@3.3.12
  - @volontariapp/outbox@0.9.30

## 3.5.0

### Minor Changes

- post added event on creation

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.8.0
  - @volontariapp/database@3.3.11
  - @volontariapp/outbox@0.9.29

## 3.4.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.5
  - @volontariapp/messaging@2.7.9
  - @volontariapp/database@3.3.10
  - @volontariapp/outbox@0.9.28

## 3.4.0

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.4
  - @volontariapp/messaging@2.7.8
  - @volontariapp/database@3.3.9
  - @volontariapp/outbox@0.9.27

## 3.3.0

### Minor Changes

- [`b913c22`](https://github.com/Volontariapp/npm-packages/commit/b913c228ed92b72f2eb45bb7cba7a5c024cabf96) Thanks [@VictorAgahi](https://github.com/VictorAgahi)! - Add saga_status to Event, Post, and Comment models with updating capabilities.

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.4
  - @volontariapp/messaging@2.7.8
  - @volontariapp/database@3.3.9
  - @volontariapp/outbox@0.9.27

## 3.2.0

### Minor Changes

- saga status added

### Patch Changes

- Updated dependencies []:
  - @volontariapp/database@3.3.8
  - @volontariapp/messaging@2.7.7
  - @volontariapp/outbox@0.9.26

## 3.1.5

### Patch Changes

- fix: delete

## 3.1.4

### Patch Changes

- patch comment svc

## 3.1.3

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.6
  - @volontariapp/database@3.3.7
  - @volontariapp/outbox@0.9.25

## 3.1.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/messaging@2.7.5
  - @volontariapp/database@3.3.6
  - @volontariapp/outbox@0.9.24

## 3.1.1

### Patch Changes

- Updated dependencies [[`44e7a08`](https://github.com/Volontariapp/npm-packages/commit/44e7a0874947115ea18c2274c7f76d52df560ced)]:
  - @volontariapp/messaging@2.7.4
  - @volontariapp/contracts@4.2.3
  - @volontariapp/database@3.3.5

## 3.1.0

### Minor Changes

- feat: add comments schemas and pagination to posts

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.2.0
  - @volontariapp/messaging@2.7.3
  - @volontariapp/database@3.3.4

## 3.0.2

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.1.1
  - @volontariapp/messaging@2.7.2
  - @volontariapp/database@3.3.3

## 3.0.1

### Patch Changes

- Updated dependencies []:
  - @volontariapp/contracts@4.1.0
  - @volontariapp/messaging@2.7.1
  - @volontariapp/database@3.3.2

## 3.0.0

### Major Changes

- Finished domain-post package

## 2.3.0

### Minor Changes

- mimgrations added -> new flow

## 2.2.5

### Patch Changes

- bump migration

## 2.2.4

### Patch Changes

- license package

- Updated dependencies []:
  - @volontariapp/logger@0.2.5

## 2.2.3

### Patch Changes

- testing lib added

- Updated dependencies []:
  - @volontariapp/logger@0.2.4

## 2.2.2

### Patch Changes

- Updated typeORM version to match database package version

## 2.2.1

### Patch Changes

- Standardize test and coverage scripts across packages. Add test:coverage with json-summary reporter for CI reporting.

- Updated dependencies []:
  - @volontariapp/logger@0.2.3

## 2.2.0

### Minor Changes

- add scripts for testing ci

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

## 2.0.0

### Major Changes

- CI done, so major release to flush previous trash versions
