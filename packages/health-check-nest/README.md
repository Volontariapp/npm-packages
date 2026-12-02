# @volontariapp/health-check-nest

NestJS wrapper around [`@volontariapp/health-check`](../health-check).

- Connections come from the providers of [`@volontariapp/bridge-nest`](../bridge-nest).
- Checks are delegated to `@volontariapp/health-check`.

The module never creates a database connection. It checks the instances injected by bridge-nest.

## What it provides

- `HealthModule.register(config)`: adds a `GET /health` endpoint (NestJS Terminus).
- `HealthConfig` and `HEALTH_CONFIG`: choose which databases to check.
- Resolves these Nest providers through dependency injection (all optional): `NestPostgresProvider`, `NestRedisProvider`, `NestNeo4jProvider`.
- Returns a Terminus report, one entry per database keyed by its name (`postgres`, `redis`, `neo4j`).

## Installation

Inside the monorepo the workspace dependency is already available. From another project, install `@volontariapp/health-check-nest`, `@volontariapp/bridge-nest`, and the Nest peers (`@nestjs/common`, `@nestjs/core`, `@nestjs/terminus`, `@nestjs/axios`).

## Configuration

~~~ts
type SupportedDatabase = 'postgres' | 'redis' | 'neo4j';

interface HealthConfig {
  databases: SupportedDatabase[];
  failOnMissingProvider: boolean;
}
~~~

Both fields are required. Behaviour, evaluated on each `GET /health` call:

- `failOnMissingProvider: true`: the check fails (`BRIDGE_NOT_INITIALIZED`) if a requested provider was not injected.
- `failOnMissingProvider: false`: missing providers are skipped with a warning.
- If no requested provider is available at all, the check fails in both modes.

## Quick start (NestJS)

~~~ts
import { Module } from '@nestjs/common';
import {
  PostgresBridgeModule,
  RedisBridgeModule,
  Neo4jBridgeModule,
} from '@volontariapp/bridge-nest';
import { HealthModule } from '@volontariapp/health-check-nest';

@Module({
  imports: [
    PostgresBridgeModule.register({
      host: 'localhost',
      port: 5432,
      username: 'app',
      password: 'app',
      database: 'app_db',
      entities: [],
      synchronize: false,
    }),
    RedisBridgeModule.register({
      host: 'localhost',
      port: 6379,
      password: 'password',
    }),
    Neo4jBridgeModule.register({
      url: 'bolt://localhost:7687',
      authToken: {
        principal: 'neo4j',
        credentials: 'password',
      },
    }),
    HealthModule.register({
      databases: ['postgres', 'redis', 'neo4j'],
      failOnMissingProvider: true,
    }),
  ],
})
export class AppModule {}
~~~

Exposed endpoint: `GET /health`.

## Postgres only

~~~ts
HealthModule.register({
  databases: ['postgres'],
  failOnMissingProvider: true,
});
~~~

## Tolerant (skip missing providers)

~~~ts
HealthModule.register({
  databases: ['postgres', 'redis'],
  failOnMissingProvider: false,
});
~~~

## Recommended setup

- Plain Node runner (for example an outbox runner): connections through `@volontariapp/bridge`, checks through `@volontariapp/health-check`.
- NestJS microservice: connections through `@volontariapp/bridge-nest`, checks through `@volontariapp/health-check-nest` (which delegates to `@volontariapp/health-check`).

## Exported API

- `HealthModule`
- `HEALTH_CONFIG`
- `HealthConfig`
- `SupportedDatabase`
