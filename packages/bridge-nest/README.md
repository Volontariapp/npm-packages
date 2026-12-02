# @volontariapp/bridge-nest

This package provides a seamless integration of the core `@volontariapp/bridge` database connection providers into your NestJS applications.

Each `Nest*Provider` extends the matching `@volontariapp/bridge` provider and implements `onModuleInit` (connect) and `onModuleDestroy` (disconnect).

## Features
- **PostgresBridgeModule**: registers `NestPostgresProvider` (TypeORM `DataSource`).
- **Neo4jBridgeModule**: registers `NestNeo4jProvider` (`neo4j-driver`), also under the `NEST_NEO4J_PROVIDER` token.
- **RedisBridgeModule**: registers `NestRedisProvider` (`ioredis`).
- Also exported: the `NEST_POSTGRES_PROVIDER`, `NEST_NEO4J_PROVIDER` and `NEST_REDIS_PROVIDER` constants and the `IBridgeConfig` interface.

## Installation

```bash
yarn add @volontariapp/bridge-nest @volontariapp/bridge @volontariapp/errors @volontariapp/errors-nest
```

## Basic Usage

`register()` returns a dynamic module with `global: true`. When you register one, the provider instantly becomes available to any feature modules in your application without needing to specifically import it into every `module.ts`.

### 1. Register Modules in Your App

You typically import these inside your `AppModule` or `DatabaseModule`:

```typescript
import { Module } from '@nestjs/common';
import { 
  PostgresBridgeModule, 
  Neo4jBridgeModule, 
  RedisBridgeModule 
} from '@volontariapp/bridge-nest';

@Module({
  imports: [
    PostgresBridgeModule.register({
      host: 'localhost',
      port: 5432,
      username: 'user',
      password: 'pwd',
      database: 'my_db',
      synchronize: true,
    }),
    RedisBridgeModule.register({
      host: 'localhost',
      port: 6379,
      password: 'password',
    }),
    Neo4jBridgeModule.register({
      url: 'neo4j://localhost:7687',
      authToken: { principal: 'neo4j', credentials: 'password' },
    })
  ],
})
export class AppModule {}
```

### 2. Injecting the Providers

Use standard NestJS dependency injection using the provider classes directly in your service layers.

```typescript
import { Injectable } from '@nestjs/common';
import { NestPostgresProvider, NestRedisProvider, NestNeo4jProvider } from '@volontariapp/bridge-nest';

@Injectable()
export class UserService {
  constructor(
    private readonly postgres: NestPostgresProvider,
    private readonly redis: NestRedisProvider,
    private readonly neo4j: NestNeo4jProvider,
  ) {}

  async doSomething() {
    // Access native TypeORM DataSource
    const pgDriver = this.postgres.getDriver();
    await pgDriver.query('SELECT 1');

    // Access ioredis library
    const cache = this.redis.getDriver();
    await cache.set('auth_token', '12345');

    // Access neo4j driver
    const neoDriver = this.neo4j.getDriver();
    const session = neoDriver.session();
    await session.run('MATCH (n:User) RETURN n');
    await session.close();
  }
}
```

## Error Handling
A connection failure in `onModuleInit` is logged and does not stop the application: the provider stays disconnected, and `getDriver()` then throws an `InternalServerError`. A failure in `onModuleDestroy` is rethrown as `BRIDGE_DISCONNECTION_FAILED` (`InternalServerError`, code `BRIDGE_DISCONNECTION_ERROR`) from `@volontariapp/errors-nest`.
