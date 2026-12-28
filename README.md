# vietnamese-number-to-words

Vietnamese numbers in words — for JS/TS. No dependencies, ESM + CJS, TypeScript types, MIT.

## Packages

| Package | What it does |
| --- | --- |
| `vietnamese-number-to-words` | Base engine: integers up to 21 digits to words. Also the `docso` CLI. |
| `so-thanh-chu` | `docSo()` / `docTien()` on top of the base engine, plus the `sothanhchu` CLI. |
| `vnd-in-words` | Money for invoices: upper case, "đồng chẵn", cents, negative amounts, `formatVnd()`. No deps. |
| `vietnamese-words-to-number` | The other way around: words to number, accents optional. |
| `vietnamese-date-words` | Dates and weekdays in words. Depends on the base engine. |

Packages are versioned and published separately, so you only pull in what you need.

## Usage

```
npm i vietnamese-number-to-words
```

```js
import toWords, { toWordsCurrency } from 'vietnamese-number-to-words';

toWords(1234567);
toWords(24, { fourAsTu: true });
toWordsCurrency(1000);
```

```js
import { docSo, docTien } from 'so-thanh-chu';
import { vndInWordsUpper, formatVnd } from 'vnd-in-words';
import { wordsToNumber } from 'vietnamese-words-to-number';
import { dateToWords } from 'vietnamese-date-words';

vndInWordsUpper(2500000);
formatVnd(1234567);                      // 1.234.567
wordsToNumber('hai triệu năm trăm nghìn'); // 2500000
dateToWords('2025-03-15');
```

Options shared by the readers: `capitalize` (on by default), `unit`, `fourAsTu`.
`vnd-in-words` adds `uppercase`, `full` (the trailing "chẵn"), `subUnit`, `negativeWord`
and `round`. The `.d.ts` in each package is the reference.

CLI:

```
npx docso 1234567
npx sothanhchu 2500000 --unit
```

## Repo layout

```
packages/    the five npm packages, wired up as npm workspaces
scripts/     publish.sh (dependency order), pack-all.mjs, seo-audit.mjs
docs/        static page served by GitHub Pages
```

## Development

Node 14+. Everything runs from the repo root:

```
npm install
npm test            # node --test packages/*/test
npm run seo         # metadata/README audit per package
npm run pack:all    # npm pack into dist/, to look at the tarballs
npm run publish:dry
npm run publish:all # needs /data/secrets/npm/token.txt
```

`publish:all` publishes the base package first and skips versions that already exist
on npm. For one package: `bash scripts/publish.sh so-thanh-chu`.

Adding a package: copy the shape of an existing one (`src/core.cjs`, `src/index.mjs`,
`index.d.ts`, `test/*.test.mjs`), then add it to `ORDER` in `scripts/publish.sh`.
`seo-audit.mjs` keeps its own per-package query list — update that too.

## License

MIT
