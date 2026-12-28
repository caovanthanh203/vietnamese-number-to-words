# vietnamese-words-to-number

[![npm version](https://img.shields.io/npm/v/vietnamese-words-to-number.svg)](https://www.npmjs.com/package/vietnamese-words-to-number)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-words-to-number.svg)](https://www.npmjs.com/package/vietnamese-words-to-number)
[![license](https://img.shields.io/npm/l/vietnamese-words-to-number.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Đọc chữ tiếng Việt thành số (chữ thành số, words to number)** — chiều ngược của
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).

```js
wordsToNumber('Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy')  // 1234567
wordsToNumber('hai mươi mốt')          // 21
wordsToNumber('mot trieu hai tram')    // 1200000   — chấp nhận chữ KHÔNG dấu
wordsToNumber('âm năm nghìn')          // -5000
wordsToNumber('hai rưỡi')              // 2.5
wordsToAmount('Hai triệu đồng chẵn')   // 2000000
```

Zero-dependency, ESM + CJS + TypeScript, hỗ trợ `BigInt` cho số lớn.

## Cài đặt

```bash
npm i vietnamese-words-to-number
```

## Cách dùng

```js
import wordsToNumber from 'vietnamese-words-to-number';

wordsToNumber('một tỷ');                        // 1000000000
wordsToNumber('một nghìn tỷ');                  // 1000000000000
wordsToNumber('một triệu tỷ', { bigint: true }); // 1000000000000000n

// Bóc số tiền từ dòng "Số tiền bằng chữ" của hoá đơn
wordsToNumber('Một trăm hai mươi lăm triệu không trăm năm mươi nghìn đồng chẵn'); // 125050000

// Dữ liệu người dùng nhập lẫn từ lạ
wordsToNumber('một triệu blah', { strict: false }); // 1000000
```

## API

| Hàm | Mô tả |
| --- | --- |
| `wordsToNumber(input, options?)` | Đọc chữ thành số (`number` nếu an toàn, `bigint` nếu lớn) |
| `wordsToAmount(input, options?)` | Như trên, tự bỏ qua `đồng / chẵn / xu / VND` |
| `stripDiacritics(str)` | Bỏ dấu tiếng Việt: `"Đọc Số"` → `"doc so"` |

### Options

| Option | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `bigint` | `false` | Luôn trả về `BigInt` |
| `strict` | `true` | `false` = bỏ qua từ không hiểu thay vì ném lỗi |

Hỗ trợ: `mốt`, `lăm`, `tư`, `lẻ/linh`, `mười/mươi`, `trăm`, `nghìn`, `triệu`, `tỷ/tỉ`,
`nghìn tỷ`, `triệu tỷ`, `tỷ tỷ`, `âm`, `rưỡi`, `phẩy`.

## FAQ

**Vì sao cần chiều ngược lại?**
Để kiểm tra dữ liệu: bóc số tiền từ dòng "Số tiền bằng chữ" của hoá đơn, đối chiếu với ô số,
hoặc chuẩn hoá dữ liệu người dùng nhập bằng chữ.

**Chữ không dấu có hiểu không?** Có — `"mot trieu hai tram"` → `1200000`.

**Có bị nhập nhằng "một hai ba"?** Không khuyến khích; parser ghép chữ số liên tiếp.
Dùng `{ strict: true }` (mặc định) để ném lỗi khi gặp từ không hiểu.

**Số lớn?** Tự trả `BigInt` khi vượt `Number.MAX_SAFE_INTEGER`, hoặc ép bằng `{ bigint: true }`.

## Hệ sinh thái

| Package | Việc |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | số → chữ |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | bí danh tiếng Việt `docSo()` + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | số tiền cho hoá đơn/hợp đồng |
| `vietnamese-words-to-number` | **package này** — chữ → số |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | ngày tháng năm bằng chữ |

- Mã nguồn (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vietnamese-words-to-number) — báo lỗi/đề xuất tại [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
