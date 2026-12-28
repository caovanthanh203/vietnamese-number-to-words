# vietnamese-words-to-number

Vietnamese words to number — the reverse of
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).
Accents are optional, so text typed without diacritics or copied from a form still parses.

```js
wordsToNumber('Một triệu hai trăm ba mươi bốn nghìn');  // 1234000
wordsToNumber('hai tram linh nam');                     // 205
```

## Install

```
npm i vietnamese-words-to-number
```

## Usage

```js
import { wordsToNumber, wordsToAmount, stripDiacritics } from 'vietnamese-words-to-number';

wordsToNumber('Một triệu hai trăm ba mươi bốn nghìn'); // 1234000
wordsToNumber('hai trăm linh năm');                   // 205
wordsToNumber('hai tram linh nam');                   // 205
wordsToAmount('Hai triệu đồng chẵn');                 // 2000000 (ignores "đồng", "chẵn", "xu")
wordsToNumber('chín trăm chín mươi chín nghìn', { bigint: true }); // 999000n
stripDiacritics('Đọc số');                            // "doc so"
```

### Options

| Option | Default | Notes |
| --- | --- | --- |
| `bigint` | `false` | Return a `BigInt` instead of a number (for amounts over 2^53). |
| `strict` | `false` | Throw on words it cannot place, instead of skipping them. |

`wordsToAmount` is `wordsToNumber` for money strings: currency words (`đồng`, `chẵn`,
`xu`, `VNĐ`) are ignored. `stripDiacritics` is the helper used internally, exported in
case you need the same normalisation before matching text yourself.

## License

MIT
