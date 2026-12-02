# @volontariapp/storage-pipeline

File storage and processing pipeline for Volontariapp.

This package holds the processing and hardening chain for uploaded media. It is shared by
`ms-storage` (synchronous processing) and `worker-storage` (asynchronous processing). Entity types,
validation policies and object keys come from `@volontariapp/domain-storage`.

## Features

1. **Quarantine and public S3 client (`S3StorageClient`)**:
   - Head, read (buffer or stream), write and delete objects in the private quarantine bucket.
   - Publish to the public bucket, copy objects, check public object existence.
   - Batch deletion of quarantine and public objects.

2. **Signed upload POST policies (`PresignedPostSigner`)**:
   - Signed with `publicEndpoint` (reachable from the mobile and web clients).
   - Key locked to `quarantine/<fileId>`.
   - Exact `Content-Type` match and size range `[1, maxSizeBytes]`.

3. **Magic bytes validation (`validateMagicBytes`, `detectMimeType`, `isSvgOrScript`)**:
   - Checks the real header bytes for JPEG (`FF D8 FF`), PNG (`89 50 4E 47 0D 0A 1A 0A`),
     WebP (`RIFF...WEBP`), and HEIC/HEIF (`ftyp`).
   - Rejects SVG, XML, HTML and script content (polyglots) immediately.

4. **ClamAV client (`ClamdClient`)**:
   - Direct TCP connection to the `clamd` daemon with the `zINSTREAM\0` protocol.
   - In-memory chunked streaming, no disk writes (`scanBuffer`, `scanStream`, `ping`).
   - Strict distinction between an infection (`MALWARE` rejection) and an infrastructure failure
     (`ScannerTechnicalError`).

5. **Image decoder and re-encoder (`ImageTransformer`)**:
   - Uses `sharp` to sanitize and normalize images.
   - Protection against decompression bombs (`limitInputPixels`, default 25,000,000 pixels).
   - EXIF auto-orientation before metadata removal.
   - Removes all metadata (EXIF, GPS coordinates, XMP).
   - Resizes and converts to the target format (`webp` or `png`) according to the entity output policy.

6. **Full orchestrator (`StoragePipelineService`)**:
   - `generateUploadPost(params)` signs the upload POST.
   - `processFile(params)` runs, in order: quarantine head and size check, download, magic bytes,
     antivirus scan, image transformation, publication to the public bucket, quarantine cleanup.
   - A `ScannerTechnicalError` is propagated without deleting the quarantine object, so the caller
     can switch to asynchronous processing or answer 503.

## Installation

```bash
yarn add @volontariapp/storage-pipeline
```

## Usage

```typescript
import { StoragePipelineService } from '@volontariapp/storage-pipeline';
import { EntityType } from '@volontariapp/domain-storage';

const pipeline = new StoragePipelineService({
  s3: {
    endpoint: 'http://minio:9000',
    publicEndpoint: 'http://localhost:9000',
    region: 'eu-west-3',
    accessKeyId: process.env.S3_ACCESS_KEY,
    secretAccessKey: process.env.S3_SECRET_KEY,
    privateBucket: 'volontariapp-private',
    publicBucket: 'volontariapp-public',
    publicBaseUrl: 'http://localhost:9000/volontariapp-public',
  },
  scanner: {
    host: 'clamd',
    port: 3310,
    timeoutMs: 5000,
  },
});

// 1. Sign the upload POST
const presigned = await pipeline.generateUploadPost({
  fileId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  declaredMimeType: 'image/jpeg',
  maxSizeBytes: 10 * 1024 * 1024,
});

// 2. Process the file once it is uploaded
const result = await pipeline.processFile({
  fileId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  entityType: EntityType.POST,
  declaredMimeType: 'image/jpeg',
  declaredSize: 450210,
});

if (result.status === 'CLEAN') {
  console.log(`File published: ${result.publicUrl}`);
} else {
  console.warn(`File rejected: ${result.rejectionReason}`);
}
```

An optional `transformer` key (`maxInputPixels`, `webpQuality`, `pngCompressionLevel`) tunes the
`ImageTransformer`.

## Scripts

```bash
yarn build             # compile to dist/
yarn test              # unit tests
yarn test:unit         # same as yarn test
yarn test:integration  # integration tests
```
