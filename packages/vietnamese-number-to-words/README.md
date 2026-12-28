# vietnamese-number-to-words

[![npm version](https://img.shields.io/npm/v/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![license](https://img.shields.io/npm/l/vietnamese-number-to-words.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)
[![node](https://img.shields.io/node/v/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![types](https://img.shields.io/badge/types-TypeScript-blue.svg)](./index.d.ts)

**Convert number to Vietnamese words.** Zero dependencies, ESM + CommonJS + TypeScript,
`BigInt` support up to 21 digits, and a CLI.

```js
1234567  ->  "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
1000000  ->  "Một triệu"
1005     ->  "Một nghìn không trăm lẻ năm"
15       ->  "Mười lăm"
21       ->  "Hai mươi mốt"
25000    ->  "Hai mươi lăm nghìn đồng"        // toWordsCurrency(25000)
```

Built for **e-invoices, contracts, receipts and accounting vouchers, VND amounts written out
in words** — following the Vietnamese reading rules: `lẻ`, `mốt`, `lăm`, `tư`, `không trăm`,
`nghìn / triệu / tỷ / nghìn tỷ`.

## Install

```bash
npm install vietnamese-number-to-words
# or run it straight away without installing:
npx vietnamese-number-to-words 1234567
```

## Usage

### ESM

```js
import toWords, { toWordsCurrency } from 'vietnamese-number-to-words';

toWords(1234567);
// "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"

toWordsCurrency(25000);          // "Hai mươi lăm nghìn đồng"
toWordsCurrency(25000, 'USD');   // "Hai mươi lăm nghìn USD"
```

### CommonJS

```js
const { toWords, toWordsCurrency } = require('vietnamese-number-to-words');
toWords(1234567);
```

### TypeScript

```ts
import toWords, { ToWordsOptions } from 'vietnamese-number-to-words';

const opts: ToWordsOptions = { unit: 'tấn', fourAsTu: true };
toWords(24, opts); // "Hai mươi tư tấn"
```

### CLI

```bash
npx vietnamese-number-to-words 1234567
# Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy

npx docso 25000 --unit          # append the unit "đồng"
# Hai mươi lăm nghìn đồng

echo -e "15\n1005\n2000000" | npx docso
# Mười lăm
# Một nghìn không trăm lẻ năm
# Hai triệu
```

## API

| Function | Description | Example |
| --- | --- | --- |
| `toWords(input, options?)` | Read an integer as words | `toWords(1005)` → `"Một nghìn không trăm lẻ năm"` |
| `toWordsCurrency(input, unit?)` | Read an amount, unit defaults to `"đồng"` | `toWordsCurrency(25000)` → `"Hai mươi lăm nghìn đồng"` |
| `default export` | It is `toWords` itself | `import docSo from 'vietnamese-number-to-words'` |

### `input` argument

| Type | Note |
| --- | --- |
| `number` | up to `Number.MAX_SAFE_INTEGER` (15–16 digits) |
| `bigint` | exact up to **21 digits** |
| `string` | `"1234567"`, `"1.234.567"`, `"-5000"` |

### `ToWordsOptions`

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `capitalize` (alias `upperFirst`) | `boolean` | `true` | Upper-case the first letter |
| `unit` | `string` | – | Append a unit: `"đồng"`, `"người"`, `"tấn"` |
| `fourAsTu` | `boolean` | `false` | `24` → `"hai mươi tư"` |

No other dependencies. Small bundle, `sideEffects: false`, works in the browser (through a
bundler), Node, Deno, Bun and Cloudflare Workers.

## Vietnamese reading rules handled

- `lẻ / linh`: `1005` → *Một nghìn không trăm lẻ năm*
- `mốt`: `21` → *Hai mươi mốt* — `lăm`: `15` → *Mười lăm*, `25` → *Hai mươi lăm*
- `tư` (optional): `24` → *Hai mươi tư*
- `không trăm` when the lower scale has fewer than 3 digits: `1005000` → *Một triệu không trăm lẻ năm nghìn*
- Large scales: `nghìn` (10³), `triệu` (10⁶), `tỷ` (10⁹), `nghìn tỷ` (10¹²), `triệu tỷ` (10¹⁵), `tỷ tỷ` (10¹⁸)
- Negative numbers: `-5000` → *Âm năm nghìn*

## Comparison with other packages

| | **vietnamese-number-to-words** | read-vietnamese-number | to-words (multi-language) |
| --- | --- | --- | --- |
| Install | zero dependency | needs bundler/TS | pulls in many dependencies |
| ESM + CJS + `.d.ts` | ✅ | ESM | ✅ |
| `BigInt` up to 21 digits | ✅ | limited | ✅ |
| `nghìn tỷ` / `triệu tỷ` scales | ✅ | ❌ | ❌ |
| CLI `npx docso` | ✅ | ❌ | ❌ |
| Vietnamese `mốt / lăm / lẻ / tư` | ✅ | ✅ | partial |
| Size | ~6 KB | ~10 KB | much larger |

## FAQ

**How do I write a VND amount out in words?**
`toWordsCurrency(25000)` → *Hai mươi lăm nghìn đồng*. If you need an UPPER-CASE
"amount in words" line with "chẵn" for invoices, use
[`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words).

**Short, accent-free API (`docSo`, `docTien`)?**
Use the alias package [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu):
`docSo(1234567)`, `docTien(25000)`.

**I need the opposite direction: words to number ("Một triệu..." → 1234567)?**
Use [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number).

**How about dates in words ("Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm")?**
Use [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words).

**Does it run in the browser / React Native?**
Yes — plain JavaScript, no Node APIs. For React Native/Metro use the CJS build:
`require('vietnamese-number-to-words')`.

**Largest number supported?** 21 digits (up to `tỷ tỷ`) with `BigInt` or a numeric string.

## Ecosystem

| Package | Description |
| --- | --- |
| `vietnamese-number-to-words` | **this package** — number → words |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | Short Vietnamese API `docSo()` / `docTien()` + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | Amounts for invoices/contracts: UPPER CASE, "đồng chẵn", cents, negatives, `formatVnd()` |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | Words → number (reverse parser) |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | Dates in words + weekday names |

- Source (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vietnamese-number-to-words) — report bugs or ideas in [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
