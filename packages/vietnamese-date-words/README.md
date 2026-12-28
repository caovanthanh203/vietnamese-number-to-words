# vietnamese-date-words

[![npm version](https://img.shields.io/npm/v/vietnamese-date-words.svg)](https://www.npmjs.com/package/vietnamese-date-words)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-date-words.svg)](https://www.npmjs.com/package/vietnamese-date-words)
[![license](https://img.shields.io/npm/l/vietnamese-date-words.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Đọc ngày tháng năm bằng chữ tiếng Việt (ngay thang nam bang chu)** — dùng cho hợp đồng, hoá đơn, giấy tờ.

```js
dateToWords('2025-03-15')
// "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"

dateToWords('15/03/2025', { weekday: true })
// "Thứ Bảy, ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"

monthYearToWords(3, 2025)   // "Tháng ba năm hai nghìn không trăm hai mươi lăm"
weekdayName('2025-03-15')   // "Thứ Bảy"
```

ESM + CJS + TypeScript, kiểm tra ngày hợp lệ (kể cả năm nhuận), dùng engine của
[`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).

## Cài đặt

```bash
npm i vietnamese-date-words
```

## Cách dùng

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

dateToWords('29/02/2025');    // throws RangeError (2025 không nhuận)
```

## API

| Hàm | Mô tả |
| --- | --- |
| `dateToWords(input, options?)` | Đọc ngày đầy đủ |
| `monthYearToWords(month, year, options?)` | `"Tháng ba năm ..."`, `short:true` → `"Tháng ba 2025"` |
| `weekdayName(input)` | `"Thứ Hai"` … `"Chủ Nhật"` |
| `yearToWords(year)` | Đọc năm |
| `parseDate(input)` | Chuẩn hoá về `{day, month, year}` |

- `input`: `Date`, `"YYYY-MM-DD"`, `"DD/MM/YYYY"` (chuẩn VN), `{day, month, year}` hoặc timestamp (ms).
- `options`: `{ prefix?: boolean (mặc định true), capitalize?: boolean (true), weekday?: boolean (false) }`.

## FAQ

**Hợp đồng cần "ngày ... tháng ... năm ..." bằng chữ?**
`dateToWords('2025-03-15')` → `"Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"`.

**Thêm thứ trong tuần?** `{ weekday: true }` → `"Thứ Bảy, ngày mười lăm tháng ba năm ..."`.

**Nhận định dạng nào?** `Date`, `"YYYY-MM-DD"`, `"DD/MM/YYYY"` (chuẩn VN), `{day, month, year}`, timestamp.

**Ngày không hợp lệ?** Ném `RangeError` (vd 29/02 năm không nhuận) — an toàn cho chứng từ.

## Hệ sinh thái

| Package | Việc |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | số → chữ |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | bí danh tiếng Việt `docSo()` + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | số tiền cho hoá đơn/hợp đồng |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | chữ → số |
| `vietnamese-date-words` | **package này** — ngày tháng năm bằng chữ |

- Mã nguồn (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vietnamese-date-words) — báo lỗi/đề xuất tại [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
