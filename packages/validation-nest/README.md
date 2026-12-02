# @volontariapp/validation-nest

NestJS validation pipe for gRPC microservices, built to handle how Protocol Buffers data reaches the controllers.

## Why

With NestJS over gRPC, the standard `ValidationPipe` trips on three serialization details:

1. **Int64**: large integers such as timestamp `seconds` arrive as `string` to avoid losing precision in JavaScript, while DTOs expect `number`.
2. **Proto3 defaults**: a missing string arrives as `""`, so `@IsOptional()` or `@IsUUID()` fail because the field is technically present but empty.
3. **Enums**: a value can arrive as its string key (for example `"EVENT_TYPE_SOCIAL"`) while TypeScript enums and the domain expect the numeric value.

## How it works

`GrpcValidationPipe` extends the NestJS `ValidationPipe` and normalizes the payload, recursively, before validation:

- `""` becomes `undefined`, so `@IsOptional()` works.
- `seconds` and `nanos` fields given as numeric strings become numbers.
- For each property listed in `enumMaps`, a non-numeric string is replaced by the matching numeric enum value.

Defaults passed to `ValidationPipe`: `transform: true`, `whitelist: true`, `transformOptions.enableImplicitConversion: true`. Any option you pass overrides them. When validation fails, the DTO name and the error are logged with the NestJS `Logger` (context `GrpcValidation`) and the error is rethrown.

## Installation

```bash
yarn add @volontariapp/validation-nest
```

## Usage

Register the pipe globally and provide your enum maps through a factory:

```typescript
import { Module } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { GrpcValidationPipe } from '@volontariapp/validation-nest';
import { EventType, EventState } from '@volontariapp/contracts-nest';

@Module({
  providers: [
    {
      provide: APP_PIPE,
      useFactory: () =>
        new GrpcValidationPipe({
          enumMaps: {
            type: EventType,
            state: EventState,
          },
        }),
    },
  ],
})
export class AppModule {}
```

## Options

`GrpcValidationOptions` extends NestJS `ValidationPipeOptions` with:

- `enumMaps`: an object whose keys are DTO property names and whose values are the TypeScript enum objects to map against.
