# so-thanh-chu

[![npm version](https://img.shields.io/npm/v/so-thanh-chu.svg)](https://www.npmjs.com/package/so-thanh-chu)
[![npm downloads](https://img.shields.io/npm/dm/so-thanh-chu.svg)](https://www.npmjs.com/package/so-thanh-chu)
[![license](https://img.shields.io/npm/l/so-thanh-chu.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Vietnamese number to words** with a short, accent-free API:
`docSo(1234567)` → `"Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"`

This package is the Vietnamese-named alias layer of
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words)
— same author, same engine, zero dependencies.

## Install

```bash
npm i so-thanh-chu
npx sothanhchu 1234567          # CLI
```

## Usage

```js
import docSo, { docTien } from 'so-thanh-chu';

docSo(1234567);      // "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
docSo('1.234.567');  // "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
docTien(25000);      // "Hai mươi lăm nghìn đồng"
docTien(25000, 'USD');
```

CommonJS:

```js
const { docSo, docTien } = require('so-thanh-chu');
```

CLI:

```bash
npx sothanhchu 1234567 25000     # one number per line
npx sothanhchu 25000 --unit      # append "đồng"
echo 1005 | npx sothanhchu       # read from stdin
```

## API

| Function | Description | Example |
| --- | --- | --- |
| `docSo(input, options?)` | Read a number as words | `docSo(21)` → `"Hai mươi mốt"` |
| `docTien(input, unit?)` | Read an amount, unit defaults to `"đồng"` | `docTien(1000)` → `"Một nghìn đồng"` |
| `toWords` / `toWordsCurrency` | Compatible aliases | |

`options`: `{ capitalize?: boolean, unit?: string, fourAsTu?: boolean }` —
see the details in [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).

## FAQ

**How is it different from `vietnamese-number-to-words`?**
Same engine, only the function names differ (`docSo`, `docTien`) plus the `sothanhchu` CLI.
If you prefer the English API (`toWords`), use the base package.

**VND amounts?** `docTien(25000)` → `"Hai mươi lăm nghìn đồng"`.

**Terminal usage?** `npx sothanhchu 1234567`, or `echo 1005 | npx sothanhchu`,
or `npx sothanhchu 25000 -u` to append `"đồng"`.

## Ecosystem

| Package | What it does |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | number → words (the base engine) |
| `so-thanh-chu` | **this package** — Vietnamese alias + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | invoice amounts: UPPER CASE, "đồng chẵn", cents, negatives |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | words → number |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | dates in words |

- Source (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/so-thanh-chu) — report bugs or ideas in [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
