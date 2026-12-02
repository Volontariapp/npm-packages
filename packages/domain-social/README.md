# @volontariapp/domain-social

Domain package for the **social graph**: users, posts and events as Neo4j nodes, and the
relationships between them (follow, like, wish, participation, event to post links). It holds the
entities, Neo4j repositories, the Postgres `social_edge` repository, domain services and value
objects used by `ms-social` and `worker-social`.

## What it exports

All exports come from the root entry point (`src/index.ts`).

| Area | Exports |
| :--- | :--- |
| Entities and models | `SocialUserEntity`, `SocialPostEntity`, `SocialEventEntity`; models `SocialUser`, `SocialPost`, `SocialEvent`, `PaginationModel`, `PaginationResultModel` and their mappers |
| Neo4j repositories | `Neo4jBaseRepository`, `Neo4jSocialUserRepository`, `Neo4jRelationshipRepository`, `Neo4jInteractionRepository`, `Neo4jParticipationRepository`, `Neo4jPublicationRepository`, `Neo4jEventPostLinkRepository`, `Neo4jSocialEdgeRepository`, and their `I*Repository` interfaces |
| Postgres repository | `PostgresSocialEdgeRepository` (table `social_edge`, the desired state of each relationship) |
| Services | `SocialUserService`, `RelationshipService`, `InteractionService`, `ParticipationService`, `PublicationService`, `EventPostLinkService`, `SocialEdgeIntentService`, `SocialEdgeApplyService` |
| Value objects | `UserId`, `PostId`, `EventId`, `RelationshipType`, `PaginationVO`, `PaginationResultVO`, `PaginatedIdsVO`, `PaginatedAttendeesVO`, `SearchExclusionsVO`, batch result VOs |
| Constants and helpers | `SOCIAL_EDGE_TABLE`, `SOCIAL_EDGE_EMITTER`, `SocialWriteMode`, `parseSocialWriteMode`, `MAX_SOCIAL_BATCH_IDS`, `MAX_SEARCH_EXCLUSION_IDS`, `neo4jReadTransactionTimeoutMs` (env `NEO4J_READ_TRANSACTION_TIMEOUT_MS`), `buildSocialEdgeEventId`, `ensureOutboxMappers` |

## Write modes

`ms-social` has two write modes (`SocialWriteMode`, parsed by `parseSocialWriteMode`, default `sync`):

- `sync`: the request writes Neo4j directly (and can mirror the state into `social_edge`).
- `async` (Postgres first): `SocialEdgeIntentService` writes the desired state into `social_edge`
  and a `SOCIAL_EDGE_APPLY` job into `jobs_outbox` in one Postgres transaction. `worker-social` then
  applies the change to the graph with `SocialEdgeApplyService`. The 409 and 404 error contract comes
  from the `social_edge` row.

## Project structure

```text
src/
├── constants.ts
├── entities/           # social user, post and event entities
├── models/ mappers/    # graph models and their mappers
├── repositories/       # interfaces/, base/, Neo4j and Postgres implementations
├── services/           # one service per relationship family, social edge intent and apply
├── value-objects/      # ids, pagination, relationship type, search exclusions
└── helpers/            # outbox mappers, transactional data source, insert-or-ignore
```

## Scripts

```bash
yarn build             # compile to dist/
yarn test              # unit tests
yarn test:integration  # integration tests
```
