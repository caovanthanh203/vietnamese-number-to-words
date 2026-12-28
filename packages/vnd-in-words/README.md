# vnd-in-words

Money amounts in Vietnamese words — the "số tiền bằng chữ" line on invoices, receipts and
contracts. No dependencies, ESM + CJS, TypeScript types.

```js
vndInWords(2000000, { full: true });  // "Hai triệu đồng chẵn"
vndInWordsUpper(2500000);             // "HAI TRIỆU NĂM TRĂM NGHÌN ĐỒNG CHẴN"
```

## Install

```
npm i vnd-in-words
```

## Usage

```js
import vndInWords, { vndInWordsUpper, amountInWords, formatVnd } from 'vnd-in-words';

vndInWords(2000000, { full: true });   // "Hai triệu đồng chẵn"
vndInWordsUpper(2500000);              // "HAI TRIỆU NĂM TRĂM NGHÌN ĐỒNG CHẴN"
vndInWords(1234.56);                   // "Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu"
vndInWords(-500000);                   // "Âm năm trăm nghìn đồng"
formatVnd(1234567);                    // "1.234.567"
formatVnd(1234567, { symbol: true });  // "1.234.567 ₫"
```

`amountInWords` is an alias of `vndInWords`. Amounts can be a number, a `BigInt` or a
numeric string — pass a string (or `BigInt`) for anything over 2^53.

### Options

| Option | Default | Notes |
| --- | --- | --- |
| `unit` | `"đồng"` | Currency unit. |
| `subUnit` | `"xu"` | Unit for the fraction. |
| `uppercase` | `false` | Whole line in upper case. |
| `capitalize` | `true` | Upper-case the first letter. |
| `full` | `false` | Append "chẵn" when the amount is round. |
| `fourAsTu` | `false` | 24 reads as "hai mươi tư". |
| `negativeWord` | `"Âm"` | Prefix for negatives, e.g. `"Nợ"`. |
| `round` | – | `"round"`, `"floor"` or `"ceil"` the units before reading. |
| `dropFraction` | `false` | Drop the fraction instead of reading "xu". |

`vndInWordsUpper(amount, options)` = `vndInWords` with `uppercase: true` and `full: true`.

## License

MIT
