---
title: "Arbitrary Values ([...]) và CSS Variables: linh hoạt khi cần thiết"
navTitle: "Arbitrary values"
level: advanced
course: tailwindcss
part: "Part B: Nâng cao"
order: 15
goals:
  - "Hiểu cú pháp ngoặc vuông [...] để viết giá trị CSS một lần duy nhất ngay trên class Tailwind."
  - "Biết cú pháp ngắn gọn mới của Tailwind v4 khi tham chiếu biến CSS: bg-(--my-var)."
  - "Biết ranh giới giữa dùng hợp lý (ví dụ max-w-[720px]) và lạm dụng phá vỡ hệ thống thiết kế."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Trong Tailwind CSS v4, cú pháp ngắn gọn nào dùng để lấy màu nền từ biến CSS `--brand-bg`?"
    options: ["bg-[$brand-bg]", "bg-(--brand-bg)", "bg-{--brand-bg}", "bg-var(--brand-bg)"]
    answer: 1
    explanation: "Tailwind v4 giới thiệu cú pháp ngoặc tròn bg-(--brand-bg) thay cho cú pháp cũ dài hơn bg-[var(--brand-bg)]."
  - question: "Khi bạn cần khoảng trắng bên trong giá trị arbitrary (ví dụ `grid-cols-[260px 1fr 200px]`), ký tự nào phải dùng thay cho dấu cách?"
    options: ["Dấu phẩy ','", "Dấu gạch dưới '_'", "Dấu gạch chéo '/'", "Dấu cộng '+'"]
    answer: 1
    explanation: "Dấu cách tách rời các class trong HTML, nên Tailwind quy ước thay dấu cách trong arbitrary value bằng dấu gạch dưới '_'."
  - question: "Vì sao bạn nên tránh dùng arbitrary values tràn lan như `p-[13px]`, `p-[15px]`, `text-[17px]`?"
    options: ["Vì trình duyệt không hỗ trợ số lẻ", "Vì làm mất tính nhất quán của hệ thống spacing/typography và khó bảo trì", "Vì làm hỏng Vite", "Vì Tailwind v4 cấm dùng ngoặc vuông"]
    answer: 1
    explanation: "Arbitrary value là lối thoát cho ngoại lệ hiếm gặp (như layout 260px/720px/200px). Mọi nơi còn lại nên bám thang chuẩn hoặc @theme."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách dùng **arbitrary values** (`w-[260px]`, `grid-cols-[260px_1fr_200px]`) khi thiết kế yêu cầu một con số đặc biệt ngoài thang mặc định.
- **Biết** cú pháp siêu gọn của **Tailwind CSS v4** cho biến CSS: **`bg-(--brand-bg)`** thay vì `bg-[var(--brand-bg)]`.
- **Tránh** lạm dụng `[...]` làm giao diện rối và lệch khỏi design system.

## 2. Giải thích

### Vì sao vẫn cần "cửa thoát hiểm" `[...]`?

Thang đo chuẩn của Tailwind (`p-4`, `text-sm`, `max-w-2xl`) giải quyết được ~95% giao diện. Nhưng thỉnh thoảng bạn gặp đúng 1 con số rất cụ thể từ bản thiết kế — ví dụ bố cục tài liệu 3 cột: sidebar `260px`, nội dung chính `720px`, mục lục `200px`, hay thanh navbar cao `56px`.

Hãy tưởng tượng Tailwind như một **bộ cờ lê cỡ chuẩn**. Hầu hết ốc vít đều dùng cờ lê chuẩn (`10`, `12`, `14`), nhưng khi gặp một con ốc kích thước đặc biệt, **mỏ lết điều chỉnh (`[...]`)** giúp bạn vặn vừa khít ngay lập tức mà không cần tạo thêm class CSS rời.

### Bảng quy đổi nhanh: Tailwind v3 vs Tailwind v4

| Mục đích | Tailwind v3 | Tailwind v4 (gọn hơn) |
| --- | --- | --- |
| Giá trị cứng tuỳ ý | `max-w-[720px]` | `max-w-[720px]` (giữ nguyên) |
| Đọc biến CSS | `bg-[var(--surface)]` | **`bg-(--surface)`** |
| Giá trị có dấu cách | `grid-cols-[260px_1fr]` | `grid-cols-[260px_1fr]` |
| Thuộc tính CSS tuỳ ý | `[scrollbar-gutter:stable]` | `[scrollbar-gutter:stable]` |

### Quy tắc vàng: Dùng `[...]` như ngoại lệ, không phải thói quen

Nếu bạn thấy mình viết `text-[#4F46E5]` ở 20 chỗ khác nhau, đó là lúc nên chuyển nó vào **`@theme`** (`--color-brand: #4f46e5;`) để dùng `text-brand` sạch sẽ và dễ đổi một lần ở mọi nơi.

## 3. Cú pháp

### 3.1. Arbitrary Values (`<utility>-[<value>]`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<prefix>-[<exactCssValue>]">
  <contentText>
</element>
```

> Bên trong `[...]`, **KHÔNG được có dấu cách** (nếu cần dấu cách như `repeat(3, 1fr)` hoặc `1px solid red`, hãy thay bằng dấu gạch dưới `_`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<prefix>` | Nhóm utility muốn áp dụng | Có | `w`, `h`, `max-w`, `grid-cols`, `bg`, `text`, `top`... |
| `[<exactCssValue>]` | Giá trị CSS chính xác viết trong ngoặc vuông | Có | `720px`, `#4f46e5`, `260px_1fr_200px`, `calc(100vh-56px)` |

**Đọc từ trái sang phải**

```
class="grid grid-cols-[260px_minmax(0,1fr)_200px] min-h-[calc(100vh-56px)]"
│      │    │          │     │             │      └─ cao tối thiểu = màn hình trừ navbar 56px
│      │    │          │     │             └─ cột mục lục phải 200px
│      │    │          │     └─ cột nội dung giữa co giãn linh hoạt
│      │    │          └─ cột sidebar trái 260px
│      │    └─ dấu '_' thay cho dấu cách trong CSS grid-template-columns
│      └─ bật CSS Grid
└─ bố cục 3 cột chuẩn của trang tài liệu DevAtlas
```

**Lớp 3a. Ví dụ tối thiểu** (chiều rộng tối đa chính xác cho bài đọc)

```html
<article class="mx-auto max-w-[720px] px-4 py-8">
  <h1 class="text-3xl font-semibold tracking-tight">Article title</h1>
  <p class="mt-4 text-base/7 text-neutral-600">
    Optimal reading width of 720px for documentation.
  </p>
</article>
```

**Lớp 3b. Ví dụ thực tế** (kết hợp arbitrary value với responsive variant)

```html
<div class="grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)_200px]">
  <aside class="hidden lg:block">Sidebar (260px)</aside>
  <main class="mx-auto w-full max-w-[720px]">Main content</main>
  <nav class="hidden lg:block">On this page (200px)</nav>
</div>
```

### 3.2. Cú pháp v4 tham chiếu CSS Variable (`<prefix>-(--<varName>)`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<prefix>-(--<cssVarName>)">
  <contentText>
</element>
```

> **Ký hiệu mới đặc trưng của Tailwind v4:** dấu ngoặc tròn `(--var)` là viết tắt trực tiếp của `[var(--var)]`, giúp template ngắn và dễ đọc hơn hẳn.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<prefix>` | Utility màu / kích thước / font / border... | Có | `bg`, `text`, `border`, `h`, `w`, `font`... |
| `(--<cssVarName>)` | Tên biến CSS đã khai báo ở `:root` hoặc component | Có | `(--bg)`, `(--fg)`, `(--navbar-height)` |

**Đọc từ trái sang phải**

```
class="h-(--navbar-height) border-b border-(--border-hairline) bg-(--bg) text-(--fg)"
│      │                   │        │                          │         └─ chữ từ var(--fg)
│      │                   │        │                          └─ nền từ var(--bg)
│      │                   │        └─ viền từ var(--border-hairline)
│      │                   └─ viền dưới 1px
│      └─ chiều cao từ var(--navbar-height) (56px)
└─ thanh Navbar dùng trực tiếp Design Tokens trong tokens.css
```

**Lớp 3. Ví dụ cụ thể** (kết nối thẳng với `tokens.css`)

```html
<header class="sticky top-0 h-(--navbar-height) border-b border-(--border-hairline) bg-(--bg)/80 backdrop-blur">
  <div class="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4">
    <span class="font-semibold text-(--fg)">DevAtlas</span>
    <span class="text-sm text-(--fg-muted)">Docs</span>
  </div>
</header>
```

### 3.3. Arbitrary Properties & Arbitrary Variants (dùng khi thật sự bí)

Ngoài việc truyền **giá trị** tuỳ ý (`max-w-[720px]`), Tailwind còn cho phép viết cả **cặp thuộc tính CSS** (`[mask-type:luminance]`) hoặc **bộ chọn con trực tiếp** (`[&_a]:underline`). Hãy dùng chúng rất tiết chế — chỉ khi cần xử lý một trường hợp đặc thù mà không muốn tạo file CSS mới.

```html
<!-- Arbitrary property: giữ thanh cuộn dọc không làm giật chiều rộng trang -->
<html class="[scrollbar-gutter:stable]">
  <body>
    <!-- Arbitrary variant: gạch chân mọi thẻ <a> nằm bên trong vùng nội dung -->
    <div class="space-y-3 text-sm text-neutral-700 [&_a]:text-indigo-600 [&_a]:underline">
      <p>Xem thêm tại <a href="https://tailwindcss.com/docs">Tailwind Docs</a>.</p>
      <p>Hoặc đối chiếu <a href="https://vuejs.org/guide/">Vue Docs</a>.</p>
    </div>
  </body>
</html>
```

| Dạng cú pháp | Ví dụ | Khi nào hợp lý |
| --- | --- | --- |
| Arbitrary value | `max-w-[720px]`, `grid-cols-[260px_1fr_200px]` | Kích thước layout cố định theo thiết kế |
| CSS variable (v4) | `bg-(--bg)`, `h-(--navbar-height)` | Đọc token trong `:root` / `tokens.css` |
| Arbitrary property | `[scrollbar-gutter:stable]` | Thuộc tính CSS mới Tailwind chưa có utility |
| Arbitrary variant | `[&_a]:underline` | Tinh chỉnh nhanh thẻ con sinh từ HTML/Markdown |

### 3.4. Chuyển từ Arbitrary Value sang `@theme` khi dùng lặp lại

Nếu một giá trị arbitrary xuất hiện ở từ 3 nơi trở lên, hãy nâng cấp nó thành token trong `@theme` để cả nhóm dùng chung:

```css
/* Trước: viết rải rác max-w-[720px] và h-[56px] ở nhiều file */
/* Sau: gom gọn về @theme trong tokens.css */
@import "tailwindcss";

@theme {
  --spacing-navbar: 56px;
  --container-reading: 720px;
}
```

```html
<!-- Dễ đọc và dễ đổi tại 1 nơi duy nhất -->
<header class="h-navbar border-b border-neutral-200 bg-white">
  <div class="mx-auto flex h-full max-w-reading items-center px-4">
    <span class="text-sm font-semibold">DevAtlas</span>
  </div>
</header>
```

## 4. Lỗi thường gặp

### Lỗi 1. Có dấu cách bên trong `[...]` hoặc biểu thức `calc(...)`

```html
<!-- ❌ Sai: dấu cách cắt đứt class thành 2 mảnh rời rạc -->
<div class="h-[calc(100vh - 56px)]">Broken height</div>

<!-- ✅ Đúng: bỏ dấu cách trong calc hoặc dùng '_' khi bắt buộc cần khoảng trắng -->
<div class="h-[calc(100vh-56px)]">Working height</div>
```

**Vì sao:** Trình duyệt xem mọi dấu cách trong `class="..."` là ranh giới giữa hai tên class khác nhau.

### Lỗi 2. Ghép biến JavaScript động vào bên trong ngoặc vuông

```ts
// ❌ Sai: Tailwind không thấy giá trị động lúc build nên không sinh CSS
const width = 320
const bad = `w-[${width}px]`

// ✅ Đúng: dùng inline style nếu giá trị thật sự biến thiên liên tục (ví dụ thanh progress %)
const style = { width: `${width}px` }
```

**Vì sao:** Giống mọi class khác, arbitrary value chỉ hoạt động khi toàn bộ chuỗi `w-[320px]` xuất hiện nguyên vẹn trong mã nguồn.

### Lỗi 3. Dùng `[#4f46e5]` lặp đi lặp lại thay vì đưa vào `@theme`

```html
<!-- ❌ Khó đổi màu thương hiệu về sau -->
<button class="bg-[#4f46e5] text-white">Save</button>
<a class="text-[#4f46e5]">Learn more</a>

<!-- ✅ Đúng: khai báo --color-brand: #4f46e5; trong @theme rồi dùng bg-brand / text-brand -->
```

**Vì sao:** Một nguồn sự thật duy nhất giúp bạn đổi màu toàn bộ ứng dụng chỉ bằng một dòng CSS.

### Lỗi 4. Dùng `border-[1px]` khi `border` đã là `1px`

```html
<!-- ❌ Thừa thãi -->
<div class="border-[1px] border-[#eaeaea]">Card</div>

<!-- ✅ Gọn gàng chuẩn Tailwind -->
<div class="border border-neutral-200">Card</div>
```

**Vì sao:** Chỉ dùng `[...]` khi thang đo chuẩn của Tailwind thực sự không có giá trị đó.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **`[...]`** làm lối thoát hợp lý cho con số ngoại lệ (như `max-w-[720px]`, `grid-cols-[260px_1fr_200px]`).
- Luôn thay dấu cách bên trong `[...]` bằng **`_`** (hoặc bỏ dấu cách trong `calc(100vh-56px)`).
- Trong **Tailwind v4**, dùng cú pháp ngắn **`bg-(--my-var)`** để trỏ trực tiếp tới biến CSS.
- Nếu giá trị phụ thuộc biến runtime (ví dụ % tiến độ người dùng), dùng **inline `style`**; nếu dùng lặp lại nhiều nơi, chuyển vào **`@theme`**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho *Adding custom styles / Arbitrary values*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu arbitrary values `[...]`, quy tắc dấu `_`, và cú pháp CSS variable shorthand `(--var)` trong Tailwind v4.

Bài tiếp theo: **16. Group, Peer & Has Variants (`group-hover:`, `peer-checked:`, `has-*:`)**.
