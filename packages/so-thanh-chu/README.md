# so-thanh-chu

Vietnamese API for reading numbers out loud. Thin wrapper around
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words)
with Vietnamese function names, plus a CLI.

```js
docSo(1234567);   // "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
docTien(1000);    // "Một nghìn đồng"
```

## Install

```
npm i so-thanh-chu
```

## Usage

```js
import { docSo, docTien } from 'so-thanh-chu';

docSo(1234567);
docSo(24, { fourAsTu: true });      // "Hai mươi tư"
docSo(1000000, { unit: 'người' });  // "Một triệu người"
docTien(1000);                      // "Một nghìn đồng"
docTien('2500000');                 // string input for large amounts
```

CommonJS:

```js
const { docSo, docTien } = require('so-thanh-chu');
```

### Options

`docSo(value, options)` takes the same options as the base package:

| Option | Default | Notes |
| --- | --- | --- |
| `capitalize` | `true` | Upper-case the first letter. |
| `unit` | – | Appended at the end, e.g. `"đồng"`, `"người"`. |
| `fourAsTu` | `false` | 24 reads as "hai mươi tư". |

`docTien(value)` is `docSo` with `unit: 'đồng'` (no options argument).

`value` can be a number, a `BigInt` or a numeric string (strings avoid float problems with
amounts over 2^53).

## CLI

```
npx sothanhchu 2500000
npx sothanhchu 1000 250000
npx sothanhchu 2500000 --unit     # appends "đồng"
echo 2500000 | npx sothanhchu
```

## License

MIT
