# @volontariapp/health-check

Plain Node.js library that checks the health of database connections that already exist.

- [`@volontariapp/bridge`](../bridge) creates and owns the connections.
- `health-check` only checks them. It never opens a connection itself.

## What it provides

- A standard health result type (`DatabaseHealthResult`, `OrchestratedHealthResult`).
- `AbstractDatabaseHealthProvider`: base class for a check. A subclass implements `pingDb()`; `health()` turns success or failure into a result and wraps any failure in a `DatabaseHealthError`.
- `DatabaseHealthOrchestrator`: runs several providers in parallel and aggregates their results.
- Ready-made providers for `@volontariapp/bridge`:
  - `PostgresBridgeHealthProvider` (`SELECT 1`)
  - `RedisBridgeHealthProvider`
  - `Neo4jBridgeHealthProvider`

## Installation

Inside the monorepo the workspace dependency is already available. From another project, install `@volontariapp/health-check` and `@volontariapp/bridge`.

## Quick start (plain Node)

~~~ts
import {
  DatabaseHealthOrchestrator,
  PostgresBridgeHealthProvider,
  RedisBridgeHealthProvider,
  Neo4jBridgeHealthProvider,
} from '@volontariapp/health-check';
import {
  PostgresProvider,
  RedisProvider,
  Neo4jProvider,
} from '@volontariapp/bridge';

const postgres = new PostgresProvider({
  host: 'localhost',
  port: 5432,
  username: 'app',
  password: 'app',
  database: 'app_db',
  entities: [],
  synchronize: false,
});

const redis = new RedisProvider({
  host: 'localhost',
  port: 6379,
  password: 'password',
});

const neo4j = new Neo4jProvider({
  url: 'bolt://localhost:7687',
  authToken: {
    principal: 'neo4j',
    credentials: 'password',
  },
});

await postgres.connect();
await redis.connect();
await neo4j.connect();

const orchestrator = new DatabaseHealthOrchestrator([
  new PostgresBridgeHealthProvider(postgres),
  new RedisBridgeHealthProvider(redis),
  new Neo4jBridgeHealthProvider(neo4j),
]);

const health = await orchestrator.run();
console.log(health);

await Promise.all([
  postgres.disconnect(),
  redis.disconnect(),
  neo4j.disconnect(),
]);
~~~

## Result

`run()` returns:

~~~ts
interface OrchestratedHealthResult {
  status: 'ok' | 'error'; // 'ok' only when every check is 'up'
  checks: Array<{
    name: string;
    status: 'up' | 'down';
    message: string;
    error?: DatabaseHealthError; // from @volontariapp/errors, set when status is 'down'
  }>;
}
~~~

## Exported API

- `AbstractDatabaseHealthProvider`
- `DatabaseHealthOrchestrator`, `OrchestratedHealthResult`
- `DatabaseHealthResult`, `DatabaseHealthStatus`
- `PostgresBridgeHealthProvider`
- `RedisBridgeHealthProvider`
- `Neo4jBridgeHealthProvider`

## Guidelines

- Create connections elsewhere (bridge, bridge-nest, application bootstrap).
- Keep health-check focused on checking.
- Configure host, port and credentials in bridge, not here.
- Reuse the same instances for the application and for the health check.
