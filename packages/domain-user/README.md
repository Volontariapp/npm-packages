# @volontariapp/domain-user

Domain package for **users**, **authentication** and **badges**. It holds the entities, TypeORM
models, Postgres repositories, domain services, value objects and the SQL trigger of the `ms-user`
database, plus a NestJS module that wires them.

It is consumed by `ms-user` and by the runners of the user domain.

## What it exports

All exports come from the root entry point (`src/index.ts`).

| Area | Exports |
| :--- | :--- |
| NestJS module | `DomainUserModule.register(options)` and `DomainUserModule.registerAsync({ useFactory, inject })`, options `DomainUserModuleOptions` (`emailEncryptionSecret`, `auth`) |
| Entities | `UserEntity`, `BadgeEntity`, enum `UserStatus` (`ACTIVE`, `PENDING_DELETION`) |
| TypeORM models | `UserModel`, `BadgeModel`, `UserBadgeModel`, `BadgeProgressModel`, `BadgeProgressEventModel`, `BadgeProgressDedupModel`, `BadgePointCreditModel`, `ImpactScoreCreditModel`, `registerUserMappings` |
| Repositories | interfaces `IUserRepository`, `IBadgeRepository`; implementations `PostgresUserRepository`, `PostgresBadgeRepository` |
| Services | `AuthService`, `UserService`, `BadgeService` |
| Value objects | `UserId`, `UserEmail`, `UserRna`, `BadgeId`, `BadgeSlug`, `ImpactScore`, and input/output types (`SignUpInput`, `LoginInput`, `AuthTokens`, `UpdateUserInput`...) |
| SQL trigger | `USERS_TRIGGER` (emits `user.created` into `event_queue`) |
| Constants | `EMAIL_ENCRYPTION_SECRET` (injection token), `MAX_USER_IDS_PER_LOOKUP` |

Unlike `domain-post` and `domain-event`, the root entry point does not call
`registerUserMappings()`: the consumer calls it.

`USERS_TRIGGER` is applied by the `ms-user` migrations. Other user events are written by
`PostgresUserRepository` into `event_queue` with `EventQueueEntity.createEvent`.

## Project structure

```text
src/
├── constants.ts
├── domain-user.module.ts
├── interfaces/         # module options
├── entities/           # UserEntity, BadgeEntity, UserStatus
├── models/             # TypeORM models and mappers
├── repositories/       # interfaces/ and Postgres implementations
├── services/           # AuthService, UserService, BadgeService
├── value-objects/      # auth, user and badge value objects
├── database/triggers/  # users.trigger.sql
└── test/               # factories, mocks, integration setup and migrations
```

## Scripts

```bash
yarn build             # compile to dist/
yarn test              # unit tests
yarn test:integration  # integration tests against a real PostgreSQL
yarn migration:run     # run the test migrations (src/test/data-source.ts)
```

The test migrations in `src/test/migrations/` are copies of the `ms-user` migrations. Keep them in
sync when the schema changes.
