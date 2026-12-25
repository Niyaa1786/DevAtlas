---
title: "Responsive Design: breakpoints mobile-first (sm, md, lg, xl, 2xl)"
navTitle: "Responsive design"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 6
goals:
  - "Hiểu nguyên tắc mobile-first của Tailwind CSS: class không có tiền tố áp dụng cho điện thoại trước."
  - "Thuộc lòng 5 breakpoint chuẩn (sm, md, lg, xl, 2xl) và biết cách ghi đè bố cục theo từng cỡ màn hình."
  - "Xây dựng được giao diện ẩn/hiện menu, đổi số cột lưới card và đổi hướng flex mượt mà giữa mobile và desktop."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Class `block md:hidden` khiến một phần tử hiển thị như thế nào?"
    options: ["Ẩn trên mobile, hiện từ màn hình 768px trở lên", "Hiện trên mobile, ẩn từ màn hình 768px (md) trở lên", "Luôn ẩn ở mọi màn hình", "Chỉ hiện trên màn hình đúng 768px"]
    answer: 1
    explanation: "Tailwind là mobile-first: block áp dụng từ 0px trở lên, và md:hidden ghi đè thành display: none khi đạt ≥ 768px."
  - question: "Breakpoint `md:` trong Tailwind mặc định bắt đầu có hiệu lực từ chiều rộng màn hình nào?"
    options: ["640px (40rem)", "768px (48rem)", "1024px (64rem)", "1280px (80rem)"]
    answer: 1
    explanation: "5 breakpoint chuẩn là sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)."
  - question: "Để hiển thị 1 cột trên điện thoại, 2 cột trên tablet (md) và 3 cột trên laptop (lg), bạn viết cụm class nào?"
    options: ["sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3", "grid-cols-1 md:grid-cols-2 lg:grid-cols-3", "grid-cols-3 md:grid-cols-2 sm:grid-cols-1", "lg:grid-cols-1 md:grid-cols-2 grid-cols-3"]
    answer: 1
    explanation: "Mobile không dùng tiền tố (grid-cols-1), sau đó mở rộng dần lên md:grid-cols-2 và lg:grid-cols-3."
---

## 1. Mục tiêu bài học

- **Hiểu** nguyên tắc **mobile-first** của Tailwind CSS (không có tiền tố = mọi màn hình từ nhỏ nhất trở lên).
- **Nắm vững** 5 breakpoint chuẩn (`sm`, `md`, `lg`, `xl`, `2xl`) và cách áp dụng kiểu **mở rộng dần**.
- **Xây dựng** được lưới responsive, thanh điều hướng ẩn/hiện nút menu, và bố cục tự chuyển cột dọc → hàng ngang.

## 2. Giải thích

### Mobile-first là gì?

Khi mới học CSS, nhiều người hay viết giao diện cho máy tính 1440px trước rồi mới dùng `@media (max-width: 768px)` để "thu nhỏ" cho điện thoại. Tailwind CSS làm **ngược lại** (gọi là **mobile-first**, tương ứng `@media (min-width: ...)`).

Hãy tưởng tượng bạn đang chuẩn bị **đồ đi du lịch**. Bạn bắt đầu từ một chiếc **ba lô nhỏ gọn** (màn hình điện thoại — chỉ giữ thứ thiết yếu: 1 cột, chữ dễ đọc, khoảng cách vừa). Khi đổi sang vali cỡ vừa (`md:`) hoặc vali lớn (`lg:`), bạn mới mở rộng thêm không gian (2 cột, 3 cột, hiện sidebar).

### Bảng 5 Breakpoint mặc định của Tailwind CSS

| Tiền tố | Chiều rộng tối thiểu | Thiết bị tham chiếu | Ghi chú CSS |
| --- | --- | --- | --- |
| *(không có)* | `0px` | Điện thoại dọc | Áp dụng cho **mọi** màn hình nếu không bị ghi đè |
| `sm:` | `640px` (`40rem`) | Điện thoại ngang / tablet nhỏ | `@media (width >= 40rem)` |
| `md:` | `768px` (`48rem`) | Tablet dọc (iPad) | `@media (width >= 48rem)` |
| `lg:` | `1024px` (`64rem`) | Laptop nhỏ / tablet ngang | `@media (width >= 64rem)` |
| `xl:` | `1280px` (`80rem`) | Laptop / desktop chuẩn | `@media (width >= 80rem)` |
| `2xl:` | `1536px` (`96rem`) | Màn hình rộng | `@media (width >= 96rem)` |

### Vì sao `sm:` KHÔNG có nghĩa là "dành riêng cho điện thoại"?

Đây là bẫy số 1 của người mới! `sm:flex` nghĩa là **"từ 640px trở lên thì dùng `flex`"**. Còn điện thoại nhỏ (375px – 430px) nằm **dưới** 640px, nên style cho điện thoại phải viết **không có tiền tố**.

## 3. Cú pháp

### 3.1. Áp dụng breakpoint variant (`<breakpoint>:<utility>`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<mobileUtility> sm:<utility> md:<utility> lg:<utility>">
  <contentText>
</element>
```

> Bạn có thể gắn breakpoint vào **bất kỳ** utility nào trong Tailwind: layout, padding, cỡ chữ, màu sắc, ẩn/hiện (`hidden`/`flex`), thậm chí kết hợp với state (`md:hover:bg-indigo-700`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<mobileUtility>` | Style gốc từ `0px` trở lên | Nên có | mọi utility Tailwind |
| `<breakpoint>:` | Điều kiện màn hình tối thiểu (`min-width`) | Có (khi responsive) | `sm:`, `md:`, `lg:`, `xl:`, `2xl:` |
| `<utility>` | Class ghi đè khi đạt breakpoint đó | Có | mọi utility Tailwind |

**Đọc từ trái sang phải**

```
class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
│      │    │           │     │              │              └─ từ 1024px tăng khe lên 24px
│      │    │           │     │              └─ từ 1024px chia 3 cột
│      │    │           │     └─ từ 768px chia 2 cột
│      │    │           └─ mặc định khe 16px
│      │    └─ mặc định 1 cột (điện thoại)
│      └─ bật CSS Grid
└─ lưới card chuẩn responsive cho cả 3 cỡ thiết bị
```

**Lớp 3a. Ví dụ tối thiểu** (lưới bài viết tự đổi 1 → 2 → 3 cột)

```html
<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  <article class="rounded-lg border border-neutral-200 bg-white p-4">Post 1</article>
  <article class="rounded-lg border border-neutral-200 bg-white p-4">Post 2</article>
  <article class="rounded-lg border border-neutral-200 bg-white p-4">Post 3</article>
</div>
```

**Lớp 3b. Ví dụ thực tế** (thẻ `User` xếp dọc trên mobile, xếp ngang gọn trên tablet/desktop)

```html
<article class="flex flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between md:p-6">
  <div class="flex items-center gap-3">
    <div class="size-11 shrink-0 rounded-full bg-indigo-100"></div>
    <div class="min-w-0">
      <h2 class="truncate text-base font-semibold text-neutral-900">Leanne Graham</h2>
      <p class="truncate text-sm text-neutral-600">leanne@example.com</p>
    </div>
  </div>
  <button class="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white sm:w-auto">
    View profile
  </button>
</article>
```

### 3.2. Ẩn/hiện phần tử và giới hạn khoảng breakpoint (`max-*:`)

**Lớp 1. Cú pháp tổng quát**

```html
<!-- Chỉ hiện trên mobile, ẩn từ md trở lên -->
<button class="<showClass> md:hidden">Menu</button>

<!-- Ẩn trên mobile, hiện từ md trở lên -->
<nav class="hidden md:flex md:items-center md:gap-6">...</nav>
```

> Trong Tailwind v4, bạn còn có tiền tố ngược **`max-md:`** (áp dụng **dưới** 768px), rất tiện cho các tinh chỉnh ngoại lệ khi bạn chỉ muốn nhắm màn hình nhỏ mà không phải ghi đè 2 chiều.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `hidden` | Đặt `display: none` mặc định | Có (khi ẩn mobile) | `hidden` |
| `md:flex` / `md:block` | Hiện lại khi màn hình ≥ 768px | Có | `block`, `flex`, `grid`, `inline-flex` |
| `md:hidden` | Ẩn đi khi màn hình ≥ 768px | Tuỳ chọn | `hidden` |
| `max-md:<utility>` | Chỉ áp dụng khi nhỏ hơn breakpoint `md` | Tuỳ chọn | mọi utility Tailwind |

**Đọc từ trái sang phải**

```
class="hidden md:flex md:items-center md:gap-4"
│      │      │       │               └─ khe 16px giữa các link (khi hiện)
│      │      │       └─ căn giữa dọc (khi hiện)
│      │      └─ từ 768px trở lên bật flex để hiện menu ngang
│      └─ mặc định ẩn trên điện thoại
└─ pattern Navbar chuẩn: menu desktop chỉ hiện trên md+
```

**Lớp 3. Ví dụ cụ thể** (navbar có nút Menu trên mobile và danh sách link trên desktop)

```html
<header class="flex h-14 items-center justify-between border-b border-neutral-200 bg-white px-4">
  <span class="font-semibold text-neutral-900">DevAtlas</span>
  <!-- Chỉ hiện trên mobile (< 768px) -->
  <button class="rounded-md border border-neutral-200 px-3 py-1.5 text-sm md:hidden">
    Menu
  </button>
  <!-- Chỉ hiện trên tablet/desktop (>= 768px) -->
  <nav class="hidden items-center gap-6 text-sm text-neutral-600 md:flex">
    <a href="/users">Users</a>
    <a href="/posts">Posts</a>
    <a href="/todos">Todos</a>
  </nav>
</header>
```

### 3.3. Bảng mẫu Responsive thông dụng trong dự án thật

| Thành phần UI | Mobile (mặc định) | Tablet (`md:`) | Desktop (`lg:`) |
| --- | --- | --- | --- |
| Lưới bài viết `Post` | `grid-cols-1 gap-4` | `md:grid-cols-2` | `lg:grid-cols-3 lg:gap-6` |
| Tiêu đề Hero | `text-2xl` | `md:text-3xl` | `lg:text-4xl` |
| Padding khung trang | `px-4 py-6` | `md:px-6 md:py-10` | `lg:px-8 lg:py-12` |
| Nút hành động | `w-full` | `md:w-auto` | — |
| Sidebar điều hướng | `hidden` (mở bằng Sheet/Drawer) | — | `lg:block lg:w-64` |

```html
<!-- Hero gọn gàng, tự mở rộng chữ và khoảng thở trên màn hình lớn -->
<section class="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14 lg:px-8 lg:py-20">
  <h1 class="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl lg:text-4xl">
    Build clean interfaces faster
  </h1>
  <p class="mt-3 max-w-2xl text-sm/6 text-neutral-600 md:text-base/7">
    Start from a crisp mobile layout and scale progressively as space grows.
  </p>
</section>
```

## 4. Lỗi thường gặp

### Lỗi 1. Viết `sm:text-center` để căn giữa trên điện thoại

```html
<!-- ❌ Sai: sm: chỉ bắt đầu từ 640px — điện thoại 375px sẽ bị căn trái -->
<h1 class="sm:text-center text-left">Title</h1>

<!-- ✅ Đúng: căn giữa không tiền tố (cho mobile), căn trái từ sm/md trở lên -->
<h1 class="text-center md:text-left">Title</h1>
```

**Vì sao:** `sm:` nghĩa là `min-width: 640px`, không phải "small screen only".

### Lỗi 2. Quên ghi lại `w-auto` khi nút trên mobile là `w-full`

```html
<!-- ❌ Trên desktop nút vẫn bị kéo dài 100% chiều rộng -->
<div class="sm:flex sm:items-center sm:justify-between">
  <p>Account settings</p>
  <button class="w-full bg-indigo-600 px-4 py-2 text-white">Save</button>
</div>

<!-- ✅ Đúng: trả lại sm:w-auto ở màn hình lớn -->
<div class="sm:flex sm:items-center sm:justify-between">
  <p>Account settings</p>
  <button class="w-full bg-indigo-600 px-4 py-2 text-white sm:w-auto">Save</button>
</div>
```

**Vì sao:** Class mobile (`w-full`) tiếp tục có hiệu lực ở mọi kích thước lớn hơn trừ khi bạn ghi đè lại.

### Lỗi 3. Dùng `hidden md:hidden` (ẩn luôn trên mọi thiết bị)

```html
<!-- ❌ Sai: cả mobile và desktop đều hidden -->
<nav class="hidden md:hidden">Links</nav>

<!-- ✅ Đúng: phải đổi display ở breakpoint lớn hơn -->
<nav class="hidden md:flex md:gap-4">Links</nav>
```

**Vì sao:** Muốn hiện lại sau `hidden`, bạn phải đặt một giá trị `display` khác (`block`, `flex`, `grid`...).

### Lỗi 4. Đặt quá nhiều padding ngang ở mobile (`p-12`)

```html
<!-- ❌ Trên màn hình 375px, p-12 (96px ngang) làm nội dung co rúm lại -->
<section class="p-12">Content</section>

<!-- ✅ Đúng: mobile padding gọn, desktop tăng dần -->
<section class="p-4 sm:p-6 lg:p-10">Content</section>
```

**Vì sao:** Khoảng thở đẹp trên laptop 1440px thường quá chật chội nếu giữ nguyên trên điện thoại.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Tailwind CSS dùng **mobile-first**: class không tiền tố là style cho **điện thoại** (`0px+`).
- 5 breakpoint chuẩn: **`sm:` (640px)**, **`md:` (768px)**, **`lg:` (1024px)**, **`xl:` (1280px)**, **`2xl:` (1536px)**.
- `sm:` **không** phải "chỉ trên điện thoại", nó có nghĩa "từ 640px trở lên".
- Lưới card chuẩn: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- Ẩn/hiện menu chuẩn: `md:hidden` cho nút mobile và `hidden md:flex` cho menu desktop.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho mục *Responsive Design*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu bảng breakpoints mặc định, tư duy mobile-first và cú pháp `max-*:` của Tailwind v4.

Bài tiếp theo: **07. States & Interactivity (`hover:`, `focus:`, `focus-visible:`, `active:`, `disabled:`)**.
