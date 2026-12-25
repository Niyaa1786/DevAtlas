---
title: "Typography & Colors: kiểu chữ, độ tương phản và bảng màu (text, font, bg)"
navTitle: "Typography and colors"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 4
goals:
  - "Kiểm soát trọn vẹn kiểu chữ bằng text-*, font-*, leading-*, tracking-* và text-align."
  - "Hiểu bảng màu 50–950 của Tailwind và cú pháp gắn độ mờ trực tiếp bằng dấu gạch chéo (bg-indigo-600/20)."
  - "Biết xử lý chữ dài an toàn với truncate và đảm bảo độ tương phản dễ đọc khi phối màu."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Class text-sm/6 trong Tailwind CSS thiết lập hai thuộc tính nào cùng lúc?"
    options: ["Cỡ chữ 6px và padding 14px", "Cỡ chữ nhỏ (text-sm, 14px) và chiều cao dòng (line-height: 1.5rem / 24px)", "Độ đậm chữ 600 và căn lề trái", "Màu chữ số 6 và cỡ chữ nhỏ"]
    answer: 1
    explanation: "Cú pháp text-<size>/<leading> là shorthand tiện lợi để đặt cả font-size lẫn line-height ngay trên một class."
  - question: "Trong thang màu chuẩn của Tailwind (ví dụ indigo-50 đến indigo-950), sắc độ nào thường sáng nhất và tối nhất?"
    options: ["50 tối nhất, 950 sáng nhất", "50 sáng nhất, 950 tối nhất", "500 là màu trắng", "Các số chỉ là thứ tự ngẫu nhiên"]
    answer: 1
    explanation: "Thang màu 50 → 950 tăng dần độ đậm/tối: 50 là nền rất nhạt (gần trắng), 500–600 là màu chủ đạo, 900–950 rất tối."
  - question: "Để làm mờ nền của bg-black xuống còn 50% độ trong suốt mà không làm mờ chữ bên trong, bạn dùng class nào?"
    options: ["bg-black opacity-50", "bg-black/50", "text-black/50", "bg-transparent-50"]
    answer: 1
    explanation: "bg-black/50 chỉ giảm alpha của màu nền. Ngược lại, opacity-50 sẽ làm mờ cả thẻ con và chữ bên trong."
---

## 1. Mục tiêu bài học

- **Thành thạo** nhóm utility chữ: cỡ chữ (`text-sm`..`text-4xl`), độ đậm (`font-medium`..`font-bold`), giãn dòng (`leading-*`), giãn chữ (`tracking-*`).
- **Làm chủ** bảng màu 50–950 (`bg-*`, `text-*`, `border-*`) và cú pháp opacity modifier (`bg-indigo-500/15`).
- **Áp dụng** cách cắt chữ tràn (`truncate`, `line-clamp-2`) và quy tắc tương phản khi thiết kế giao diện đọc lâu không mỏi.

## 2. Giải thích

### Vì sao Typography & Color quyết định 80% cảm giác "chuyên nghiệp"?

Hãy nhìn các trang tài liệu đẹp như Stripe Docs hay Vercel. Chúng không dùng nhiều hiệu ứng phức tạp, nhưng vẫn rất dễ đọc vì **phân cấp chữ rõ ràng** (tiêu đề lớn đậm, nội dung vừa phải dễ đọc, chú thích nhỏ xám nhạt) và **bảng màu tiết chế** (nền sáng sạch, chữ tối tương phản cao, chỉ một màu nhấn).

Hãy tưởng tượng bạn đang dàn trang cho **một cuốn sách hiện đại**. Bạn không cần 20 loại bút màu khác nhau — bạn chỉ cần 3 cỡ chữ chính, 2–3 độ đậm, và một bộ mực xám-tối cùng 1 bút dạ quang màu nhấn (**accent** như `indigo`).

### Phân biệt 3 họ màu xám thường gặp trong Tailwind

| Họ màu xám | Sắc thái | Phù hợp với |
| --- | --- | --- |
| `neutral` | Trung tính hoàn toàn (không ám xanh/vàng) | Phong cách tối giản Vercel, tài liệu đọc lâu |
| `slate` | Hơi ám xanh lạnh | Dashboard công nghệ, app SaaS hiện đại |
| `stone` / `zinc` | `stone` ấm nhẹ, `zinc` lạnh vừa | Editorial, blog, UI ấm áp hoặc tối giản |

### Thang sắc độ 50 → 950 (màu nào dùng cho việc gì?)

- **`50` – `100`**: nền nhạt cho badge, callout, hàng hover.
- **`200` – `300`**: đường viền (`border-neutral-200`), trạng thái vô hiệu.
- **`500` – `600`**: chữ phụ (`text-neutral-600`) hoặc nút màu nhấn (`bg-indigo-600`).
- **`700` – `800`**: chữ đậm trên nền nhạt (`text-indigo-700` trên `bg-indigo-50`), nút khi hover.
- **`900` – `950`**: chữ tiêu đề chính, nền tối cho dark mode (`bg-neutral-950`).

## 3. Cú pháp

### 3.1. Typography (`text-*`, `font-*`, `leading-*`, `tracking-*`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="text-<size>/<leading> font-<weight> tracking-<spacing> text-<align>">
  <contentText>
</element>
```

> Lưu ý: `text-*` trong Tailwind vừa dùng cho **cỡ chữ** (`text-base`, `text-2xl`) vừa dùng cho **màu chữ** (`text-neutral-900`) và **căn lề** (`text-center`). Vì tên giá trị khác nhau nên Tailwind không bao giờ nhầm lẫn.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `text-<size>` | Cỡ chữ | Tuỳ chọn | `xs` (12px), `sm` (14px), `base` (16px), `lg`, `xl`, `2xl`..`9xl` |
| `/<leading>` | Chiều cao dòng (*line-height*) đi kèm cỡ chữ | Tuỳ chọn | số theo thang spacing (`5`, `6`, `7`...) |
| `font-<weight>` | Độ đậm nét chữ | Tuỳ chọn | `normal` (400), `medium` (500), `semibold` (600), `bold` (700) |
| `tracking-<spacing>` | Khoảng cách giữa các ký tự (*letter-spacing*) | Tuỳ chọn | `tighter`, `tight`, `normal`, `wide`, `wider` |
| `text-<align>` | Căn lề đoạn văn | Tuỳ chọn | `left`, `center`, `right`, `justify` |

**Đọc từ trái sang phải**

```
class="text-2xl/tight font-semibold tracking-tight text-neutral-900"
│      │        │     │             │              └─ màu chữ tối rõ nét
│      │        │     │             └─ ép nhẹ khoảng cách ký tự cho tiêu đề đẹp
│      │        │     └─ độ đậm 600 (chuyên cho heading/nút)
│      │        └─ line-height gọn (1.25) hợp tiêu đề
│      └─ cỡ chữ 1.5rem (24px)
└─ cụm class chuẩn cho tiêu đề H2
```

**Lớp 3a. Ví dụ tối thiểu** (phân cấp 3 tầng chữ cơ bản)

```html
<h1 class="text-3xl font-bold tracking-tight text-neutral-900">Dashboard</h1>
<p class="mt-2 text-base/7 text-neutral-600">
  Manage users, posts, and daily tasks in one clean workspace.
</p>
<span class="text-xs font-medium text-neutral-500">Updated 5 minutes ago</span>
```

**Lớp 3b. Ví dụ thực tế** (thẻ bài viết `Post` chống tràn chữ dài bằng `truncate` và `line-clamp-2`)

```html
<article class="max-w-sm rounded-lg border border-neutral-200 bg-white p-4">
  <h2 class="truncate text-base font-semibold text-neutral-900">
    Building resilient frontend apps with Vue, TypeScript, and Tailwind v4
  </h2>
  <p class="mt-1.5 line-clamp-2 text-sm/6 text-neutral-600">
    Learn how clean typography, consistent spacing, and strict runtime validation make web applications effortless to read and maintain.
  </p>
</article>
```

### 3.2. Colors & Opacity Modifier (`bg-*`, `text-*`, `border-*`, `/<alpha>`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<target>-<colorName>-<shade>/<opacity>">
  <contentText>
</element>
```

> **Ký hiệu lạ lần đầu gặp:** phần `/<opacity>` phía sau màu (ví dụ `bg-indigo-600/10`, `border-black/15`) chỉnh độ trong suốt riêng cho đúng thuộc tính đó — không ảnh hưởng nội dung con bên trong thẻ.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<target>` | Vị trí tô màu | Có | `bg` (nền), `text` (chữ), `border` (viền), `ring` (vòng focus) |
| `<colorName>` | Tên bảng màu | Có | `neutral`, `slate`, `indigo`, `emerald`, `amber`, `red`, `white`, `black`... |
| `-<shade>` | Sắc độ (không dùng cho `white`/`black`) | Tuỳ chọn | `50`, `100`, `200`, ..., `900`, `950` |
| `/<opacity>` | Độ trong suốt (%) | Tuỳ chọn | `0`, `5`, `10`, `20`, `50`, `75`, `90`, `100` |

**Đọc từ trái sang phải**

```
class="bg-indigo-500/10 text-indigo-700 border border-indigo-500/20"
│      │  │      │  │   └─ chữ indigo đậm dễ đọc
│      │  │      │  └─ độ trong suốt 10% (rất dịu mắt)
│      │  │      └─ sắc độ trung tâm
│      │  └─ màu nhấn chính
│      └─ áp dụng cho nền
└─ mẫu badge mềm mại kiểu Stripe/Vercel
```

**Lớp 3a. Ví dụ tối thiểu** (bộ 3 badge trạng thái ngữ nghĩa cho `Todo`)

```html
<div class="flex gap-2">
  <span class="rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-700">Done</span>
  <span class="rounded-md bg-amber-500/10 px-2 py-1 text-xs font-medium text-amber-700">Pending</span>
  <span class="rounded-md bg-red-500/10 px-2 py-1 text-xs font-medium text-red-700">Blocked</span>
</div>
```

**Lớp 3b. Ví dụ thực tế** (lớp phủ modal dùng `bg-black/50` không làm mờ hộp thoại con)

```html
<div class="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
  <div class="w-full max-w-sm rounded-lg bg-white p-6">
    <h3 class="text-lg font-semibold text-neutral-900">Delete post?</h3>
    <p class="mt-2 text-sm/6 text-neutral-600">
      This action cannot be undone.
    </p>
  </div>
</div>
```

### 3.3. Xử lý khoảng cách dòng và độ rộng đọc thoải mái

Với nội dung tài liệu hoặc bài viết dài (`Post`), mắt người đọc dễ bị mỏi nếu một dòng chữ kéo dài hết màn hình laptop 1440px. Kết hợp **`max-w-prose`** (hoặc `max-w-[720px]`), **`text-base`** (`16px`) và **`leading-7`** (`1.75`) giúp văn bản thoáng và dễ quét nhanh.

```html
<!-- Khối bài viết dễ đọc chuẩn Stripe Docs / Vercel -->
<article class="mx-auto max-w-2xl px-4 py-8">
  <p class="text-xs font-semibold uppercase tracking-wider text-indigo-600">
    Guide
  </p>
  <h1 class="mt-2 text-3xl font-bold tracking-tight text-neutral-900">
    Readable documentation typography
  </h1>
  <p class="mt-4 text-base/7 text-neutral-600">
    Keep line lengths between 60 and 80 characters, pair clear font weights,
    and reserve your accent color for links and primary actions.
  </p>
</article>
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `opacity-50` cho lớp phủ modal làm mờ luôn hộp thoại con

```html
<!-- ❌ Sai: opacity-50 tác động lên CẢ phần tử con bên trong -->
<div class="bg-black opacity-50 p-6">
  <div class="bg-white p-4">Hộp thoại này cũng bị mờ 50%!</div>
</div>

<!-- ✅ Đúng: dùng color opacity modifier bg-black/50 -->
<div class="bg-black/50 p-6">
  <div class="bg-white p-4">Hộp thoại trắng rõ nét 100%</div>
</div>
```

**Vì sao:** `opacity-*` là thuộc tính CSS cho cả subtree; còn `bg-black/50` chỉ đặt kênh alpha cho màu nền.

### Lỗi 2. Thiếu `min-w-0` khi dùng `truncate` bên trong Flexbox

```html
<!-- ❌ Chữ dài có thể đẩy bung layout flex và không chịu cắt dấu "..." -->
<div class="flex items-center gap-2">
  <div class="flex-1">
    <p class="truncate">Very long title that keeps expanding horizontally...</p>
  </div>
</div>

<!-- ✅ Đúng: thêm min-w-0 lên phần tử flex-1 -->
<div class="flex items-center gap-2">
  <div class="min-w-0 flex-1">
    <p class="truncate">Very long title that keeps expanding horizontally...</p>
  </div>
</div>
```

**Vì sao:** Flex item mặc định có `min-width: auto`, khiến nó từ chối thu nhỏ hơn độ dài nội dung văn bản.

### Lỗi 3. Phối màu chữ quá nhạt làm mất tương phản (không đạt chuẩn AA)

```html
<!-- ❌ Khó đọc, mỏi mắt -->
<p class="bg-white text-neutral-300">Important helper text</p>

<!-- ✅ Rõ ràng, tương phản tốt -->
<p class="bg-white text-neutral-600">Important helper text</p>
```

**Vì sao:** Chữ phụ trên nền trắng nên từ mức `500`–`600` trở lên; `200`–`300` chỉ hợp cho đường viền hoặc placeholder phụ.

### Lỗi 4. Gắn số sắc độ cho `white` hoặc `black`

```html
<!-- ❌ Sai: white và black không có thang 50..950 -->
<div class="bg-white-100 text-black-900">Hello</div>

<!-- ✅ Đúng: viết thẳng bg-white / text-black hoặc dùng neutral/slate -->
<div class="bg-white text-neutral-900">Hello</div>
```

**Vì sao:** `white` (`#fff`) và `black` (`#000`) là hai màu đơn lẻ không chia sắc độ.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `text-*` đảm nhiệm cỡ chữ (`text-sm`), màu chữ (`text-neutral-900`), căn lề (`text-center`); shorthand `text-sm/6` ghép cả `font-size` và `line-height`.
- Bảng màu chuẩn chạy từ **`50` (rất nhạt)** đến **`950` (rất tối)**; nên chọn 1 họ xám nhất quán (`neutral`, `slate`, `zinc`) + 1 màu nhấn.
- Dùng **`/<opacity>`** (`bg-black/50`, `bg-indigo-500/10`) thay cho `opacity-*` khi chỉ muốn làm mờ nền/viền.
- Dùng `truncate` để cắt 1 dòng dấu `...` (nhớ `min-w-0` nếu nằm trong Flex) và `line-clamp-2` để cắt nhiều dòng.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho mục *Font Size*, *Font Weight*, *Colors*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu nhóm utility *Typography* và bảng màu chuẩn 50–950 kèm color opacity modifier.

Bài tiếp theo: **05. Flexbox & Grid: dàn bố cục trang và danh sách card**.
