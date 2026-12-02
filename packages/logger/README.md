# @volontariapp/logger

Cross-platform logger for Node.js, NestJS and React Native. It writes structured JSON or colored text, masks personal data by default, and adds the active OpenTelemetry trace ids to JSON logs.

## Installation

```bash
yarn add @volontariapp/logger
```

## Configuration

```typescript
interface LoggerConfig {
  context?: string;               // default 'App'
  format?: 'json' | 'text';       // default 'text'
  minLevel?: 'debug' | 'info' | 'warn' | 'error' | 'fatal'; // default 'debug'
  masking?: MaskingConfig | false; // enabled by default, false disables it
}
```

`Logger.setDefaultConfig(partial)` sets process-wide defaults. Instances created before that call (module constants, library class fields) still follow the default `minLevel`, which is read at each call. `getDefaultConfig()` and `resetDefaultConfig()` are also available.

## Usage

### Node.js

```typescript
import { Logger } from '@volontariapp/logger';

const logger = new Logger({
  context: 'WorkerService',
  format: process.env.NODE_ENV === 'production' ? 'json' : 'text',
  minLevel: 'info',
});

logger.info('Worker initialized.');
logger.error('Data sync failed.', new Error('Connection timeout'));
logger.info('User login', { userId: 'a1b2' });
```

Metadata: a single object is merged into the log line; a single `Error` becomes `error` and `stack`; several values go under `params`. A trailing string argument overrides the context for that line (NestJS convention).

### NestJS

The logger implements the methods NestJS expects from a `LoggerService` (`log`, `error`, `warn`, `debug`, `verbose`).

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@volontariapp/logger';

async function bootstrap() {
  const appLogger = new Logger({ format: 'json', context: 'NestApplication' });

  const app = await NestFactory.create(AppModule, {
    logger: appLogger,
  });

  await app.listen(3000);
}
bootstrap();
```

### React Native

Text output is easier to read in the Metro console.

```typescript
import { Logger } from '@volontariapp/logger';

export const logger = new Logger({
  context: 'MobileApp',
  format: 'text',
  minLevel: 'debug',
});
```

## Features

- **JSON and text output**: JSON lines carry `timestamp`, `level`, `status`, `context`, `message` and the metadata.
- **Levels**: `debug`, `info`, `warn`, `error`, `fatal` (`verbose` maps to `debug`, `log` to `info`).
- **Masking** (`Masker`, `MaskingConfig`): metadata keys containing a sensitive fragment (`DEFAULT_SENSITIVE_KEYS`: `password`, `token`, `authorization`, `email`, `phone`, `iban`...; case-insensitive, ignoring `-` and `_`) and values matching `DEFAULT_SENSITIVE_PATTERNS` (e-mail addresses, JWTs, `Bearer` tokens) are replaced by `[REDACTED]`. `keys`, `patterns` and `replacement` extend or change the defaults.
- **Trace correlation** (`getTraceFields`): when an OpenTelemetry span is active, JSON logs get `trace_id`, `dd.trace_id` and `dd.span_id` (Datadog decimal format).
- **Audit trail**: `logger.audit({ actor, action, target: { type, id }, result })` writes one `info` line tagged `audit: true`, even when `minLevel` would filter `info`. `action` is restricted to `AUDIT_ACTIONS` (`user.admin_deleted`, `user.admin_updated`, `badge.created`, `badge.updated`, `badge.deleted`); `result` is `success`, `failure` or `denied`. Use ids, never e-mails or names.
