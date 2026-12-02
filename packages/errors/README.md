# @volontariapp/errors

Typed error classes shared by every backend package and service. Each API error carries both an HTTP status and a gRPC status, so the same error can cross a gRPC boundary and come out of the api-gateway with the right HTTP code.

## Hierarchy

```mermaid
classDiagram
    Error <|-- BaseError
    BaseError <|-- BaseApiError
    BaseError <|-- InvalidOutboxSizeError
    BaseApiError <|-- BadRequestError
    BaseApiError <|-- NotFoundError
    BaseApiError <|-- ConflictError
    BaseApiError <|-- InternalServerError
    BaseApiError <|-- PartialContentError

    class BaseError {
        <<abstract>>
        +message: string
        +code: string
        +details?: Record~string, unknown~
    }
    class BaseApiError {
        <<abstract>>
        +statusCode: number
        +grpcCode: GrpcStatus
    }
```

## Exports

| Export | Purpose |
| :--- | :--- |
| `BaseError` | Abstract root: `message`, `code`, optional `details`. |
| `BaseApiError` | Abstract API error: adds `statusCode` (HTTP) and `grpcCode` (`GrpcStatus`). |
| `isBaseError`, `isBaseApiError` | Type guards based on marker fields, safe across package copies. |
| `GrpcStatus` | gRPC status code enum. |
| `isInfrastructureError(error)` | `true` when the error (or a wrapped `cause` / `driverError`, up to 5 levels) comes from the infrastructure: Node network codes (`ECONNREFUSED`, `ETIMEDOUT`...), Postgres connection or shutdown SQLSTATEs, ioredis and pg connection messages. Used to decide whether a retry can succeed. |
| `isDatabaseDriverError`, `DatabaseDriverError` | Guard for driver errors that carry a string `code`. |
| `InvalidOutboxSizeError` | `BaseError` raised by the outbox. |

One class per HTTP status, each with a default message and code:

| Class | HTTP | gRPC |
| :--- | :--- | :--- |
| `BadRequestError` | 400 | `INVALID_ARGUMENT` |
| `UnauthorizedError` | 401 | `UNAUTHENTICATED` |
| `ForbiddenError` | 403 | `PERMISSION_DENIED` |
| `NotFoundError` | 404 | `NOT_FOUND` |
| `ConflictError` | 409 | `ALREADY_EXISTS` |
| `UnprocessableEntityError` | 422 | `INVALID_ARGUMENT` |
| `TooManyRequestsError` | 429 | `RESOURCE_EXHAUSTED` |
| `InternalServerError` | 500 | `INTERNAL` |
| `DatabaseHealthError` | 503 | `UNAVAILABLE` |
| `PartialContentError` | 206 | `UNKNOWN` |

## Usage

```typescript
import { NotFoundError, isInfrastructureError } from '@volontariapp/errors';

export class EventService {
  async getById(id: string) {
    const event = await this.repository.findById(id);
    if (!event) {
      // constructor(message, code, details?)
      throw new NotFoundError(`Event ${id} not found`, 'EVENT_NOT_FOUND', { id });
    }
    return event;
  }
}

try {
  await work();
} catch (error) {
  if (isInfrastructureError(error)) {
    // database or Redis unreachable: retrying later can succeed
  }
  throw error;
}
```

Named error factories for each domain (`USER_NOT_FOUND`, `FALLBACK_ACTIVATED`...) live in [`@volontariapp/errors-nest`](../errors-nest).
