# vietnamese-date-words

[![npm version](https://img.shields.io/npm/v/vietnamese-date-words.svg)](https://www.npmjs.com/package/vietnamese-date-words)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-date-words.svg)](https://www.npmjs.com/package/vietnamese-date-words)
[![license](https://img.shields.io/npm/l/vietnamese-date-words.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Read dates out loud in Vietnamese words** — for contracts, invoices and paperwork.

```js
dateToWords('2025-03-15')
// "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"

dateToWords('15/03/2025', { weekday: true })
// "Thứ Bảy, ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"

monthYearToWords(3, 2025)   // "Tháng ba năm hai nghìn không trăm hai mươi lăm"
weekdayName('2025-03-15')   // "Thứ Bảy"
```

ESM + CJS + TypeScript, validates the date (leap years included) and reuses the engine of
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).

## Install

```bash
npm i vietnamese-date-words
```

## Usage

```js
import dateToWords, { monthYearToWords, weekdayName, yearToWords, parseDate } from 'vietnamese-date-words';

dateToWords(new Date(2025, 2, 15));            // Date object
dateToWords({ day: 1, month: 1, year: 1900 }); // "Ngày một tháng một năm một nghìn chín trăm"
dateToWords('2025-03-15', { prefix: false });  // "Mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"
dateToWords('2025-03-15', { capitalize: false });
dateToWords('2025-03-15', { weekday: true });  // "Thứ Bảy, ngày mười lăm tháng ba ..."

yearToWords(2025);            // "hai nghìn không trăm hai mươi lăm"
parseDate('29/02/2024');      // { day: 29, month: 2, year: 2024 }
monthYearToWords(3, 2025, { short: true }); // "Tháng ba 2025"

dateToWords('29/02/2025');    // throws RangeError (2025 is not a leap year)
```

## API

| Function | Description |
| --- | --- |
| `dateToWords(input, options?)` | Read a full date |
| `monthYearToWords(month, year, options?)` | `"Tháng ba năm ..."`, `short:true` → `"Tháng ba 2025"` |
| `weekdayName(input)` | `"Thứ Hai"` … `"Chủ Nhật"` |
| `yearToWords(year)` | Read a year |
| `parseDate(input)` | Normalise into `{day, month, year}` |

- `input`: `Date`, `"YYYY-MM-DD"`, `"DD/MM/YYYY"` (Vietnamese convention),
  `{day, month, year}` or a timestamp in ms.
- `options`: `{ prefix?: boolean (default true), capitalize?: boolean (default true), weekday?: boolean (default false) }`.

## FAQ

**A contract needs the "ngày ... tháng ... năm ..." line in words?**
`dateToWords('2025-03-15')` → `"Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"`.

**Add the weekday?** `{ weekday: true }` → `"Thứ Bảy, ngày mười lăm tháng ba năm ..."`.

**Which formats are accepted?** `Date`, `"YYYY-MM-DD"`, `"DD/MM/YYYY"` (Vietnamese convention),
`{day, month, year}` and timestamps.

**What about invalid dates?** It throws a `RangeError` (e.g. 29/02 in a non-leap year), which is
safe for documents.

## Ecosystem

| Package | What it does |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | number → words |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | Vietnamese alias `docSo()` + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | amounts for invoices/contracts |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | words → number |
| `vietnamese-date-words` | **this package** — dates in words |

- Source (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vietnamese-date-words) — report bugs or ideas in [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
