# @volontariapp/auth

JWT signing and verification plus the NestJS guards, decorators and interceptor that protect the
api-gateway (user tokens) and the gRPC microservices (internal token).

This package is coupled to NestJS: `@nestjs/common`, `@nestjs/core`, `@nestjs/microservices` and
`@grpc/grpc-js` are peer dependencies. Tokens are RS256 JWTs signed and verified with `jose`.

## Token flow

```mermaid
sequenceDiagram
    participant Client
    participant Gateway as api-gateway
    participant MS as ms-* (gRPC)

    Client->>Gateway: Authorization: Bearer <access token>
    Gateway->>Gateway: AccessTokenGuard (JwtService.verifyAccessToken)
    Gateway->>Gateway: RolesGuard (@Roles)
    Gateway->>MS: gRPC call, metadata x-internal-token (JwtService.signInternal)
    MS->>MS: GrpcInternalGuard (JwtService.verifyInternal)
    alt token missing or invalid
        MS-->>Gateway: UNAUTHENTICATED
    else valid
        MS-->>Gateway: response
    end
```

## Exports

| Export | Role |
| :--- | :--- |
| `AuthModule.register` / `registerGateway` / `registerMicroservice` | Global dynamic module. `registerMicroservice` only provides `JwtService`, `GrpcMetadataHelper` and `GrpcInternalGuard` |
| `JwtService` | `signInternal` / `verifyInternal`, `signAccessToken` / `verifyAccessToken`, `signRefreshToken` / `verifyRefreshToken` |
| `GrpcMetadataHelper` | `createInternalMetadata(user)`: gRPC `Metadata` carrying the internal token |
| `AccessTokenGuard`, `RefreshTokenGuard`, `RolesGuard` | HTTP guards (honour `@Public()` and `@Roles()`) |
| `AccessTokenMiddleware`, `RefreshTokenMiddleware` | HTTP middlewares |
| `GrpcInternalGuard`, `GrpcInternalInterceptor` | gRPC side: read the `x-internal-token` metadata |
| `@CurrentUser()`, `@Roles()`, `@Public()`, `@UseRefreshToken()`, `@InternalToken()` | Decorators |
| `AuthConfig`, `AuthUser` | Types |
| `AUTH_OPTIONS`, `INTERNAL_TOKEN_METADATA_KEY`, `IS_PUBLIC_KEY`, `IS_REFRESH_TOKEN_KEY`, `ROLES_KEY` | Constants |

## Configuration (`AuthConfig`)

Key paths point to PEM files: `internalPrivateKeyPath`, `internalPublicKeyPath`,
`accessTokenPrivateKeyPath`, `accessTokenPublicKeyPath`, `refreshTokenPrivateKeyPath`,
`refreshTokenPublicKeyPath`. Lifetimes: `internalExpiresIn`, `accessTokenExpiresIn`,
`refreshTokenExpiresIn`. Caches: `internalTokenReuseSeconds` (default 30),
`verifiedTokenCacheSeconds` (default 30, failures are never cached), `tokenCacheMaxEntries`
(default 2000). A service only needs the keys it uses (a microservice only verifies internal tokens).

## Usage

```typescript
import { Module } from '@nestjs/common';
import { AuthModule } from '@volontariapp/auth';

@Module({
  imports: [
    AuthModule.registerMicroservice({
      internalPublicKeyPath: '/etc/keys/internal.pub.pem',
    }),
  ],
})
export class AppModule {}
```

```typescript
import { Controller, UseGuards } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { GrpcInternalGuard } from '@volontariapp/auth';

@Controller()
@UseGuards(GrpcInternalGuard)
export class UserQueryController {
  @GrpcMethod('UserService', 'GetUser')
  getUser() {
    // ...
  }
}
```
