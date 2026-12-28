# Changelog

## 1.1.0

- **SEO / tìm kiếm**: viết lại `description` và `keywords` để khớp cả truy vấn tiếng Anh
  ("number to words", "amount in words") và tiếng Việt không dấu ("so thanh chu",
  "doc so thanh chu", "so tien bang chu", "doc so").
- README mới: bảng API, bảng options, bảng so sánh với `read-vietnamese-number` / `to-words`,
  FAQ tiếng Việt, danh sách quy tắc tiếng Việt đã xử lý, liên kết hệ sinh thái.
- `index.d.ts`: bổ sung option `fourAsTu` cho đúng với code.
- `description` nêu rõ ESM+CJS+TypeScript+BigInt+CLI.
- Chuyển repo sang **monorepo npm workspaces**: package này nằm ở `packages/vietnamese-number-to-words`,
  các package anh em: `so-thanh-chu`, `vnd-in-words`, `vietnamese-words-to-number`, `vietnamese-date-words`.
- Thêm `repository` / `bugs` / `homepage` trỏ về GitHub: https://github.com/caovanthanh203/vietnamese-number-to-words
- Không đổi API, không đổi hành vi — nâng cấp an toàn từ 1.0.x.

## 1.0.5

- Cập nhật README + scripts publish.

## 1.0.0

- Bản đầu: `toWords`, `toWordsCurrency`, ESM + CJS + types + CLI, 6 test pass.
