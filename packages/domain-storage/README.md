# @volontariapp/domain-storage

Domain package for **file storage** (uploads, antivirus scan, attachment to an entity, cleanup). It
holds the enums, value objects, validation policies, object key and URL helpers, exceptions, and the
TypeORM models and Postgres repository of the `ms-storage` database.

Consumers: `ms-storage`, `worker-storage`, `post-processor-storage`, `@volontariapp/storage-pipeline`,
and `api-gateway` (sub-paths only, see below).

## Entry points

| Import path | Content | Loads TypeORM |
| :--- | :--- | :--- |
| `@volontariapp/domain-storage` | everything below | yes |
| `@volontariapp/domain-storage/enums` | enums only | no |
| `@volontariapp/domain-storage/helpers` | object key and public URL helpers | no |
| `@volontariapp/domain-storage/models` | TypeORM models; importing it calls `registerStorageMappings()` | yes |
| `@volontariapp/domain-storage/repositories` | `PostgresFileRepository`, outbox builders, repository types | yes |

A process that has no TypeORM (such as `api-gateway`) must import from `./enums` and `./helpers`
only, for example:

```typescript
import { EntityType } from '@volontariapp/domain-storage/enums';
import { buildPublicFileUrl } from '@volontariapp/domain-storage/helpers';
```

## What it exports

| Area | Exports |
| :--- | :--- |
| Enums | `FileStatus` (`PENDING`, `RESERVED`, `ATTACHED`, `ORPHANED`, `DELETED`), `EntityType` (`POST`, `USER_AVATAR`, `BADGE_ICON`, `EVENT_COVER`), `ScanStatus`, `ValidationMode`, `RejectionReason`, `AttachmentRefusalReason`, `FileAttachmentOutcome` |
| Value objects | `FileId`, `MimeType`, `AllowedMimeType`, allowed MIME type lists (`GLOBAL_ALLOWED_MIME_TYPES`, `ALLOWED_MIME_TYPES_BY_ENTITY`...) |
| Policies | `getValidationPolicy`, `VALIDATION_POLICY_BY_ENTITY`, `resolveValidationMode`, `classifyFileForAttachment`, `classifyFileForConfirmation` |
| Helpers | `buildQuarantineObjectKey`, `buildPublicObjectKey`, `buildPublicFileUrl`, `QUARANTINE_KEY_PREFIX` |
| Entities and models | `FileEntity`, `ReleasedEntityEntity`, `FileModel`, `ReleasedEntityModel`, `registerStorageMappings` |
| Repository | `IFileRepository`, `PostgresFileRepository` |
| Outbox builders | `buildScanFileJob`, `buildCleanupFilesJob`, `buildFileScannedEvent`, `buildFileRejectedEvent`, `buildAttachmentRejectedEvent`, `FILE_OUTBOX_EMITTER` |
| Exceptions | `FileNotFoundException`, `TooManyFilesException`, `FileSizeNotAllowedException`, `InvalidEntityTypeException`, `InvalidFileExtensionException`, `FileAttachmentRefusedException` |

See `docs/stockage-fichiers/` in the `docs` repository for the full storage flow.

## Scripts

```bash
yarn build             # compile to dist/
yarn test              # unit tests
yarn test:integration  # integration tests against a real PostgreSQL
yarn migration:run     # run the test migrations (src/test/data-source.ts)
```
