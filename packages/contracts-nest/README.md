# @volontariapp/contracts-nest

NestJS-specific integration for Volontariapp gRPC contracts.

## Purpose

This package provides the integration layer for NestJS microservices. It contains:
- **gRPC Helpers**: `getGrpcOptions`, the `GRPC_MICROSERVICES` and `GRPC_SERVICES` enums, `GRPC_CHANNEL_OPTIONS`, and per-domain method enums such as `USER_QUERY_METHODS` and `USER_COMMAND_METHODS`.
- **Service Controllers**: Generated decorators like `UserServiceControllerMethods`.
- **Service Clients**: Interfaces for gRPC clients using RxJS.
- **Date mapping**: `GrpcDateMapper` and the generated `google.protobuf.Timestamp` type.
- **Proto Files**: the `.proto` files are published in the `proto/` directory and loaded by `getGrpcOptions`.

## Compatibility

This package depends on `@nestjs/microservices` and `rxjs`. It is **not** compatible with front-end environments (React/React Native). For front-end usage, use `@volontariapp/contracts`.

## Usage

### Microservice Setup
```typescript
import { NestFactory } from '@nestjs/core';
import { GRPC_MICROSERVICES, getGrpcOptions } from '@volontariapp/contracts-nest';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(
    AppModule,
    getGrpcOptions(GRPC_MICROSERVICES.USER, '0.0.0.0:3000'),
  );
  await app.listen();
}
```

### gRPC Service Controller
```typescript
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { USER_SERVICE_NAME, USER_QUERY_METHODS, type GetUserQuery } from '@volontariapp/contracts-nest';

@Controller()
export class UserQueryController {
  @GrpcMethod(USER_SERVICE_NAME, USER_QUERY_METHODS.GET_USER)
  async getUser(query: GetUserQuery) {
    // ...
  }
}
```

## Maintenance

The source code in `src/` is generated from `proto-registry`. Do **not** edit files inside `src/` manually, except for `grpc.helpers.ts`.
