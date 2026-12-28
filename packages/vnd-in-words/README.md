# vnd-in-words

[![npm version](https://img.shields.io/npm/v/vnd-in-words.svg)](https://www.npmjs.com/package/vnd-in-words)
[![npm downloads](https://img.shields.io/npm/dm/vnd-in-words.svg)](https://www.npmjs.com/package/vnd-in-words)
[![license](https://img.shields.io/npm/l/vnd-in-words.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Đọc số tiền VND bằng chữ cho hoá đơn, hợp đồng, phiếu thu/chi (so tien bang chu).**

```js
vndInWords(2000000, { full: true })        // "Hai triệu đồng chẵn"
vndInWordsUpper(2500000)                   // "HAI TRIỆU NĂM TRĂM NGHÌN ĐỒNG CHẴN" — dòng "Số tiền bằng chữ"
vndInWords(1234.56)                        // "Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu"
vndInWords(-5000, { negativeWord: 'Nợ' })  // "Nợ năm nghìn đồng"
formatVnd(1234567, { symbol: true })       // "1.234.567 ₫"
```

Zero-dependency (engine đọc số viết gọn ngay trong package), ESM + CJS + TypeScript.

## Cài đặt

```bash
npm i vnd-in-words
```

## Cách dùng

```js
import vndInWords, { vndInWordsUpper, amountInWords, formatVnd } from 'vnd-in-words';

// Dòng "Số tiền bằng chữ" trên hoá đơn GTGT / hợp đồng
vndInWordsUpper(125050000);
// "MỘT TRĂM HAI MƯƠI LĂM TRIỆU KHÔNG TRĂM NĂM MƯƠI NGHÌN ĐỒNG CHẴN"

// Phiếu thu / phiếu chi
vndInWords(500000, { unit: 'đồng', full: true }); // "Năm trăm nghìn đồng chẵn"

// Tiền nợ
vndInWords(750000, { negativeWord: 'Nợ' });       // "Nợ bảy trăm năm mươi nghìn đồng"

// Đọc từ chuỗi số kiểu VN
vndInWords('1.234,56');   // "Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu"
```

CommonJS: `const { vndInWords, formatVnd } = require('vnd-in-words');`

## API

| Hàm | Mô tả |
| --- | --- |
| `vndInWords(amount, options?)` | Đọc số tiền thành chữ |
| `vndInWordsUpper(amount, options?)` | Bản hợp đồng: IN HOA + `"chẵn"` khi số tròn |
| `amountInWords(amount, options?)` | Alias tiếng Anh (intent "amount in words") |
| `formatVnd(amount, {symbol?})` | `1234567` → `"1.234.567"`; `symbol:true` → `"1.234.567 ₫"` |

### Options

| Option | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `unit` | `"đồng"` | Đơn vị tiền tệ (`"VNĐ"`, `"USD"`, …) |
| `subUnit` | `"xu"` | Đơn vị phần lẻ |
| `uppercase` | `false` | IN HOA TOÀN BỘ |
| `capitalize` | `true` | Viết hoa chữ đầu |
| `full` | `false` | Thêm `"chẵn"` khi số tròn |
| `fourAsTu` | `false` | `24` → `"hai mươi tư"` |
| `negativeWord` | `"Âm"` | `"Âm"` hoặc `"Nợ"` |
| `round` | – | `'round' \| 'floor' \| 'ceil'` làm tròn phần đồng |
| `dropFraction` | `false` | Bỏ phần lẻ thay vì đọc `"xu"` |

`amount` nhận `number`, `bigint` hoặc `string` (`"1.234.567"`, `"1.234,56"`, `"1,234.56"`),
tối đa 21 chữ số.

## FAQ

**Hoá đơn điện tử cần dòng "Số tiền bằng chữ" viết hoa hết?**
Dùng `vndInWordsUpper(soTien)` → `"HAI TRIỆU ĐỒNG CHẴN"`. Có `"chẵn"` tự động khi số tròn.

**Số tiền có phần lẻ (xu/hào) thì đọc sao?**
`vndInWords(1234.56)` → `"Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu"`.
Muốn bỏ phần lẻ: `{ dropFraction: true }`; muốn làm tròn: `{ round: 'round' }`.

**Tiền nợ / số âm?** `vndInWords(-750000, { negativeWord: 'Nợ' })` → `"Nợ bảy trăm năm mươi nghìn đồng"`.

**Cần định dạng số kiểu Việt Nam?** `formatVnd(1234567)` → `"1.234.567"`, thêm `{ symbol: true }` → `"1.234.567 ₫"`.

## Hệ sinh thái

| Package | Việc |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | số → chữ (engine gốc) |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | bí danh tiếng Việt `docSo()` + CLI |
| `vnd-in-words` | **package này** — số tiền cho hoá đơn/hợp đồng |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | chữ → số |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | ngày tháng năm bằng chữ |

- Mã nguồn (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vnd-in-words) — báo lỗi/đề xuất tại [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
