# vietnamese-words-to-number

[![npm version](https://img.shields.io/npm/v/vietnamese-words-to-number.svg)](https://www.npmjs.com/package/vietnamese-words-to-number)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-words-to-number.svg)](https://www.npmjs.com/package/vietnamese-words-to-number)
[![license](https://img.shields.io/npm/l/vietnamese-words-to-number.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Read Vietnamese words as a number (words to number)** — the reverse direction of
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).

```js
wordsToNumber('Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy')  // 1234567
wordsToNumber('hai mươi mốt')          // 21
wordsToNumber('mot trieu hai tram')    // 1200000   — accent-free text is accepted
wordsToNumber('âm năm nghìn')          // -5000
wordsToNumber('hai rưỡi')              // 2.5
wordsToAmount('Hai triệu đồng chẵn')   // 2000000
```

Zero-dependency, ESM + CJS + TypeScript, with `BigInt` support for very large numbers.

## Install

```bash
npm i vietnamese-words-to-number
```

## Usage

```js
import wordsToNumber from 'vietnamese-words-to-number';

wordsToNumber('một tỷ');                        // 1000000000
wordsToNumber('một nghìn tỷ');                  // 1000000000000
wordsToNumber('một triệu tỷ', { bigint: true }); // 1000000000000000n

// Pull the amount out of the "amount in words" line on an invoice
wordsToNumber('Một trăm hai mươi lăm triệu không trăm năm mươi nghìn đồng chẵn'); // 125050000

// User input mixed with unknown words
wordsToNumber('một triệu blah', { strict: false }); // 1000000
```

## API

| Function | Description |
| --- | --- |
| `wordsToNumber(input, options?)` | Read words as a number (`number` when safe, `bigint` when large) |
| `wordsToAmount(input, options?)` | Same, but ignores `đồng / chẵn / xu / VND` |
| `stripDiacritics(str)` | Strip Vietnamese diacritics: `"Đọc Số"` → `"doc so"` |

### Options

| Option | Default | Meaning |
| --- | --- | --- |
| `bigint` | `false` | Always return a `BigInt` |
| `strict` | `true` | `false` = skip unknown words instead of throwing |

Supported: `mốt`, `lăm`, `tư`, `lẻ/linh`, `mười/mươi`, `trăm`, `nghìn`, `triệu`, `tỷ/tỉ`,
`nghìn tỷ`, `triệu tỷ`, `tỷ tỷ`, `âm`, `rưỡi`, `phẩy`.

## FAQ

**Why do I need the reverse direction?**
To validate data: pull the amount out of an invoice's "amount in words" line and compare it
with the numeric field, or normalise text typed by users.

**Does it understand accent-free text?** Yes — `"mot trieu hai tram"` → `1200000`.

**Is "một hai ba" ambiguous?** Consecutive digits are concatenated, so it is not recommended.
Use `{ strict: true }` (the default) to get an error on unknown words.

**Large numbers?** A `BigInt` is returned automatically when the value exceeds
`Number.MAX_SAFE_INTEGER`, or force it with `{ bigint: true }`.

## Ecosystem

| Package | What it does |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | number → words |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | Vietnamese alias API `docSo()` + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | amounts for invoices/contracts |
| `vietnamese-words-to-number` | **this package** — words → number |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | dates in words |

- Source (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vietnamese-words-to-number) — report bugs or ideas in [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
