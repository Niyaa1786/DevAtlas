---
title: "Tailwind CSS v4 là gì? Cài đặt với Vite và viết class đầu tiên"
navTitle: "Introduction"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 1
goals:
  - "Hiểu Tailwind CSS là gì và vì sao phiên bản v4 đơn giản hơn nhiều so với CSS thuần hay Tailwind v3."
  - "Biết cài đặt Tailwind CSS v4 với Vite bằng @tailwindcss/vite và khai báo @import \"tailwindcss\";."
  - "Hiểu cách Tailwind tự quét mã nguồn để sinh CSS và viết được đoạn HTML đầu tiên dùng utility class."
docs:
  - label: "Tailwind CSS: Install with Vite"
    url: "https://tailwindcss.com/docs/installation/using-vite"
  - label: "Tailwind CSS: Detecting classes in source files"
    url: "https://tailwindcss.com/docs/detecting-classes-in-source-files"
  - label: "Tailwind CSS: Compatibility"
    url: "https://tailwindcss.com/docs/compatibility"
quiz:
  - question: "Trong Tailwind CSS v4 với Vite, bạn cần khai báo dòng nào trong file CSS chính để kích hoạt Tailwind?"
    options: ["@tailwind base; @tailwind components; @tailwind utilities;", "@import \"tailwindcss\";", "import 'tailwind/all.css'", "require('tailwindcss')"]
    answer: 1
    explanation: "Từ Tailwind CSS v4, cả 3 chỉ thị @tailwind của v3 được thay thế bằng một dòng duy nhất: @import \"tailwindcss\";."
  - question: "Vì sao không nên ghép chuỗi động kiểu `bg-${color}-500` khi viết class Tailwind?"
    options: ["Trình duyệt không hỗ trợ dấu gạch ngang trong class", "Tailwind quét file nguồn dạng văn bản thuần nên không nhìn thấy tên class đầy đủ để sinh CSS", "Vite sẽ báo lỗi cú pháp TypeScript", "Class màu chỉ dùng được trong file .css"]
    answer: 1
    explanation: "Tailwind tìm các token class nguyên vẹn trong file nguồn lúc build. Tên class ghép động như `bg-${color}-500` sẽ bị bỏ sót."
  - question: "Trong Tailwind CSS v4, file cấu hình mặc định tailwind.config.js còn bắt buộc không?"
    options: ["Bắt buộc phải có ở mọi dự án", "Không còn bắt buộc — v4 cấu hình CSS-first ngay trong file CSS và tự quét file nguồn", "Chỉ dùng được nếu cài thêm Sass", "Đã bị thay thế bằng package.json"]
    answer: 1
    explanation: "Tailwind v4 chuyển sang hướng CSS-first: cài @tailwindcss/vite, thêm plugin và viết @import \"tailwindcss\"; là dùng được ngay."
---

## 1. Mục tiêu bài học

- **Hiểu** Tailwind CSS là gì, khác gì cách viết CSS truyền thống, và những điểm mới cốt lõi của **Tailwind CSS v4** (bản dự án này đang dùng: `^4.3.5`).
- **Biết** cài đặt Tailwind CSS v4 với Vite bằng plugin chính chủ `@tailwindcss/vite` và nạp bằng `@import "tailwindcss";`.
- **Biết** cách Tailwind quét file nguồn để sinh CSS tối giản và tránh lỗi mất style do ghép tên class động.

## 2. Giải thích

### Tailwind CSS là gì?

Khi tạo giao diện bằng CSS truyền thống, bạn phải liên tục làm hai việc: đặt tên class trong HTML (`.user-card`, `.user-card-title`, `.user-card-btn-primary`...), rồi mở file `.css` riêng để viết quy tắc cho từng tên class đó. Khi dự án lớn lên, bạn dễ gặp file CSS phình to, sửa chỗ này hỏng chỗ khác, và khó biết class nào còn đang được dùng.

**Tailwind CSS** chọn một hướng đi khác gọi là **utility-first**. Hãy tưởng tượng bạn xây nhà bằng **gạch Lego**: thay vì phải tự đúc một khối tường riêng cho từng căn phòng (tạo class CSS riêng), bạn lấy sẵn các viên gạch nhỏ có chức năng rõ ràng — ví dụ `p-4` (padding 1rem), `rounded-lg` (bo góc), `text-sm` (cỡ chữ nhỏ), `font-semibold` (chữ đậm) — và ghép chúng trực tiếp lên thẻ HTML.

### Vì sao dự án mới nên học đúng cú pháp Tailwind v4?

Trên mạng có rất nhiều hướng dẫn cũ viết cho **Tailwind v3**. Nếu bạn làm theo v3 trên dự án cài v4, file cấu hình sẽ không khớp và CSS không hoạt động. Bảng dưới đây giúp bạn phân biệt nhanh:

| Việc cần làm | Tailwind v3 (cũ) | Tailwind v4 (mới — dùng trong course này) |
| --- | --- | --- |
| Tích hợp với Vite | Cài `tailwindcss`, `postcss`, `autoprefixer` | Cài `tailwindcss` + `@tailwindcss/vite` |
| File cấu hình | Bắt buộc tạo `tailwind.config.js` + `postcss.config.js` | **Không cần**; cấu hình trực tiếp trong CSS (*CSS-first*) |
| Nạp vào file CSS | 3 dòng `@tailwind base; @tailwind components; @tailwind utilities;` | 1 dòng `@import "tailwindcss";` |
| Khai báo file nguồn | Phải liệt kê `content: ['./src/**/*.{vue,ts}']` | **Tự động phát hiện** file nguồn (bỏ qua `node_modules`, `.gitignore`) |

### Cách Tailwind hoạt động và hỗ trợ trình duyệt

Tailwind **không** gửi toàn bộ hàng chục nghìn class CSS xuống trình duyệt của người dùng. Lúc chạy `vite` hoặc `vite build`, plugin `@tailwindcss/vite` đọc mã nguồn dự án như **văn bản thuần** để tìm mọi class bạn thực sự dùng, rồi chỉ sinh ra đúng phần CSS tương ứng.

Theo tài liệu chính thức về khả năng tương thích, Tailwind v4 tận dụng các tính năng CSS hiện đại (như `@layer`, `@property`, `color-mix()`), hướng tới các trình duyệt hiện đại (**Chrome 111+**, **Safari 16.4+**, **Firefox 128+**).

## 3. Cú pháp

### 3.1. Cài đặt và kích hoạt Tailwind CSS v4 trong Vite

**Lớp 1. Cú pháp tổng quát**

```bash
npm install tailwindcss @tailwindcss/vite
```

```ts
// File: vite.config.ts
import { defineConfig } from 'vite'
import <pluginAlias> from '@tailwindcss/vite'

export default defineConfig({
  plugins: [<otherPlugins>, <pluginAlias>()],
})
```

```css
/* File: <mainCssPath> */
@import "tailwindcss";
```

> `<pluginAlias>` là tên bạn chọn khi import default từ `@tailwindcss/vite` (quy ước dùng `tailwindcss`). `<mainCssPath>` là file CSS gốc được import ở `src/main.ts` (ví dụ `src/style.css` hoặc `src/styles/tokens.css`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `tailwindcss` | Gói lõi chứa engine và các utility class v4 | Có | npm package |
| `@tailwindcss/vite` | Plugin chính chủ tích hợp trực tiếp vào Vite (không cần PostCSS) | Có | npm package |
| `<pluginAlias>()` | Gọi plugin trong mảng `plugins` của `vite.config.ts` | Có | hàm trả về Vite plugin |
| `@import "tailwindcss";` | Nạp toàn bộ tầng base (Preflight), theme và utility của v4 | Có | chỉ thị CSS |
| `<mainCssPath>` | File CSS gốc của app, phải được import 1 lần ở `main.ts` hoặc `<link>` | Có | đường dẫn `.css` |

**Đọc từ trái sang phải**

```
plugins: [vue(), tailwindcss()]
│         │      └─ plugin @tailwindcss/vite tự quét file và biên dịch utility
│         └─ plugin @vitejs/plugin-vue xử lý file .vue
└─ danh sách plugin mà Vite chạy khi dev và build
```

**Lớp 3a. Ví dụ tối thiểu** (cấu hình thực tế tối giản trong dự án Vite + Vue)

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

```css
/* src/style.css */
@import "tailwindcss";
```

**Lớp 3b. Ví dụ thực tế** (cách dự án có cấu trúc `src/styles/tokens.css` đang nạp Tailwind v4)

```ts
// src/main.ts
import { createApp } from 'vue'
import './styles/tokens.css' // chứa @import "tailwindcss"; ở dòng đầu tiên
import App from './App.vue'

createApp(App).mount('#app')
```

```css
/* src/styles/tokens.css */
@import "tailwindcss";

/* Các biến CSS tuỳ chỉnh của dự án đặt ngay bên dưới */
:root {
  --bg: #F6F5F1;
  --fg: #1C1C1A;
}
```

### 3.2. Cấu trúc một utility class và áp dụng vào HTML

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<utility1> <utility2> <utility3>">
  <contentText>
</element>
```

> Mỗi utility class thường làm **một việc CSS duy nhất**. Chúng ngăn cách nhau bằng dấu cách bên trong thuộc tính `class`. Không cần viết dấu phẩy hay dấu chấm phẩy.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<utility1>` | Tên utility ngắn gọn (ví dụ `p-4`, `text-lg`, `rounded-lg`) | Có | class Tailwind hợp lệ |
| khoảng trắng | Tách biệt nhiều utility trên cùng một thẻ | Có (khi ≥ 2 class) | dấu cách `' '` |
| `<contentText>` | Nội dung hiển thị bên trong thẻ HTML | Tuỳ chọn | văn bản / thẻ con |

**Đọc từ trái sang phải**

```
class="rounded-lg border border-neutral-200 bg-white p-4 text-sm"
│      │          │      │                  │        │   └─ cỡ chữ 0.875rem (14px)
│      │          │      │                  │        └─ padding 4 phía = 1rem (16px)
│      │          │      │                  └─ màu nền trắng (#FFFFFF)
│      │          │      └─ màu viền xám nhạt
│      │          └─ viền dày 1px cả 4 cạnh
│      └─ bo góc border-radius lớn (8px)
└─ thuộc tính class chứa các viên gạch utility
```

**Lớp 3a. Ví dụ tối thiểu** (một dòng tiêu đề xác nhận Tailwind đã hoạt động)

```html
<h1 class="text-3xl font-bold underline">
  Hello Tailwind v4!
</h1>
```

**Lớp 3b. Ví dụ thực tế** (thẻ hiển thị thông tin một `User` hoàn chỉnh)

```html
<!-- Thẻ hồ sơ User gọn gàng, không cần viết một dòng CSS riêng nào -->
<article class="max-w-sm rounded-lg border border-neutral-200 bg-white p-4">
  <h2 class="text-base font-semibold text-neutral-900">
    Leanne Graham
  </h2>
  <p class="mt-1 text-sm text-neutral-600">
    leanne@example.com
  </p>
  <span class="mt-3 inline-block rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700">
    Active user
  </span>
</article>
```

> **Lưu ý về dấu `:` và `/`:** ở các bài sau (responsive `md:flex`, hover `hover:bg-indigo-600`, độ mờ `bg-black/50`), bạn sẽ thấy tiền tố và độ trong suốt được gắn trực tiếp vào trước hoặc sau tên utility.

## 4. Lỗi thường gặp

### Lỗi 1. Dùng chỉ thị `@tailwind` của v3 trong dự án cài v4

```css
/* ❌ Sai (cú pháp cũ của Tailwind v3): */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ✅ Đúng (cú pháp chuẩn của Tailwind v4): */
@import "tailwindcss";
```

**Vì sao:** Tailwind v4 bỏ các chỉ thị `@tailwind` rời rạc; dùng `@import "tailwindcss";` giúp engine v4 nạp đúng thứ tự tầng CSS.

### Lỗi 2. Ghép chuỗi động làm Tailwind không phát hiện được class

```ts
// ❌ Sai: lúc build Tailwind đọc text thuần, không biết color = 'indigo' hay 'red'
const color = 'indigo'
const badClass = `bg-${color}-600 text-white`

// ✅ Đúng: luôn viết NGUYÊN VẸN tên class đầy đủ
const variantClasses = {
  primary: 'bg-indigo-600 text-white',
  danger: 'bg-red-600 text-white',
}
const goodClass = variantClasses.primary
console.log(goodClass)
```

**Vì sao:** Tailwind quét mã nguồn bằng phân tích văn bản tĩnh (*static scanning*) chứ không chạy code JavaScript của bạn lúc build.

### Lỗi 3. Cài plugin `@tailwindcss/vite` nhưng quên nạp file CSS vào `main.ts`

```ts
// ❌ Sai: thiếu import file CSS chứa @import "tailwindcss";
import { createApp } from 'vue'
import App from './App.vue'
createApp(App).mount('#app')

// ✅ Đúng: import file CSS gốc ngay ở điểm vào của ứng dụng
import { createApp } from 'vue'
import './styles/tokens.css'
import App from './App.vue'
createApp(App).mount('#app')
```

**Vì sao:** Vite chỉ xử lý và đưa CSS vào trang khi file `.css` đó được import trong cây module (hoặc gắn thẻ `<link>` trong `index.html`).

### Lỗi 4. Cài thêm `autoprefixer` / `postcss.config.js` không cần thiết khi đã dùng `@tailwindcss/vite`

```bash
# ❌ Thừa khi dùng Vite + Tailwind v4:
npm install tailwindcss postcss autoprefixer

# ✅ Gọn và đúng tài liệu chính thức v4:
npm install tailwindcss @tailwindcss/vite
```

**Vì sao:** Plugin `@tailwindcss/vite` đã tích hợp sẵn bộ biên dịch Lightning CSS (tự xử lý prefix trình duyệt và nén CSS) mà không cần PostCSS trung gian.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Tailwind CSS** theo tư duy *utility-first*: ghép các class nhỏ đơn nhiệm trực tiếp trên HTML/template thay vì viết CSS rời.
- **Tailwind CSS v4** dùng cách cài đặt đơn giản hơn v3: `npm install tailwindcss @tailwindcss/vite`, thêm plugin vào `vite.config.ts` và viết `@import "tailwindcss";`.
- Không còn bắt buộc `tailwind.config.js` hay `postcss.config.js` trong cấu hình mặc định.
- Tailwind **tự quét file nguồn** dạng văn bản thuần để chỉ sinh ra CSS thật sự được dùng — vì vậy **luôn viết nguyên vẹn tên class**, không ghép chuỗi động.
- Tailwind v4 hướng tới các trình duyệt hiện đại (Chrome 111+, Safari 16.4+, Firefox 128+).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của Tailwind CSS v4:

- [Tailwind CSS: Install with Vite](https://tailwindcss.com/docs/installation/using-vite): đối chiếu các bước cài `tailwindcss` + `@tailwindcss/vite`, cấu hình `vite.config.ts` và `@import "tailwindcss";`.
- [Tailwind CSS: Detecting classes in source files](https://tailwindcss.com/docs/detecting-classes-in-source-files): đối chiếu cơ chế tự quét file nguồn và quy tắc tránh ghép chuỗi động tên class.
- [Tailwind CSS: Compatibility](https://tailwindcss.com/docs/compatibility): đối chiếu phiên bản trình duyệt được Tailwind v4 hỗ trợ.

Bài tiếp theo: **02. Tư duy Utility-First (so sánh với CSS truyền thống và khi nào tách component)**.
