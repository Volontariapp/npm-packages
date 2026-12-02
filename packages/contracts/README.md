# @volontariapp/contracts

Central repository for all TypeScript interfaces, commands, and queries shared across the Volontariapp ecosystem.

## Purpose

This package is **isomorphic** and **front-end compatible**. It contains pure TypeScript definitions generated from the gRPC `.proto` files, making it suitable for:
- **Web Applications** (React/Next.js)
- **Mobile Applications** (React Native/Expo)
- **Shared Logic** (Pure Node.js)
- **Microservices** (DTOs and Interfaces)

## Features

- **No NestJS**: runtime dependencies are only `protobufjs` and `@volontariapp/logger`.
- **Auto-generated**: regenerated from `proto-registry` by its CI, which opens a PR in this repository.

## Usage

```typescript
import type { SignUpCommand } from '@volontariapp/contracts';

const signUp: SignUpCommand = {
  email: 'user@example.com',
  password: '...',
  pseudo: 'john',
};
```

## Maintenance

The source code in `src/` is generated from `proto-registry`. Do **not** edit it manually, except `src/gateway/`, which is written by hand (the `*Request` and `*WebResponse` types shared by api-gateway and nativapp). Every generated module must be exported from `src/index.ts`.
