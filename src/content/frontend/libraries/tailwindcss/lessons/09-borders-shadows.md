---
title: "Borders, Radius, Shadows & Rings: hoàn thiện đường nét và độ nổi"
navTitle: "Borders and shadows"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 9
goals:
  - "Dùng thành thạo đường viền (border, border-b, divide-y) và bo góc (rounded-md, rounded-lg, rounded-full)."
  - "Hiểu sự khác nhau giữa shadow-* (đổ bóng vật lý) và ring-* (viền sáng/focus không chiếm kích thước hộp)."
  - "Áp dụng phong cách viền hairline 1px sạch sẽ kiểu Stripe Docs / Vercel cho card, bảng và input."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Điểm khác biệt chính giữa `border-2` và `ring-2` khi tạo viền nhấn cho nút bấm hoặc thẻ đang chọn là gì?"
    options: ["border-2 chỉ có màu đen", "ring-2 vẽ bằng box-shadow nên KHÔNG làm thay đổi kích thước hay giật layout của phần tử", "ring-2 không thể đổi màu", "Không có bất kỳ khác biệt nào"]
    answer: 1
    explanation: "border chiếm không gian thật trong box model (có thể làm xô lệch phần tử 1–2px khi bật/tắt), còn ring vẽ bằng box-shadow nên layout đứng yên hoàn toàn."
  - question: "Class nào tạo ra hình tròn hoàn hảo cho avatar hoặc icon button?"
    options: ["rounded-lg", "rounded-xl", "rounded-full", "circle"]
    answer: 2
    explanation: "rounded-full đặt border-radius: 9999px (hoặc calc(infinity * 1px)), biến phần tử vuông thành hình tròn hoặc nút chữ nhật thành hình viên thuốc (pill)."
  - question: "Để tự động thêm đường kẻ ngang mảnh giữa các mục trong một danh sách <ul> mà không cần tự đặt border-b cho từng <li>, bạn dùng class nào trên <ul>?"
    options: ["border-y", "divide-y divide-neutral-200", "gap-px", "line-between"]
    answer: 1
    explanation: "divide-y tự vẽ đường viền ngăn cách giữa các phần tử con liền kề và không kẻ thừa ở phần tử cuối cùng."
---

## 1. Mục tiêu bài học

- **Thành thạo** đường viền (`border`, `border-b`, `divide-y`) và bo góc (`rounded-md`, `rounded-lg`, `rounded-full`).
- **Phân biệt** rõ khi nào dùng **`border`**, khi nào dùng **`shadow-*`**, và khi nào dùng **`ring-*`**.
- **Hoàn thiện** vẻ sắc nét tối giản (hairline 1px + bo góc đồng nhất + shadow tiết chế) cho mọi card, modal và nút bấm.

## 2. Giải thích

### Vì sao chi tiết viền và bo góc quyết định cảm giác "chỉn chu"?

Hãy so sánh hai trang web có cùng bố cục và cỡ chữ: một trang dùng bóng đổ đen dày đặc khắp nơi, còn một trang dùng **viền mảnh 1px tinh tế** (`border-neutral-200`), bo góc đồng bộ (`rounded-lg` cho card, `rounded-md` cho nút/input), và chỉ đổ bóng cho **phần tử nổi** (dropdown, modal). Trang thứ hai luôn trông gọn, hiện đại và dễ đọc hơn nhiều — đó chính là phong cách của Vercel, Linear và Stripe Docs.

Hãy tưởng tượng bạn đặt các tấm thẻ trên **bàn gỗ**. **`border`** là đường viền mực kẻ sát mép thẻ; **`ring`** là hào quang mảnh chạy quanh mép (không làm thẻ to thêm 1mm nào); còn **`shadow`** là bóng đổ khi bạn nhấc thẻ lên lơ lửng phía trên mặt bàn.

### Bảng chọn nhanh: `border` vs `ring` vs `shadow`

| Công cụ | Bản chất CSS | Chiếm chỗ layout? | Dùng khi |
| --- | --- | --- | --- |
| `border` | `border-width/style/color` | **Có** | Viền card, viền input, đường kẻ ngăn `border-b` |
| `ring` | `box-shadow` (viền không lan mờ) | **Không** | Vòng focus input, đánh dấu thẻ đang active |
| `shadow` | `box-shadow` (có độ mờ lan) | **Không** | Dropdown, modal, popover, toast nổi |

## 3. Cú pháp

### 3.1. Borders & Radius (`border-*`, `divide-*`, `rounded-*`)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="border<side>-<width> border-<color> rounded-<radius>">
  <contentText>
</element>
```

> Lưu ý trong Tailwind CSS v4: viết `border` (không có số) tương đương `border-width: 1px`, và mặc định màu viền là `currentColor` — vì vậy **luôn** kèm `border-neutral-200` (hoặc màu mong muốn) để đường viền dịu mắt.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `border` / `border-<side>` | Bật viền 4 cạnh hoặc 1 phía | Có | `border`, `border-t`, `border-r`, `border-b`, `border-l`, `border-x`, `border-y` |
| `-<width>` | Độ dày nét viền (mặc định `1px`) | Tuỳ chọn | `0`, `2`, `4`, `8` |
| `border-<color>` | Màu nét viền | Nên có | `border-neutral-200`, `dark:border-neutral-800` |
| `rounded-<radius>` | Bo góc (có thể chỉ định `rounded-t-lg`) | Tuỳ chọn | `none`, `sm`, `md` (6px), `lg` (8px), `xl`, `full` |

**Đọc từ trái sang phải**

```
class="divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white"
│      │        │                  │          │      │                  └─ nền trắng sạch
│      │        │                  │          │      └─ màu viền ngoài 1px
│      │        │                  │          └─ viền ngoài bao quanh cả danh sách
│      │        │                  └─ bo góc 8px cho khung
│      │        └─ màu đường kẻ giữa các dòng con
│      └─ tự động kẻ ngang giữa các mục con
└─ mẫu list group cực gọn (không cần tự đặt border-b cho từng item)
```

**Lớp 3a. Ví dụ tối thiểu** (card bo góc viền mảnh + badge hình viên thuốc)

```html
<div class="rounded-lg border border-neutral-200 bg-white p-4">
  <span class="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
    New
  </span>
  <p class="mt-2 text-sm text-neutral-700">Clean hairline border card.</p>
</div>
```

**Lớp 3b. Ví dụ thực tế** (danh sách `Todo` dùng `divide-y` gọn gàng)

```html
<ul class="divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900">
  <li class="flex items-center justify-between px-4 py-3 text-sm">
    <span class="text-neutral-900 dark:text-neutral-100">Read Tailwind docs</span>
    <span class="text-xs text-emerald-600">Done</span>
  </li>
  <li class="flex items-center justify-between px-4 py-3 text-sm">
    <span class="text-neutral-900 dark:text-neutral-100">Build User card</span>
    <span class="text-xs text-neutral-500">Pending</span>
  </li>
</ul>
```

### 3.2. Shadows & Rings (`shadow-*`, `ring-*`)

**Lớp 1. Cú pháp tổng quát**

```html
<!-- Đổ bóng cho phần tử nổi -->
<div class="rounded-lg border border-neutral-200 bg-white shadow-<size>">...</div>

<!-- Viền ring nhấn trạng thái mà không làm giật layout -->
<button class="rounded-md ring-<width> ring-<color>/<opacity>">...</button>
```

> Ở Tailwind v4, `ring` mặc định dày `1px` (v3 trước đây là `3px`), giúp kết hợp với `ring-2` hoặc `focus-visible:ring-2` rất chính xác và sắc nét.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `shadow-<size>` | Mức độ nổi/đổ bóng | Tuỳ chọn | `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl` |
| `ring` / `ring-<width>` | Độ dày vòng viền (vẽ bằng `box-shadow`) | Tuỳ chọn | `ring` (1px), `ring-2`, `ring-4` |
| `ring-<color>/<opacity>` | Màu sắc và độ trong suốt của vòng ring | Nên có | `ring-indigo-500`, `ring-indigo-500/30` |

**Đọc từ trái sang phải**

```
class="rounded-lg border border-neutral-200 bg-white p-2 shadow-lg ring-1 ring-black/5"
│      │          │                                      │         │      └─ nét viền cực mảnh 5% đen
│      │          │                                      │         └─ vòng ring 1px ôm sát mép
│      │          │                                      └─ bóng đổ rõ cho menu nổi
│      │          └─ nền sáng
│      └─ bo góc 8px
└─ công thức dropdown / command palette sắc nét kiểu Vercel
```

**Lớp 3. Ví dụ cụ thể** (menu dropdown nổi + nút bấm có focus ring sạch sẽ)

```html
<div class="w-56 rounded-lg border border-neutral-200 bg-white p-1.5 shadow-lg">
  <button class="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40">
    Edit profile
  </button>
  <button class="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40">
    Sign out
  </button>
</div>
```

### 3.3. Bảng chọn bo góc và đường nét đồng bộ toàn dự án

Để giao diện trông nhất quán như một sản phẩm hoàn thiện, hãy chốt đúng **3 mức bo góc** ngay từ đầu thay vì mỗi thẻ chọn một số khác nhau:

| Loại thành phần | Class bo góc | Ví dụ kèm viền |
| --- | --- | --- |
| Nút bấm, input, select | `rounded-md` (`6px`) | `rounded-md border border-neutral-200` |
| Card, callout, code block, modal | `rounded-lg` (`8px`) | `rounded-lg border border-neutral-200` |
| Avatar, chấm trạng thái, pill badge | `rounded-full` | `rounded-full bg-indigo-50` |

```html
<!-- Card hoàn chỉnh dùng đúng 3 mức bo góc: card rounded-lg, button rounded-md, avatar rounded-full -->
<article class="flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
  <div class="flex items-center gap-3">
    <div class="size-10 shrink-0 rounded-full border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800"></div>
    <div>
      <h3 class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Ervin Howell</h3>
      <p class="text-xs text-neutral-500">ervin@example.com</p>
    </div>
  </div>
  <div class="flex items-center gap-2">
    <button class="rounded-md border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
      View
    </button>
    <button class="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700">
      Follow
    </button>
  </div>
</article>
```

## 4. Lỗi thường gặp

### Lỗi 1. Viết `border` nhưng quên đặt màu viền

```html
<!-- ❌ Trong Tailwind v4, border không có màu sẽ lấy currentColor (thường là đen đậm) -->
<div class="rounded-lg border p-4">Heavy black border</div>

<!-- ✅ Đúng: luôn khai báo màu viền hài hoà -->
<div class="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
  Clean hairline border
</div>
```

**Vì sao:** Tailwind v4 dùng `currentColor` làm màu viền mặc định giống CSS chuẩn, khác với màu xám mặc định của v3.

### Lỗi 2. Đổi từ `border` sang `border-2` khi hover gây giật layout 2px

```html
<!-- ❌ Khi hover, nút phình to thêm 2px làm xô lệch nút bên cạnh -->
<div class="rounded-lg border border-neutral-200 hover:border-2 hover:border-indigo-600">
  Jumpy card
</div>

<!-- ✅ Đúng: giữ nguyên border 1px, chỉ đổi màu hoặc thêm ring-1 -->
<div class="rounded-lg border border-neutral-200 hover:border-indigo-600 hover:ring-1 hover:ring-indigo-600">
  Steady card
</div>
```

**Vì sao:** `ring-*` vẽ bằng `box-shadow` nên không làm thay đổi kích thước hộp của phần tử.

### Lỗi 3. Dùng `rounded-full` cho card chữ nhật chứa nhiều dòng text

```html
<!-- ❌ Trông như hình con nhộng méo mó, che mất chữ ở góc -->
<div class="rounded-full border border-neutral-200 p-4">
  Multi-line paragraph text inside a pill shape looks broken.
</div>

<!-- ✅ Đúng: dùng rounded-lg cho card/khối nhiều dòng, chỉ dùng rounded-full cho avatar/badge -->
<div class="rounded-lg border border-neutral-200 p-4">
  Clean card corners.
</div>
```

**Vì sao:** `rounded-full` chỉ phù hợp với phần tử hình vuông (avatar, chấm trạng thái) hoặc thanh nút 1 dòng (pill badge).

### Lỗi 4. Lạm dụng `shadow-xl` cho mọi thẻ trong trang

```html
<!-- ❌ Giao diện nặng nề, lộn xộn -->
<div class="rounded-lg bg-white p-4 shadow-xl">Static card 1</div>

<!-- ✅ Gọn hơn: viền hairline cho thẻ tĩnh, shadow-lg chỉ dành cho modal/dropdown -->
<div class="rounded-lg border border-neutral-200 bg-white p-4">Static card 1</div>
```

**Vì sao:** Bóng đổ mạnh nên được giữ làm tín hiệu thị giác cho những thứ **thực sự nổi lên trên** nội dung chính.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Trong Tailwind v4, luôn kèm màu khi dùng `border` (ví dụ `border-neutral-200 dark:border-neutral-800`) vì mặc định là `currentColor`.
- Bo góc nhất quán: **`rounded-md`** (6px) cho nút/input, **`rounded-lg`** (8px) cho card/code block, **`rounded-full`** cho avatar/badge.
- Dùng **`divide-y`** trên phần tử cha để kẻ đường ngăn danh sách gọn gàng.
- Dùng **`ring-*`** cho focus hoặc đánh dấu active mà **không làm giật layout**; dành **`shadow-*`** cho dropdown/modal nổi.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho `border-width`, `border-radius`, `box-shadow`, `ring`):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu nhóm utility *Borders* và *Effects*, cùng lưu ý mặc định mới của `border` và `ring` trong v4.

Bài tiếp theo: **10. Component Patterns thực tế (Button, Card, Form, Empty/Loading state)**.
