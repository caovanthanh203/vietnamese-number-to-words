# docs/ — landing page tĩnh (SEO Google)

`index.html` là trang giới thiệu hệ sinh thái (tiếng Việt), có meta description/keywords,
Open Graph và JSON-LD (`SoftwareSourceCode` + `FAQPage`) để Google hiểu nội dung.

## Đưa lên mạng

1. Tạo repo GitHub (vd `caovanthanh203/vietnamese-number-to-words`), push code này lên.
2. GitHub → Settings → Pages → Source: `main` / thư mục `/docs` → URL dạng
   `https://caovanthanh203.github.io/vietnamese-number-to-words/`.
3. Sửa `https://example.com/` trong `index.html` (thẻ `canonical`, `og:*`),
   `robots.txt` và `sitemap.xml` thành URL thật.
4. Thêm `homepage` + `repository` + `bugs` vào từng `packages/*/package.json` rồi publish bản mới
   → npm hiển thị link repo (tăng độ tin cậy + điểm "quality" trong npm search).
5. Google Search Console → thêm property → submit `sitemap.xml`.
