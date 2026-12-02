# @volontariapp/domain-post

Domain package for **posts**, their media and **comments**. It holds the entities, TypeORM models,
Postgres repositories and domain services of the `ms-post` database.

It is consumed by `ms-post` and by the runners of the post domain.

## What it exports

All exports come from the root entry point (`src/index.ts`). Importing the package calls
`registerPostMappings()`, which registers the entity/model mappings.

| Area | Exports |
| :--- | :--- |
| Entities | `PostEntity`, `PostMediaEntity`, `CommentEntity` |
| TypeORM models | `PostModel`, `PostMediaModel`, `CommentModel`, `registerPostMappings` |
| Repositories | interfaces `IPostRepository`, `ICommentRepository` (and option types such as `CreatePostWithMediaOptions`, `ListPaginatedPostsOptions`); implementations `PostgresPostRepository`, `PostgresCommentRepository` |
| Services | `PostService`, `CommentService` |
| Enums | `PostMediaStatus`, `PostMediaScanStatus` |
| Constants | `DELETED_COMMENT_PLACEHOLDER`, `MAX_AUTHOR_IDS_PER_READ`, `MAX_RECENT_POSTS_PER_READ`, `MAX_POSTS_BY_IDS`, `MAX_COMMENTS_BY_AUTHOR` |

The Postgres repositories write their domain events (for example `POST_CREATED`, `POST_DELETED`)
into the `event_queue` table in the same transaction as the data change, with
`EventQueueEntity.createEvent` from `@volontariapp/database` (transactional outbox).

## Project structure

```text
src/
├── constants/          # read limits and placeholders
├── entities/           # PostEntity, PostMediaEntity, CommentEntity
├── enums/              # media status enums
├── models/             # TypeORM models and mappers
├── repositories/       # interfaces/ and Postgres implementations
├── services/           # PostService, CommentService
└── test/               # factories, mocks, integration setup and migrations
```

## Scripts

```bash
yarn build             # compile to dist/
yarn test              # unit tests
yarn test:integration  # integration tests against a real PostgreSQL
yarn migration:run     # run the test migrations (src/test/data-source.ts)
```

The test migrations in `src/test/migrations/` are copies of the `ms-post` migrations. Keep them in
sync when the schema changes.
