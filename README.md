# Vietnamese number & text kit — monorepo (npm workspaces)

[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D14-3c873a?logo=node.js&logoColor=white)](https://nodejs.org)
[![npm packages](https://img.shields.io/badge/npm-5%20packages-cb3837?logo=npm)](https://www.npmjs.com/~caovanthanh203)

**Repo:** <https://github.com/caovanthanh203/vietnamese-number-to-words> ·
**Landing page:** <https://caovanthanh203.github.io/vietnamese-number-to-words/> ·
**npm:** 5 package dưới cùng tài khoản <https://www.npmjs.com/~caovanthanh203> ·
**Issues:** <https://github.com/caovanthanh203/vietnamese-number-to-words/issues>

Hệ sinh thái package JS/TS tiếng Việt, mỗi package là **một node độc lập** trên npm,
cài riêng hoặc dùng kèm nhau. Tất cả: **zero-dependency, ESM + CJS + TypeScript, MIT**.

| Node (package npm) | Việc | Cài |
| --- | --- | --- |
| [`vietnamese-number-to-words`](packages/vietnamese-number-to-words) | số → chữ (engine gốc, 21 chữ số, CLI `docso`) | `npm i vietnamese-number-to-words` |
| [`so-thanh-chu`](packages/so-thanh-chu) | bí danh tiếng Việt `docSo()` / `docTien()` + CLI `sothanhchu` | `npm i so-thanh-chu` |
| [`vnd-in-words`](packages/vnd-in-words) | số tiền cho hoá đơn/hợp đồng: IN HOA, "đồng chẵn", xu, số âm, `formatVnd()` | `npm i vnd-in-words` |
| [`vietnamese-words-to-number`](packages/vietnamese-words-to-number) | chữ → số (parser ngược, chịu được chữ không dấu) | `npm i vietnamese-words-to-number` |
| [`vietnamese-date-words`](packages/vietnamese-date-words) | ngày tháng năm bằng chữ + thứ trong tuần | `npm i vietnamese-date-words` |

```js
// Toàn bộ hệ sinh thái trong 1 ví dụ
import { dateToWords } from 'vietnamese-date-words';
import { vndInWordsUpper } from 'vnd-in-words';

dateToWords('2025-03-15');  // Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm
vndInWordsUpper(2500000);   // HAI TRIỆU NĂM TRĂM NGHÌN ĐỒNG CHẴN
```

## Cấu trúc

```
packages/
  vietnamese-number-to-words/   # node gốc: số → chữ (không phụ thuộc gì)
  so-thanh-chu/                 # phụ thuộc node gốc: alias tiếng Việt + CLI
  vnd-in-words/                 # độc lập (engine tự chứa): hoá đơn / hợp đồng
  vietnamese-words-to-number/   # độc lập: chữ → số
  vietnamese-date-words/        # phụ thuộc node gốc: ngày tháng bằng chữ
scripts/
  publish.sh        # publish các package có version mới (theo thứ tự phụ thuộc)
  pack-all.mjs      # npm pack tất cả để soát kích thước/file trước khi publish
  seo-audit.mjs     # chấm điểm SEO từng package + (--npm) hạng npm search & downloads
docs/               # landing page tĩnh (SEO Google) + sitemap/robots
```

## Lệnh

```bash
npm install            # link các workspace (node_modules/<package> -> packages/<package>)
npm test               # chạy test toàn bộ package (node --test)
npm run seo            # chấm điểm SEO nội bộ
node scripts/seo-audit.mjs --npm   # kèm xếp hạng npm search + downloads thật
npm run pack:all       # đóng gói thử ra dist/
npm run publish:dry    # publish thử (không gửi lên npm)
npm run publish:all    # publish thật (cần token /data/secrets/npm/token.txt)
```

## Thêm node mới (mở rộng ecosystem)

1. `mkdir -p packages/<ten-package>/{src,test}` rồi tạo `package.json` noi theo các package sẵn có:
   `type: module`, `main: ./src/core.cjs`, `module: ./src/index.mjs`, `types: ./index.d.ts`,
   `exports` có cả `import` + `require` + `types`, `files`, `sideEffects: false`,
   `publishConfig.access = public`.
2. Viết engine trong `src/core.cjs` (CJS thuần, không dependency), wrapper `src/index.mjs` (ESM re-export),
   `index.d.ts`, `test/*.test.mjs` dùng `node:test`.
3. Thêm README theo khuôn SEO: H1 = tên package, badge, 1 câu mô tả từ khoá, install, code mẫu,
   bảng API, FAQ (câu hỏi đúng kiểu người ta search), bảng "Hệ sinh thái" cross-link các node khác.
4. Thêm vào mảng `ORDER` trong `scripts/publish.sh` (đúng thứ tự phụ thuộc) và `TARGET_QUERIES`
   trong `scripts/seo-audit.mjs`.
5. `npm test` → `npm run seo` → `npm run pack:all` → `npm run publish:all`.

## SEO: làm sao để package "lên" trên npm

Đã làm trong 1.1.0 (đo bằng `scripts/seo-audit.mjs`) và việc còn lại:

**Đã tối ưu**
- `description` mở đầu bằng truy vấn đúng: *convert number to Vietnamese words / đọc số thành chữ / số tiền bằng chữ*
  (npm search xếp hạng chủ yếu theo **tên + description**, keyword chỉ phụ).
- `keywords` phủ cả cụm **có dấu, không dấu, có khoảng trắng, viết liền, tiếng Anh và tiếng Việt**
  (`so thanh chu`, `so-thanh-chu`, `doc so thanh chu`, `amount in words`, `vnd`, `hoa-don`…).
- README: badge (version/downloads/license/node/types), bảng API + options, bảng **so sánh với package khác**
  (`read-vietnamese-number`, `to-words`), FAQ, danh sách quy tắc tiếng Việt, cross-link toàn hệ sinh thái.
- Package metadata: `types`, `exports` (import+require+types), `sideEffects:false`, `files`,
  `engines`, `author` (object), `homepage`, `license`, test đầy đủ, CHANGELOG.
- **Chiến lược node**: mỗi truy vấn lớn một package (`so-thanh-chu`, `vnd-in-words`,
  `vietnamese-words-to-number`, `vietnamese-date-words`) → tăng "diện tích" xuất hiện trên npm search,
  các node cross-link nhau (tín hiệu liên quan + traffic chéo).

**Việc còn lại để lên nhanh hơn (cần người dùng làm)**
- ~~Tạo **GitHub repo**, điền `repository`/`bugs`/`homepage` cho từng package~~ ✅ đã làm
  (repo <https://github.com/caovanthanh203/vietnamese-number-to-words>, mọi package đều trỏ về đây).
- **Bật GitHub Pages cho `docs/`** (Settings → Pages → Branch `main` / folder `/docs`) →
  landing page sống tại <https://caovanthanh203.github.io/vietnamese-number-to-words/>,
  rồi submit `docs/sitemap.xml` lên Google Search Console.
- Viết 1 bài blog hướng dẫn ("đọc số tiền thành chữ trong JS") trỏ về package;
  trả lời câu hỏi trên Stack Overflow / Viblo / Facebook group JS Việt Nam kèm link.
- Ra bản mới đều đặn (npm search có tính "maintenance"): bug fix nhỏ + CHANGELOG.
- **Downloads** là yếu tố xếp hạng lớn nhất mà npm không cho phép "mua": cách hiệu quả là
  `npx docso`/`npx sothanhchu` trong bài viết, và cross-link từ các node trong hệ sinh thái
  (package `so-thanh-chu` kéo theo `vietnamese-number-to-words` và ngược lại).

## License

MIT © caovanthanh203
