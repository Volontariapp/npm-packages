# @volontariapp/shared

Enums, types, constants and pure calculators shared by the backend and the React Native app ([nativapp](https://github.com/Volontariapp/nativapp)). It has no runtime dependency, so it loads on both sides.

## Exports

| Area | Exports |
| :--- | :--- |
| Enums | `UserRoles` (`ORGANIZATION`, `VOLUNTEER`, `ADMIN`), `TagsNames`, `ServiceType`, `SagaStatus`, Redis stream names (`UserStream`, `EventStream`, `PostStream`, `SocialStream`, `StorageStream`, `RankingStream`, `WebsocketStream`, merged in `Streams`) |
| Types | `JwtPayload` (`id`, `role`), `EventLocation` |
| Constants | `DELETED_USER_ID` (placeholder author of content left by deleted accounts) |
| Event scoring | `computeEventScoring`, `computeDurationAlpha`, `SCORING_FORMULA_VERSION`, `DURATION_ALPHA_TIERS`, related constants and interfaces |
| Badges | `BADGE_CATALOG`, `getBadgeRule`, `getBadgePoints`, `computeBadgeProgress`, `BADGE_METRICS`, `BADGE_POINTS_VERSION` |

## Usage

```tsx
import { UserRoles, type JwtPayload } from '@volontariapp/shared';

const isOrganization = (user: JwtPayload) => user.role === UserRoles.ORGANIZATION;
```

## Scripts

```bash
yarn build   # tsc
yarn test    # node --test on the compiled scoring and badge specs (build first)
```
