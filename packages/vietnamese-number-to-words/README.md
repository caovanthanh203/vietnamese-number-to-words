# vietnamese-number-to-words

[![npm version](https://img.shields.io/npm/v/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![license](https://img.shields.io/npm/l/vietnamese-number-to-words.svg)](./LICENSE)
[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)
[![node](https://img.shields.io/node/v/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![types](https://img.shields.io/badge/types-TypeScript-blue.svg)](./index.d.ts)

**Convert number to Vietnamese words — đọc số thành chữ, chuyển số tiền bằng chữ tiếng Việt.**
Zero-dependency, ESM + CommonJS + TypeScript, hỗ trợ `BigInt` tới 21 chữ số, có CLI.

```js
1234567  ->  "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
1000000  ->  "Một triệu"
1005     ->  "Một nghìn không trăm lẻ năm"
15       ->  "Mười lăm"
21       ->  "Hai mươi mốt"
25000    ->  "Hai mươi lăm nghìn đồng"        // toWordsCurrency(25000)
```

Dùng cho **hoá đơn điện tử, hợp đồng, phiếu thu / phiếu chi, chứng từ kế toán, đọc số tiền VND** — đúng quy tắc tiếng Việt: `lẻ`, `mốt`, `lăm`, `tư`, `không trăm`, `nghìn / triệu / tỷ / nghìn tỷ`.

## Cài đặt (Install)

```bash
npm install vietnamese-number-to-words
# hoặc dùng ngay không cần cài:
npx vietnamese-number-to-words 1234567
```

## Cách dùng (Usage)

### ESM

```js
import toWords, { toWordsCurrency } from 'vietnamese-number-to-words';

toWords(1234567);
// "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"

toWordsCurrency(25000);          // "Hai mươi lăm nghìn đồng"
toWordsCurrency(25000, 'USD');   // "Hai mươi lăm nghìn USD"
```

### CommonJS

```js
const { toWords, toWordsCurrency } = require('vietnamese-number-to-words');
toWords(1234567);
```

### TypeScript

```ts
import toWords, { ToWordsOptions } from 'vietnamese-number-to-words';

const opts: ToWordsOptions = { unit: 'tấn', fourAsTu: true };
toWords(24, opts); // "Hai mươi tư tấn"
```

### CLI

```bash
npx vietnamese-number-to-words 1234567
# Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy

npx docso 25000 --unit          # thêm đơn vị "đồng"
# Hai mươi lăm nghìn đồng

echo -e "15\n1005\n2000000" | npx docso
# Mười lăm
# Một nghìn không trăm lẻ năm
# Hai triệu
```

## API

| Hàm | Mô tả | Ví dụ |
| --- | --- | --- |
| `toWords(input, options?)` | Đọc số nguyên thành chữ | `toWords(1005)` → `"Một nghìn không trăm lẻ năm"` |
| `toWordsCurrency(input, unit?)` | Đọc số tiền, mặc định `"đồng"` | `toWordsCurrency(25000)` → `"Hai mươi lăm nghìn đồng"` |
| `default export` | Chính là `toWords` | `import docSo from 'vietnamese-number-to-words'` |

### Tham số `input`

| Kiểu | Ghi chú |
| --- | --- |
| `number` | tới `Number.MAX_SAFE_INTEGER` (15–16 chữ số) |
| `bigint` | chính xác tới **21 chữ số** |
| `string` | `"1234567"`, `"1.234.567"`, `"-5000"` |

### `ToWordsOptions`

| Option | Kiểu | Mặc định | Ý nghĩa |
| --- | --- | --- | --- |
| `capitalize` (alias `upperFirst`) | `boolean` | `true` | Viết hoa chữ đầu |
| `unit` | `string` | – | Thêm đơn vị: `"đồng"`, `"người"`, `"tấn"` |
| `fourAsTu` | `boolean` | `false` | `24` → `"hai mươi tư"` |

Không có dependency nào khác. Bundle nhỏ, `sideEffects: false`, dùng được trong trình duyệt (qua bundler), Node, Deno, Bun, Cloudflare Workers.

## Quy tắc tiếng Việt đã xử lý

- `lẻ / linh`: `1005` → *Một nghìn không trăm lẻ năm*
- `mốt`: `21` → *Hai mươi mốt* — `lăm`: `15` → *Mười lăm*, `25` → *Hai mươi lăm*
- `tư` (tuỳ chọn): `24` → *Hai mươi tư*
- `không trăm` khi bậc dưới không đủ 3 chữ số: `1005000` → *Một triệu không trăm lẻ năm nghìn*
- Bậc lớn: `nghìn` (10³), `triệu` (10⁶), `tỷ` (10⁹), `nghìn tỷ` (10¹²), `triệu tỷ` (10¹⁵), `tỷ tỷ` (10¹⁸)
- Số âm: `-5000` → *Âm năm nghìn*

## So sánh với package khác

| | **vietnamese-number-to-words** | read-vietnamese-number | to-words (đa ngôn ngữ) |
| --- | --- | --- | --- |
| Cài đặt | zero dependency | cần bundler/TS | kéo theo nhiều dependency |
| ESM + CJS + `.d.ts` | ✅ | ESM | ✅ |
| `BigInt` tới 21 chữ số | ✅ | hạn chế | ✅ |
| Bậc `nghìn tỷ` / `triệu tỷ` | ✅ | ❌ | ❌ |
| CLI `npx docso` | ✅ | ❌ | ❌ |
| Tiếng Việt `mốt / lăm / lẻ / tư` | ✅ | ✅ | một phần |
| Kích thước | ~6 KB | ~10 KB | lớn hơn nhiều |

## FAQ

**Làm sao chuyển số tiền thành chữ tiếng Việt (đọc số tiền VND)?**
`toWordsCurrency(25000)` → *Hai mươi lăm nghìn đồng*. Cần dòng "Số tiền bằng chữ" in hoa, có "chẵn" cho hoá đơn: dùng [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words).

**Đọc số thành chữ không dấu / gõ nhanh tiếng Việt?**
Package bí danh [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu): `docSo(1234567)`, `docTien(25000)`.

**Muốn ngược lại: chữ thành số ("Một triệu..." → 1234567)?**
Dùng [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number).

**Đọc ngày tháng năm bằng chữ ("Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm")?**
Dùng [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words).

**Có chạy được trong trình duyệt / React Native không?**
Có — thuần JavaScript, không dùng Node API. Với React Native/Metro, dùng bản CJS: `require('vietnamese-number-to-words')`.

**Số lớn nhất?** 21 chữ số (tới `tỷ tỷ`) với `BigInt` hoặc chuỗi số.

## Hệ sinh thái

| Package | Mô tả |
| --- | --- |
| `vietnamese-number-to-words` | **package này** — số → chữ |
| [`so-thanh-chu`](https://www.npmjs.com/package/so-thanh-chu) | API tiếng Việt ngắn gọn `docSo()` / `docTien()` + CLI |
| [`vnd-in-words`](https://www.npmjs.com/package/vnd-in-words) | Số tiền cho hoá đơn/hợp đồng: IN HOA, "đồng chẵn", xu, số âm, `formatVnd()` |
| [`vietnamese-words-to-number`](https://www.npmjs.com/package/vietnamese-words-to-number) | Chữ → số (parser ngược) |
| [`vietnamese-date-words`](https://www.npmjs.com/package/vietnamese-date-words) | Ngày tháng năm bằng chữ + thứ trong tuần |

- Mã nguồn (monorepo): [github.com/caovanthanh203/vietnamese-number-to-words](https://github.com/caovanthanh203/vietnamese-number-to-words/tree/main/packages/vietnamese-number-to-words) — báo lỗi/đề xuất tại [Issues](https://github.com/caovanthanh203/vietnamese-number-to-words/issues)

## License

MIT © caovanthanh203
