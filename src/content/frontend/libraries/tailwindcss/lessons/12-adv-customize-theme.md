---
title: "Tuỳ biến Theme trong Tailwind CSS v4 với @theme (CSS-first)"
navTitle: "Theme variables"
level: advanced
course: tailwindcss
part: "Part B: Nâng cao"
order: 12
goals:
  - "Hiểu cách khai báo và mở rộng theme trực tiếp trong CSS bằng @theme thay vì tailwind.config.js."
  - "Nắm được các namespace biến chuẩn: --color-*, --font-*, --spacing-*, --radius-*, --breakpoint-*."
  - "Biết cách dùng @theme inline khi muốn tham chiếu sang các biến CSS động của dark mode."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Trong Tailwind CSS v4, nếu bạn khai báo `--color-brand: #4f46e5;` bên trong khối `@theme`, utility class nào được tự động sinh ra?"
    options: ["Chỉ có biến CSS, không sinh class nào", "Các class như bg-brand, text-brand, border-brand, ring-brand", "Chỉ sinh class .color-brand", "Phải khai báo thêm trong tailwind.config.js"]
    answer: 1
    explanation: "Mọi biến theo đúng namespace --color-* trong @theme tự động trở thành utility class màu đầy đủ và được hỗ trợ kèm modifier như bg-brand/20."
  - question: "Namespace nào trong `@theme` dùng để thêm font chữ tuỳ chỉnh (tạo class `font-display`)?"
    options: ["--text-display", "--font-display", "--family-display", "--type-display"]
    answer: 1
    explanation: "Khai báo --font-display: 'Geist Variable', sans-serif; sẽ tự động sinh class font-display."
  - question: "Để xoá hoàn toàn bảng màu mặc định của Tailwind và chỉ giữ lại màu do dự án tự định nghĩa, bạn viết dòng nào trong `@theme`?"
    options: ["--color-reset: true;", "--color-*: initial;", "delete colors;", "color: none;"]
    answer: 1
    explanation: "Cú pháp --<namespace>-*: initial; reset toàn bộ giá trị mặc định của namespace đó trong Tailwind v4."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách hoạt động của khối **`@theme`** — trái tim của cấu hình CSS-first trong **Tailwind CSS v4**.
- **Biết** đặt đúng namespace (`--color-*`, `--font-*`, `--radius-*`, `--breakpoint-*`) để Tailwind tự sinh utility class tương ứng.
- **Phân biệt** khi nào dùng **`@theme`** thường và **`@theme inline`** (rất quan trọng khi kết hợp biến CSS đổi theo `.dark`).

## 2. Giải thích

### Vì sao `@theme` là thay đổi lớn nhất của Tailwind v4?

Ở Tailwind v3, mỗi khi muốn thêm màu thương hiệu hay font riêng, bạn phải mở file JavaScript `tailwind.config.js`, nhớ cấu trúc lồng `theme.extend.colors.brand`, rồi lại không truy cập được giá trị đó dễ dàng bằng CSS thuần.

Trong **Tailwind v4**, mọi tuỳ biến nằm **ngay trong file CSS** bằng khối **`@theme { ... }`**. Hãy tưởng tượng `@theme` giống như **bảng điều khiển trung tâm**: bạn cắm một sợi dây mang nhãn `--color-brand: #4F46E5;`, hệ thống tự động tạo ra cả `bg-brand`, `text-brand`, `border-brand`, `hover:bg-brand/90`, **đồng thời** giữ sẵn biến CSS `var(--color-brand)` để bạn dùng ở mọi nơi khác trong CSS.

### Bảng các namespace `@theme` thông dụng nhất

| Namespace | Ví dụ khai báo | Utility class tự sinh |
| --- | --- | --- |
| `--color-*` | `--color-brand: #4f46e5;` | `bg-brand`, `text-brand`, `border-brand`, `ring-brand` |
| `--font-*` | `--font-sans: "Geist Variable", sans-serif;` | `font-sans` |
| `--radius-*` | `--radius-card: 0.5rem;` | `rounded-card` |
| `--breakpoint-*` | `--breakpoint-3xl: 120rem;` | `3xl:grid-cols-4` |
| `--animate-*` | `--animate-fade-in: fade-in 200ms ease;` | `animate-fade-in` |

### Khi nào dùng `@theme inline`?

Nếu bạn khai báo biến CSS `:root { --bg: #fff; }` và `.dark { --bg: #0a0a0a; }`, rồi muốn dùng `bg-surface` trong Tailwind, hãy dùng **`@theme inline { --color-surface: var(--bg); }`**. Từ khoá `inline` giúp utility `bg-surface` trỏ **trực tiếp** tới `var(--bg)` ở runtime, nhờ đó khi đổi class `.dark`, màu nền đổi theo tức thì!

## 3. Cú pháp

### 3.1. Mở rộng Theme bằng `@theme`

**Lớp 1. Cú pháp tổng quát**

```css
@import "tailwindcss";

@theme {
  --color-<tokenName>: <colorValue>;
  --font-<fontName>: <fontStack>;
  --radius-<radiusName>: <sizeValue>;
}
```

> Tên biến phải bắt đầu bằng `--` và đi đúng **namespace** chuẩn của Tailwind v4 (`--color-`, `--font-`, `--radius-`, `--text-`, `--shadow-`...).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@theme { ... }` | Khối khai báo design token cho Tailwind v4 | Có | chỉ thị CSS v4 |
| `--color-<tokenName>` | Thêm màu mới vào bảng màu (tạo `bg-*`, `text-*`, `border-*`) | Tuỳ chọn | hex, `oklch(...)`, `rgb(...)` |
| `--font-<fontName>` | Ghi đè hoặc thêm font chữ mới | Tuỳ chọn | chuỗi font stack CSS |
| `--radius-<radiusName>` | Thêm mức bo góc mới | Tuỳ chọn | `rem`, `px` |

**Đọc từ trái sang phải**

```
@theme { --color-brand-primary: #4f46e5; }
│        │       │              └─ giá trị màu thật (hex hoặc oklch)
│        │       └─ tên token → sinh bg-brand-primary, text-brand-primary...
│        └─ namespace báo cho Tailwind tạo nhóm utility màu
└─ chỉ thị mở rộng theme CSS-first của v4
```

**Lớp 3a. Ví dụ tối thiểu** (thêm màu thương hiệu và font chữ)

```css
@import "tailwindcss";

@theme {
  --color-brand: #4f46e5;
  --color-brand-hover: #4338ca;
  --font-sans: "Geist Variable", "Inter", system-ui, sans-serif;
}
```

```html
<button class="rounded-md bg-brand px-4 py-2 font-sans text-sm font-medium text-white hover:bg-brand-hover">
  Get started
</button>
```

**Lớp 3b. Ví dụ thực tế** (reset namespace nếu dự án có design system riêng chặt chẽ)

```css
@import "tailwindcss";

@theme {
  /* Ví dụ chỉ muốn cho phép dùng đúng 3 màu trong dự án */
  --color-*: initial;
  --color-white: #ffffff;
  --color-ink: #0a0a0a;
  --color-brand: #4f46e5;
}
```

### 3.2. Kết nối biến CSS động Sáng/Tối bằng `@theme inline`

**Lớp 1. Cú pháp tổng quát**

```css
:root {
  --<cssVarName>: <lightValue>;
}
.dark {
  --<cssVarName>: <darkValue>;
}

@theme inline {
  --color-<aliasName>: var(--<cssVarName>);
}
```

> **Ký hiệu lạ lần đầu gặp:** từ khoá **`inline`** bảo Tailwind nhúng thẳng biểu thức `var(--<cssVarName>)` vào class thay vì giải giá trị tĩnh lúc build — đây là cách chuẩn mà `shadcn-vue` và Tailwind v4 phối hợp cho Dark Mode.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `:root` / `.dark` | Định nghĩa giá trị màu thay đổi theo theme | Có | CSS custom properties |
| `@theme inline` | Ánh xạ trực tiếp sang biến CSS động lúc chạy | Có | chỉ thị v4 |
| `--color-<aliasName>: var(--...)` | Tạo utility `bg-<aliasName>`, `text-<aliasName>` | Có | `var(--...)` |

**Đọc từ trái sang phải**

```
@theme inline { --color-surface: var(--bg); }
│      │        │                └─ trỏ thẳng tới biến :root / .dark ở runtime
│      │        └─ sinh utility bg-surface, text-surface...
│      └─ không giải sớm giá trị lúc build
└─ kết nối hoàn hảo giữa Design Tokens và Tailwind v4
```

**Lớp 3. Ví dụ cụ thể** (card không cần viết lặp lại `dark:` ở từng thẻ)

```css
:root {
  --surface: #ffffff;
  --surface-fg: #0a0a0a;
  --surface-border: #eaeaea;
}

.dark {
  --surface: #111111;
  --surface-fg: #ededed;
  --surface-border: #262626;
}

@theme inline {
  --color-surface: var(--surface);
  --color-surface-fg: var(--surface-fg);
  --color-surface-border: var(--surface-border);
}
```

```html
<!-- Tự động đổi màu theo Light/Dark mà không cần lặp dark: -->
<div class="rounded-lg border border-surface-border bg-surface p-4 text-surface-fg">
  Semantic surface card
</div>
```

### 3.3. Dùng lại biến `@theme` trong CSS thường và Component

Một lợi ích lớn của `@theme` so với `tailwind.config.js` cũ là mọi biến khai báo trong `@theme` đều trở thành **CSS custom properties thật** ở `:root`. Bạn có thể tham chiếu thẳng chúng trong CSS tuỳ chỉnh, SVG, hoặc animation mà không phải đồng bộ thủ công ở hai nơi.

```css
@import "tailwindcss";

@theme {
  --color-brand: #4f46e5;
  --color-brand-soft: #eef2ff;
  --radius-card: 0.5rem;
}

/* Dùng trực tiếp biến sinh từ @theme trong CSS thuần khi cần */
.callout-accent {
  border-left: 3px solid var(--color-brand);
  background-color: var(--color-brand-soft);
  border-radius: var(--radius-card);
}
```

> **Ghi chú tương thích:** nếu dự án bắt buộc phải dùng lại file `tailwind.config.js` cũ từ v3 khi đang di chuyển dần, Tailwind v4 vẫn hỗ trợ chỉ thị `@config "./tailwind.config.js";` — nhưng với dự án mới hãy ưu tiên hoàn toàn `@theme`.

## 4. Lỗi thường gặp

### Lỗi 1. Khai báo biến CSS trong `:root` rồi mong Tailwind tự sinh class `bg-*`

```css
/* ❌ Sai: đặt trong :root chỉ tạo biến CSS thuần, KHÔNG sinh class bg-brand */
:root {
  --color-brand: #4f46e5;
}

/* ✅ Đúng: đặt trong @theme */
@theme {
  --color-brand: #4f46e5;
}
```

**Vì sao:** Chỉ các biến nằm trong khối `@theme` mới được engine v4 biên dịch thành utility class.

### Lỗi 2. Đặt sai namespace (thiếu tiền tố `--color-`)

```css
/* ❌ Sai: không có namespace --color-, Tailwind không biết đây là màu */
@theme {
  --brand: #4f46e5;
}

/* ✅ Đúng: dùng đúng tiền tố --color-* */
@theme {
  --color-brand: #4f46e5;
}
```

**Vì sao:** Tailwind v4 dùng tiền tố namespace để phân biệt màu, font, radius, breakpoint và shadow.

### Lỗi 3. Dùng `@theme` thường (không có `inline`) để trỏ vào biến đổi theo `.dark`

```css
/* ⚠️ Nếu bỏ inline, một số tình huống Tailwind có thể tạo vòng tham chiếu hoặc không đổi động đúng ý */
@theme inline {
  --color-surface: var(--surface);
}
```

**Vì sao:** `@theme inline` đảm bảo utility class luôn dùng đúng `var(--surface)` trực tiếp ở trình duyệt.

### Lỗi 4. Đặt `@theme` bên trong `@media` hoặc selector CSS

```css
/* ❌ Sai: @theme luôn phải nằm ở cấp cao nhất (top-level) của file CSS */
.dark {
  @theme {
    --color-brand: #818cf8;
  }
}

/* ✅ Đúng: đổi giá trị biến trong .dark, còn @theme inline đặt ở top-level */
.dark {
  --brand: #818cf8;
}
```

**Vì sao:** `@theme` là chỉ thị cấu hình toàn cục của Tailwind v4, không phải rule CSS runtime thông thường.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`@theme`** thay thế phần lớn `tailwind.config.js` trong Tailwind CSS v4 theo hướng **CSS-first**.
- Đặt đúng namespace (`--color-*`, `--font-*`, `--radius-*`, `--breakpoint-*`, `--animate-*`) để tự sinh utility class.
- Dùng **`--color-*: initial;`** nếu muốn xoá bảng màu mặc định và chỉ dùng bảng màu riêng.
- Dùng **`@theme inline`** khi ánh xạ utility vào biến CSS động đổi theo `:root` / `.dark`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho mục *Theme variables*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu cú pháp `@theme`, `@theme inline`, namespaces và cách reset theme mặc định.

Bài tiếp theo: **13. Custom Utilities (`@utility`) & Plugins (`@plugin`) trong Tailwind v4**.
