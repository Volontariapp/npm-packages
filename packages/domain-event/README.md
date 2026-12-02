# @volontariapp/domain-event

Domain package for **events** (volunteering events, their tags and requirements). It holds the
entities, TypeORM models, Postgres repositories, domain services, value objects and the SQL
triggers of the `ms-event` database.

It is consumed by `ms-event` and by the runners that need the same model (outbox, worker and
post-processor of the event domain).

## What it exports

All exports come from the root entry point (`src/index.ts`). Importing the package calls
`registerEventMappings()`, which registers the entity/model mappings.

| Area | Exports |
| :--- | :--- |
| Entities | `EventEntity`, `TagEntity`, `RequirementEntity` |
| TypeORM models | `EventModel`, `TagModel`, `RequirementModel`, `registerEventMappings` |
| Repositories | interfaces `IEventRepository`, `ITagRepository`, `IRequirementRepository`; implementations `PostgresEventRepository`, `PostgresTagRepository`, `PostgresRequirementRepository` |
| Services | `EventService`, `TagService`, `RequirementService` |
| Geocoding | `GeocodingService` (primary strategy plus optional fallback), `IGeocodingStrategy`, `GoogleMapsStrategy`, `OpenStreetMapStrategy` |
| Value objects | `EventLocation`, `FindAroundMeVO`, `PaginatedEventsVO`, `SearchAdvancedVO` |
| SQL triggers | `EVENT_QUEUE_TRIGGER_FUNCTION`, `EVENTS_TRIGGER`, `TAGS_TRIGGER`, `REQUIREMENTS_TRIGGER`, `EVENT_TAGS_TRIGGER`, `getTriggerSql(tableName, eventType, emitter)` |
| Constants | `MAX_EVENT_IDS_PER_LOOKUP` |

The trigger constants hold the SQL of `src/database/triggers/*.sql`. They are applied by the
`ms-event` migrations and write change rows into the `event_queue` table (transactional outbox).
`PostgresEventRepository` also writes `event_queue` rows itself for some changes.

## Project structure

```text
src/
├── constants.ts
├── entities/           # EventEntity, TagEntity, RequirementEntity
├── models/             # TypeORM models and mappers
├── repositories/       # interfaces/ and Postgres implementations
├── services/           # EventService, TagService, RequirementService, geocoding/
├── value-objects/      # EventLocation, search and pagination value objects
├── database/triggers/  # SQL triggers feeding event_queue
└── test/               # factories, mocks, integration setup and migrations
```

## Scripts

```bash
yarn build             # compile to dist/
yarn test              # unit tests
yarn test:integration  # integration tests against a real PostgreSQL
yarn migration:run     # run the test migrations (src/test/data-source.ts)
```

The test migrations in `src/test/migrations/` are copies of the `ms-event` migrations. Keep them in
sync when the schema changes.
