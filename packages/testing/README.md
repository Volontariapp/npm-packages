# @volontariapp/testing

Jest test utilities for the Volontariapp monorepo and services.

## Installation

```bash
yarn add -D @volontariapp/testing
```

## Mocks

### `createMock<T>()`

Proxy-based mock for any interface or class: every property accessed becomes a `jest.fn()`. Returns `jest.Mocked<T>`.

```typescript
import { createMock } from '@volontariapp/testing';

interface MyService {
  doSomething: (id: string) => Promise<void>;
}

const mock = createMock<MyService>();
mock.doSomething.mockResolvedValue(undefined);
```

### `createMockLogger<T>()`

Mocked logger. Pass the logger class as the type parameter for full type compatibility.

```typescript
import { createMockLogger } from '@volontariapp/testing';
import { Logger } from '@volontariapp/logger';

const logger = createMockLogger<Logger>();
logger.info('Test');
expect(logger.info).toHaveBeenCalledWith('Test');
```

### `createMockEventEmitter()`

Mocked EventEmitter.

### `createMockRequest(overrides?)` and `createMockResponse()`

HTTP request and response doubles. The request defaults to empty `params`, `query`, `body`, `headers` and a `null` user. The response methods (`status`, `json`, `send`, `setHeader`, `end`) are chainable `jest.fn()`.

```typescript
import { createMockRequest, createMockResponse } from '@volontariapp/testing';

const req = createMockRequest({ body: { name: 'Test' } });
const res = createMockResponse();

myController.handle(req, res);
expect(res.status).toHaveBeenCalledWith(200);
```

## Helpers

### Time

- `sleep(ms: number)`: pauses execution.
- `waitFor(predicate: () => boolean | Promise<boolean>, timeout = 5000, interval = 100)`: waits until the predicate returns true.

### Random

- `randomUuid()`: random UUID v4.
- `randomString(length = 10, alphabet?)`: random string (alphanumeric by default).
- `randomInt(min: number, max: number)`: random integer.
- `randomEmail(domain = 'example.com')`: random e-mail address.
