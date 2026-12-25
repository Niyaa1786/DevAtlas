---
title: "Flexbox & Grid: dàn bố cục 1 chiều và 2 chiều chuẩn xác"
navTitle: "Flexbox and grid"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 5
goals:
  - "Phân biệt khi nào nên dùng Flexbox (1 chiều: hàng hoặc cột) và khi nào dùng Grid (2 chiều: hàng và cột)."
  - "Thành thạo các class Flexbox thiết yếu: flex, flex-col, items-*, justify-*, flex-wrap, flex-1, shrink-0."
  - "Dựng được lưới card đều đặn với grid, grid-cols-*, gap-* và col-span-*."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Để xếp các phần tử con trong navbar nằm ngang, căn giữa theo trục dọc và đẩy hai đầu ra hai phía, bạn dùng cụm class nào?"
    options: ["flex items-center justify-between", "flex justify-center items-start", "grid items-end", "block mx-auto"]
    answer: 0
    explanation: "flex bật hàng ngang, items-center căn giữa theo trục dọc (cross axis), justify-between đẩy phần tử đầu và cuối ra hai mép."
  - question: "Khi bạn muốn hiển thị danh sách 9 thẻ bài viết thành lưới 3 cột bằng nhau có khoảng hở 16px, cách gọn nhất là gì?"
    options: ["flex flex-wrap", "grid grid-cols-3 gap-4", "table border", "grid-rows-3"]
    answer: 1
    explanation: "CSS Grid với grid-cols-3 gap-4 tự động chia 3 cột bằng nhau và giữ khoảng hở đều đặn cả ngang lẫn dọc."
  - question: "Khi icon hoặc avatar nằm bên trong một hàng flex bị ép bẹp lại lúc chữ bên cạnh quá dài, bạn thêm class nào lên icon/avatar?"
    options: ["flex-1", "shrink-0", "w-full", "truncate"]
    answer: 1
    explanation: "shrink-0 (flex-shrink: 0) ngăn phần tử bị bóp méo nhỏ hơn kích thước gốc của nó trong hàng flex."
---

## 1. Mục tiêu bài học

- **Phân biệt** rõ bài toán phù hợp với **Flexbox** (1 chiều) và **Grid** (2 chiều).
- **Thành thạo** căn chỉnh trục chính/trục phụ với `flex`, `flex-col`, `items-*`, `justify-*`, `flex-1`, `shrink-0`.
- **Dựng** được lưới danh sách `User`/`Post` đều đẹp bằng `grid`, `grid-cols-*`, `gap-*`, và `col-span-*`.

## 2. Giải thích

### Flexbox vs Grid: chọn sao cho đúng ngay từ đầu?

Hãy tưởng tượng bạn đang sắp xếp đồ trên bàn làm việc:

- **Flexbox** giống như **xếp sách trên một chiếc kệ ngang** (hoặc xếp chồng hộp theo chiều dọc). Bạn chỉ quan tâm *một hướng chính* mỗi lần: căn giữa, đẩy dạt hai đầu, cách đều nhau.
- **Grid** giống như **kẻ một bảng Excel hay ô cờ vua**. Bạn muốn các cột thẳng tắp từ trên xuống dưới, các dòng bằng nhau từ trái sang phải.

### Bảng chọn nhanh

| Tình huống thực tế | Nên dùng | Class khởi đầu |
| --- | --- | --- |
| Thanh điều hướng (logo trái, menu phải) | Flexbox | `flex items-center justify-between` |
| Icon + nhãn chữ bên trong button | Flexbox | `inline-flex items-center gap-2` |
| Xếp dọc form hoặc sidebar | Flexbox | `flex flex-col gap-4` |
| Lưới danh sách card `Post` / sản phẩm | Grid | `grid grid-cols-3 gap-4` |
| Layout dashboard (1 cột chính rộng + 1 cột phụ) | Grid | `grid grid-cols-12 gap-6` |

### Mẹo nhớ không bao giờ nhầm `items-*` và `justify-*`

- Trong `flex` (mặc định nằm ngang): `justify-*` điều khiển **trái ↔ phải** (trục chính), `items-*` điều khiển **trên ↕ dưới** (trục phụ).
- Khi đổi sang `flex-col` (xếp dọc): hai trục **đảo vai trò** — `justify-*` thành **trên ↕ dưới**, `items-*` thành **trái ↔ phải**.

## 3. Cú pháp

### 3.1. Flexbox (`flex`, `items-*`, `justify-*`, `flex-1`, `shrink-0`)

**Lớp 1. Cú pháp tổng quát**

```html
<div class="flex flex-<direction> items-<crossAlign> justify-<mainAlign> gap-<scale>">
  <child1 />
  <child2 />
</div>
```

> Nếu không ghi `flex-col`, Flexbox mặc định là `flex-row` (xếp ngang từ trái sang phải).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `flex` / `inline-flex` | Bật Flexbox cho phần tử cha | Có | `flex`, `inline-flex` |
| `flex-<direction>` | Hướng xếp phần tử con | Tuỳ chọn | `row` (mặc định), `col`, `wrap` |
| `items-<crossAlign>` | Căn theo trục phụ | Tuỳ chọn | `start`, `center`, `end`, `stretch`, `baseline` |
| `justify-<mainAlign>` | Căn theo trục chính | Tuỳ chọn | `start`, `center`, `end`, `between`, `around`, `evenly` |
| `gap-<scale>` | Khoảng cách giữa các phần tử con | Tuỳ chọn | `1`, `2`, `3`, `4`, `6`, `8`... |

**Đọc từ trái sang phải**

```
class="flex items-center justify-between gap-4 border-b border-neutral-200 px-4 py-3"
│      │    │            │               │     └─ viền dưới + padding tạo thanh header
│      │    │            │               └─ khe tối thiểu 16px giữa nhóm trái và phải
│      │    │            └─ đẩy 2 nhóm ra hai mép trái/phải
│      │    └─ căn giữa logo và nút theo chiều dọc
│      └─ bật hàng ngang Flexbox
└─ công thức chuẩn của 90% thanh Navbar
```

**Lớp 3a. Ví dụ tối thiểu** (thanh header có logo bên trái, nút bên phải)

```html
<header class="flex h-14 items-center justify-between border-b border-neutral-200 bg-white px-4">
  <span class="text-sm font-semibold text-neutral-900">DevAtlas</span>
  <button class="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white">
    New post
  </button>
</header>
```

**Lớp 3b. Ví dụ thực tế** (dòng `User` có avatar không bị bóp + text co giãn an toàn)

```html
<div class="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white p-3">
  <div class="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
    LG
  </div>
  <div class="min-w-0 flex-1">
    <p class="truncate text-sm font-medium text-neutral-900">Leanne Graham</p>
    <p class="truncate text-xs text-neutral-500">leanne.graham@example.com</p>
  </div>
  <span class="shrink-0 rounded bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
    Active
  </span>
</div>
```

### 3.2. CSS Grid (`grid`, `grid-cols-*`, `col-span-*`)

**Lớp 1. Cú pháp tổng quát**

```html
<div class="grid grid-cols-<count> gap-<scale>">
  <div class="col-span-<spanCount>">...</div>
  <div>...</div>
</div>
```

> Ở Tailwind, `grid-cols-3` tương đương `grid-template-columns: repeat(3, minmax(0, 1fr))` — nghĩa là 3 cột chia đều tuyệt đối, không bị một cột nội dung dài đẩy lệch cột khác.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `grid` | Bật CSS Grid cho phần tử cha | Có | `grid`, `inline-grid` |
| `grid-cols-<count>` | Số cột đều nhau | Có | `1`..`12` hoặc `none` |
| `gap-<scale>` | Khe giữa hàng và cột (hoặc `gap-x-*`, `gap-y-*`) | Nên có | `2`, `3`, `4`, `6`, `8`... |
| `col-span-<spanCount>` | Cho 1 phần tử con chiếm nhiều cột liền nhau | Tuỳ chọn | `1`..`12`, `full` |

**Đọc từ trái sang phải**

```
class="grid grid-cols-3 gap-x-6 gap-y-4"
│      │    │           │       └─ khoảng cách giữa các hàng = 16px
│      │    │           └─ khoảng cách giữa các cột = 24px
│      │    └─ chia thành 3 cột bằng nhau
│      └─ bật chế độ Grid 2 chiều
└─ lưới linh hoạt có thể tách riêng khoảng hở ngang và dọc
```

**Lớp 3a. Ví dụ tối thiểu** (lưới 3 thẻ thống kê bằng nhau)

```html
<div class="grid grid-cols-3 gap-4">
  <div class="rounded-lg border border-neutral-200 bg-white p-4">Users: 120</div>
  <div class="rounded-lg border border-neutral-200 bg-white p-4">Posts: 48</div>
  <div class="rounded-lg border border-neutral-200 bg-white p-4">Todos: 19</div>
</div>
```

**Lớp 3b. Ví dụ thực tế** (bố cục dashboard 2 phần không đối xứng dùng `col-span-*`)

```html
<section class="grid grid-cols-3 gap-6">
  <!-- Khu vực chính chiếm 2/3 chiều rộng -->
  <div class="col-span-2 rounded-lg border border-neutral-200 bg-white p-5">
    <h2 class="text-base font-semibold text-neutral-900">Recent posts</h2>
    <p class="mt-2 text-sm text-neutral-600">Main content area spans 2 columns.</p>
  </div>
  <!-- Cột phụ chiếm 1/3 chiều rộng -->
  <aside class="col-span-1 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
    <h3 class="text-sm font-semibold text-neutral-900">Quick stats</h3>
    <p class="mt-2 text-sm text-neutral-600">Sidebar takes 1 column.</p>
  </aside>
</section>
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên `shrink-0` làm avatar/icon bị bẹp thành hình bầu dục

```html
<!-- ❌ Khi tiêu đề dài, avatar bị ép méo -->
<div class="flex items-center gap-3">
  <div class="size-10 rounded-full bg-indigo-200"></div>
  <p>Very long username text pushing everything inside the container</p>
</div>

<!-- ✅ Đúng: giữ nguyên kích thước tròn hoàn hảo cho avatar -->
<div class="flex items-center gap-3">
  <div class="size-10 shrink-0 rounded-full bg-indigo-200"></div>
  <p class="min-w-0 flex-1 truncate">Very long username text...</p>
</div>
```

**Vì sao:** Mặc định `flex-shrink: 1` cho phép mọi con trong hàng flex tự thu nhỏ khi hết chỗ.

### Lỗi 2. Nhầm `items-center` và `justify-center` khi dùng `flex-col`

```html
<!-- ❌ Tưởng justify-center căn giữa ngang, nhưng trong flex-col nó lại căn giữa DỌC -->
<div class="flex h-40 flex-col justify-center bg-neutral-100">
  <button>Centered vertically, NOT horizontally</button>
</div>

<!-- ✅ Đúng: thêm items-center để căn giữa cả hai chiều -->
<div class="flex h-40 flex-col items-center justify-center bg-neutral-100">
  <button>Centered both ways</button>
</div>
```

**Vì sao:** `flex-col` xoay trục chính thành trục dọc, nên `justify-*` và `items-*` đổi chỗ cho nhau.

### Lỗi 3. Dùng `grid-cols-3` cố định mà quên màn hình mobile

```html
<!-- ❌ Trên điện thoại 375px, 3 cột sẽ quá chật và vỡ chữ -->
<div class="grid grid-cols-3 gap-4">...</div>

<!-- ✅ Tốt hơn: mobile 1 cột, máy tính bảng trở lên mới 3 cột (học kỹ ở Bài 06) -->
<div class="grid grid-cols-1 gap-4 md:grid-cols-3">...</div>
```

**Vì sao:** Thiết kế *mobile-first* đảm bảo giao diện luôn đọc tốt trên màn hình nhỏ trước khi mở rộng.

### Lỗi 4. Dùng `col-span-4` trong container chỉ có `grid-cols-3`

```html
<!-- ❌ Vượt quá số cột đã khai báo sẽ tự tạo thêm cột ngầm làm lệch layout -->
<div class="grid grid-cols-3 gap-4">
  <div class="col-span-4">Too wide!</div>
</div>

<!-- ✅ Đúng: dùng col-span-full để trải hết toàn bộ hàng -->
<div class="grid grid-cols-3 gap-4">
  <div class="col-span-full">Full row width</div>
</div>
```

**Vì sao:** `col-span-full` (`grid-column: 1 / -1`) tự động phủ kín hàng bất kể grid đang có bao nhiêu cột.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **Flexbox** cho bố cục 1 chiều (navbar, hàng item, button có icon, xếp dọc form).
- Dùng **Grid** cho bố cục 2 chiều (lưới card `grid-cols-3 gap-4`, dashboard `col-span-*`).
- Trong `flex-col`, hai trục đảo nhau: `justify-*` thành dọc, `items-*` thành ngang.
- Luôn nhớ cặp đôi bất bại khi làm hàng danh sách: **`shrink-0`** cho avatar/icon và **`min-w-0 flex-1`** cho vùng text.
- Dùng **`col-span-full`** khi muốn một phần tử phủ kín mọi cột của grid.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho `flex`, `align-items`, `justify-content`, `grid-template-columns`):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu nhóm utility *Flexbox & Grid*.

Bài tiếp theo: **06. Responsive Design (`sm:`, `md:`, `lg:`, `xl:` theo tư duy mobile-first)**.
