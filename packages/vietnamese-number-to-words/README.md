# vietnamese-number-to-words

Integers to Vietnamese words. No dependencies, ESM + CJS, TypeScript types, `BigInt` up to
21 digits.

```js
1234567 -> "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
1005    -> "Một nghìn không trăm lẻ năm"
```

Follows the usual reading rules: `lẻ`, `mốt`, `lăm`, `tư`, `không trăm`, and the
`nghìn / triệu / tỷ / nghìn tỷ` groups. Written for invoices, contracts and receipts.

## Install

```
npm i vietnamese-number-to-words
```

## Usage

```js
import toWords, { toWordsCurrency } from 'vietnamese-number-to-words';

toWords(1234567);
toWords(1005);
toWords(24, { fourAsTu: true });     // "Hai mươi tư"
toWords(1000000, { unit: 'người' }); // "Một triệu người"
toWordsCurrency(25000);              // "Hai mươi lăm nghìn đồng"

// BigInt and numeric strings are fine too
toWords(9007199254740993n);
```

CommonJS:

```js
const { toWords } = require('vietnamese-number-to-words');
```

### Options

| Option | Default | Notes |
| --- | --- | --- |
| `capitalize` | `true` | Upper-case the first letter. |
| `unit` | – | Appended at the end, e.g. `"đồng"`, `"người"`. |
| `fourAsTu` | `false` | Read 24 as "hai mươi tư" instead of "hai mươi bốn". |

`toWordsCurrency(value, unit = 'đồng')` is just `toWords` with a unit; `0` reads as
"Không đồng".

## CLI

```
npx docso 1234567
npx docso 1000 25000          # several arguments
echo 1234567 | npx docso      # or read from stdin, one number per line
npx docso 1000 --unit         # append "đồng"
```

The binary is installed under both `docso` and `vietnamese-number-to-words`.

## License

MIT
