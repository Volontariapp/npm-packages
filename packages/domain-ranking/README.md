# @volontariapp/domain-ranking

Domain package for the personalized ranking of events and posts (`ms-ranking`). It is shared by
`ms-ranking`, `worker-ranking` and `post-processor-ranking`. Design notes live in `docs/matching/`
of the `docs` repository.

## Contents

| Folder | Role |
| :--- | :--- |
| `constants/formulas/` | **One file per formula** (event score, proximity, imminence, type affinity, popularity, post score, author affinity, post recency, diversity, semantic blend, reason codes, `PASS` penalties) plus `FORMULA_VERSION` / `FEED_FORMULA_VERSION`. Any weight change bumps the version. Other constants (defaults, rate buckets, retention, pagination) are files of `constants/`. |
| `enums/` | List kinds, run sources, reason codes, rate buckets, origins, feedback actions. |
| `entities/` | Domain entities (one per table), with no TypeORM dependency. |
| `models/` | TypeORM models of the `ranking_*` tables and `registerRankingMappings()` (called when the package root is imported, as in `domain-post`). |
| `repositories/` | One `Postgres...Repository` per table, extending `BaseRepository` from `@volontariapp/database` (`@Injectable`, `@InjectRepository`), and their interfaces in `repositories/interfaces/`. Table specific SQL lives here. |
| `services/` | Only `@Injectable` service classes, one per file, on top of the repository interfaces (logging and `DATABASE_ERROR` errors as in the other domains): compute requests, runs, lists, rate limits, passes, wishes, mentions, like log, encrypted location, account purge. |
| `policies/` | **Pure** scoring rules, testable without infrastructure: events, popularity, posts, reason codes, final score, diversity, `PASS` penalties. |
| `helpers/` | Utility functions: math, geography, opaque cursor, location encryption, database error conversion. |
| `exceptions/` | Domain exceptions (`FeedbackBatchTooLargeException`, `InvalidLocationCipherException`, `RankingScorerUnavailableException`), built on `BadRequestError` and `InternalServerError`. |
| `ports/` | The `RankingScorer` port (semantic scorer) and `NoopRankingScorer`. |

## Semantic scorer port (`RankingScorer`, Jev)

The final score of a candidate blends a **structural** score (computed by the pure policies) with an
optional **semantic** score.

- `RankingScorer.score(taste, candidates)` returns a probability (0 to 1) per `eventId`. A candidate
  missing from the returned map was not evaluated. `TasteSummary` and `RankingCandidate` carry public
  event text only (name, type, tags, a 200 character summary), never a user identifier.
- `NoopRankingScorer` evaluates nothing, so every list is structural only. It is used in tests and in
  local runs without an API key.
- `blendScores(structural, semantic, weight)` applies `EVENT_SEMANTIC_WEIGHT` or
  `POST_SEMANTIC_WEIGHT` when a semantic score exists and keeps the structural score otherwise.
  `capUnevaluated` makes sure a candidate that was not evaluated never ranks above an evaluated one.

The domain does not know the transport. The real implementation is `JevRankingScorer` in
`workers-runners/worker-ranking/src/scoring/adapters/jev-ranking-scorer.ts`: an HTTP adapter to
TypeSafe AI's Jev model (`POST /v1/systemone`). It is enabled by `RANKING_JEV_ENABLED` and needs
`TYPESAFE_API_KEY`. It retries on rate limiting, splits a batch on `422`, and has a circuit breaker.
When it is disabled, has no key, fails or has its circuit open, it returns an empty map and the
ranking falls back to the structural score.

## Things to know

- Request and computation start timestamps come from the database clock (`clock_timestamp()`) and
  travel as **text** (microseconds preserved): compare them in SQL, never in JavaScript.
- Replacing a list is a short transaction with an advisory lock and overwrite protection; its
  `afterWrite` callback runs in the same transaction (follow-up job).
- Token buckets require `::numeric` casts.
- The like log is **not** encrypted (documented exception, decision 30 of the design notes).
- The location is rounded to 1 km, then encrypted (`v1|userId|lat|lng`) with a key of 32 random bytes.
- `PASS` penalties renumber the items not yet served: the caller persists the new ranks
  (`RankingScoreService.updateRanks`) so that the `(listVersion, lastRank)` cursor stays exact.

## Tests

- `yarn test`: unit tests of the pure services and policies.
- `yarn test:integration`: real PostgreSQL (`postgres-ranking` from `ci-tools/docker-compose.yml`,
  port 5438). The test migrations are in `src/test/migrations/`; the domain migration is a copy of
  `ms-ranking/src/migrations/domain/`.
