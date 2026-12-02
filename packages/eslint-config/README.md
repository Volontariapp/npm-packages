# @volontariapp/eslint-config

Shared ESLint flat config for Volontariapp TypeScript packages and services.

## What it enables

- `@eslint/js` recommended rules and `typescript-eslint` `strictTypeChecked`, with type information from `projectService`.
- `@typescript-eslint/no-explicit-any`, `consistent-type-imports`, `no-floating-promises`, `no-misused-promises`, `no-unnecessary-condition`, `prefer-nullish-coalescing`, `prefer-optional-chain` as errors; unused variables are errors unless prefixed with `_`.
- `import/extensions` (`ignorePackages`): relative imports must carry their extension (`./file.js`).
- Ignores `dist/`, `node_modules/`, `scripts/` and plain JavaScript files.

Peer dependencies: `eslint >= 9`, `typescript >= 5`.

## Usage

`eslint.config.mjs`:

```js
import config from "@volontariapp/eslint-config";

export default config;
```
