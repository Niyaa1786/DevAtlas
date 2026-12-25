---
title: "Cú pháp Template: Interpolation, v-bind (:), biểu thức và Directive"
navTitle: "Template syntax"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 2
goals:
  - "Hiểu cách Vue gắn dữ liệu từ <script setup> vào HTML thông qua cú pháp template."
  - "Biết dùng {{ }} để hiển thị văn bản, v-bind (:) cho thuộc tính HTML và nắm cấu trúc một directive."
  - "Phân biệt được biểu thức (expression) hợp lệ với câu lệnh (statement) trong template."
docs:
  - label: "Vue.js: Template Syntax"
    url: "https://vuejs.org/guide/essentials/template-syntax.html"
  - label: "Vue.js: Class and Style Bindings"
    url: "https://vuejs.org/guide/essentials/class-and-style.html"
quiz:
  - question: "Cú pháp nào đúng để gắn biến avatarUrl vào thuộc tính src của thẻ <img>?"
    options: ["<img src=\"{{ avatarUrl }}\">", "<img :src=\"avatarUrl\">", "<img src=\"avatarUrl\">", "<img v-text:src=\"avatarUrl\">"]
    answer: 1
    explanation: "Dấu {{ }} không dùng được bên trong thuộc tính HTML. Phải dùng v-bind:src hoặc viết tắt :src."
  - question: "Điều gì xảy ra nếu bạn viết {{ if (isReady) { return 'OK' } }} trong <template>?"
    options: ["Hiển thị chữ OK khi isReady là true", "Hiển thị chuỗi rỗng", "Báo lỗi biên dịch vì if là câu lệnh (statement), không phải biểu thức (expression)", "Tự động chuyển thành toán tử ba ngôi"]
    answer: 2
    explanation: "Template Vue chỉ chấp nhận một biểu thức JS duy nhất trả về giá trị (ví dụ: isReady ? 'OK' : 'Loading'), không nhận if hoặc khai báo biến."
  - question: "Khi nút bấm có thuộc tính :disabled=\"isSubmitting\" và isSubmitting là false, thẻ <button> trên DOM thực tế sẽ ra sao?"
    options: ["Có thuộc tính disabled=\"false\"", "Không có thuộc tính disabled trên thẻ", "Bị ẩn khỏi màn hình", "Báo lỗi kiểu TypeScript"]
    answer: 1
    explanation: "Với boolean attribute như disabled, Vue sẽ bỏ hẳn thuộc tính khỏi DOM khi giá trị là false (hoặc null/undefined)."
---

## 1. Mục tiêu bài học

- **Hiểu** cách Vue liên kết dữ liệu trong `<script setup lang="ts">` với thẻ HTML trong `<template>`.
- **Biết** dùng `{{ }}` cho văn bản, `v-bind` (viết tắt `:`) cho thuộc tính và đọc đúng cấu trúc của một *directive*.
- **Phân biệt** được biểu thức JS hợp lệ với câu lệnh bị cấm bên trong template.

## 2. Giải thích

### Template Syntax là gì?

Ở bài 01, bạn đã thấy file `.vue` có thẻ `<template>` trông gần giống HTML thường. Điểm khác biệt là template của Vue cho phép bạn "cắm" dữ liệu JavaScript/TypeScript trực tiếp vào HTML để giao diện luôn khớp với dữ liệu.

Hãy tưởng tượng một **mẫu giấy in hoá đơn có sẵn ô trống**. Tiêu đề cửa hàng và đường kẻ là cố định (HTML thường). Những ô trống như *Tên khách hàng*, *Tổng tiền*, hay *Đóng dấu Đã thanh toán* là chỗ để phần mềm tự điền thông tin thật vào đúng vị trí (biến trong `<script setup>`). Cú pháp template chính là cách bạn đánh dấu các "ô trống" đó trên HTML.

### Vì sao cần `:` (`v-bind`) thay vì dùng `{{ }}` ở mọi nơi?

Dấu `{{ ... }}` chỉ dùng được **bên trong nội dung văn bản** giữa thẻ mở và thẻ đóng (ví dụ `<h1>{{ title }}</h1>`). Với **thuộc tính HTML** (như `href`, `src`, `disabled`, `class`), trình duyệt sẽ không hiểu nếu bạn viết `href="{{ url }}"`. Vì vậy Vue cung cấp *directive* `v-bind` — và trong dự án thật hầu như ai cũng dùng dạng viết tắt là dấu hai chấm `:`.

### Biểu thức (Expression) và Câu lệnh (Statement)

Bên trong `{{ }}` và giá trị của directive (`:href="..."`), Vue chỉ nhận **một biểu thức duy nhất** (đoạn code tính ra được một giá trị, có thể đứng sau dấu `return`). Bạn không thể viết khai báo biến (`const x = 1`) hay câu lệnh `if (...)` trực tiếp trong template; thay vào đó hãy dùng toán tử ba ngôi `condition ? a : b` hoặc gọi hàm.

> Lưu ý bảo mật: Vue tự escape văn bản trong `{{ }}` để chống tấn công XSS. Nếu bắt buộc hiển thị HTML thô (`v-html`), chỉ dùng với nguồn tin cậy tuyệt đối — tuyệt đối không dùng với dữ liệu người dùng nhập.

## 3. Cú pháp

### 3.1. Hiển thị văn bản với `{{ ... }}` (Text Interpolation)

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag>{{ <expression> }}</tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<tag>` | Bất kỳ thẻ HTML hợp lệ nào (`p`, `h1`, `span`...) | Có | thẻ HTML |
| `{{ ... }}` | Đánh dấu vị trí Vue chèn giá trị dạng text (*mustache*) | Có | cú pháp Vue |
| `<expression>` | Biến hoặc một biểu thức JS/TS trả về giá trị | Có | biến, phép tính, ternary, lời gọi hàm |

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
const userName = 'Leanne'
</script>

<template>
  <p>Hello, {{ userName }}</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hiển thị biểu thức và trạng thái Todo)

```vue
<script setup lang="ts">
const todoTitle = 'Learn Vue Template Syntax'
const isDone = true
</script>

<template>
  <div>
    <h3>{{ todoTitle.toUpperCase() }}</h3>
    <!-- Toán tử ba ngôi hợp lệ vì trả về một giá trị -->
    <p>Status: {{ isDone ? 'Completed' : 'Pending' }}</p>
  </div>
</template>
```

### 3.2. Gắn thuộc tính HTML bằng `v-bind` (viết tắt `:`)

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag :<attrName>="<expression>" />
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `:` (viết tắt `v-bind:`) | Báo cho Vue đây là thuộc tính động, không phải chuỗi tĩnh | Có | `:` hoặc `v-bind:` |
| `<attrName>` | Tên thuộc tính HTML (`href`, `src`, `disabled`, `id`, `class`...) | Có | tên attribute |
| `<expression>` | Biểu thức JS/TS cung cấp giá trị cho thuộc tính | Có | `string`, `boolean`, `object`, `array` |

**Đọc từ trái sang phải**

```
<button :disabled="isSubmitting">Save</button>
│       ││         └─ biểu thức TS (nếu false thì bỏ hẳn thuộc tính disabled)
│       │└─ tên thuộc tính HTML cần bind động
│       └─ viết tắt của v-bind:
└─ thẻ HTML
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
const docsUrl = 'https://vuejs.org/guide/essentials/template-syntax.html'
const isDisabled = false
</script>

<template>
  <a :href="docsUrl" target="_blank" rel="noopener noreferrer">Open Docs</a>
  <button :disabled="isDisabled">Submit</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (thẻ Post có class động theo trạng thái)

```vue
<script setup lang="ts">
interface Post {
  id: number
  title: string
  published: boolean
}

const post: Post = { id: 10, title: 'Intro to Vue 3', published: true }
const isSubmitting = false
</script>

<template>
  <article :id="`post-${post.id}`" :class="{ 'is-published': post.published }">
    <h3>{{ post.title }}</h3>
    <button :disabled="isSubmitting">Edit</button>
  </article>
</template>
```

> **Mẹo Vue 3.4+ (viết tắt trùng tên):** khi tên thuộc tính trùng tên biến, bạn có thể viết gọn `:id` thay cho `:id="id"`.

### 3.3. Cấu trúc chung của một Directive

*Directive* là các thuộc tính đặc biệt bắt đầu bằng `v-` (như `v-bind`, `v-if`, `v-for`, `v-on`) để gắn hành vi phản ứng lên DOM.

**Lớp 1. Cú pháp tổng quát**

```vue
<tag v-<name>:<argument>.<modifier>="<value>" />
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `v-<name>` | Tên directive (`v-bind`, `v-on`, `v-if`...) | Có | directive của Vue |
| `:<argument>` | Đối số chỉ định tác động lên gì (ví dụ `:href`, `:click`) | Tuỳ directive | chuỗi/sự kiện |
| `.<modifier>` | Hậu tố đổi hành vi nhỏ (ví dụ `.prevent` chặn reload form) | Không | modifier hợp lệ |
| `"<value>"` | Biểu thức JS/TS gắn với directive | Tuỳ directive | biểu thức |

> Ghi chú: Với `v-on:` bạn có thể viết tắt là `@` (ví dụ `@click="handleClick"`), sẽ học kỹ ở bài 06. Với thuộc tính động kiểu `:[attrName]`, xem thêm trong tài liệu chính chủ.

**Lớp 3. Ví dụ cụ thể** (kết hợp `v-bind` và `v-on` trên form tạo Todo)

```vue
<script setup lang="ts">
const submitLabel = 'Create Todo'
function handleSubmit() {
  console.log('Form submitted')
}
</script>

<template>
  <!-- v-on:submit.prevent viết tắt thành @submit.prevent -->
  <form @submit.prevent="handleSubmit">
    <button type="submit" :aria-label="submitLabel">{{ submitLabel }}</button>
  </form>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `{{ }}` bên trong thuộc tính HTML

```vue
<!-- ❌ Sai: trình duyệt hiểu literal là chuỗi "{{ avatarUrl }}" -->
<img src="{{ avatarUrl }}" alt="User avatar" />

<!-- ✅ Đúng: dùng v-bind viết tắt `:` -->
<img :src="avatarUrl" alt="User avatar" />
```

**Vì sao:** Mustache `{{ }}` chỉ hoạt động cho nội dung text bên ngoài thẻ mở; mọi attribute động phải dùng `:` (`v-bind`).

### Lỗi 2. Quên dấu `:` trước attribute nên truyền nhầm chuỗi tĩnh

```vue
<!-- ❌ Sai: HTML nhận chuỗi "isDisabled" (luôn truthy → nút bị khoá mãi mãi) -->
<button disabled="isDisabled">Save</button>

<!-- ✅ Đúng: Vue đọc giá trị boolean của biến isDisabled -->
<button :disabled="isDisabled">Save</button>
```

**Vì sao:** Không có dấu `:`, Vue coi phần trong ngoặc kép là text thuần, không phải biến TypeScript.

### Lỗi 3. Viết câu lệnh `if` hoặc khai báo biến trong `{{ }}`

```vue
<!-- ❌ Sai: if là statement, không phải expression -->
<p>{{ if (count > 0) { 'Has items' } }}</p>

<!-- ✅ Đúng: dùng toán tử ba ngôi -->
<p>{{ count > 0 ? 'Has items' : 'Empty' }}</p>
```

**Vì sao:** Mỗi `{{ }}` chỉ được phép chứa một biểu thức duy nhất tính ra được giá trị.

### Lỗi 4. Lạm dụng `v-html` với dữ liệu từ người dùng

```vue
<!-- ❌ Nguy hiểm: có thể bị tấn công XSS nếu bio chứa thẻ <script> -->
<div v-html="user.bio"></div>

<!-- ✅ An toàn: Vue tự escape HTML đặc biệt -->
<div>{{ user.bio }}</div>
```

**Vì sao:** `v-html` chèn thẳng HTML thô vào DOM mà không lọc. Luôn ưu tiên `{{ }}` cho dữ liệu hiển thị thông thường.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `{{ expression }}` dùng để hiển thị văn bản động và tự escape HTML để bảo vệ khỏi XSS.
- `v-bind:attr` (viết tắt `:attr`) dùng để gắn biến/biểu thức vào thuộc tính HTML; riêng boolean attribute (`:disabled`) sẽ tự bỏ khỏi DOM khi `false`.
- Template chỉ nhận **một biểu thức** trả về giá trị (biến, phép tính, ternary, gọi hàm), không nhận câu lệnh `if`/`const`.
- Cấu trúc chung của directive là `v-name:argument.modifier="value"` (viết tắt phổ biến: `:` cho `v-bind`, `@` cho `v-on`).
- Không dùng `v-html` với dữ liệu không đáng tin cậy.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Template Syntax](https://vuejs.org/guide/essentials/template-syntax.html): đối chiếu text interpolation, attribute bindings, boolean attributes, JS expressions và cú pháp directive ở mục 2–3.
- [Vue.js: Class and Style Bindings](https://vuejs.org/guide/essentials/class-and-style.html): đối chiếu cách truyền object vào `:class` ở ví dụ thực tế mục 3.2.

Bài tiếp theo: **03. Reactivity với `ref` và `reactive`**.
