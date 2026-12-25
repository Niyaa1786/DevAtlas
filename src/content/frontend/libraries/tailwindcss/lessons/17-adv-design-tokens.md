---
title: "Design Tokens với CSS Variables & Tailwind v4: một nguồn sự thật duy nhất"
navTitle: "Design tokens"
level: advanced
course: tailwindcss
part: "Part B: Nâng cao"
order: 17
goals:
  - "Hiểu kiến trúc 3 tầng token (primitive → semantic → component) để dễ đổi theme và bảo trì lâu dài."
  - "Tổ chức được MỘT file tokens.css duy nhất kết hợp @import \"tailwindcss\", @custom-variant dark và @theme inline."
  - "Áp dụng đúng token ngữ nghĩa (bg, fg, border, accent, callout info/warning/error/success) trên toàn dự án."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Ưu điểm lớn nhất của việc đặt tên token theo ngữ nghĩa (`--bg`, `--fg`, `--border-hairline`) thay vì màu cứng (`--white`, `--black`) là gì?"
    options: ["Ít ký tự hơn", "Khi chuyển sang Dark Mode hoặc đổi thương hiệu, bạn chỉ sửa giá trị biến ở MỘT chỗ mà không phải sửa tên class ở hàng trăm component", "Làm file HTML chạy nhanh gấp đôi", "Không cần dùng @import \"tailwindcss\";"]
    answer: 1
    explanation: "Token ngữ nghĩa mô tả VAI TRÒ của màu (nền, chữ chính, chữ phụ, viền), tách biệt khỏi giá trị hex cụ thể."
  - question: "Nên đặt Design Tokens toàn bộ ứng dụng ở đâu để tránh lệch màu giữa các trang?"
    options: ["Rải rác ở từng file .vue", "Tập trung trong MỘT file CSS duy nhất (ví dụ src/styles/tokens.css)", "Ghi cứng mã hex trực tiếp trong từng template", "Trong file README.md"]
    answer: 1
    explanation: "Single source of truth (một nguồn sự thật duy nhất) đảm bảo mọi component và theme luôn đồng bộ."
  - question: "Để màu semantic tự động cập nhật khi class `.dark` đổi lúc chạy mà vẫn dùng được class Tailwind sạch sẽ (`bg-surface`, `text-brand`), bạn dùng chỉ thị nào?"
    options: ["@theme inline { --color-surface: var(--bg); }", "@layer base { --color-surface: #fff; }", "@apply bg-white;", "@plugin 'tokens';"]
    answer: 0
    explanation: "@theme inline kết nối utility class Tailwind thẳng tới CSS custom property đổi động theo :root / .dark."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** vai trò của **Design Tokens** và vì sao dự án chuyên nghiệp luôn giữ **một file `tokens.css` duy nhất** làm *single source of truth*.
- **Thiết kế** hệ thống token 3 nhóm rõ ràng: **bề mặt & chữ**, **màu nhấn duy nhất (accent)**, và **ngữ nghĩa callout** (`info`, `warning`, `error`, `success`).
- **Kết nối** mượt mà CSS Variables với Tailwind CSS v4 qua **`@theme inline`** để cả Light Mode lẫn Dark Mode đồng bộ tuyệt đối.

## 2. Giải thích

### Vì sao Design Tokens là "bước tốt nghiệp" của CSS & Tailwind?

Ở các bài cơ bản, bạn viết thẳng `bg-white dark:bg-neutral-950`, `text-neutral-900 dark:text-neutral-100`, `border-neutral-200 dark:border-neutral-800` ở từng thẻ. Cách này ổn khi dự án nhỏ. Nhưng khi ứng dụng có 50 màn hình, nếu một ngày designer muốn đổi nền sáng từ `#FFFFFF` sang `#F6F5F1` (ấm dịu mắt hơn) hoặc đổi màu nhấn từ Indigo sang Emerald, việc đi tìm sửa hàng trăm chỗ rất dễ sót.

Hãy tưởng tượng Design Tokens giống như **hệ thống đặt biệt danh trong danh bạ điện thoại**. Thay vì thuộc lòng số `0901-234-567` ở khắp nơi, bạn chỉ lưu **`--accent-brand`** một lần duy nhất. Khi đổi số điện thoại (đổi mã màu), bạn sửa đúng **một dòng** trong `tokens.css` là toàn bộ ứng dụng tự cập nhật.

### Kiến trúc 3 nhóm token chuẩn (đang dùng ngay trong dự án DevAtlas này!)

| Nhóm token | Vai trò | Ví dụ Light / Dark |
| --- | --- | --- |
| **Bề mặt & Chữ** | Nền chính, nền phụ, viền mảnh, chữ chính/phụ | `--bg`, `--bg-subtle`, `--border-hairline`, `--fg`, `--fg-muted` |
| **Accent duy nhất** | Link, vạch active sidebar, nút chính | `--accent-brand`: `#4F46E5` / `#818CF8` |
| **Ngữ nghĩa (Semantic)** | Callout info, warning, error, success | `--info`, `--warning`, `--error`, `--success` |

### Quy tắc tiết chế màu sắc kiểu Stripe Docs / Vercel

Dùng **1 màu nhấn duy nhất** (ví dụ Indigo) cho hành động chính; giữ 90% giao diện là bảng màu đơn sắc (nền/viền/chữ trung tính). Nhờ đó nội dung học tập và code nổi bật rõ ràng, đọc lâu không mỏi mắt.

## 3. Cú pháp

### 3.1. Cấu trúc chuẩn của file `src/styles/tokens.css`

**Lớp 1. Cú pháp tổng quát**

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --<surfaceToken>: <lightHex>;
  --<accentToken>: <lightAccentHex>;
  --<semanticToken>: <lightSemanticHex>;
}

.dark {
  --<surfaceToken>: <darkHex>;
  --<accentToken>: <darkAccentHex>;
}
```

> Tất cả biến dùng tên theo **vai trò** (`--bg`, `--fg`, `--border-hairline`, `--accent-brand`), **không** đặt tên theo màu vật lý (`--light-gray`, `--purple`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@import "tailwindcss";` | Nạp engine Tailwind CSS v4 | Có | chỉ thị CSS |
| `@custom-variant dark (...)` | Cho phép bật/tắt `.dark` thủ công | Có | chỉ thị v4 |
| `:root { ... }` | Giá trị token cho chế độ sáng (Light mode) | Có | CSS custom properties |
| `.dark { ... }` | Ghi đè giá trị token cho chế độ tối (Dark mode) | Có | CSS custom properties |

**Đọc từ trái sang phải**

```
:root { --border-hairline: #DEDCD3; }  →  .dark { --border-hairline: #262626; }
│       │                  │              │       └─ màu viền mảnh khi bật dark mode
│       │                  │              └─ chỉ đổi giá trị, GIỮ NGUYÊN tên biến
│       │                  └─ màu viền mảnh khi ở light mode
│       └─ tên token theo vai trò (hairline border)
└─ phạm vi gốc của toàn tài liệu
```

**Lớp 3. Ví dụ cụ thể** (bản rút gọn thực tế của `tokens.css` cho nền tảng tài liệu)

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg: #FFFFFF;
  --bg-subtle: #FAFAFA;
  --border-hairline: #EAEAEA;
  --fg: #0A0A0A;
  --fg-muted: #666666;
  --accent-brand: #4F46E5;
  --info: #2563EB;
  --warning: #D97706;
  --error: #DC2626;
  --success: #16A34A;
}

.dark {
  --bg: #0A0A0A;
  --bg-subtle: #111111;
  --border-hairline: #262626;
  --fg: #EDEDED;
  --fg-muted: #A1A1A1;
  --accent-brand: #818CF8;
}
```

### 3.2. Ánh xạ token sang Utility Class bằng `@theme inline`

**Lớp 1. Cú pháp tổng quát**

```css
@theme inline {
  --color-<utilityName>: var(--<tokenName>);
  --font-<fontUtility>: var(--<fontToken>);
  --radius-<radiusUtility>: var(--<radiusToken>);
}
```

> Sau khi ánh xạ, bạn dùng thẳng class Tailwind như `bg-surface`, `text-brand`, `border-hairline`, `font-sans` — **không cần viết lặp `dark:`** trên từng component nữa!

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@theme inline` | Giữ nguyên tham chiếu động `var(--...)` lúc chạy | Có | chỉ thị Tailwind v4 |
| `--color-<utilityName>` | Tên class màu (`bg-<utilityName>`, `text-<utilityName>`) | Tuỳ chọn | `var(--...)` |
| `--font-<fontUtility>` | Tên class font (`font-sans`, `font-mono`) | Tuỳ chọn | `var(--...)` |
| `--radius-<radiusUtility>` | Tên class bo góc (`rounded-card`, `rounded-control`) | Tuỳ chọn | `var(--...)` |

**Đọc từ trái sang phải**

```
@theme inline { --color-accent: var(--accent-brand); }
│      │        │               └─ trỏ về #4F46E5 (light) / #818CF8 (dark)
│      │        └─ tạo ra bg-accent, text-accent, border-accent...
│      └─ giữ động để đổi tức thì khi toggle .dark
└─ nối Design Tokens vào hệ thống utility của Tailwind v4
```

**Lớp 3. Ví dụ cụ thể** (dùng token sạch sẽ trong component Vue / HTML)

```css
@theme inline {
  --color-canvas: var(--bg);
  --color-surface: var(--bg-subtle);
  --color-hairline: var(--border-hairline);
  --color-ink: var(--fg);
  --color-ink-muted: var(--fg-muted);
  --color-brand: var(--accent-brand);
}
```

```html
<article class="rounded-lg border border-hairline bg-surface p-5">
  <h2 class="text-base font-semibold text-ink">Single Source of Truth</h2>
  <p class="mt-1 text-sm text-ink-muted">
    One file controls both light and dark modes across the entire app.
  </p>
  <a href="/docs" class="mt-3 inline-block text-sm font-medium text-brand hover:underline">
    Explore docs →
  </a>
</article>
```

### 3.3. Bảng kiểm tra nhanh trước khi đưa hệ thống Tokens vào dự án thật

| Hạng mục kiểm tra | Trạng thái mong muốn |
| --- | --- |
| Nguồn sự thật duy nhất | Toàn bộ màu, font, radius, spacing nằm ở **1 file `tokens.css`** |
| Tên biến theo vai trò | Dùng `--bg`, `--fg`, `--border-hairline`, `--accent-brand` (không dùng `--white`/`--purple`) |
| Hỗ trợ Dark Mode v4 | Có `@custom-variant dark (&:where(.dark, .dark *));` và nhóm `.dark { ... }` |
| Nối sang utility | Dùng `@theme inline` cho mọi biến đổi động theo Light/Dark |
| Độ tương phản AA | Chữ chính và chữ phụ đều dễ đọc ở **cả 2 chế độ** |
| Tiết chế màu nhấn | 1 accent duy nhất + 4 màu ngữ nghĩa (`info`, `warning`, `error`, `success`) |

```html
<!-- Callout ngữ nghĩa kiểu Stripe: nền rất nhạt + vạch trái 3px -->
<aside class="rounded-r-lg border-l-[3px] border-(--info) bg-(--info-bg) px-4 py-3 text-sm text-(--fg)">
  <strong class="font-semibold">Mẹo:</strong>
  Đặt toàn bộ token vào một file duy nhất giúp bạn đổi theme trong chưa tới 1 phút.
</aside>
```

## 4. Lỗi thường gặp

### Lỗi 1. Đặt tên biến theo màu vật lý (`--indigo-600`, `--white`)

```css
/* ❌ Rất khó hiểu khi vào Dark Mode: --white lại mang giá trị đen #0A0A0A! */
.dark {
  --white: #0A0A0A;
}

/* ✅ Đúng: đặt tên theo vai trò ngữ nghĩa */
:root { --bg: #FFFFFF; }
.dark { --bg: #0A0A0A; }
```

**Vì sao:** Tên ngữ nghĩa luôn giữ đúng ý nghĩa bất kể theme đang là sáng, tối hay tương phản cao.

### Lỗi 2. Tách biến màu ra 5–6 file CSS khác nhau

```css
/* ❌ Màu sắc bị lệch dần giữa header, sidebar và card theo thời gian */
/* ✅ Đúng: giữ toàn bộ token trong MỘT file duy nhất (src/styles/tokens.css) */
```

**Vì sao:** *Single source of truth* giúp review code dễ dàng và tránh trùng lặp hoặc mâu thuẫn giá trị.

### Lỗi 3. Bỏ qua tỷ lệ tương phản AA khi tự chọn màu Dark Mode

```css
/* ❌ Chữ xám quá tối trên nền đen khó đọc */
.dark {
  --bg: #0A0A0A;
  --fg-muted: #3A3A3A;
}

/* ✅ Đúng: chữ phụ đủ sáng (#A1A1A1) để dễ đọc lâu */
.dark {
  --bg: #0A0A0A;
  --fg-muted: #A1A1A1;
}
```

**Vì sao:** Luôn kiểm tra độ tương phản chữ chính và chữ phụ ở **cả hai** chế độ Light và Dark.

### Lỗi 4. Gắn quá nhiều màu nhấn khác nhau cho một giao diện tài liệu

```css
/* ❌ Nút xanh dương, link tím, badge hồng, tab cam → rối mắt */
/* ✅ Đúng: 1 accent duy nhất (indigo) + 4 màu ngữ nghĩa chỉ dành cho callout/trạng thái */
```

**Vì sao:** Màu nhấn chỉ còn giá trị dẫn dắt thị giác khi bạn dùng nó một cách tiết chế.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Design Tokens** tập trung ở **một file `tokens.css` duy nhất** làm nguồn sự thật cho toàn bộ giao diện.
- Luôn đặt tên token theo **vai trò ngữ nghĩa** (`--bg`, `--fg`, `--border-hairline`, `--accent-brand`), không đặt theo màu vật lý.
- Kết hợp **`@theme inline`** với `:root` / `.dark` để sinh class Tailwind sạch sẽ mà không cần lặp `dark:` khắp nơi.
- Giữ **1 màu accent duy nhất** và 4 màu ngữ nghĩa (`info`, `warning`, `error`, `success`) cho callout/trạng thái.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho *Theme variables*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu `@theme inline`, CSS custom properties và cách xây dựng hệ thống Design Tokens với Tailwind v4.

*Chúc mừng bạn đã hoàn thành trọn bộ **Part B: Nâng cao (6/6 bài)** và toàn bộ **17/17 bài** của course Tailwind CSS!*
