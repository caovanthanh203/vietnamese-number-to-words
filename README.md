# Vietnamese Number to Words — Convert Numbers to Vietnamese Words (JavaScript & TypeScript)

[![npm version](https://img.shields.io/npm/v/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![bundle size](https://img.shields.io/bundlephobia/minzip/vietnamese-number-to-words.svg)](https://bundlephobia.com/package/vietnamese-number-to-words)
[![license](https://img.shields.io/npm/l/vietnamese-number-to-words.svg)](./LICENSE)

**vietnamese-number-to-words** converts an integer into Vietnamese words — *number to words in Vietnamese* (`số thành chữ`, `đọc số thành chữ`) in **one function, zero dependencies, no build step**. It is built for **VND amounts in words**, invoices, receipts, contracts, accounting vouchers, payroll and any app that must print an amount in Vietnamese words instead of digits.

```js
import { toWords } from 'vietnamese-number-to-words';

toWords(1234567);
// 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy'
```

Works in Node.js (ESM + CommonJS), TypeScript, Bun, Deno and bundlers (Vite, webpack, esbuild). Supports `number`, `bigint` and pre-formatted strings like `"1.234.567"`, up to **21 digits**.

## Features

- **Correct Vietnamese reading rules**: `lẻ` / `linh`, `mốt` (`21` → *hai mươi mốt*), `lăm` (`15` → *mười lăm*), `tư` (optional), explicit `không trăm` for middle groups, and full scales `nghìn / triệu / tỷ / nghìn tỷ / triệu tỷ / tỷ tỷ`.
- **No silent rounding**: integers only — passing `1.5` throws instead of truncating, so invoice totals never get mis-read.
- **BigInt support**: read numbers above `Number.MAX_SAFE_INTEGER` (public debt, population, billions).
- **~4 KB, zero dependencies**: ESM + CJS + TypeScript declarations + a CLI.
- **Currency helper**: `toWordsCurrency(500000)` → `'Năm trăm nghìn đồng'`.
- **Tree-shakeable** (`sideEffects: false`), Node.js >= 14.

## Installation

```bash
npm i vietnamese-number-to-words
# pnpm add vietnamese-number-to-words
# yarn add vietnamese-number-to-words
# bun add vietnamese-number-to-words
```

## Quick start

ESM / TypeScript:

```ts
import { toWords, toWordsCurrency } from 'vietnamese-number-to-words';

toWords(0);            // 'Không'
toWords(21);           // 'Hai mươi mốt'
toWords(105);          // 'Một trăm lẻ năm'
toWords(-5000);        // 'Âm năm nghìn'
toWords(1234, { unit: 'đồng' });      // 'Một nghìn hai trăm ba mươi bốn đồng'
toWordsCurrency(500000);              // 'Năm trăm nghìn đồng'
toWordsCurrency(500000, 'VNĐ');       // 'Năm trăm nghìn VNĐ'
toWords(1234567890123456789n);        // BigInt, 19 digits
```

CommonJS:

```js
const { toWords } = require('vietnamese-number-to-words');
console.log(toWords(1234567));
// Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy
```

Browser / bundler:

```js
import toWords from 'vietnamese-number-to-words'; // default export = toWords
toWords(2500000); // 'Hai triệu năm trăm nghìn'
```

## API

### `toWords(input, options?) → string`

| parameter | type | description |
| --- | --- | --- |
| `input` | `number \| bigint \| string` | Integer to read. Strings may contain thousands separators `1.234.567` / `1,234,567`, spaces or `_`. |
| `options.capitalize` | `boolean` | Capitalize the first letter (default `true`). |
| `options.upperFirst` | `boolean` | Legacy alias of `capitalize`. |
| `options.unit` | `string` | Append a unit: `'đồng'`, `'người'`, `'tấn'`, `'VNĐ'`… |
| `options.fourAsTu` | `boolean` | Read `24` as *hai mươi tư* instead of *hai mươi bốn* (default `false`). |

### `toWordsCurrency(input, unit = 'đồng') → string`

Shortcut for `toWords(input, { unit })`:

```js
toWordsCurrency(500000);        // 'Năm trăm nghìn đồng'
toWordsCurrency(500000, 'VNĐ'); // 'Năm trăm nghìn VNĐ'
```

### Errors

```js
toWords(1.5);               // TypeError: Chỉ nhận số nguyên. Hãy làm tròn trước khi đọc…
toWords('abc');             // TypeError: Không phải số nguyên hợp lệ: abc
toWords('1'.repeat(25));    // RangeError: Số quá lớn (tối đa 21 chữ số)
```

## CLI

```bash
npx vietnamese-number-to-words 1234567
# Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy

npx vietnamese-number-to-words 2500000 --unit
# Hai triệu năm trăm nghìn đồng

printf '1005\n1000000\n' | npx vietnamese-number-to-words
# Một nghìn không trăm lẻ năm
# Một triệu
```

The `docso` binary is an alias of the same CLI.

## Examples: number → Vietnamese words

| Number | Vietnamese words |
| --- | --- |
| `0` | Không |
| `10` | Mười |
| `15` | Mười lăm |
| `21` | Hai mươi mốt |
| `101` | Một trăm lẻ một |
| `1005` | Một nghìn không trăm lẻ năm |
| `1000005` | Một triệu không trăm lẻ năm |
| `1234567890` | Một tỷ hai trăm ba mươi bốn triệu năm trăm sáu mươi bảy nghìn tám trăm chín mươi |
| `9007199254740993n` | Chín triệu tỷ không trăm lẻ bảy nghìn tỷ một trăm chín mươi chín tỷ hai trăm năm mươi bốn triệu bảy trăm bốn mươi nghìn chín trăm chín mươi ba |

## FAQ

**How do I convert a number to Vietnamese words in JavaScript?**
Call `toWords(1234567)` — it returns `'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy'`. No configuration needed.

**How do I print a VND amount in words on an invoice?**
Use `toWordsCurrency(total)` (default unit `'đồng'`) or `toWords(total, { unit: 'đồng' })`. Round first with `Math.round` if the amount has decimals — the library refuses decimals on purpose.

**Does it support numbers larger than `Number.MAX_SAFE_INTEGER`?**
Yes. Pass a `bigint` (`toWords(9007199254740993n)`) or a digit string. The limit is 21 digits.

**Does it work with TypeScript?**
Yes, the package ships `index.d.ts` with `ToWordsOptions`, and `exports` maps `types` for both `import` and `require`.

**Can it output `linh` instead of `lẻ` (northern style)?**
`lẻ` follows the southern convention. If you need `linh`, open an issue — it is a one-line change and can ship as an option.

**How do I read `24` as “hai mươi tư”?**
`toWords(24, { fourAsTu: true })`.

**Does it work in the browser?**
Yes, it is plain JavaScript with no Node APIs; bundle it with any bundler or load the ESM file directly.

**What about decimal money (e.g. 1.500,75 đồng)?**
Decimals are rejected. Split the amount: `toWords(1500)` + `'phẩy'` + `toWords(75)` or round to the smallest unit you invoice.

## Tiếng Việt (tóm tắt)

Đọc số nguyên thành chữ tiếng Việt: `1234567` → *Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy*. Xử lý `lẻ`, `mốt`, `lăm`, `không trăm`, hỗ trợ `bigint` tới 21 chữ số, zero dependency, ESM + CJS + TypeScript, có CLI (`npx vietnamese-number-to-words 1234567`). Dùng cho hoá đơn, hợp đồng, phiếu thu/phiếu chi, chứng từ kế toán, đọc số tiền VND.

```bash
npm i vietnamese-number-to-words
```

## License

MIT © caovanthanh203