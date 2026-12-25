---
title: "Component Patterns thực tế: Button, Card, Form và trạng thái Loading/Empty/Error"
navTitle: "Component patterns"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 10
goals:
  - "Ghép các utility đã học thành 3 pattern UI dùng ở mọi dự án: Button (primary/secondary/danger), Card và Form input."
  - "Biết thiết kế đầy đủ 3 trạng thái bắt buộc khi gọi API: Loading (skeleton), Empty và Error."
  - "Áp dụng nhất quán khoảng cách, viền hairline, dark mode và focus-visible trên từng pattern."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Class nào có sẵn của Tailwind giúp tạo hiệu ứng nhấp nháy nhẹ cho khung xương (skeleton loading)?"
    options: ["animate-bounce", "animate-pulse", "animate-spin", "transition-pulse"]
    answer: 1
    explanation: "animate-pulse tạo hiệu ứng mờ-rõ nhịp nhàng, chuyên dùng cho skeleton placeholder trong lúc chờ API tải xong."
  - question: "Trong thiết kế Form chuẩn với Tailwind, khi một ô <input> bị lỗi validation, bạn nên đổi những yếu tố nào?"
    options: ["Chỉ ẩn ô input đi", "Đổi màu viền sang đỏ (border-red-500) và hiển thị dòng thông báo lỗi nhỏ màu đỏ ngay bên dưới", "In hoa toàn bộ trang", "Đổi cỡ chữ ô input lên 36px"]
    answer: 1
    explanation: "Kết hợp border-red-500 + focus:ring-red-500/20 + dòng text-xs text-red-600 giúp người dùng biết ngay ô nào sai và cách sửa."
  - question: "Khi dựng danh sách User tải từ API mà server trả về mảng rỗng [], giao diện nên hiển thị gì?"
    options: ["Một trang trắng tinh không chữ", "Một khung Empty State gọn gàng có thông báo rõ ràng (và nút hành động nếu cần)", "Thông báo lỗi 500", "Spinner xoay mãi mãi"]
    answer: 1
    explanation: "Empty State khác Error State: mảng rỗng là phản hồi hợp lệ, nên hướng dẫn người dùng rõ ràng thay vì để trống hoặc báo lỗi."
---

## 1. Mục tiêu bài học

- **Tự ghép được** bộ pattern dùng ngay trong dự án thật: **Button** (nhiều biến thể), **Card** (`User`/`Post`) và **Form** (label + input + thông báo lỗi).
- **Xây dựng** trọn bộ **3 trạng thái dữ liệu**: **Loading** (`animate-pulse`), **Empty** và **Error**.
- **Đảm bảo** mọi pattern đều hỗ trợ **dark mode**, **`focus-visible`**, và responsive cơ bản.

## 2. Giải thích

### Vì sao cần gom lại thành "Component Patterns"?

Ở 9 bài trước, bạn đã học từng viên gạch rời: spacing, màu, flex/grid, responsive, state, dark mode, border/shadow. Trong công việc thực tế, bạn hiếm khi phát minh lại từ đầu — 80% giao diện web quản trị, SaaS hay blog được ghép từ **một bộ mẫu chuẩn lặp đi lặp lại**: nút bấm, thẻ dữ liệu, biểu mẫu, và các khung báo trạng thái.

Hãy tưởng tượng bạn là **kiến trúc sư nội thất**. Có sẵn các bản vẽ mẫu cho *bàn làm việc*, *ghế*, *tủ sách* giúp bạn hoàn thiện cả căn phòng nhanh gấp nhiều lần mà vẫn giữ đúng thẩm mỹ đồng bộ.

### Bảng 4 Pattern nền tảng của mọi ứng dụng web

| Pattern | Thành phần cốt lõi | Lưu ý UX bắt buộc |
| --- | --- | --- |
| Button | `inline-flex`, `px-4 py-2`, `rounded-md`, `hover:`, `disabled:` | Có đủ biến thể Primary / Secondary / Danger |
| Card (`User`/`Post`) | `rounded-lg`, `border`, `bg-white dark:bg-neutral-900`, `p-4` | Có header, body, và footer tách rõ bằng spacing |
| Form field | `<label>` + `<input>` + `<p>` thông báo lỗi | Hỗ trợ trạng thái lỗi `border-red-500` và `focus-visible` |
| Data states | Loading / Empty / Error | **Không** để màn hình trắng khi API chậm hoặc rỗng |

## 3. Cú pháp

### 3.1. Button Variants & Card Pattern

**Lớp 1. Cú pháp tổng quát**

```html
<!-- Button pattern: class gốc dùng chung + class riêng theo biến thể -->
<button class="<baseButtonClasses> <variantClasses>">
  <labelText>
</button>

<!-- Card pattern: bề mặt hairline + dark mode + khoảng cách đồng đều -->
<article class="<cardSurfaceClasses>">
  <headerSection />
  <bodySection />
</article>
```

> Trong Vue (bài 11), phần `<baseButtonClasses>` được giữ một lần duy nhất và `<variantClasses>` được chọn qua prop `variant: 'primary' | 'secondary' | 'danger'`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<baseButtonClasses>` | Kích thước, bo góc, căn giữa, transition, focus-visible | Có | `inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium ...` |
| `<variantClasses>` | Màu nền, chữ và hover theo vai trò hành động | Có | Primary (indigo), Secondary (border trung tính), Danger (red) |
| `<cardSurfaceClasses>` | Khung bề mặt nhất quán cả 2 theme | Có | `rounded-lg border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900` |

**Đọc từ trái sang phải**

```
class="inline-flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
│      │           │            │              │     │          └─ màu nhấn của nút chính (Primary)
│      │           │            │              │     └─ bo góc 6px chuẩn cho control
│      │           │            │              └─ khe 8px khi có icon đi kèm chữ
│      │           │            └─ căn giữa ngang
│      │           └─ căn giữa dọc
│      └─ cho phép nút nằm cạnh nhau trên cùng dòng và căn đều icon
└─ công thức gốc cho mọi nút bấm chuẩn
```

**Lớp 3a. Ví dụ tối thiểu** (3 biến thể nút bấm đồng bộ)

```html
<div class="flex flex-wrap items-center gap-3">
  <button class="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700 disabled:opacity-50">
    Save
  </button>
  <button class="inline-flex items-center rounded-md border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition-colors duration-150 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100">
    Cancel
  </button>
  <button class="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-red-700">
    Delete
  </button>
</div>
```

**Lớp 3b. Ví dụ thực tế** (Form tạo `Post` có trạng thái lỗi validation rõ ràng)

```html
<form class="max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
  <div>
    <label for="post-title" class="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
      Post title
    </label>
    <input
      id="post-title"
      type="text"
      placeholder="Enter a concise title"
      class="mt-1.5 w-full rounded-md border border-red-500 bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:bg-neutral-950 dark:text-neutral-100"
    />
    <p class="mt-1 text-xs text-red-600 dark:text-red-400">
      Title must be at least 3 characters.
    </p>
  </div>
</form>
```

### 3.2. Trạng thái Loading (Skeleton), Empty và Error

**Lớp 1. Cú pháp tổng quát**

```html
<!-- Loading: khung xương nhấp nháy -->
<div class="animate-pulse space-y-3 rounded-lg border border-neutral-200 p-4">
  <div class="h-4 w-1/3 rounded bg-neutral-200"></div>
  <div class="h-3 w-full rounded bg-neutral-200"></div>
</div>

<!-- Empty / Error: hộp thông báo căn giữa rõ ràng -->
<div class="rounded-lg border <borderClass> <bgClass> p-6 text-center">
  <p class="text-sm font-medium <titleClass>"><messageText></p>
</div>
```

> Khung **Loading skeleton** luôn nên mô phỏng gần đúng chiều cao của Card thật để khi dữ liệu tải xong, trang không bị giật nhảy layout (*Cumulative Layout Shift*).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `animate-pulse` | Hiệu ứng nhấp nháy mờ–rõ mượt mà | Có (Loading) | `animate-pulse` |
| `h-4 w-1/3 rounded bg-neutral-200` | Thanh giả lập dòng tiêu đề / nội dung | Có (Loading) | kết hợp `dark:bg-neutral-800` |
| `border-dashed` | Tạo cảm giác "chưa có dữ liệu" trực quan | Tuỳ chọn (Empty) | `border-dashed` |
| `border-red-200 bg-red-50` | Nhấn màu ngữ nghĩa lỗi dịu mắt | Có (Error) | `border-red-200 bg-red-50` |

**Đọc từ trái sang phải**

```
class="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center"
│      │          │      │             │                  │             │   └─ căn giữa nội dung
│      │          │      │             │                  │             └─ khoảng thở rộng 32px
│      │          │      │             │                  └─ nền phụ rất nhạt
│      │          │      │             └─ màu xám trung tính
│      │          │      └─ nét đứt gợi cảm giác vùng trống
│      │          └─ viền 1px
│      └─ bo góc 8px đồng bộ với Card
└─ pattern Empty State chuẩn khi danh sách API rỗng
```

**Lớp 3. Ví dụ cụ thể** (bộ 3 trạng thái Loading / Empty / Error cho màn hình `Users`)

```html
<div class="space-y-4">
  <!-- 1. Loading skeleton -->
  <div class="animate-pulse space-y-2 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
    <div class="h-4 w-2/5 rounded bg-neutral-200 dark:bg-neutral-800"></div>
    <div class="h-3 w-4/5 rounded bg-neutral-200 dark:bg-neutral-800"></div>
  </div>
  <!-- 2. Empty state -->
  <div class="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-6 text-center dark:border-neutral-700 dark:bg-neutral-900/50">
    <p class="text-sm font-medium text-neutral-900 dark:text-neutral-100">No users found</p>
    <p class="mt-1 text-xs text-neutral-500">Try clearing your search filter.</p>
  </div>
  <!-- 3. Error state -->
  <div class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
    Failed to load users. Please check your connection and retry.
  </div>
</div>
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `<div>` thay cho `<button>` làm mất điều hướng bàn phím

```html
<!-- ❌ Không bấm được bằng Enter/Space, không có semantic cho trình đọc màn hình -->
<div class="cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-white">Save</div>

<!-- ✅ Đúng: luôn dùng thẻ HTML đúng ngữ nghĩa -->
<button type="button" class="rounded-md bg-indigo-600 px-4 py-2 text-white">Save</button>
```

**Vì sao:** Styling giống nút bấm không biến thẻ `<div>` thành nút bấm thật.

### Lỗi 2. Thiếu `for`/`id` liên kết `<label>` và `<input>`

```html
<!-- ❌ Click vào chữ "Email" không focus vào ô nhập -->
<label class="text-sm font-medium">Email</label>
<input type="email" class="w-full rounded-md border border-neutral-300 px-3 py-2" />

<!-- ✅ Đúng: nối label với input bằng for/id -->
<label for="user-email" class="block text-sm font-medium">Email</label>
<input id="user-email" type="email" class="mt-1.5 w-full rounded-md border border-neutral-300 px-3 py-2" />
```

**Vì sao:** Liên kết `for`/`id` tăng vùng chạm trên mobile và hỗ trợ trình đọc màn hình.

### Lỗi 3. Nút bấm có 2 chữ bị rớt xuống 2 dòng khi container hơi hẹp

```html
<!-- ❌ Chữ "Create account" gãy làm 2 dòng xấu xí -->
<button class="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm text-white">
  Create account
</button>

<!-- ✅ Đúng: thêm shrink-0 whitespace-nowrap cho các nút hành động -->
<button class="inline-flex shrink-0 items-center whitespace-nowrap rounded-md bg-indigo-600 px-4 py-2 text-sm text-white">
  Create account
</button>
```

**Vì sao:** `whitespace-nowrap` giữ nhãn nút luôn trên một dòng gọn gàng.

### Lỗi 4. Bỏ quên trạng thái lỗi và trạng thái rỗng khi gọi API

```html
<!-- ✅ Luôn thiết kế đủ 3 trạng thái: Loading / Empty / Error bên cạnh Success -->
<!-- Tránh việc chỉ làm đẹp màn hình khi có đủ dữ liệu mẫu! -->
```

**Vì sao:** Trong ứng dụng thực tế, người dùng thường xuyên gặp mạng chậm hoặc kết quả tìm kiếm rỗng.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Bộ 4 pattern nền tảng: **Button** (Primary / Secondary / Danger), **Card** (hairline 1px + dark mode), **Form** (`label` + `input` + message lỗi), và **Data states**.
- Dùng **`animate-pulse`** dựng **Loading Skeleton** mô phỏng kích thước card thật để tránh giật layout.
- Phân biệt rõ **Empty State** (`border-dashed` trung tính) với **Error State** (ngữ nghĩa đỏ dịu).
- Luôn dùng thẻ HTML đúng ngữ nghĩa (`<button>`, `<label for="...">`) và thêm `whitespace-nowrap` cho nút.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4:

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu các utility `inline-flex`, `space-y-*`, `animate-pulse`, `border-dashed`, `whitespace-nowrap` và state variants.

Bài tiếp theo: **11. Kết hợp Tailwind CSS với Vue 3 (`:class`, props variants, tránh ghép chuỗi động)**.
