---
title: "Spacing & Sizing: kiểm soát khoảng cách và kích thước (p, m, gap, w, h, size)"
navTitle: "Spacing and sizing"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 3
goals:
  - "Hiểu quy tắc thang đo spacing của Tailwind (1 đơn vị = 0.25rem = 4px) để tính nhanh mọi giá trị."
  - "Dùng thành thạo padding (p/px/py/pt...), margin (m/mx-auto/-mt...) và kích thước (w/h/max-w/min-h/size)."
  - "Biết chọn đúng gap thay vì lạm dụng margin con khi dàn danh sách hoặc card."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Theo thang mặc định của Tailwind CSS, class p-4 tương ứng với bao nhiêu pixel (khi font-size gốc là 16px)?"
    options: ["4px", "8px", "16px", "24px"]
    answer: 2
    explanation: "Mặc định 1 đơn vị spacing bằng 0.25rem (4px). Do đó p-4 = 4 × 4px = 16px (1rem)."
  - question: "Để căn giữa theo chiều ngang một khối block đã có max-w-2xl, bạn dùng class nào?"
    options: ["p-auto", "mx-auto", "my-auto", "center-x"]
    answer: 1
    explanation: "mx-auto đặt margin-left: auto và margin-right: auto, giúp căn giữa ngang phần tử có chiều rộng nhỏ hơn phần tử cha."
  - question: "Khi muốn tạo một avatar hình vuông kích thước 40px × 40px bằng một class duy nhất, bạn chọn class nào?"
    options: ["w-10", "h-10", "size-10", "square-10"]
    answer: 2
    explanation: "size-10 đặt đồng thời cả width: 2.5rem (40px) và height: 2.5rem (40px). Trong đó 10 × 4px = 40px."
---

## 1. Mục tiêu bài học

- **Hiểu** quy tắc thang đo mặc định của Tailwind (**1 đơn vị = 0.25rem = 4px**) và đọc được ngay mọi class `p-*`, `m-*`, `w-*`, `h-*`.
- **Sử dụng** thành thạo các hướng spacing (`x`, `y`, `t`, `r`, `b`, `l`), `mx-auto`, margin âm (`-mt-2`), và `gap-*`.
- **Kiểm soát** chính xác kích thước hộp với `w-*`, `h-*`, `min-*`, `max-*` và viết gọn hình vuông bằng `size-*`.

## 2. Giải thích

### Quy tắc vàng "bội số của 4"

Trong Tailwind CSS, bạn không phải đoán `p-4` hay `w-10` là bao nhiêu pixel. Hệ thống spacing mặc định dựa trên một công thức cực dễ nhớ: **`số × 4px = kích thước`** (với `1rem = 16px`).

Hãy tưởng tượng bạn đang xếp đồ trên **tờ giấy kẻ ô ly 4mm**. Mọi thứ — từ lề trong (`padding`), lề ngoài (`margin`), khoảng hở (`gap`) cho đến chiều rộng/cao (`w-`, `h-`) — đều bám chung một lưới ô ly đó. Nhờ vậy giao diện tự động thẳng hàng và cân đối mà không cần mở máy tính bấm số lẻ.

### Bảng quy đổi nhanh các mức spacing dùng hằng ngày

| Class (ví dụ `p-*`) | Giá trị `rem` | Giá trị `px` | Thường dùng cho |
| --- | --- | --- | --- |
| `1` | `0.25rem` | `4px` | Khoảng hở nhỏ giữa icon và badge |
| `2` | `0.5rem` | `8px` | Khe nhỏ, padding badge/button gọn |
| `3` | `0.75rem` | `12px` | Khoảng cách giữa các phần tử trong hàng |
| `4` | `1rem` | `16px` | Padding tiêu chuẩn của card, container mobile |
| `6` | `1.5rem` | `24px` | Padding card lớn, khoảng cách giữa các block |
| `8` | `2rem` | `32px` | Khoảng cách giữa các section nhỏ |
| `12` / `16` | `3rem` / `4rem` | `48px` / `64px` | Khoảng thở lớn cho Hero / footer |

### Padding vs Margin vs Gap

- **Padding (`p-*`)**: khoảng thở **bên trong** viền hộp (giữa nội dung và đường viền/nền).
- **Margin (`m-*`)**: khoảng đẩy **bên ngoài** viền hộp (tách hộp này với hộp khác).
- **Gap (`gap-*`)**: khoảng cách **giữa các phần tử con** bên trong Flexbox hoặc Grid. Nên ưu tiên `gap` thay vì gắn `mr-4` rồi phải xoá ở phần tử cuối cùng.

## 3. Cú pháp

### 3.1. Padding, Margin và Gap (`p-`, `m-`, `gap-`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<prefix><direction>-<scale>">
  <contentText>
</element>
```

> Ở Tailwind v4, `<scale>` linh hoạt hơn trước: bất kỳ số nguyên hợp lệ nào (như `p-4`, `gap-6`, `mt-13`) đều được tính tự động theo công thức `calc(var(--spacing) * <scale>)`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<prefix>` | Loại khoảng cách | Có | `p` (padding), `m` (margin), `-m` (margin âm), `gap` |
| `<direction>` | Hướng áp dụng (bỏ trống = 4 phía) | Tuỳ chọn | `x` (trái+phải), `y` (trên+dưới), `t`, `r`, `b`, `l` |
| `<scale>` | Bội số của đơn vị spacing (4px) hoặc từ khoá | Có | `0`, `1`, `2`, `4`, `6`, `8`, ..., `auto` (cho `m`) |

**Đọc từ trái sang phải**

```
class="mx-auto max-w-2xl px-4 py-8"
│      │       │         │    └─ padding trên & dưới = 32px
│      │       │         └─ padding trái & phải = 16px
│      │       └─ chiều rộng tối đa 42rem (672px)
│      └─ margin trái & phải auto → căn giữa ngang
└─ khung container chuẩn cho trang nội dung
```

**Lớp 3a. Ví dụ tối thiểu** (phân biệt padding trong hộp và margin đẩy hộp)

```html
<div class="bg-neutral-100 p-4">
  <div class="mb-3 rounded bg-white p-4">
    Todo 1 (có padding trong 16px, đẩy xuống 12px)
  </div>
  <div class="rounded bg-white p-4">
    Todo 2
  </div>
</div>
```

**Lớp 3b. Ví dụ thực tế** (dùng `gap-3` sạch hơn thay vì `mb-3` cho danh sách User)

```html
<section class="mx-auto max-w-md px-4 py-6">
  <div class="flex flex-col gap-3">
    <div class="rounded-lg border border-neutral-200 bg-white p-4">User #1: Leanne</div>
    <div class="rounded-lg border border-neutral-200 bg-white p-4">User #2: Ervin</div>
    <div class="rounded-lg border border-neutral-200 bg-white p-4">User #3: Clementine</div>
  </div>
</section>
```

### 3.2. Kích thước (`w-`, `h-`, `size-`, `min-`, `max-`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<sizeProp>-<sizeValue>">
  <contentText>
</element>
```

> `<sizeProp>` quyết định chiều nào bị giới hạn. Đặc biệt, `size-*` là cách viết tắt cực tiện khi muốn chiều rộng bằng chiều cao (avatar, icon button, chấm trạng thái).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<sizeProp>` | Thuộc tính kích thước | Có | `w`, `h`, `size`, `min-w`, `max-w`, `min-h`, `max-h` |
| `<sizeValue>` | Thang số (4px/đơn vị), tỉ lệ hoặc từ khoá | Có | `4`..`96`, `full` (100%), `screen` (100vw/vh), `1/2`, `1/3`, `auto`, `fit`, `sm`..`7xl` (với `max-w`) |

**Đọc từ trái sang phải**

```
class="size-10 min-w-0 max-w-full"
│      │       │       └─ không bao giờ tràn rộng hơn thẻ cha
│      │       └─ cho phép co lại nhỏ hơn nội dung (rất hữu ích với flex + truncate)
│      └─ rộng 40px VÀ cao 40px (hình vuông hoàn hảo)
└─ kiểm soát kích thước an toàn trên mọi màn hình
```

**Lớp 3a. Ví dụ tối thiểu** (avatar hình vuông bo tròn và nút toàn chiều rộng)

```html
<div class="flex items-center gap-3">
  <div class="size-10 rounded-full bg-indigo-100"></div>
  <div class="h-4 w-32 rounded bg-neutral-200"></div>
</div>
<button class="mt-4 h-10 w-full rounded-md bg-indigo-600 text-sm text-white">
  Submit
</button>
```

**Lớp 3b. Ví dụ thực tế** (khung layout cao tối thiểu toàn màn hình + thanh tiến độ)

```html
<main class="min-h-screen bg-neutral-50 px-4 py-8">
  <div class="mx-auto max-w-xl rounded-lg border border-neutral-200 bg-white p-6">
    <div class="mb-2 text-sm font-medium text-neutral-900">Profile completion: 50%</div>
    <!-- Thanh tiến độ dùng phân số w-1/2 -->
    <div class="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
      <div class="h-full w-1/2 rounded-full bg-indigo-600"></div>
    </div>
  </div>
</main>
```

### 3.3. `space-y-*` và `space-x-*` cho các khối không dùng Flex/Grid

Trong một số bố cục xếp dọc/ngang đơn giản (ví dụ form hoặc đoạn văn trong article), bạn có thể dùng `space-y-4` trên thẻ cha để tự động thêm `margin-top` cho mọi thẻ con trừ thẻ đầu tiên.

```html
<!-- Cách nhanh khi xếp dọc các khối form hoặc đoạn văn -->
<div class="mx-auto max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-6">
  <h3 class="text-base font-semibold text-neutral-900">Create todo</h3>
  <input
    type="text"
    placeholder="Todo title..."
    class="h-10 w-full rounded-md border border-neutral-300 px-3 text-sm"
  />
  <button class="h-10 w-full rounded-md bg-indigo-600 text-sm font-medium text-white">
    Add todo
  </button>
</div>
```

> **Mẹo chọn nhanh:** nếu đã bật `flex` hoặc `grid`, hãy dùng **`gap-*`** (hiện đại hơn, hoạt động tốt cả khi `flex-wrap` xuống dòng). Nếu chỉ là khối `block` thường, `space-y-*` rất gọn.

### 3.4. Chiều cao và chiều rộng linh hoạt (`aspect-*`, `max-w-*` theo ngữ nghĩa)

| Class | Công dụng thực tế |
| --- | --- |
| `max-w-sm` (`384px`) | Hộp thoại xác nhận nhỏ, form đăng nhập gọn |
| `max-w-2xl` (`672px`) | Cột bài đọc / tài liệu đọc lâu không mỏi mắt |
| `max-w-6xl` (`1152px`) | Khung trang danh sách sản phẩm / dashboard |
| `aspect-video` (`16 / 9`) | Khung ảnh thumbnail bài viết hoặc video |
| `aspect-square` (`1 / 1`) | Khung ảnh sản phẩm hoặc avatar vuông co giãn |

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `h-screen` thay vì `min-h-screen` cho khung trang

```html
<!-- ❌ Sai: nội dung dài hơn màn hình sẽ bị tràn ra ngoài nền -->
<main class="h-screen bg-neutral-50 p-6">...</main>

<!-- ✅ Đúng: tối thiểu bằng 100vh, nội dung dài hơn vẫn tự giãn nền -->
<main class="min-h-screen bg-neutral-50 p-6">...</main>
```

**Vì sao:** `h-screen` khoá cứng chiều cao đúng bằng viewport, không giãn theo nội dung cuộn dài.

### Lỗi 2. Dùng `w-10 h-10` dài dòng khi đã có `size-10`

```html
<!-- ❌ Rườm rà (nhưng vẫn chạy): lặp lại 2 class cùng giá trị -->
<img class="h-10 w-10 rounded-full" src="/avatar.png" alt="User" />

<!-- ✅ Gọn hơn: dùng shorthand size-* của Tailwind -->
<img class="size-10 rounded-full" src="/avatar.png" alt="User" />
```

**Vì sao:** `size-10` đặt cả `width` và `height` cùng lúc, giảm một nửa số class cho icon và avatar vuông.

### Lỗi 3. Dùng `mx-auto` nhưng quên giới hạn `max-w-*` (hoặc `w-*`)

```html
<!-- ❌ Không thấy căn giữa: thẻ div mặc định chiếm 100% chiều rộng cha -->
<div class="mx-auto bg-white p-4">Card</div>

<!-- ✅ Đúng: có giới hạn chiều rộng thì mx-auto mới có khoảng trống 2 bên -->
<div class="mx-auto max-w-md bg-white p-4">Card</div>
```

**Vì sao:** Một phần tử `display: block` rộng 100% thì margin trái/phải tự động luôn bằng `0`.

### Lỗi 4. Dùng `w-screen` gây thanh cuộn ngang khó chịu

```html
<!-- ❌ Dễ tràn ngang trên Windows khi trang có thanh cuộn dọc -->
<header class="w-screen bg-white p-4">Navbar</header>

<!-- ✅ Đúng: dùng w-full để bám sát chiều rộng khung nhìn khả dụng -->
<header class="w-full bg-white p-4">Navbar</header>
```

**Vì sao:** `100vw` tính cả độ rộng của thanh cuộn dọc của trình duyệt, làm trang bị rộng dư vài pixel và sinh scroll ngang.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Thang spacing Tailwind lấy **4px (`0.25rem`)** làm gốc: `p-4` = 16px, `p-6` = 24px, `size-10` = 40px × 40px.
- Hướng viết nhanh: `x` (ngang), `y` (dọc), `t/r/b/l` (từng cạnh), `-m*` (margin âm).
- Ưu tiên **`gap-*`** trong Flex/Grid thay vì gắn margin thủ công từng phần tử con.
- Căn giữa ngang block bằng **`mx-auto`** kèm **`max-w-*`**.
- Dùng **`min-h-screen`** cho khung trang và **`w-full`** thay cho `w-screen` để tránh lỗi tràn cuộn.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho từng trang `padding`, `margin`, `gap`, `width`, `height`, `size`):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu nhóm utility *Spacing* (`p-*`, `m-*`, `gap-*`) và *Sizing* (`w-*`, `h-*`, `size-*`, `min-*`, `max-*`).

Bài tiếp theo: **04. Typography & Colors (`text-`, `font-`, `leading-`, `bg-`, opacity `/50`)**.
