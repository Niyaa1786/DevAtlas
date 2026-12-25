---
title: "Dark Mode trong Tailwind CSS v4: hệ thống và nút bật/tắt thủ công (.dark)"
navTitle: "Dark mode"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 8
goals:
  - "Hiểu 2 chế độ Dark Mode trong Tailwind CSS v4: theo hệ điều hành (mặc định) và bật/tắt bằng class .dark."
  - "Biết khai báo @custom-variant dark (&:where(.dark, .dark *)); đúng cú pháp Tailwind v4."
  - "Biết kết hợp màu sáng/tối hài hoà bằng cặp class nền/viền/chữ (bg-white dark:bg-neutral-950) và lưu theme an toàn."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Mặc định trong Tailwind CSS v4 (khi không cấu hình thêm), variant `dark:` kích hoạt dựa trên yếu tố nào?"
    options: ["Class .dark trên thẻ <html>", "Cài đặt sáng/tối của hệ điều hành (prefers-color-scheme: dark)", "Giờ hệ thống sau 18:00", "Thuộc tính data-mode='night'"]
    answer: 1
    explanation: "Mặc định Tailwind v4 dùng media query prefers-color-scheme: dark. Muốn bật/tắt thủ công bằng class .dark, bạn phải khai báo @custom-variant dark."
  - question: "Dòng CSS nào kích hoạt Dark Mode theo class .dark trong Tailwind CSS v4?"
    options: ["darkMode: 'class' trong file tailwind.config.js", "@custom-variant dark (&:where(.dark, .dark *)); trong file CSS chính", "@import 'tailwindcss/dark';", "@media dark { ... }"]
    answer: 1
    explanation: "Tailwind v4 cấu hình CSS-first ngay trong file CSS bằng @custom-variant dark (&:where(.dark, .dark *));."
  - question: "Trong dark mode, lời khuyên nào giúp giao diện đẹp và dễ đọc lâu hơn?"
    options: ["Dùng nền đen tuyền #000 và chữ trắng chói #FFF ở mọi nơi", "Dùng nền tối mềm (như neutral-950 / #0A0A0A), viền mảnh tối (neutral-800) và chữ trắng dịu (neutral-100)", "Chỉ đổi màu nền, giữ nguyên chữ đen", "Giảm độ tương phản xuống rất thấp"]
    answer: 1
    explanation: "Nền tối mềm kèm chữ sáng dịu giảm hiện tượng chói/lóa mắt khi đọc tài liệu ban đêm."
---

## 1. Mục tiêu bài học

- **Hiểu** cách Tailwind CSS v4 xử lý `dark:` theo mặc định (`prefers-color-scheme`) và khi muốn làm **nút gạt sáng/tối**.
- **Cấu hình đúng** cú pháp v4 bằng **`@custom-variant dark (&:where(.dark, .dark *));`** (không dùng `darkMode: 'class'` cũ của v3).
- **Thiết kế** cặp màu sáng/tối sạch sẽ và kết nối an toàn với nút theme (ví dụ `useDark` của VueUse).

## 2. Giải thích

### Vì sao Dark Mode không chỉ là "đảo đen thành trắng"?

Nhiều người mới bật dark mode bằng cách đặt `bg-black text-white` cho toàn bộ trang. Nhưng chữ `#FFFFFF` chói gắt trên nền `#000000` dễ làm **mỏi mắt** khi đọc lâu.

Hãy tưởng tượng bạn chuyển từ **đọc sách dưới ánh đèn bàn** (Light mode: giấy sáng, mực tối) sang **đọc trên màn hình máy đọc sách ban đêm** (Dark mode: nền xám-than mềm `#0A0A0A` / `#111111`, đường viền mảnh `#262626`, chữ sáng dịu `#EDEDED`). Mọi bề mặt vẫn có **tầng sáng/tối** rõ ràng để mắt dễ phân biệt card, sidebar và nền chính.

### Điểm khác biệt lớn nhất giữa Tailwind v3 và v4

| Cách cấu hình | Tailwind v3 (cũ) | Tailwind v4 (mới — dùng trong dự án này) |
| --- | --- | --- |
| Mặc định | `prefers-color-scheme` | `prefers-color-scheme` |
| Bật bằng class `.dark` | `darkMode: 'class'` trong `tailwind.config.js` | **`@custom-variant dark (&:where(.dark, .dark *));`** trong file CSS |
| Bật bằng `data-theme` | `darkMode: ['selector', '[data-theme="dark"]']` | `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));` |

> **Thực tế ngay trong dự án này:** nếu mở file `src/styles/tokens.css`, bạn sẽ thấy dòng số 3 chính là `@custom-variant dark (&:where(.dark, .dark *));`!

## 3. Cú pháp

### 3.1. Kích hoạt thủ công bằng class `.dark` trong Tailwind v4

**Lớp 1. Cú pháp tổng quát**

```css
/* File: <mainCssPath> */
@import "tailwindcss";

@custom-variant dark (&:where(.<darkClassName>, .<darkClassName> *));
```

> **Ký hiệu lạ lần đầu gặp:** `@custom-variant` là chỉ thị mới của Tailwind v4 cho phép định nghĩa lại điều kiện kích hoạt của variant (`dark:`). Bộ chọn `:where(.dark, .dark *)` giữ độ ưu tiên CSS (*specificity*) thấp để không gây xung đột với các class khác.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@custom-variant dark` | Ghi đè cách kích hoạt của tiền tố `dark:` | Có | chỉ thị Tailwind v4 |
| `&:` | Tham chiếu tới chính phần tử có class `dark:*` | Có | CSS nesting |
| `where(.<darkClassName>, .<darkClassName> *)` | Áp dụng khi chính phần tử **hoặc** thẻ cha (thường là `<html>`) có class `.dark` | Có | CSS selector |

**Đọc từ trái sang phải**

```
@custom-variant dark (&:where(.dark, .dark *));
│               │     │       │      └─ hoặc bất kỳ phần tử con nào bên trong .dark
│               │     │       └─ chính thẻ có class .dark
│               │     └─ không làm tăng specificity CSS
│               └─ tên variant cần tuỳ biến
└─ chỉ thị cấu hình CSS-first của Tailwind v4
```

**Lớp 3. Ví dụ cụ thể** (file CSS chính + thẻ HTML bật `.dark` trên `<html>`)

```css
/* src/styles/tokens.css */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

```html
<!-- Khi thêm class="dark" vào <html>, mọi class dark:* bên trong đều tự kích hoạt -->
<html lang="vi" class="dark">
  <body class="bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
    <p>Light or dark depending on html.dark!</p>
  </body>
</html>
```

### 3.2. Phối cặp màu Sáng / Tối với `dark:<utility>`

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<lightBg> <lightText> <lightBorder> dark:<darkBg> dark:<darkText> dark:<darkBorder>">
  <contentText>
</element>
```

> Quy tắc dễ nhớ: **luôn đi theo cặp**. Đã đổi nền (`bg-white dark:bg-neutral-900`) thì phải đi kèm đổi màu chữ (`text-neutral-900 dark:text-neutral-100`) và viền (`border-neutral-200 dark:border-neutral-800`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<lightBg>` / `dark:<darkBg>` | Màu nền sáng và tối | Nên có | `bg-white dark:bg-neutral-950` |
| `<lightText>` / `dark:<darkText>` | Màu chữ sáng và tối | Nên có | `text-neutral-900 dark:text-neutral-100` |
| `<lightBorder>` / `dark:<darkBorder>` | Màu viền hairline sáng/tối | Tuỳ chọn | `border-neutral-200 dark:border-neutral-800` |

**Đọc từ trái sang phải**

```
class="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
│      │          │      │                  │        │   │                       └─ nền card tối mềm
│      │          │      │                  │        │   └─ viền mảnh tối sắc nét
│      │          │      │                  │        └─ padding 16px dùng chung cả 2 theme
│      │          │      │                  └─ nền card sáng
│      │          │      └─ viền xám nhạt
│      │          └─ viền 1px
│      └─ bo góc 8px
└─ card tự động chuyển màu mượt mà giữa Light và Dark mode
```

**Lớp 3a. Ví dụ tối thiểu** (một thẻ `Post` hỗ trợ đầy đủ 2 chế độ)

```html
<article class="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
  <h2 class="text-base font-semibold text-neutral-900 dark:text-neutral-100">
    Dark mode ready
  </h2>
  <p class="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
    Clean contrast in both light and dark themes.
  </p>
</article>
```

**Lớp 3b. Ví dụ thực tế** (kết hợp `dark:` với màu nhấn `indigo` và `hover:` cho nút bấm)

```html
<button
  class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:text-neutral-950"
>
  Toggle theme
</button>
```

### 3.3. Bảng cặp màu Sáng / Tối thực tế theo phong cách Vercel / Stripe Docs

| Thành phần | Light mode | Dark mode |
| --- | --- | --- |
| Nền trang chính | `bg-white` | `dark:bg-neutral-950` |
| Nền phụ (sidebar, card) | `bg-neutral-50` | `dark:bg-neutral-900` |
| Đường viền hairline 1px | `border-neutral-200` | `dark:border-neutral-800` |
| Chữ chính | `text-neutral-900` | `dark:text-neutral-100` |
| Chữ phụ | `text-neutral-600` | `dark:text-neutral-400` |
| Link / Accent nhấn | `text-indigo-600` | `dark:text-indigo-400` |

```ts
// Ví dụ lưu theme an toàn trong composable Vue (bọc try/catch khi dùng localStorage)
export function applyDarkClass(isDark: boolean): void {
  document.documentElement.classList.toggle('dark', isDark)
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  } catch {
    // Bỏ qua lỗi khi trình duyệt chặn localStorage (chế độ ẩn danh nghiêm ngặt)
  }
}

// Đọc lại lựa chọn ban đầu khi tải trang (fallback về preferences của hệ điều hành)
export function getInitialDark(): boolean {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') return saved === 'dark'
  } catch {
    // bỏ qua lỗi storage
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên dòng `@custom-variant dark` khi làm nút chuyển theme

```css
/* ❌ Trong Tailwind v4, nếu thiếu dòng @custom-variant dark thì bấm gắn class="dark"
   vào <html> sẽ KHÔNG có tác dụng (nó chỉ nghe theo OS)! */
@import "tailwindcss";

/* ✅ Đúng: khai báo rõ ràng ngay sau @import */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

**Vì sao:** Đây là thay đổi rất hay khiến người dùng nâng cấp từ v3 sang v4 bối rối.

### Lỗi 2. Đổi màu nền `dark:bg-neutral-900` nhưng quên đổi màu chữ

```html
<!-- ❌ Chữ tối trên nền tối → không đọc được gì! -->
<div class="bg-white text-neutral-900 dark:bg-neutral-900">
  Hidden text in dark mode
</div>

<!-- ✅ Đúng: luôn đi đủ cặp bg + text + border -->
<div class="bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
  Readable in both themes
</div>
```

**Vì sao:** `dark:bg-*` không tự động đảo ngược màu chữ của phần tử.

### Lỗi 3. Dùng `darkMode: 'class'` trong `tailwind.config.js` ở v4

```js
// ❌ Cấu hình kiểu cũ của Tailwind v3 (v4 không tự đọc tailwind.config.js)
export default {
  darkMode: 'class',
}
```

**Vì sao:** Tailwind v4 dùng mô hình CSS-first ngay trong file `.css` chính.

### Lỗi 4. Đặt `shadow-lg` dày đặc trong Dark Mode

```html
<!-- ❌ Bóng đen rất khó nhìn trên nền tối -->
<div class="rounded-lg bg-white p-4 shadow-md dark:bg-neutral-900">Card</div>

<!-- ✅ Tốt hơn: dùng viền hairline 1px để tách lớp rõ ràng ở cả 2 theme -->
<div class="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
  Card
</div>
```

**Vì sao:** Phong cách Vercel/Stripe tách lớp card trên nền tối bằng **độ chênh màu nền + viền 1px** thay vì bóng đổ.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Mặc định Tailwind v4 bật `dark:` theo **cài đặt hệ điều hành** (`prefers-color-scheme`).
- Muốn bật/tắt bằng nút bấm gắn class `.dark`, thêm **`@custom-variant dark (&:where(.dark, .dark *));`** ngay sau `@import "tailwindcss";`.
- Luôn viết màu theo cặp **nền + chữ + viền** (`bg-white dark:bg-neutral-900`, `text-neutral-900 dark:text-neutral-100`, `border-neutral-200 dark:border-neutral-800`).
- Ưu tiên nền tối mềm (`neutral-900`/`950`) và **viền mảnh 1px** thay vì bóng đổ dày trong dark mode.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho mục *Dark mode*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu cơ chế `dark:` mặc định và cấu hình `@custom-variant dark` trong Tailwind v4.

Bài tiếp theo: **09. Borders, Radius, Shadows & Rings (`border`, `rounded`, `shadow`, `ring`)**.
