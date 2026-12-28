# so-thanh-chu

[![npm version](https://img.shields.io/npm/v/so-thanh-chu.svg)](https://www.npmjs.com/package/so-thanh-chu)
[![npm downloads](https://img.shields.io/npm/dm/so-thanh-chu.svg)](https://www.npmjs.com/package/so-thanh-chu)
[![license](https://img.shields.io/npm/l/so-thanh-chu.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)

**Đọc số thành chữ tiếng Việt (doc so thanh chu)** — API ngắn gọn cho dev Việt:
`docSo(1234567)` → `"Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"`

Đây là lớp bí danh tiếng Việt của [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words)
(cùng tác giả, cùng engine, zero-dependency).

## Cài đặt

```bash
npm i so-thanh-chu
npx sothanhchu 1234567          # CLI
```

## Cách dùng

```js
import docSo, { docTien } from 'so-thanh-chu';

docSo(1234567);      // "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
docSo('1.234.567');  // "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
docTien(25000);      // "Hai mươi lăm nghìn đồng"
docTien(25000, 'USD');
```

CommonJS:

```js
const { docSo, docTien } = require('so-thanh-chu');
```

CLI:

```bash
npx sothanhchu 1234567 25000     # mỗi số 1 dòng
npx sothanhchu 25000 --unit      # thêm "đồng"
echo 1005 | npx sothanhchu       # đọc từ stdin
```

## API

| Hàm | Mô tả | Ví dụ |
| --- | --- | --- |
| `docSo(input, options?)` | Đọc số thành chữ | `docSo(21)` → `"Hai mươi mốt"` |
| `docTien(input, unit?)` | Đọc số tiền, mặc định `"đồng"` | `docTien(1000)` → `"Một nghìn đồng"` |
| `toWords` / `toWordsCurrency` | Alias tương thích | |

`options`: `{ capitalize?: boolean, unit?: string, fourAsTu?: boolean }` —
xem chi tiết ở [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words).

## FAQ

**Khác gì `vietnamese-number-to-words`?**
Cùng engine, chỉ khác tên hàm tiếng Việt (`docSo`, `docTien`) và có CLI `sothanhchu`.
Nếu bạn thích API tiếng Anh (`toWords`) thì dùng package gốc.

**Đọc số tiền VND?** `docTien(25000)` → `"Hai mươi lăm nghìn đồng"`.

**Chạy trong terminal?** `npx sothanhchu 1234567`, hoặc `echo 1005 | npx sothanhchu`,
hoặc `npx sothanhchu 25000 -u` để thêm `"đồng"`.

## Hệ sinh thái

| Package | Việc |
| --- | --- |
| [`vietnamese-number-to-words`](https://www.npmjs.com/package/vietnamese-number-to-words) | số → chữ (engine gốc) |
| `so-thanh-chu` | **package này** — bí danh tiếng Việt + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | số tiền hoá đơn: IN HOA, "đồng chẵn", xu, số âm |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | chữ → số |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | ngày tháng năm bằng chữ |

- Mã nguồn (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/so-thanh-chu) — báo lỗi/đề xuất tại [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
