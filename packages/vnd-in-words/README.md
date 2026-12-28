# vnd-in-words

[![npm version](https://img.shields.io/npm/v/vnd-in-words.svg)](https://www.npmjs.com/package/vnd-in-words)
[![npm downloads](https://img.shields.io/npm/dm/vnd-in-words.svg)](https://www.npmjs.com/package/vnd-in-words)
[![license](https://img.shields.io/npm/l/vnd-in-words.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Write VND amounts out in words for invoices, contracts and receipts.**

```js
vndInWords(2000000, { full: true })        // "Hai triệu đồng chẵn"
vndInWordsUpper(2500000)                   // "HAI TRIỆU NĂM TRĂM NGHÌN ĐỒNG CHẴN" — the amount-in-words line
vndInWords(1234.56)                        // "Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu"
vndInWords(-5000, { negativeWord: 'Nợ' })  // "Nợ năm nghìn đồng"
formatVnd(1234567, { symbol: true })       // "1.234.567 ₫"
```

Zero dependencies (the number engine is inlined in this package), ESM + CJS + TypeScript.

## Install

```bash
npm i vnd-in-words
```

## Usage

```js
import vndInWords, { vndInWordsUpper, amountInWords, formatVnd } from 'vnd-in-words';

// The "amount in words" line on a VAT invoice / contract
vndInWordsUpper(125050000);
// "MỘT TRĂM HAI MƯƠI LĂM TRIỆU KHÔNG TRĂM NĂM MƯƠI NGHÌN ĐỒNG CHẴN"

// Receipts / payment vouchers
vndInWords(500000, { unit: 'đồng', full: true }); // "Năm trăm nghìn đồng chẵn"

// Outstanding debt
vndInWords(750000, { negativeWord: 'Nợ' });       // "Nợ bảy trăm năm mươi nghìn đồng"

// Parse a Vietnamese formatted string
vndInWords('1.234,56');   // "Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu"
```

CommonJS: `const { vndInWords, formatVnd } = require('vnd-in-words');`

## API

| Function | Description |
| --- | --- |
| `vndInWords(amount, options?)` | Read a money amount as words |
| `vndInWordsUpper(amount, options?)` | Contract variant: UPPER CASE plus `"chẵn"` when round |
| `amountInWords(amount, options?)` | English alias (search intent "amount in words") |
| `formatVnd(amount, {symbol?})` | `1234567` → `"1.234.567"`; `symbol:true` → `"1.234.567 ₫"` |

### Options

| Option | Default | Meaning |
| --- | --- | --- |
| `unit` | `"đồng"` | Currency unit (`"VNĐ"`, `"USD"`, …) |
| `subUnit` | `"xu"` | Subunit of the fraction |
| `uppercase` | `false` | UPPER CASE EVERYTHING |
| `capitalize` | `true` | Upper-case the first letter |
| `full` | `false` | Append `"chẵn"` when the amount is round |
| `fourAsTu` | `false` | `24` → `"hai mươi tư"` |
| `negativeWord` | `"Âm"` | `"Âm"` or `"Nợ"` |
| `round` | – | `'round' \| 'floor' \| 'ceil'` rounds the whole units |
| `dropFraction` | `false` | Drop the fraction instead of reading `"xu"` |

`amount` accepts a `number`, `bigint` or `string` (`"1.234.567"`, `"1.234,56"`, `"1,234.56"`),
up to 21 digits.

## FAQ

**An e-invoice needs the whole "amount in words" line in upper case?**
Use `vndInWordsUpper(amount)` → `"HAI TRIỆU ĐỒNG CHẴN"`. `"chẵn"` is added automatically when
the amount is round.

**What about amounts with a fraction (xu/hào)?**
`vndInWords(1234.56)` → `"Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu"`.
Drop the fraction with `{ dropFraction: true }`, or round it with `{ round: 'round' }`.

**Negative amounts / debts?** `vndInWords(-750000, { negativeWord: 'Nợ' })` →
`"Nợ bảy trăm năm mươi nghìn đồng"`.

**Need Vietnamese number formatting?** `formatVnd(1234567)` → `"1.234.567"`,
add `{ symbol: true }` → `"1.234.567 ₫"`.

## Ecosystem

| Package | What it does |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | number → words (the base engine) |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | Vietnamese alias `docSo()` + CLI |
| `vnd-in-words` | **this package** — amounts for invoices/contracts |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | words → number |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | dates in words |

- Source (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vnd-in-words) — report bugs or ideas in [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
