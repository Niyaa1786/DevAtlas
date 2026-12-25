---
title: "States & Interactivity: hover, focus-visible, active và disabled"
navTitle: "Hover, focus, and states"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 7
goals:
  - "Sử dụng thành thạo các state variant: hover:, focus:, focus-visible:, active:, disabled:."
  - "Biết cách ghép nhiều variant với nhau (như md:hover:bg-indigo-700) đúng thứ tự."
  - "Tạo hiệu ứng chuyển động mượt nhẹ bằng transition-colors và duration-150."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Variant nào giúp hiện vòng focus RÕ RÀNG khi người dùng điều hướng bằng phím Tab nhưng KHÔNG hiện vòng thô khi click bằng chuột?"
    options: ["hover:", "focus-visible:", "active:", "visited:"]
    answer: 1
    explanation: "focus-visible: chỉ kích hoạt khi trình duyệt nhận thấy focus đến từ bàn phím (truy cập/accessibility), giữ giao diện sạch khi click chuột."
  - question: "Để làm nút bị vô hiệu hoá vừa mờ đi vừa đổi con trỏ chuột sang biểu tượng cấm, bạn dùng cụm class nào?"
    options: ["hover:opacity-50", "disabled:opacity-50 disabled:cursor-not-allowed", "active:opacity-50", "focus:cursor-not-allowed"]
    answer: 1
    explanation: "Variant disabled: tự động áp dụng khi phần tử có thuộc tính HTML disabled."
  - question: "Cú pháp nào giúp kết hợp điều kiện màn hình desktop (md) với trạng thái di chuột (hover)?"
    options: ["hover:md:bg-indigo-700", "md:hover:bg-indigo-700", "md-hover:bg-indigo-700", "hover-md:bg-indigo-700"]
    answer: 1
    explanation: "Theo quy ước đọc tự nhiên trong Tailwind, bạn xếp breakpoint ở trước rồi tới state: md:hover:bg-indigo-700."
---

## 1. Mục tiêu bài học

- **Thành thạo** các state variant dùng hằng ngày: `hover:`, `focus:`, `focus-visible:`, `active:`, `disabled:`, và `placeholder:`.
- **Hiểu** vì sao nên ưu tiên **`focus-visible:`** thay vì xoá sạch outline bằng `focus:outline-none`.
- **Biết** làm mượt phản hồi tương tác bằng `transition-colors` và `duration-150`.

## 2. Giải thích

### Vì sao phản hồi trạng thái (states) là điều bắt buộc?

Một giao diện tĩnh dù đẹp đến đâu vẫn tạo cảm giác "chết" nếu người dùng di chuột vào nút mà màu không đổi, bấm phím Tab không thấy mình đang ở ô nào, hoặc bấm nút `disabled` mà trông vẫn giống hệt nút bấm được.

Hãy tưởng tượng các **nút bấm trong thang máy**. Khi bạn lướt tay lại gần hoặc ấn vào, đèn viền sáng lên phản hồi ngay lập tức; nút tầng không mở được thì tối màu lại. Trong Tailwind, các tiền tố `hover:`, `focus-visible:`, `active:`, `disabled:` chính là lớp đèn phản hồi đó — gắn thẳng vào thẻ HTML, không cần viết pseudo-class `:hover` trong file `.css`.

### Bảng các state variant phổ biến nhất

| Variant | Khi nào kích hoạt | Ví dụ thực tế |
| --- | --- | --- |
| `hover:` | Khi di chuột lên phần tử | `hover:bg-indigo-700` |
| `focus:` | Khi phần tử đang nhận focus (chuột hoặc phím) | `focus:border-indigo-600` (input) |
| `focus-visible:` | Khi focus bằng **bàn phím** (Tab) | `focus-visible:ring-2 focus-visible:ring-indigo-500` |
| `active:` | Ngay khoảnh khắc người dùng đang ấn giữ | `active:scale-[0.98]` |
| `disabled:` | Khi có thuộc tính HTML `disabled` | `disabled:opacity-50 disabled:cursor-not-allowed` |
| `placeholder:` | Định dạng chữ gợi ý trong `<input>` | `placeholder:text-neutral-400` |

### Lưu ý về Transition (đừng dùng `transition-all` bừa bãi)

Thêm `transition-colors duration-150` giúp đổi màu nền/viền/chữ êm ái chỉ trong 150ms (không lòe loẹt). Tránh lạm dụng `transition-all` vì trình duyệt phải theo dõi mọi thuộc tính CSS cùng lúc.

## 3. Cú pháp

### 3.1. State Variants (`<state>:<utility>`)

**Lớp 1. Cú pháp tổng quát**

```html
<button class="<baseClasses> hover:<hoverClass> focus-visible:<focusClass> active:<activeClass> disabled:<disabledClass>">
  <labelText>
</button>
```

> Mỗi trạng thái viết thành một cặp `<state>:<utility>`. Bạn hoàn toàn có thể đặt **nhiều** class cho cùng một trạng thái (ví dụ `hover:bg-neutral-100 hover:text-neutral-900`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<baseClasses>` | Style mặc định khi chưa tương tác | Có | mọi utility Tailwind |
| `hover:<hoverClass>` | Style khi rê chuột qua | Nên có | color, border, shadow, opacity... |
| `focus-visible:<focusClass>` | Vòng sáng rõ cho người dùng bàn phím | Nên có | `outline-*`, `ring-*`, `border-*` |
| `active:<activeClass>` | Phản hồi nhấn xuống | Tuỳ chọn | màu đậm hơn hoặc thu nhỏ nhẹ |
| `disabled:<disabledClass>` | Trạng thái khoá tương tác | Nên có (form/btn) | `opacity-50`, `cursor-not-allowed` |

**Đọc từ trái sang phải**

```
class="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white transition-colors duration-150 hover:bg-indigo-700 disabled:opacity-50"
│      │                                                     │                 │            │                   └─ mờ 50% khi disabled
│      │                                                     │                 │            └─ tối hơn khi hover
│      │                                                     │                 └─ thời gian chuyển 150ms
│      │                                                     └─ làm mượt đổi màu nền/chữ
│      └─ style mặc định của nút chính
└─ mẫu nút bấm chuẩn có phản hồi đầy đủ
```

**Lớp 3a. Ví dụ tối thiểu** (nút bấm đầy đủ trạng thái hover / focus-visible / active / disabled)

```html
<button
  class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
>
  Save user
</button>
```

**Lớp 3b. Ví dụ thực tế** (ô `<input>` có placeholder, focus ring rõ ràng và trạng thái disabled)

```html
<input
  type="email"
  placeholder="leanne@example.com"
  class="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors duration-150 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 disabled:bg-neutral-100 disabled:text-neutral-500 disabled:cursor-not-allowed"
/>
```

### 3.2. Kết hợp nhiều variant (Stacking Variants)

**Lớp 1. Cú pháp tổng quát**

```html
<element class="<breakpoint>:<state>:<utility>">
  <contentText>
</element>
```

> **Ký hiệu lạ lần đầu gặp:** bạn có thể xếp chồng nhiều tiền tố bằng dấu hai chấm `:`. Thứ tự chuẩn dễ đọc: **responsive → dark → state → utility** (ví dụ `md:dark:hover:bg-neutral-800`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<breakpoint>:` | Điều kiện kích thước màn hình | Tuỳ chọn | `sm:`, `md:`, `lg:`, `xl:` |
| `<state>:` | Trạng thái tương tác hoặc pseudo-class | Có | `hover:`, `focus-visible:`, `first:`, `last:` |
| `<utility>` | Class CSS được áp dụng khi **mọi** điều kiện đều đúng | Có | mọi utility Tailwind |

**Đọc từ trái sang phải**

```
class="first:pt-0 last:border-b-0 md:hover:bg-neutral-50"
│      │          │               │  │      └─ nền xám rất nhạt
│      │          │               │  └─ khi di chuột qua
│      │          │               └─ chỉ từ màn hình md (768px) trở lên
│      │          └─ mục cuối cùng bỏ đường viền đáy
│      └─ mục đầu tiên bỏ padding trên
└─ pattern chuẩn cho danh sách User / Todo
```

**Lớp 3. Ví dụ cụ thể** (danh sách item dùng `first:`, `last:`, và `hover:`)

```html
<ul class="rounded-lg border border-neutral-200 bg-white">
  <li class="border-b border-neutral-200 px-4 py-3 text-sm transition-colors duration-150 first:rounded-t-lg last:rounded-b-lg last:border-b-0 hover:bg-neutral-50">
    Todo #1: Learn Tailwind states
  </li>
  <li class="border-b border-neutral-200 px-4 py-3 text-sm transition-colors duration-150 first:rounded-t-lg last:rounded-b-lg last:border-b-0 hover:bg-neutral-50">
    Todo #2: Practice focus-visible
  </li>
</ul>
```

### 3.3. Styling liên kết, nút phụ và mục điều hướng đang chọn

Ngoài `hover:` và `disabled:`, khi làm sidebar hoặc menu, bạn sẽ hay gặp `aria-current:` hoặc `open:` (cho `<details>`). Ví dụ thực tế dưới đây cho thấy một mục menu hoàn chỉnh phản hồi rõ trên cả chuột lẫn bàn phím:

```html
<nav class="w-56 space-y-1 p-2">
  <a
    href="/users"
    aria-current="page"
    class="block rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 aria-[current=page]:bg-indigo-50 aria-[current=page]:text-indigo-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-indigo-600"
  >
    Users
  </a>
  <a
    href="/posts"
    class="block rounded-md px-3 py-2 text-sm text-neutral-600 transition-colors duration-150 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
  >
    Posts
  </a>
  <a
    href="/todos"
    class="block rounded-md px-3 py-2 text-sm text-neutral-600 transition-colors duration-150 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
  >
    Todos
  </a>
</nav>
```

## 4. Lỗi thường gặp

### Lỗi 1. Xoá focus outline mà không có vòng thay thế

```html
<!-- ❌ Rất tệ cho người dùng bàn phím (accessibility): nhấn Tab không biết đang ở đâu -->
<button class="rounded-md bg-indigo-600 px-4 py-2 text-white focus:outline-none">
  Submit
</button>

<!-- ✅ Đúng: dùng focus-visible để luôn có vòng focus rõ nét khi dùng phím Tab -->
<button class="rounded-md bg-indigo-600 px-4 py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
  Submit
</button>
```

**Vì sao:** Xoá indicator focus khiến người dùng điều hướng bằng bàn phím hoặc screen reader bị "mù" vị trí con trỏ.

### Lỗi 2. Quên `disabled:pointer-events-none` hoặc vẫn hiện màu `hover` khi nút `disabled`

```html
<!-- ❌ Khi nút bị disabled, rê chuột vào vẫn đổi sang màu hover đậm -->
<button disabled class="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50">
  Saving...
</button>

<!-- ✅ Đúng: chặn hover lúc disabled bằng disabled:hover:bg-indigo-600 -->
<button
  disabled
  class="bg-indigo-600 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-indigo-600"
>
  Saving...
</button>
```

**Vì sao:** Trên trình duyệt, thuộc tính `disabled` trên `<button>` không ngăn hiệu ứng CSS `:hover` nếu bạn không loại trừ (hoặc dùng `enabled:hover:bg-indigo-700`).

### Lỗi 3. Viết thiếu dấu hai chấm `:` hoặc nhầm dấu gạch ngang `-`

```html
<!-- ❌ Sai cú pháp: Tailwind không nhận hover-bg-indigo-700 -->
<button class="bg-indigo-600 hover-bg-indigo-700">Save</button>

<!-- ✅ Đúng: variant luôn cách utility bằng dấu hai chấm ':' -->
<button class="bg-indigo-600 hover:bg-indigo-700">Save</button>
```

**Vì sao:** Dấu `:` là ký tự phân tách variant (`hover:`) khỏi tên utility (`bg-indigo-700`).

### Lỗi 4. Đặt `transition` lên chỉ phần tử `hover:`

```html
<!-- ❌ Hiệu ứng vào mượt nhưng lúc rê chuột ra bị giật đột ngột -->
<button class="bg-indigo-600 hover:transition-colors hover:bg-indigo-700">Save</button>

<!-- ✅ Đúng: đặt transition-colors ở trạng thái gốc -->
<button class="bg-indigo-600 transition-colors duration-150 hover:bg-indigo-700">Save</button>
```

**Vì sao:** `transition-colors` phải luôn tồn tại trên phần tử để cả chiều rê vào lẫn rê ra đều mượt.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- State variant giúp giao diện phản hồi sống động: **`hover:`**, **`focus:`**, **`focus-visible:`**, **`active:`**, **`disabled:`**, **`placeholder:`**.
- **Không** xoá sạch focus ring mà không thay thế — hãy dùng **`focus-visible:`** cho trải nghiệm bàn phím tốt.
- Đặt **`transition-colors duration-150`** ở class gốc (không đặt bên trong `hover:`).
- Dùng **`enabled:hover:*`** hoặc `disabled:hover:*` để tránh nút bị khoá vẫn sáng lên khi di chuột.
- Có thể xếp chồng nhiều variant: `md:hover:bg-neutral-50`, `first:pt-0`, `last:border-b-0`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho *Hover, focus, and other states*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu danh sách pseudo-class variants (`hover:`, `focus-visible:`, `disabled:`, `first:`, `last:`) và stacking variants.

Bài tiếp theo: **08. Dark Mode trong Tailwind CSS v4 (`@custom-variant dark`)**.
