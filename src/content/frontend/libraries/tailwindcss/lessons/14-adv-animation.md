---
title: "Transition & Animation: hiệu ứng tinh tế và @keyframes trong Tailwind v4"
navTitle: "Transitions and animations"
level: advanced
course: tailwindcss
part: "Part B: Nâng cao"
order: 14
goals:
  - "Dùng đúng 4 animation tích hợp sẵn (spin, ping, pulse, bounce) và hiểu khi nào không nên lạm dụng."
  - "Tự định nghĩa animation tuỳ chỉnh bằng --animate-* và @keyframes ngay bên trong @theme của Tailwind v4."
  - "Tôn trọng tuỳ chọn giảm chuyển động của người dùng với motion-safe: và motion-reduce:."
docs:
  - label: "Tailwind CSS Documentation"
    url: "https://tailwindcss.com/docs"
quiz:
  - question: "Animation có sẵn nào của Tailwind phù hợp nhất cho icon vòng tròn đang tải (loading spinner)?"
    options: ["animate-pulse", "animate-spin", "animate-bounce", "animate-ping"]
    answer: 1
    explanation: "animate-spin xoay liên tục 360 độ, chuẩn cho spinner tải dữ liệu; còn animate-pulse dùng cho khung xương skeleton."
  - question: "Trong Tailwind CSS v4, bạn đặt @keyframes tuỳ chỉnh ở đâu để tự động sinh ra class `animate-wiggle`?"
    options: ["Trong package.json", "Bên trong khối @theme kèm biến --animate-wiggle", "Trong vite.config.ts", "Trong thẻ <script> của Vue"]
    answer: 1
    explanation: "Tailwind v4 cho phép khai báo --animate-<name> và @keyframes <name> trực tiếp bên trong @theme { ... }."
  - question: "Variant nào giúp tắt animation cho người dùng bị nhạy cảm với chuyển động (đã bật Reduce Motion trong hệ điều hành)?"
    options: ["no-motion:", "motion-reduce:", "static:", "prefers-still:"]
    answer: 1
    explanation: "motion-reduce:animate-none (hoặc bọc hiệu ứng trong motion-safe:) giúp ứng dụng tuân thủ chuẩn tiếp cận (accessibility)."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Phân biệt** rõ **Transition** (chuyển trạng thái mượt khi hover/focus) và **Animation** (tự chạy theo `@keyframes`).
- **Tạo** animation riêng theo chuẩn **Tailwind CSS v4** bằng `--animate-*` + `@keyframes` bên trong `@theme`.
- **Áp dụng** chuẩn **accessibility** với **`motion-safe:`** và **`motion-reduce:`**.

## 2. Giải thích

### Chuyển động tốt là chuyển động "không gây mất tập trung"

Trong các ứng dụng hiện đại như Linear, Stripe hay Vercel, animation rất **ngắn** (`150ms`), **mượt** (`ease` / `ease-out`) và **có mục đích rõ ràng** (báo nút đã bấm, spinner đang gọi API, modal vừa mở).

Hãy tưởng tượng bạn bước vào **một căn phòng thông minh**: khi bật đèn, ánh sáng dịu dần lên trong 0.15 giây thay vì nhấp nháy disco gây hoa mắt. Đó chính là tinh thần của `transition-colors duration-150` và `motion-reduce:`.

### 4 Animation tích hợp sẵn của Tailwind CSS

| Class | Hiệu ứng | Nơi dùng phù hợp |
| --- | --- | --- |
| `animate-spin` | Xoay đều 360° liên tục | Icon loading spinner |
| `animate-pulse` | Mờ–rõ nhịp nhàng | Skeleton loading placeholder |
| `animate-ping` | Vòng tròn lan ra rồi tắt | Chấm thông báo "online / live" |
| `animate-bounce` | Nhảy lên xuống | Hiếm dùng — gợi ý cuộn xuống |

## 3. Cú pháp

### 3.1. Transition & tôn trọng `prefers-reduced-motion`

**Lớp 1. Cú pháp tổng quát**

```html
<element class="transition-<props> duration-<ms> ease-<curve> motion-reduce:transition-none">
  <contentText>
</element>
```

> Lưu ý: luôn ghi rõ `<props>` như `transition-colors`, `transition-opacity`, hoặc `transition-transform` thay vì `transition-all` để trình duyệt chỉ vẽ lại đúng thứ cần thiết.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `transition-<props>` | Nhóm thuộc tính CSS được làm mượt | Có | `transition-colors`, `transition-opacity`, `transition-transform` |
| `duration-<ms>` | Thời lượng chuyển động (mili-giây) | Nên có | `75`, `150`, `200`, `300`, `500` |
| `ease-<curve>` | Đường cong gia tốc | Tuỳ chọn | `ease-linear`, `ease-in`, `ease-out`, `ease-in-out` |
| `motion-reduce:*` | Vô hiệu khi người dùng bật giảm chuyển động | Nên có | `motion-reduce:transition-none`, `motion-reduce:animate-none` |

**Đọc từ trái sang phải**

```
class="transition-transform duration-150 ease-out hover:-translate-y-0.5 motion-reduce:transition-none"
│      │                    │            │        │                      └─ tắt chuyển động nếu OS yêu cầu
│      │                    │            │        └─ nhích nhẹ thẻ lên 2px khi hover
│      │                    │            └─ bắt đầu nhanh, dừng êm ái
│      │                    └─ hoàn thành trong 150ms
│      └─ chỉ theo dõi thuộc tính transform (GPU mượt)
└─ hiệu ứng hover tinh tế cho thẻ Post
```

**Lớp 3a. Ví dụ tối thiểu** (spinner loading + chấm trạng thái live có `motion-reduce`)

```html
<div class="flex items-center gap-4">
  <!-- Spinner -->
  <span class="size-5 rounded-full border-2 border-indigo-200 border-t-indigo-600 animate-spin motion-reduce:animate-none"></span>
  <!-- Chấm Live -->
  <span class="relative flex size-3">
    <span class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-reduce:hidden"></span>
    <span class="relative inline-flex size-3 rounded-full bg-emerald-500"></span>
  </span>
</div>
```

**Lớp 3b. Ví dụ thực tế** (thẻ card có hiệu ứng nâng nhẹ và tuân thủ `prefers-reduced-motion`)

```html
<article class="rounded-lg border border-neutral-200 bg-white p-4 transition-colors duration-150 hover:border-indigo-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-700">
  <h3 class="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
    Smooth and subtle interaction
  </h3>
  <p class="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
    Hover border shifts cleanly in 150ms.
  </p>
</article>
```

### 3.2. Tự định nghĩa `@keyframes` và `--animate-*` trong `@theme` (v4)

**Lớp 1. Cú pháp tổng quát**

```css
@import "tailwindcss";

@theme {
  --animate-<animName>: <keyframeName> <duration> <timing> <iteration>;

  @keyframes <keyframeName> {
    0% { <startProps>; }
    100% { <endProps>; }
  }
}
```

> Khi khai báo `--animate-fade-in` bên trong `@theme`, Tailwind v4 **tự động** sinh ra utility class `animate-fade-in` (kể cả khi dùng với `motion-safe:animate-fade-in`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `--animate-<animName>` | Đăng ký tên utility `animate-<animName>` | Có | biến CSS trong `@theme` |
| `<keyframeName>` | Tên khớp với khối `@keyframes` bên dưới | Có | kebab-case |
| `<duration> <timing> <iteration>` | Thời lượng, đường cong, số lần lặp | Có | ví dụ `200ms ease-out`, `1s ease-in-out infinite` |
| `@keyframes <keyframeName>` | Mô tả khung hình chuyển động | Có | `0%`/`100%` hoặc `from`/`to` |

**Đọc từ trái sang phải**

```
--animate-fade-in: fade-in 200ms ease-out both;
│                  │       │     │        └─ giữ nguyên trạng thái cuối (100%)
│                  │       │     └─ chậm dần ở cuối cho tự nhiên
│                  │       └─ tổng thời gian chạy 0.2 giây
│                  └─ trỏ tới @keyframes fade-in
└─ sinh ra utility class animate-fade-in
```

**Lớp 3. Ví dụ cụ thể** (hiệu ứng xuất hiện nhẹ cho modal / thông báo)

```css
@import "tailwindcss";

@theme {
  --animate-fade-in: fade-in 180ms ease-out both;
  --animate-wiggle: wiggle 1s ease-in-out infinite;

  @keyframes fade-in {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes wiggle {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }
}
```

```html
<div class="rounded-lg border border-neutral-200 bg-white p-4 motion-safe:animate-fade-in">
  Dialog content appears gently.
</div>
```

### 3.3. Dùng `motion-safe:` và `motion-reduce:` đúng chỗ

| Tình huống | Khuyên dùng | Lý do |
| --- | --- | --- |
| Hover đổi màu nút bấm (150ms) | `transition-colors duration-150` | Nhẹ nhàng, không gây chóng mặt |
| Icon spinner đang tải dữ liệu | `animate-spin motion-reduce:animate-none` | Dừng xoay khi OS bật giảm chuyển động |
| Hiệu ứng phóng to / dịch chuyển | `motion-safe:hover:-translate-y-0.5` | Chỉ bật cho người dùng chấp nhận chuyển động |
| Skeleton loading nhấp nháy | `animate-pulse motion-reduce:animate-none` | Vẫn giữ khung màu xám rõ ràng |

```html
<!-- Nút đang lưu dữ liệu an toàn cả về UX lẫn accessibility -->
<button
  disabled
  class="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white opacity-80"
>
  <span class="size-4 rounded-full border-2 border-white/40 border-t-white animate-spin motion-reduce:animate-none"></span>
  <span>Saving user...</span>
</button>
```

## 4. Lỗi thường gặp

### Lỗi 1. Lạm dụng `transition-all` trên mọi phần tử

```html
<!-- ❌ Theo dõi cả width/height/padding/color — dễ gây lag hoặc giật ngoài ý muốn -->
<button class="bg-indigo-600 px-4 py-2 text-white transition-all hover:bg-indigo-700">
  Save
</button>

<!-- ✅ Đúng: chỉ transition đúng thuộc tính cần đổi -->
<button class="bg-indigo-600 px-4 py-2 text-white transition-colors duration-150 hover:bg-indigo-700">
  Save
</button>
```

**Vì sao:** Thu hẹp thuộc tính transition giúp trình duyệt tối ưu hiệu năng vẽ lại.

### Lỗi 2. Đặt animation dài quá 500ms cho nút bấm / menu

```html
<!-- ❌ Chậm chạp, người dùng cảm thấy web bị "đơ" -->
<button class="transition-colors duration-700 hover:bg-indigo-700">Open menu</button>

<!-- ✅ Nhanh gọn, sắc nét (150ms–200ms) -->
<button class="transition-colors duration-150 hover:bg-indigo-700">Open menu</button>
```

**Vì sao:** Với tương tác UI hằng ngày, mắt người cảm nhận **150ms–200ms** là nhanh và mượt nhất.

### Lỗi 3. Bỏ qua `prefers-reduced-motion` cho animation lặp vô hạn

```html
<!-- ❌ Một số người dùng bị chóng mặt với hiệu ứng nhấp nháy/xoay liên tục -->
<span class="animate-bounce">Scroll down</span>

<!-- ✅ Đúng: bọc trong motion-safe: hoặc thêm motion-reduce:animate-none -->
<span class="motion-safe:animate-bounce">Scroll down</span>
```

**Vì sao:** Chuẩn accessibility yêu cầu tôn trọng tuỳ chọn hệ điều hành `prefers-reduced-motion`.

### Lỗi 4. Khai báo `@keyframes` nhưng quên `--animate-*` trong `@theme`

```css
/* ❌ Tailwind không tự sinh class animate-fade-in nếu thiếu dòng --animate-fade-in */
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

**Vì sao:** Biến `--animate-<name>` trong `@theme` mới là cầu nối đăng ký utility class với Tailwind v4.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **Transition** ngắn gọn (`transition-colors duration-150`) cho hover/focus; tránh `transition-all`.
- 4 animation có sẵn: **`animate-spin`** (spinner), **`animate-pulse`** (skeleton), **`animate-ping`** (chấm live), **`animate-bounce`**.
- Trong Tailwind v4, khai báo **`--animate-*` + `@keyframes`** ngay trong **`@theme`**.
- Luôn tôn trọng người dùng bằng **`motion-safe:`** và **`motion-reduce:`**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 (cần kiểm tra lại URL con chi tiết cho mục *Animation* và *Transition Property*):

- [Tailwind CSS Documentation](https://tailwindcss.com/docs): đối chiếu 4 animation mặc định, cách thêm `--animate-*` / `@keyframes` trong `@theme`, và variant `motion-safe:` / `motion-reduce:`.

Bài tiếp theo: **15. Arbitrary Values (`[...]`) và khi nào nên tránh**.
