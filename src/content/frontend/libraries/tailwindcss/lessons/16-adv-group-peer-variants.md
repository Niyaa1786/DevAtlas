---
title: "Group, Peer & Has Variants: phối hợp trạng thái giữa cha, con và anh em"
navTitle: "Group, peer, has variants"
level: advanced
course: tailwindcss
part: "Part B: Nâng cao"
order: 16
goals:
  - "Hiểu cách dùng group + group-hover:* để đổi style thẻ con khi người dùng tương tác với thẻ cha."
  - "Hiểu cách dùng peer + peer-checked:* / peer-invalid:* để đổi style phần tử đứng sau cùng cấp."
  - "Biết cách dùng named group (group/card) khi lồng nhiều lớp và variant has-[...]: / data-[...]:."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Khi bạn rê chuột vào cả thẻ card bên ngoài và muốn icon mũi tên bên trong dịch sang phải, bạn dùng cặp class nào?"
    options: ["peer trên card, peer-hover:translate-x-1 trên icon", "group trên card, group-hover:translate-x-1 trên icon", "hover trên card, child-hover trên icon", "parent-hover trên icon"]
    answer: 1
    explanation: "group dùng cho quan hệ cha → con; peer dùng cho quan hệ anh em đứng sau cùng cấp."
  - question: "Điều kiện bắt buộc của HTML/CSS để `peer-checked:*` hoạt động là gì?"
    options: ["Phần tử có class `peer` phải đứng TRƯỚC phần tử dùng `peer-checked:*` và nằm cùng cấp cha", "Phần tử có class `peer` phải đứng SAU", "Phải viết thêm JavaScript", "Phải bọc trong thẻ <form>"]
    answer: 0
    explanation: "Bên dưới, peer-* dùng CSS sibling selector (~) nên chỉ tác động được tới các phần tử anh em đứng phía sau."
  - question: "Khi lồng 2 thẻ có `group` vào nhau (một item nằm trong một card), làm sao để hover riêng item chỉ kích hoạt hiệu ứng của item?"
    options: ["Không thể làm được bằng Tailwind", "Đặt tên riêng cho group: `group/card` và `group/item`, sau đó dùng `group-hover/item:*`", "Dùng id khác nhau", "Dùng !important"]
    answer: 1
    explanation: "Named groups (`group/<name>`) giúp phân biệt rõ bạn đang lắng nghe trạng thái của thẻ cha nào."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Phối hợp** tương tác cha → con gọn gàng bằng **`group`** và **`group-hover:*`**, **`group-focus-within:*`**.
- **Phối hợp** tương tác anh em bằng **`peer`** và **`peer-checked:*`**, **`peer-invalid:*`** mà không cần viết thêm JavaScript.
- **Xử lý** các trường hợp lồng nhau với **named groups (`group/item`)** và biến thể hiện đại **`has-*:`**.

## 2. Giải thích

### Vì sao `hover:` đơn lẻ là chưa đủ?

`hover:` chỉ đổi style của **chính thẻ đang có chuột nằm trên nó**. Nhưng trong giao diện thực tế, bạn thường muốn:

- Rê chuột vào **toàn bộ thẻ bài viết** → **tiêu đề** đổi màu indigo và **icon mũi tên** nhích sang phải.
- Tick chọn một **`<input type="checkbox">`** → **nhãn chữ** kế bên tự gạch ngang.

Hãy tưởng tượng một **đội biểu diễn**:
- **`group`** giống như **nhạc trưởng (thẻ cha)**: chỉ cần nhạc trưởng vẫy tay (`hover`), cả dàn nhạc (các thẻ con mang `group-hover:*`) cùng đổi nhịp.
- **`peer`** giống như **hiệu ứng domino (anh em cùng cấp)**: quân cờ đứng trước đổ xuống (`checked` / `focus` / `invalid`), quân cờ đứng ngay sau tự đổ theo (`peer-checked:*`).

### So sánh nhanh 3 công cụ phối hợp trạng thái

| Công cụ | Chiều tác động | Ví dụ thực tế |
| --- | --- | --- |
| `group` / `group-*:` | Cha → Con | Hover vào Card làm đổi màu tiêu đề + icon bên trong |
| `peer` / `peer-*:` | Anh em trước → Anh em sau | Checkbox `checked` làm đổi màu nút/nhãn đứng sau |
| `has-*:` | Con → Cha (CSS `:has()`) | Card tự đổi viền khi `<input>` bên trong đang `focus` |

## 3. Cú pháp

### 3.1. `group` và Named Group (`group/<name>`)

**Lớp 1. Cú pháp tổng quát**

```html
<!-- Cơ bản -->
<parentElement class="group ...">
  <childElement class="group-hover:<utility>">...</childElement>
</parentElement>

<!-- Lồng nhau: đặt tên bằng /<name> -->
<outerParent class="group/card ...">
  <innerParent class="group/item ...">
    <childElement class="group-hover/item:<utility>">...</childElement>
  </innerParent>
</outerParent>
```

> Lưu ý: **`group`** chỉ là một class đánh dấu (không sinh bất kỳ thuộc tính CSS riêng nào).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `group` / `group/<name>` | Đánh dấu phần tử cha để con lắng nghe trạng thái | Có | `group`, `group/card`, `group/row`... |
| `group-<state>:` | Trạng thái trên phần tử cha | Có | `group-hover:`, `group-focus-within:`, `group-active:` |
| `/<name>` | Chỉ định chính xác group cha muốn lắng nghe | Khi lồng nhau | trùng với `<name>` của cha |

**Đọc từ trái sang phải**

```
class="text-neutral-400 transition-transform duration-150 group-hover/card:translate-x-1 group-hover/card:text-indigo-600"
│                                                         │                              └─ và đổi màu indigo
│                                                         └─ khi hover vào cha có tên group/card, nhích phải 4px
└─ trạng thái nghỉ: mũi tên màu xám nhạt
```

**Lớp 3a. Ví dụ tối thiểu** (thẻ link bài viết có mũi tên nhích phải khi hover cả thẻ)

```html
<a href="/posts/1" class="group flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-4 transition-colors duration-150 hover:border-indigo-300">
  <span class="text-sm font-medium text-neutral-900 group-hover:text-indigo-600">
    Read: Mastering Tailwind v4
  </span>
  <span class="text-neutral-400 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-indigo-600">
    →
  </span>
</a>
```

**Lớp 3b. Ví dụ thực tế** (named group khi card chứa nhiều dòng hành động con)

```html
<article class="group/card rounded-lg border border-neutral-200 bg-white p-4">
  <h3 class="text-sm font-semibold text-neutral-900 group-hover/card:text-indigo-700">
    User list
  </h3>
  <div class="mt-3 space-y-2">
    <button class="group/item flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-neutral-50">
      <span>Leanne Graham</span>
      <span class="text-xs text-neutral-400 opacity-0 transition-opacity duration-150 group-hover/item:opacity-100">
        Open →
      </span>
    </button>
  </div>
</article>
```

### 3.2. `peer` và `has-*:` (anh em và con ngược lên cha)

**Lớp 1. Cú pháp tổng quát**

```html
<!-- peer: đặt lên phần tử đứng TRƯỚC, lắng nghe ở phần tử đứng SAU -->
<input type="checkbox" class="peer ..." />
<span class="peer-checked:<utility>">...</span>

<!-- has-*: đặt lên thẻ cha để phản ứng với trạng thái con bên trong -->
<label class="has-checked:<utility>">
  <input type="checkbox" />
  <span>...</span>
</label>
```

> **Mẹo cực hay của CSS hiện đại:** `has-checked:` và `has-focus:` (có sẵn trong Tailwind v4) giải quyết được những bài toán mà trước đây bắt buộc phải dùng JavaScript hoặc sắp xếp HTML ngược.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `peer` | Đánh dấu phần tử anh em nguồn (thường là `<input>`) | Có | `peer`, `peer/<name>` |
| `peer-<state>:` | Phản ứng theo trạng thái của `peer` đứng trước | Có | `peer-checked:`, `peer-focus:`, `peer-invalid:`, `peer-disabled:` |
| `has-<state>:` | Phần tử cha đổi style khi có con khớp trạng thái | Tuỳ chọn | `has-checked:`, `has-focus:` |

**Đọc từ trái sang phải**

```
class="text-sm text-neutral-900 peer-checked:text-neutral-400 peer-checked:line-through"
│                               │                             └─ gạch ngang chữ khi checkbox được tick
│                               └─ đổi sang màu xám nhạt
└─ mặc định chữ tối rõ ràng (nằm SAU thẻ <input class="peer" />)
```

**Lớp 3. Ví dụ cụ thể** (dòng `Todo` tương tác thuần CSS bằng `peer` và `has-checked`)

```html
<label class="flex cursor-pointer items-center gap-3 rounded-lg border border-neutral-200 bg-white p-3 transition-colors duration-150 has-checked:border-indigo-300 has-checked:bg-indigo-50/40">
  <input type="checkbox" class="peer size-4 accent-indigo-600" />
  <span class="text-sm text-neutral-900 peer-checked:text-neutral-500 peer-checked:line-through">
    Complete TypeScript & Tailwind courses
  </span>
</label>
```

### 3.3. Ví dụ thực tế: Floating hint & trạng thái lỗi form bằng `peer-invalid:`

Kết hợp `peer` với các pseudo-class chuẩn của HTML5 như `:invalid` hoặc `:focus` giúp bạn làm form tương tác phản hồi ngay tức thì mà không phải gắn biến state thừa cho những kiểm tra đơn giản.

```html
<div class="max-w-sm space-y-1.5">
  <label for="peer-email" class="block text-sm font-medium text-neutral-900">
    Email address
  </label>
  <input
    id="peer-email"
    type="email"
    required
    placeholder="leanne@example.com"
    class="peer w-full rounded-md border border-neutral-300 px-3 py-2 text-sm invalid:border-red-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
  />
  <!-- Chỉ hiện khi input đứng trước có định dạng email không hợp lệ -->
  <p class="hidden text-xs text-red-600 peer-invalid:block">
    Please enter a valid email address.
  </p>
</div>
```

## 4. Lỗi thường gặp

### Lỗi 1. Đặt phần tử dùng `peer-checked:*` lên TRƯỚC `<input class="peer">`

```html
<!-- ❌ Không hoạt động: thẻ span đứng TRƯỚC input -->
<div>
  <span class="peer-checked:line-through">Todo item</span>
  <input type="checkbox" class="peer" />
</div>

<!-- ✅ Đúng: input.peer luôn phải đứng trước -->
<div>
  <input type="checkbox" class="peer" />
  <span class="peer-checked:line-through">Todo item</span>
</div>
```

**Vì sao:** CSS chỉ có bộ chọn anh em đi **về phía sau** (`~`), không chọn ngược về trước được.

### Lỗi 2. Quên gắn `group` ở cha nhưng vẫn viết `group-hover:*` ở con

```html
<!-- ❌ Không có tác dụng vì thiếu class "group" ở thẻ div bao ngoài -->
<div class="rounded-lg border p-4">
  <h3 class="group-hover:text-indigo-600">Title</h3>
</div>

<!-- ✅ Đúng -->
<div class="group rounded-lg border p-4">
  <h3 class="group-hover:text-indigo-600">Title</h3>
</div>
```

**Vì sao:** Tailwind cần biết chính xác phần tử cha nào là điểm bắt đầu lắng nghe `:hover`.

### Lỗi 3. Dùng `group` không đặt tên khi có 2 cấp lồng nhau

```html
<!-- ⚠️ Rê chuột vào card ngoài cũng vô tình kích hoạt hiệu ứng của item con bên trong -->
<!-- ✅ Đặt tên riêng: group/card và group/item -->
```

**Vì sao:** Tránh xung đột khi cả cha lẫn con đều mang cùng class `group` vô danh.

### Lỗi 4. Đặt `peer` vào thẻ bọc `<div>` thay vì trực tiếp trên `<input>`

```html
<!-- ❌ peer-checked sẽ không bao giờ chạy vì thẻ div không có trạng thái :checked -->
<div class="peer">
  <input type="checkbox" />
</div>
<span class="peer-checked:text-indigo-600">Label</span>

<!-- ✅ Đúng: đặt peer trực tiếp lên <input> cùng cấp với <span> -->
```

**Vì sao:** `:checked` chỉ tồn tại trên chính phần tử `<input type="checkbox">` hoặc `<input type="radio">`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`group` → `group-hover:*`**: điều khiển thẻ con khi tương tác với thẻ cha.
- **`peer` → `peer-checked:*`**: điều khiển thẻ anh em **đứng sau** cùng cấp cha.
- Dùng **named group** (`group/card` + `group-hover/card:*`) khi có nhiều lớp `group` lồng nhau.
- Dùng **`has-checked:` / `has-focus:`** để thẻ cha phản ứng ngược lại theo trạng thái thẻ con mà không cần JavaScript.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho *Styling based on parent/sibling state*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu `group`, `peer`, named groups/peers và `has-*:` variants.

Bài tiếp theo: **17. Design Tokens với CSS Variables & Tailwind v4 (một nguồn sự thật duy nhất)**.
