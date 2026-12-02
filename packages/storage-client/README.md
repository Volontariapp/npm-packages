# @volontariapp/storage-client

NestJS gRPC client for `ms-storage`, used to confirm that uploaded files are attached to an entity
(`ConfirmFileAttachment`). Consumers: `ms-post`, `ms-event` and `ms-user`.

## Usage

Register the module, then inject `StorageClientService`:

```typescript
import { StorageClientModule } from '@volontariapp/storage-client';

@Module({
  imports: [
    StorageClientModule.register({
      url: 'ms-storage:50055',      // default: localhost:50055
      internalToken: '<token>',     // sent as x-internal-token metadata
      timeoutMs: 2000,              // default: DEFAULT_STORAGE_TIMEOUT_MS (2000)
    }),
  ],
})
export class PostModule {}
```

`StorageClientModule.registerAsync({ useFactory, useClass, useExisting, inject, imports })` accepts
a factory or a `StorageClientOptionsFactory` class instead.

`StorageClientService` methods (each accepts optional `ConfirmAttachmentOptions` to override the
internal token or the timeout for one call):

| Method | Purpose |
| :--- | :--- |
| `confirmFileAttachment(command, options?)` | Generic `ConfirmFileAttachment` call |
| `confirmPostAttachment(postId, fileIds, ...)` | Attach post media |
| `confirmEventCoverAttachment(eventId, fileId, ...)` | Attach an event cover |
| `confirmUserAvatarAttachment(userId, fileId, ...)` | Attach a user avatar |
| `confirmBadgeIconAttachment(badgeId, fileId, ...)` | Attach a badge icon |

At startup the service waits for the gRPC channel to become ready and logs a warning if it is not
ready after `STORAGE_CHANNEL_READY_DEADLINE_MS` (30 s).

## Errors

- Business errors returned by `ms-storage` are relayed with their status and code
  (`StorageRelayedError`, `relayStorageError`).
- Transport failures become `STORAGE_TIMEOUT` or `STORAGE_ATTACHMENT_FAILED`.
- `isStorageUnavailable(error)` tells an unreachable or timed out `ms-storage` apart from a business
  refusal. Consumers with an asynchronous fallback (posts, events) use it to switch to that fallback.
- `StorageUnavailableError` (HTTP 503) is for consumers without an asynchronous fallback.

## Re-exports

For convenience the package re-exports `STORAGE_SERVICE_NAME`, `EntityType`, `FileStatus`,
`ScanStatus` and the `ConfirmFileAttachment*`, `FileMetadata` and `StorageServiceClient` types from
`@volontariapp/contracts-nest`, and the `FILE_NOT_FOUND`, `STORAGE_ATTACHMENT_FAILED`,
`STORAGE_TIMEOUT` and `INVALID_FILE_ATTACHMENT` errors from `@volontariapp/errors-nest`.

## Scripts

```bash
yarn build   # compile to dist/
yarn test    # unit tests
```
