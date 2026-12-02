# @volontariapp/config

Typed configuration loading and validation for every Volontariapp service and runner. The process
fails fast at startup when the configuration is invalid.

## How `loadConfig` works

`loadConfig(dirPath, Schema)` reads JSON files from `dirPath` and deep merges them, later sources
winning:

1. `{ nodeEnv }` from `NODE_ENV` (default `development`, lowercased)
2. `default.config.json`
3. `<nodeEnv>.config.json` (for example `production.config.json`)
4. `custom-env-vars.json`: same shape as the config, each leaf is the name of an environment
   variable whose value is injected (unset variables are skipped)

The result is converted with `class-transformer` (implicit conversion) and validated with
`class-validator`. Any validation error throws `Invalid config: ...`. Missing files are treated as
empty. An environment variable is only read if `custom-env-vars.json` maps it.

```mermaid
graph TD
    D[default.config.json] --> M[deep merge]
    E[NODE_ENV.config.json] --> M
    C[custom-env-vars.json + process.env] --> M
    M --> V[class-validator]
    V -->|errors| F[throw, startup fails]
    V -->|ok| O[typed config instance]
```

## Exports

- `loadConfig(dirPath, schema)`
- Base classes: `BaseConfig` (`nodeEnv`, `port`, `logger`), `BackendConfig`, `FrontendConfig`,
  `LoggerConfig`, `MSURLsConfig`
- Databases: `BaseDbConfig`, `DBConfig`, `PostgresConfig`, `Neo4jConfig`, `RedisConfig`, and the
  interfaces `IPostgresConfig`, `INeo4jConfig`, `IRedisConfig`
- Auth: `MsAuthConfig`, `AuthGeneratorConfig`, `GatewayAuthConfig`
- Outbox runners: `OutboxRunnerConfig`, `OutboxPurgeConfig`, `OutboxReapConfig`
- Enums: `NodeEnv`, `LoggerFormat`
- Logger: `configureLogger`, `parseLogLevel`, `LOG_LEVELS`, `FALLBACK_LOG_LEVEL`

## Usage

```typescript
// config/app-config.ts
import { Type } from 'class-transformer';
import { IsDefined, ValidateNested } from 'class-validator';
import { BaseConfig, PostgresConfig } from '@volontariapp/config';

export class AppConfig extends BaseConfig {
  @ValidateNested()
  @Type(() => PostgresConfig)
  @IsDefined()
  postgres!: PostgresConfig;
}
```

```json
// config/custom-env-vars.json
{ "postgres": { "password": "POSTGRES_PASSWORD" } }
```

```typescript
// main.ts
import { loadConfig } from '@volontariapp/config';
import { AppConfig } from './config/app-config.js';

const config = loadConfig(`${process.cwd()}/config`, AppConfig);
```
