# @volontariapp/errors-nest

NestJS layer on top of [`@volontariapp/errors`](../errors): a global exception filter for HTTP and gRPC, Swagger error decorators, and the named error factories of every domain.

## Exports

- **`GlobalExceptionFilter`**: catches every exception. For HTTP it answers `{ statusCode, code, message, details, timestamp, path }` (`ErrorResponseDto`). For gRPC it throws an `RpcException` whose code is the error's `grpcCode` and whose message is the JSON error body. A gRPC error received from another service is parsed back from that JSON, so a `BaseApiError` thrown in a microservice keeps its HTTP status at the api-gateway. Errors with status 500 or more are logged with their stack.
- **Swagger**: `ErrorResponseDto`, `ApiErrorResponse({ status, description?, example?, type? })`, one decorator per status (`ApiNotFoundResponse`, `ApiBadRequestResponse`, `ApiUnauthorizedResponse`, `ApiForbiddenResponse`, `ApiInternalServerErrorResponse`, `ApiConflictResponse`, `ApiUnprocessableEntityResponse`, `ApiTooManyRequestsResponse`), and `CustomApiError(factory, options?)` which documents the status, code and message of a named error.
- **Named errors** (`src/errors/`): factories that return a typed error, grouped by domain (`auth`, `bridge`, `common`, `database`, `event`, `health-check`, `post`, `social`, `storage`, `user`). Examples: `USER_NOT_FOUND(value, by?)`, `USER_ALREADY_EXISTS(email)`, `BADGE_NOT_FOUND(value, by?)`, and `FALLBACK_ACTIVATED(jobType, originalError)`, a `PartialContentError` (HTTP 206, code `FALLBACK_ACTIVATED`) returned when an operation was queued as a background job.

## Usage

```typescript
import { GlobalExceptionFilter, CustomApiError, USER_NOT_FOUND } from '@volontariapp/errors-nest';

app.useGlobalFilters(new GlobalExceptionFilter());

@Get(':id')
@CustomApiError(() => USER_NOT_FOUND('id'))
async getUser(@Param('id') id: string) {
  const user = await this.users.findById(id);
  if (!user) throw USER_NOT_FOUND(id);
  return user;
}
```
