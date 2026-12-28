# Changelog

## 1.1.0

- **SEO / discoverability**: rewrote `description` and `keywords` so they match both English
  queries ("number to words", "amount in words") and accent-free Vietnamese queries
  ("so thanh chu", "doc so thanh chu", "so tien bang chu", "doc so").
- New README: API table, options table, comparison table against `read-vietnamese-number` /
  `to-words`, FAQ, the list of Vietnamese reading rules handled, and ecosystem links.
- `index.d.ts`: added the `fourAsTu` option so the typings match the code.
- `description` now spells out ESM + CJS + TypeScript + BigInt + CLI.
- Moved the repository to an **npm workspaces monorepo**: this package lives in
  `packages/vietnamese-number-to-words`, sibling packages are `so-thanh-chu`, `vnd-in-words`,
  `vietnamese-words-to-number` and `vietnamese-date-words`.
- Added `repository` / `bugs` / `homepage` pointing at GitHub: https://github.com/caovanthanh203/vietnamese-number-to-words
- No API change and no behaviour change — a safe upgrade from 1.0.x.

## 1.0.5

- Updated the README and the publish scripts.

## 1.0.0

- First release: `toWords`, `toWordsCurrency`, ESM + CJS + types + CLI, 6 tests passing.
