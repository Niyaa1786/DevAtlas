---
title: "Custom Utilities (@utility) và Plugins (@plugin) trong Tailwind CSS v4"
navTitle: "Custom utilities and plugins"
level: advanced
course: tailwindcss
part: "Part B: Nâng cao"
order: 13
goals:
  - "Hiểu cách tạo utility class riêng bằng @utility trong Tailwind CSS v4 (thay cho @layer utilities cũ)."
  - "Biết ưu điểm của @utility: tự động hỗ trợ hover:, md:, dark:, group-hover: và chỉ sinh CSS khi được dùng."
  - "Biết cách nạp plugin chính thức bằng chỉ thị CSS @plugin trong v4 (thay cho mảng plugins trong JS config)."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Trong Tailwind CSS v4, chỉ thị nào được khuyên dùng để tạo một custom utility mới hoạt động đầy đủ với hover:, md: và dark:?"
    options: ["@layer utilities { .foo {} }", "@utility foo { ... }", "@mixin foo { ... }", "@extend foo { ... }"]
    answer: 1
    explanation: "@utility là chỉ thị hạng nhất trong Tailwind v4: tự động hỗ trợ mọi variant (hover:, md:, dark:) và chỉ sinh CSS khi class thực sự xuất hiện trong mã nguồn."
  - question: "Nếu bạn định nghĩa `@utility scrollbar-hidden { ... }` nhưng không dùng nó ở bất kỳ file HTML/Vue nào, điều gì xảy ra lúc build?"
    options: ["Tailwind vẫn đưa nó vào file CSS cuối", "Tailwind tự động bỏ qua (tree-shake) khỏi file CSS cuối", "Vite báo lỗi biên dịch", "Trình duyệt tự chạy JavaScript xoá đi"]
    answer: 1
    explanation: "Giống như mọi utility có sẵn của Tailwind, custom @utility chỉ được sinh vào CSS build khi có mặt trong file nguồn."
  - question: "Cách nạp một plugin Tailwind tương thích v4 (như @tailwindcss/typography) trong file CSS chính là gì?"
    options: ["plugins: [require('@tailwindcss/typography')] trong tailwind.config.js", "@plugin \"@tailwindcss/typography\"; trong file CSS chính", "import typography from 'tailwindcss/plugin' trong main.ts", "Không thể dùng plugin trong Tailwind v4"]
    answer: 1
    explanation: "Tailwind v4 hỗ trợ chỉ thị @plugin ngay trong file CSS chính theo hướng CSS-first."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách dùng chỉ thị **`@utility`** để mở rộng bộ class của Tailwind CSS v4 khi gặp thuộc tính CSS chưa có sẵn.
- **Biết** cách tạo cả utility **đơn** (tên cố định như `scrollbar-hidden`) lẫn utility hỗ trợ variant (`hover:`, `md:`, `dark:`).
- **Biết** nạp plugin CSS-first bằng **`@plugin`** và phân biệt với `@layer base`.

## 2. Giải thích

### Vì sao `@layer utilities` cũ được thay bằng `@utility`?

Ở Tailwind v3, khi cần thêm một thuộc tính CSS mà Tailwind chưa có sẵn (như ẩn thanh cuộn `scrollbar-width: none` hay `content-visibility: auto`), bạn viết class thường trong `@layer utilities { .my-util { ... } }`. Nhưng cách đó không thực sự "hiểu" hệ thống của Tailwind v4.

Hãy tưởng tượng bạn muốn bổ sung thêm một **món đồ nghề mới** vào hộp dụng cụ Tailwind. **`@utility`** giống như **đăng ký chính thức món đồ nghề đó vào catalog**: nó không chỉ xuất hiện trong CSS, mà còn **tự động** ghép được với `hover:`, `md:`, `dark:`, `group-hover:`, và nếu dự án không dùng thì tự động được lược bỏ khi build.

### Phân biệt 3 chỉ thị mở rộng CSS trong Tailwind v4

| Chỉ thị | Mục đích | Ví dụ |
| --- | --- | --- |
| `@layer base` | Style nền cho thẻ HTML gốc (`html`, `body`, `h1`...) | `body { background: var(--bg); }` |
| `@utility` | Tạo utility class mới có hỗ trợ đầy đủ variant | `@utility scrollbar-hidden { ... }` |
| `@plugin` | Nạp plugin bên ngoài (ví dụ `@tailwindcss/typography`) | `@plugin "@tailwindcss/typography";` |

### Khi nào KHÔNG nên viết `@utility`?

Đừng viết `@utility` cho một tổ hợp class mà bạn chỉ muốn tái sử dụng cho cả thẻ card hoặc nút bấm. Với UI component hoàn chỉnh, hãy tách thành **Vue component** (`BaseCard.vue`, `BaseButton.vue`). `@utility` chỉ dành cho **1 kỹ thuật CSS nhỏ đơn lẻ** mà Tailwind chưa cung cấp sẵn.

## 3. Cú pháp

### 3.1. Tạo Custom Utility bằng `@utility`

**Lớp 1. Cú pháp tổng quát**

```css
@import "tailwindcss";

@utility <utilityName> {
  <cssProperty>: <cssValue>;
  /* hỗ trợ CSS nesting chuẩn cho pseudo-element */
  &::<pseudoElement> {
    <cssProperty>: <cssValue>;
  }
}
```

> Lưu ý: `<utilityName>` viết **không có dấu chấm `.`** ở phía trước (ví dụ viết `@utility scrollbar-hidden`, không viết `@utility .scrollbar-hidden`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@utility` | Chỉ thị đăng ký utility class hạng nhất của Tailwind v4 | Có | chỉ thị CSS v4 |
| `<utilityName>` | Tên class (dạng kebab-case, không dấu chấm) | Có | tên định danh hợp lệ |
| `<cssProperty>: <cssValue>` | Các thuộc tính CSS bên trong utility | Có | CSS chuẩn |
| `&::...` | CSS nesting cho pseudo-element hoặc pseudo-class | Tuỳ chọn | `&::-webkit-scrollbar`, `&:hover`... |

**Đọc từ trái sang phải**

```
@utility scrollbar-hidden { scrollbar-width: none; }
│        │                  └─ thuộc tính CSS sẽ áp dụng (và dùng được với md:, hover:...)
│        └─ tên class KHÔNG có dấu chấm ở đầu
└─ đăng ký utility mới với engine Tailwind v4
```

**Lớp 3a. Ví dụ tối thiểu** (ẩn thanh cuộn nhưng vẫn cuộn được nội dung)

```css
@import "tailwindcss";

@utility scrollbar-hidden {
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
}
```

```html
<!-- Dùng được trực tiếp và tự hỗ trợ cả responsive variant -->
<div class="flex gap-3 overflow-x-auto scrollbar-hidden md:overflow-visible">
  <span class="shrink-0 rounded-full bg-neutral-100 px-3 py-1 text-xs">Vue</span>
  <span class="shrink-0 rounded-full bg-neutral-100 px-3 py-1 text-xs">TypeScript</span>
  <span class="shrink-0 rounded-full bg-neutral-100 px-3 py-1 text-xs">Tailwind</span>
</div>
```

**Lớp 3b. Ví dụ thực tế** (utility căn chữ đẹp + tối ưu render danh sách dài)

```css
@utility content-auto {
  content-visibility: auto;
  contain-intrinsic-size: auto 320px;
}

@utility flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### 3.2. Nạp Plugin bằng `@plugin` và style gốc với `@layer base`

**Lớp 1. Cú pháp tổng quát**

```css
@import "tailwindcss";
@plugin "<packageName>";

@layer base {
  <htmlTag> {
    <cssProperty>: <cssValue>;
  }
}
```

> Khi dùng plugin như `@tailwindcss/typography` (tạo bộ class `prose` cho bài viết dài), bạn vẫn phải cài gói bằng `npm install @tailwindcss/typography` trước khi viết `@plugin`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@plugin "<packageName>"` | Nạp plugin Tailwind v4 ngay trong file CSS | Tuỳ chọn | tên gói npm tương thích v4 |
| `@layer base` | Gom các rule đặt lại / mặc định cho thẻ HTML gốc | Tuỳ chọn | `html`, `body`, `button`, `h1`... |

**Đọc từ trái sang phải**

```
@plugin "@tailwindcss/typography";
│       └─ tên gói plugin npm đã cài trong package.json
└─ chỉ thị nạp plugin CSS-first của Tailwind v4
```

**Lớp 3. Ví dụ cụ thể** (cấu hình thực tế của file CSS chính cho dự án docs)

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: var(--font-sans);
    background-color: var(--bg);
    color: var(--fg);
  }
}

/* Ví dụ nếu dự án cài @tailwindcss/typography:
@plugin "@tailwindcss/typography";
*/
```

### 3.3. Bảng so sánh: Custom Utility vs Vue Component vs `@apply`

| Tình huống | Giải pháp đúng chuẩn | Ví dụ |
| --- | --- | --- |
| Một thuộc tính/kỹ thuật CSS nhỏ Tailwind chưa có | **`@utility`** | `scrollbar-hidden`, `content-auto` |
| Khối UI hoàn chỉnh lặp lại nhiều nơi | **Vue component** | `BaseButton.vue`, `UserCard.vue` |
| Thẻ HTML sinh động từ Markdown/CMS | **`@apply`** (hạn chế) | `.lesson-prose h2 { ... }` |
| Thiết lập mặc định cho `html`, `body` | **`@layer base`** | `body { background: var(--bg); }` |

```css
/* Ví dụ kết hợp @utility với pseudo-class & variant */
@utility focus-ring {
  &:focus-visible {
    outline: 2px solid var(--accent-brand);
    outline-offset: 2px;
  }
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Thêm dấu chấm `.` trước tên trong `@utility`

```css
/* ❌ Sai cú pháp: Tailwind báo lỗi vì có dấu chấm */
@utility .scrollbar-hidden {
  scrollbar-width: none;
}

/* ✅ Đúng: không có dấu chấm */
@utility scrollbar-hidden {
  scrollbar-width: none;
}
```

**Vì sao:** Cú pháp `@utility` nhận **tên token** chứ không phải CSS class selector.

### Lỗi 2. Đặt CSS Reset bên ngoài `@layer base`

```css
/* ❌ Nguy hiểm: rule nằm ngoài @layer sẽ có độ ưu tiên CAO HƠN mọi utility của Tailwind! */
p {
  margin: 0;
}

/* ✅ Đúng: bọc trong @layer base để utility như mb-4, mt-2 luôn ghi đè được */
@layer base {
  p {
    margin: 0;
  }
}
```

**Vì sao:** Trong CSS Cascade Layers (`@layer`), mọi rule không nằm trong layer đều thắng các rule nằm trong `@layer utilities`.

### Lỗi 3. Dùng `@utility` để bọc cả một card phức tạp

```css
/* ❌ Sai mục đích: nên tách thành UserCard.vue thay vì tạo @utility user-card */
@utility user-card {
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e5e5;
}
```

**Vì sao:** Custom utility chỉ nên giải quyết một kỹ thuật CSS nguyên tử chưa có sẵn trong Tailwind.

### Lỗi 4. Dùng `@plugin` khi chưa cài package bằng npm

```css
/* ❌ Sẽ báo lỗi không tìm thấy module khi chạy vite */
@plugin "@tailwindcss/forms";
```

**Vì sao:** `@plugin` chỉ nạp plugin từ `node_modules`; bạn vẫn cần chạy `npm install @tailwindcss/forms` trước (cần kiểm tra khả năng tương thích v4 của từng plugin bên thứ ba).

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`@utility <name>`** (không dấu chấm) là cách chuẩn để thêm custom utility trong Tailwind v4 — tự hỗ trợ mọi variant và tự tree-shake lúc build.
- Dùng **`@layer base`** cho style mặc định của thẻ HTML gốc (`html`, `body`) để không ghi đè mất utility class.
- Dùng **`@plugin "<pkg>"`** để nạp plugin tương thích v4 ngay trong file CSS chính.
- Không dùng `@utility` để thay thế cho **Vue component**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho *Adding custom styles*, `@utility` và `@plugin`):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu cách khai báo `@utility`, `@layer base` và nạp plugin bằng `@plugin` trong v4.

Bài tiếp theo: **14. Transition & Animation (tích hợp sẵn và tự viết `@keyframes` trong `@theme`)**.
