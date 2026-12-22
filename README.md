# vietnamese-number-to-words

[![npm version](https://img.shields.io/npm/v/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![npm downloads](https://img.shields.io/npm/dm/vietnamese-number-to-words.svg)](https://www.npmjs.com/package/vietnamese-number-to-words)
[![license](https://img.shields.io/npm/l/vietnamese-number-to-words.svg)](./LICENSE)

Đọc số nguyên thành chữ tiếng Việt — **một hàm, không dependency, không cần build**. Dùng cho hoá đơn, hợp đồng, phiếu thu/phiếu chi, chứng từ kế toán.

```js
import { toWords } from 'vietnamese-number-to-words';

toWords(1234567);   // 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy'
toWords(105);       // 'Một trăm lẻ năm'
toWords(21);        // 'Hai mươi mốt'
toWords(15);        // 'Mười lăm'
toWords(0);         // 'Không'
toWords(-5000);     // 'Âm năm nghìn'
toWords(1234, { unit: 'đồng' }); // 'Một nghìn hai trăm ba mươi bốn đồng'
```

CommonJS cũng chạy:

```js
const { toWords } = require('vietnamese-number-to-words');
```

## Vì sao dùng package này

- **Đúng quy tắc tiếng Việt**: `lẻ/linh`, `mốt`, `lăm`, `không trăm` cho nhóm giữa, đọc đủ bậc `nghìn / triệu / tỷ / nghìn tỷ / triệu tỷ / tỷ tỷ`.
- **Không làm tròn sai**: chỉ nhận số nguyên; truyền số thập phân sẽ báo lỗi ngay thay vì tự cắt.
- **BigInt**: đọc được số lớn hơn `Number.MAX_SAFE_INTEGER` (nợ công, dân số, tiền tỷ).
- **Zero dependency, ~4 KB**, ESM + CJS + TypeScript types, có CLI.

## Cài đặt

```bash
npm i vietnamese-number-to-words
```

## API

### `toWords(input, options?)`

| tham số | kiểu | mô tả |
| --- | --- | --- |
| `input` | `number \| bigint \| string` | Số nguyên. Chuỗi được phép có dấu phân cách `1.234.567` / `1,234,567`, khoảng trắng, dấu `_`. |
| `options.capitalize` | `boolean` | Viết hoa chữ đầu (mặc định `true`). |
| `options.unit` | `string` | Thêm đơn vị: `'đồng'`, `'người'`, `'tấn'`… |
| `options.fourAsTu` | `boolean` | `24` → `'Hai mươi tư'` thay vì `'Hai mươi bốn'` (mặc định `false`). |

### `toWordsCurrency(input, unit = 'đồng')`

```js
toWordsCurrency(500000);        // 'Năm trăm nghìn đồng'
toWordsCurrency(500000, 'VNĐ'); // 'Năm trăm nghìn VNĐ'
```

## CLI

```bash
npx vietnamese-number-to-words 1234567
npx vietnamese-number-to-words 2500000 --unit   # ... đồng
echo "1005\n1000000" | npx vietnamese-number-to-words
```

## Bảng ví dụ

| Số | Kết quả |
| --- | --- |
| `0` | Không |
| `10` | Mười |
| `15` | Mười lăm |
| `21` | Hai mươi mốt |
| `101` | Một trăm lẻ một |
| `1005` | Một nghìn không trăm lẻ năm |
| `1000005` | Một triệu không trăm lẻ năm |
| `1234567890` | Một tỷ hai trăm ba mươi bốn triệu năm trăm sáu mươi bảy nghìn tám trăm chín mươi |
| `9007199254740993n` | Chín triệu tỷ không trăm lẻ bảy nghìn tỷ một trăm chín mươi chín tỷ hai trăm năm mươi bốn triệu bảy trăm bốn mươi nghìn chín trăm chín mươi ba |

## Lỗi thường gặp

```js
toWords(1.5);      // TypeError: Chỉ nhận số nguyên...
toWords('abc');    // TypeError: Không phải số nguyên hợp lệ
toWords('1'.repeat(25)); // RangeError: Số quá lớn (tối đa 21 chữ số)
```

## Ghi chú

- `lẻ` dùng theo chuẩn miền Nam; nếu bạn cần `linh` (miền Bắc), cứ mở issue — đổi 1 dòng.
- Package cố tình giữ API nhỏ để không phải bảo trì: chỉ sửa khi quy tắc tiếng Việt thay đổi.

## License

MIT © caovanthanh203