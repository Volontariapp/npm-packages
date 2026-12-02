# Volontariapp npm packages

Monorepo of the shared `@volontariapp/*` packages: domain logic, asynchronous infrastructure (outbox, workers, post-processors), gRPC contracts and cross-cutting utilities used by the Volontariapp services and the React Native app.

## Overview

- One Yarn 4 workspace per package under `packages/`, each published to npm under the `@volontariapp` scope.
- Domain packages (`domain-*`) hold the models, repositories and services of one domain, shared by the matching microservice (`ms-*`), its outbox runner, worker and post-processor.
- Asynchronous packages implement the Transactional Outbox: rows written in PostgreSQL, pushed to BullMQ (jobs) or Redis Streams (events), consumed by workers and post-processors.
- `contracts` is generated from [proto-registry](https://github.com/Volontariapp/proto-registry) and safe for the front end; `shared` holds enums and types also used by `nativapp`.
- Node.js `>=24.14.0` (`package.json` `engines`).

## Dependency views

### Domains and shared contracts

```mermaid
graph LR
    subgraph Applications
        AGW[api-gateway]
        MS[ms-*]
        WORK[workers]
        PP[post-processors]
        RN[nativapp]
    end

    subgraph Packages
        S["@volontariapp/shared"]
        C["@volontariapp/contracts"]
        DOM["@volontariapp/domain-*"]
    end

    MS --> DOM
    WORK --> DOM
    PP --> DOM
    RN --> S
    RN --> C
    MS --> S
    AGW --> S
    AGW --> C
```

### Asynchronous flow (outbox, workers, post-processors)

```mermaid
graph LR
    subgraph Applications
        MS[ms-*]
        OR[outbox-runners]
        WK[workers-runners]
        PP[post-processors-runner]
    end

    subgraph Packages
        DB["database (outbox engine)"]
        OB["outbox"]
        WKB["workers"]
        PPB["post-processors"]
        MSG["messaging"]
    end

    MS --> OB
    MS --> DB
    OR --> OB
    OB --> DB
    WK --> WKB
    PP --> PPB
    OB --> MSG
    WKB --> MSG
    PPB --> MSG
```

### Core utilities and NestJS adapters

```mermaid
graph LR
    subgraph Applications
        AGW[api-gateway]
        MS[ms-*]
    end

    subgraph Core
        CFG["config"]
        DB["database"]
        LOG["logger"]
        BR["bridge"]
    end

    subgraph NestJS
        AUTH["auth"]
        ERRN["errors-nest"]
        CNTN["contracts-nest"]
        VAL["validation-nest"]
        BRN["bridge-nest"]
        HCN["health-check-nest"]
    end

    MS --> DB
    MS --> VAL
    MS --> CFG
    MS --> AUTH
    AGW --> AUTH
    MS --> ERRN
    AGW --> ERRN
    MS --> CNTN
    AGW --> CNTN
    MS --> BRN
    AGW --> BRN
    BRN --> BR
```

## Packages

### Domains

- [`@volontariapp/domain-user`](packages/domain-user/README.md): users, authentication, badges.
- [`@volontariapp/domain-event`](packages/domain-event/README.md): events, geocoding, change data capture triggers.
- [`@volontariapp/domain-post`](packages/domain-post/README.md): posts and comments.
- [`@volontariapp/domain-social`](packages/domain-social/README.md): social graph on Neo4j (follows, participations).
- [`@volontariapp/domain-storage`](packages/domain-storage/README.md): file storage enums, value objects, policies, URL helpers, models.
- [`@volontariapp/domain-ranking`](packages/domain-ranking/README.md): event recommendation ranking, scoring services and the `RankingScorer` port.

### Asynchronous infrastructure

- [`@volontariapp/outbox`](packages/outbox/README.md): writers, consumers, dispatchers, pushers and repositories for `jobs_outbox` and `event_queue`.
- [`@volontariapp/workers`](packages/workers/README.md): `BaseWorker` for BullMQ workers, with `job_audit` and idempotency.
- [`@volontariapp/post-processors`](packages/post-processors/README.md): base classes for Redis Streams consumers (retries, DLQ, circuit breaker).
- [`@volontariapp/messaging`](packages/messaging/README.md): job, event, WebSocket and saga contracts.

### Storage

- [`@volontariapp/storage-pipeline`](packages/storage-pipeline/README.md): S3 client, presigned POST, magic bytes, clamd scanner, image re-encoding.
- [`@volontariapp/storage-client`](packages/storage-client/README.md): NestJS gRPC client of `ms-storage` for file attachment.

### Core

- [`@volontariapp/shared`](packages/shared/README.md): enums and types shared with the front end, including the `Streams` enum.
- [`@volontariapp/config`](packages/config/README.md): typed configuration loading, fail fast.
- [`@volontariapp/database`](packages/database/README.md): TypeORM base repository and mapper, outbox engine, job audit and gather state models.
- [`@volontariapp/bridge`](packages/bridge/README.md): PostgreSQL, Neo4j and Redis connection providers.
- [`@volontariapp/crypto`](packages/crypto/README.md): encryption, hashing and HMAC helpers.
- [`@volontariapp/logger`](packages/logger/README.md): structured logger with personal data masking.
- [`@volontariapp/errors`](packages/errors/README.md): typed errors carrying HTTP and gRPC codes (`BaseError`, `BaseApiError`).

### NestJS and gRPC

- [`@volontariapp/auth`](packages/auth/README.md): JWT and internal token services, guards and decorators for NestJS.
- [`@volontariapp/contracts`](packages/contracts/README.md): TypeScript types generated from the Protobuf contracts.
- [`@volontariapp/contracts-nest`](packages/contracts-nest/README.md): NestJS gRPC client and server helpers.
- [`@volontariapp/errors-nest`](packages/errors-nest/README.md): global exception filter, named errors and Swagger error responses.
- [`@volontariapp/validation-nest`](packages/validation-nest/README.md): `GrpcValidationPipe`.
- [`@volontariapp/bridge-nest`](packages/bridge-nest/README.md): NestJS modules for the bridge providers.

### Quality and observability

- [`@volontariapp/eslint-config`](packages/eslint-config/README.md): shared ESLint flat config.
- [`@volontariapp/monitoring`](packages/monitoring/README.md): OpenTelemetry tracing and metrics.
- [`@volontariapp/health-check`](packages/health-check/README.md): health providers for existing connections.
- [`@volontariapp/health-check-nest`](packages/health-check-nest/README.md): NestJS `HealthModule`.
- [`@volontariapp/testing`](packages/testing/README.md): shared test mocks and helpers.

## Getting started

```bash
yarn install
yarn build      # all workspaces, in topological order
yarn lint
yarn test
yarn create-package   # interactive scaffold of a new package
```

Inside one package: `yarn workspace @volontariapp/<package> build` (or `test`, `lint`).

## Versioning and release

Every change to a package's code needs a changeset and a version bump on the same branch:

1. Change one or more packages, then run `yarn build` and `yarn test`.
2. `yarn changeset add`, choose the packages and the bump (patch, minor, major).
3. `yarn changeset version` once per branch: it writes the new versions and the `CHANGELOG.md` entries (internal dependents receive a patch bump).
4. Open a pull request.

CI (`.github/workflows/ci.yml`, calling the reusable `npm-packages-pipeline.yml` of [ci-tools](https://github.com/Volontariapp/ci-tools)):

- `check-changelogs`: for each package with a changed file, `CHANGELOG.md` must contain the version in `package.json`.
- Build and test of the packages whose `package.json` or `CHANGELOG.md` changed, and of their internal dependents.
- On a pull request: snapshot versions `<version>-snap-<short sha>` published under the `next` dist-tag and listed in a PR comment.
- On `main`: publication of the versions written in `package.json`, then an update of the `npm-packages` submodule of the `deploy` repository.
- `job-emergency-release.yml`: manual emergency release.

Consumers then move to the new version with `yarn up @volontariapp/<package>@<version>`.

## Related repositories

- [proto-registry](https://github.com/Volontariapp/proto-registry): Protobuf contracts, source of `contracts` and `contracts-nest`.
- [ci-tools](https://github.com/Volontariapp/ci-tools): shared CI workflows and local docker-compose.
- [outbox-runners](https://github.com/Volontariapp/outbox-runners), [workers-runners](https://github.com/Volontariapp/workers-runners), [post-processors-runner](https://github.com/Volontariapp/post-processors-runner): runtime processes built on these packages.
- [Volontariapp organization](https://github.com/Volontariapp)
