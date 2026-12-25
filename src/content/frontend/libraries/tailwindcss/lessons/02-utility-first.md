---
title: "Tư duy Utility-First: vì sao không viết CSS rời và khi nào tách component"
navTitle: "Utility-first fundamentals"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 2
goals:
  - "Hiểu bản chất tư duy Utility-First và lợi ích thực tế khi bảo trì giao diện lớn."
  - "Biết so sánh khi nào nên dùng trực tiếp utility class, khi nào tách component Vue thay vì lạm dụng @apply."
  - "Biết cách sắp xếp thứ tự class Tailwind dễ đọc và nhất quán trong dự án nhóm."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
  - label: "Tailwind CSS: Detecting classes in source files"
    url: "https://tailwindcss.com/docs/detecting-classes-in-source-files"
quiz:
  - question: "Lợi ích lớn nhất của cách viết Utility-First trong dự án dài hạn là gì?"
    options: ["Không cần biết CSS nền tảng", "Tránh phải nghĩ tên class và tránh sửa CSS làm ảnh hưởng ngầm tới trang khác", "File HTML luôn chỉ có 1 dòng", "Thay thế hoàn toàn JavaScript"]
    answer: 1
    explanation: "Style nằm ngay trên phần tử sử dụng nó. Khi xoá một thẻ HTML, style của nó cũng mất theo, không để lại CSS rác hay xung đột toàn cục."
  - question: "Khi có 10 nút bấm giống hệt nhau trên khắp ứng dụng, cách tái sử dụng được Tailwind khuyên dùng nhất là gì?"
    options: ["Copy-paste CSS vào file mới", "Tách thành một component tái sử dụng (như BaseButton.vue)", "Dùng inline style style='...'", "Dùng !important cho mọi class"]
    answer: 1
    explanation: "Tái sử dụng bằng component giữ nguyên một nguồn sự thật cho cả markup, props lẫn class Tailwind, thay vì tạo hàng loạt class bọc bằng @apply."
  - question: "Câu nói nào đúng về chỉ thị @apply trong Tailwind CSS?"
    options: ["Nên dùng @apply cho mọi thẻ div trong dự án", "Chỉ nên dùng rất hạn chế cho style toàn cục nhỏ hoặc CSS bên thứ ba không thể sửa HTML", "@apply bắt buộc phải có trong Tailwind v4", "@apply giúp file CSS nhỏ hơn mọi trường hợp"]
    answer: 1
    explanation: "Lạm dụng @apply khiến bạn quay lại đúng vấn đề của CSS truyền thống: phải đặt tên class, chuyển qua lại giữa 2 file và khó kiểm soát phình to CSS."
---

## 1. Mục tiêu bài học

- **Hiểu** tư duy **Utility-First** và lý do Tailwind CSS giúp bảo trì giao diện nhanh, an toàn hơn CSS truyền thống.
- **Phân biệt** rõ khi nào viết thẳng utility class, khi nào tách **component** (Vue), và khi nào mới cân nhắc `@apply`.
- **Biết** cách nhóm thứ tự class theo logic (*layout → spacing → sizing → visual → state*) để code sạch và dễ đọc.

## 2. Giải thích

### Vì sao CSS truyền thống dễ "vỡ" khi dự án lớn lên?

Trong CSS truyền thống (kể cả BEM như `.card__header--active`), mỗi khi thêm một màn hình mới, bạn lại tạo thêm class CSS mới. Sau vài tháng, file CSS trở nên rất lớn, không ai dám xoá class cũ vì sợ một trang nào đó vẫn đang dùng.

Hãy tưởng tượng bạn nấu ăn trong **căn bếp chung**. CSS truyền thống giống như để gia vị trong các **lọ không ghi nhãn** và trộn chung vào nồi tổng — muốn nêm thêm muối cho bát của mình, bạn có nguy cơ làm mặn cả nồi. **Utility-First** giống như bạn **lấy từng gói gia vị nhỏ dùng thẳng tại bàn ăn**: rõ ràng, không làm ảnh hưởng người khác, ăn xong dọn gọn luôn.

### So sánh nhanh: CSS truyền thống vs Utility-First

| Khía cạnh | CSS truyền thống (`.user-card`) | Utility-First (Tailwind) |
| --- | --- | --- |
| Đặt tên class | Tốn thời gian nghĩ tên `.wrapper`, `.inner`, `.box` | Không cần đặt tên cho từng khối nhỏ |
| Sửa một thẻ HTML | Sợ ảnh hưởng thẻ khác dùng chung class | **An toàn cục bộ**, chỉ đổi đúng thẻ đang sửa |
| Xoá một component | CSS cũ thường bị bỏ sót (dead CSS) | Xoá thẻ là xong, CSS không tự sinh nữa |
| Kích thước CSS build | Tăng tuyến tính theo số trang mới | **Chững lại** vì các class được dùng lặp lại |

### Quy tắc vàng: Tách Component, đừng lạm dụng `@apply`

Người mới từ CSS truyền thống sang thường thấy chuỗi class dài rồi vội gom mọi thứ vào `@apply` trong file `.css`. Làm vậy thực chất **tái tạo lại CSS truyền thống**. Trong dự án thực tế với Vue, khi thấy một mẫu UI lặp lại từ 2–3 nơi trở lên (nút bấm, thẻ User, badge trạng thái), hãy tách nó thành **Vue component** (`BaseButton.vue`, `UserCard.vue`) để tái sử dụng cả HTML, logic lẫn style.

### Một câu hiểu nhầm phổ biến

Utility-First **không** phải là "không cần học CSS". Thực tế, `flex`, `items-center`, `grid-cols-3`, `justify-between` ánh xạ gần như 1–1 sang thuộc tính CSS gốc. Bạn vẫn cần hiểu CSS box model, Flexbox và Grid để dùng Tailwind giỏi.

## 3. Cú pháp

### 3.1. Chuyển từ class CSS ngữ nghĩa sang Utility-First

**Lớp 1. Cú pháp tổng quát**

```html
<!-- Thứ tự gợi ý: bố cục → khoảng cách → kích thước → nền/viền/chữ → tương tác -->
<element class="<layoutClasses> <spacingClasses> <sizingClasses> <visualClasses> <stateClasses>">
  <contentText>
</element>
```

> Đây là **quy ước sắp xếp** (không bắt buộc bởi trình duyệt) nhưng giúp cả nhóm đọc class trong 1 giây: nhìn từ ngoài vào trong, từ cấu trúc tới màu sắc.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<layoutClasses>` | Cách bố trí phần tử (`flex`, `grid`, `items-center`, `gap-3`) | Tuỳ chọn | layout utility |
| `<spacingClasses>` | Khoảng cách trong/ngoài (`p-4`, `px-3`, `mt-2`, `space-y-4`) | Tuỳ chọn | spacing utility |
| `<sizingClasses>` | Chiều rộng, chiều cao (`w-full`, `max-w-md`, `size-10`) | Tuỳ chọn | sizing utility |
| `<visualClasses>` | Nền, viền, bo góc, chữ (`bg-white`, `border`, `rounded-lg`, `text-sm`) | Tuỳ chọn | visual utility |
| `<stateClasses>` | Phản hồi tương tác (`hover:bg-indigo-700`, `focus:outline-none`) | Tuỳ chọn | variant + utility |

**Đọc từ trái sang phải**

```
class="flex items-center gap-3 rounded-lg border border-neutral-200 bg-white p-4"
│      │    │            │     │          │      │                  │        └─ padding 16px
│      │    │            │     │          │      │                  └─ nền trắng
│      │    │            │     │          │      └─ màu viền xám nhạt
│      │    │            │     │          └─ viền 1px
│      │    │            │     └─ bo góc 8px
│      │    │            └─ khe cách 12px giữa các con
│      │    └─ căn giữa theo trục dọc
│      └─ bật chế độ Flexbox hàng ngang
└─ nhóm layout → spacing → visual dễ đọc
```

**Lớp 3a. Ví dụ tối thiểu** (so sánh cùng một nút bấm: CSS rời vs Tailwind)

```css
/* Cách cũ: phải tạo file CSS riêng và nghĩ tên class */
.btn-primary {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  background-color: #4f46e5;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 500;
}
```

```html
<!-- Cách mới: Utility-First ngay tại thẻ button -->
<button class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white">
  Save changes
</button>
```

**Lớp 3b. Ví dụ thực tế** (khối thông báo `Post` sạch sẽ, dễ tách thành component)

```html
<div class="flex items-start gap-3 rounded-lg border border-neutral-200 bg-white p-4">
  <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
    AG
  </div>
  <div class="min-w-0 flex-1">
    <h3 class="truncate text-sm font-semibold text-neutral-900">
      Weekly frontend digest
    </h3>
    <p class="mt-1 text-sm text-neutral-600">
      3 new posts were published in your workspace today.
    </p>
  </div>
</div>
```

### 3.2. Dùng `@apply` đúng chỗ (và hạn chế tối đa)

**Lớp 1. Cú pháp tổng quát**

```css
.<selectorName> {
  @apply <utility1> <utility2> <utility3>;
}
```

> **Ký hiệu lạ lần đầu gặp:** `@apply` cho phép nhúng các utility class của Tailwind vào bên trong một quy tắc CSS thường. Chỉ nên dùng khi **không thể** sửa trực tiếp thẻ HTML (ví dụ nội dung Markdown render ra thẻ `<h2>`, `<p>`, `<blockquote>` hoặc CSS của thư viện ngoài).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `.<selectorName>` | Selector CSS thông thường cần áp dụng style | Có | CSS selector |
| `@apply` | Chỉ thị sao chép CSS của các utility vào selector này | Có | chỉ thị Tailwind |
| `<utility1> ...` | Các class Tailwind ngăn cách bằng dấu cách | Có | utility hợp lệ |
| `;` | Kết thúc câu lệnh `@apply` | Có | dấu chấm phẩy CSS |

**Đọc từ trái sang phải**

```
.prose-note h2 { @apply mt-8 mb-3 text-xl font-semibold text-neutral-900; }
│                │      │         │       │             └─ màu chữ tối
│                │      │         │       └─ cỡ chữ 20px, đậm vừa
│                │      │         └─ khoảng cách trên 32px, dưới 12px
│                │      └─ chép style của các utility vào rule CSS
│                └─ mở khối khai báo CSS
└─ nhắm thẻ h2 sinh tự động từ Markdown
```

**Lớp 3. Ví dụ cụ thể** (tạo style gọn cho nội dung bài viết render động)

```css
/* Hợp lý để dùng @apply vì các thẻ h2/p được sinh ra từ Markdown */
.lesson-article h2 {
  @apply mt-8 mb-3 text-2xl font-semibold tracking-tight text-neutral-900;
}

.lesson-article p {
  @apply mb-4 leading-7 text-neutral-700;
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `@apply` bọc lại mọi thứ thành class dài

```css
/* ❌ Phản tác dụng: mất hết lợi ích của Utility-First */
.user-card {
  @apply rounded-lg border border-neutral-200 bg-white p-4;
}
.user-card-title {
  @apply text-base font-semibold text-neutral-900;
}
```

```html
<!-- ✅ Đúng: dùng thẳng utility, nếu lặp nhiều nơi thì tách thành UserCard.vue -->
<div class="rounded-lg border border-neutral-200 bg-white p-4">
  <h3 class="text-base font-semibold text-neutral-900">Leanne Graham</h3>
</div>
```

**Vì sao:** Tách class kiểu `.user-card-title` lại bắt bạn nhảy qua lại giữa 2 file và đặt tên vô tận.

### Lỗi 2. Viết class mâu thuẫn trên cùng một phần tử

```html
<!-- ❌ Sai: vừa đặt p-4 vừa đặt p-2 trên cùng thẻ — kết quả phụ thuộc thứ tự trong CSS sinh ra -->
<div class="p-4 p-2 bg-white bg-indigo-50">Confusing box</div>

<!-- ✅ Đúng: mỗi thuộc tính chỉ khai báo 1 giá trị cho cùng một trạng thái/breakpoint -->
<div class="p-4 bg-indigo-50">Clean box</div>
```

**Vì sao:** Hai class cùng độ ưu tiên thì class xuất hiện **sau trong file CSS biên dịch** thắng, chứ không phải class viết sau trong HTML.

### Lỗi 3. Dùng inline `style="..."` thay vì hệ thống scale của Tailwind

```html
<!-- ❌ Thiếu nhất quán: số liệu lẻ tẻ, không hỗ trợ hover:/md: -->
<div style="padding: 15px; border-radius: 7px; color: #555">Item</div>

<!-- ✅ Đúng: bám thang spacing/color nhất quán của Tailwind -->
<div class="rounded-lg p-4 text-neutral-600">Item</div>
```

**Vì sao:** Dùng thang đo cố định giúp toàn bộ ứng dụng có nhịp điệu thị giác đều nhau và hỗ trợ variant (`hover:`, `dark:`, `md:`).

### Lỗi 4. Nghĩ rằng dùng Tailwind là phải nhớ thuộc lòng toàn bộ class

```html
<!-- ✅ Thực tế: cài extension Tailwind CSS IntelliSense (VS Code) để autocomplete & xem giá trị px -->
<button class="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm text-white">
  Create todo
</button>
```

**Vì sao:** Công cụ gợi ý tự động giúp bạn gõ nhanh hơn cả CSS thuần và hiện rõ giá trị CSS tương ứng khi di chuột vào class.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Utility-First** gắn style nhỏ, đơn nhiệm trực tiếp lên thẻ HTML giúp tránh đặt tên class thừa và xoá bỏ rủi ro CSS xung đột toàn cục.
- Nên giữ thứ tự class nhất quán: **layout → spacing → sizing → visual → state**.
- Khi một khối UI lặp lại nhiều nơi, hãy **tách thành Vue component** thay vì lạm dụng `@apply`.
- Chỉ dùng `@apply` cho các trường hợp không thể gắn class trực tiếp (ví dụ HTML sinh từ Markdown).
- Tránh khai báo 2 class mâu thuẫn cùng lúc (như `p-4 p-2`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho mục *Styling with utility classes*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu triết lý Utility-First, tái sử dụng component và lưu ý khi dùng `@apply`.
- [Tailwind CSS: Detecting classes in source files](https://tailwindcss.com/docs/detecting-classes-in-source-files): đối chiếu cách Tailwind tối ưu kích thước CSS build từ các utility được dùng lặp lại.

Bài tiếp theo: **03. Spacing & Sizing (`p-`, `m-`, `gap-`, `w-`, `h-`, `size-`)**.
