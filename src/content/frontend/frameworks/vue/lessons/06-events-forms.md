---
title: "Xử lý sự kiện và Form: v-on (@) và v-model"
navTitle: "Events and forms"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 6
goals:
  - "Hiểu cách lắng nghe sự kiện người dùng bằng v-on (viết tắt @) và dùng modifier .prevent / .stop."
  - "Biết đồng bộ dữ liệu hai chiều giữa form (<input>, <textarea>, <select>, checkbox) và state bằng v-model."
  - "Biết dùng modifier .trim, .number cho v-model và xử lý submit form đúng chuẩn TypeScript."
docs:
  - label: "Vue.js: Event Handling"
    url: "https://vuejs.org/guide/essentials/event-handling.html"
  - label: "Vue.js: Form Input Bindings"
    url: "https://vuejs.org/guide/essentials/forms.html"
quiz:
  - question: "Vì sao hay viết @submit.prevent=\"handleSubmit\" trên thẻ <form>?"
    options: ["Để tự động kiểm tra validation của form", "Để chặn hành vi mặc định tải lại trang (reload) của trình duyệt khi submit", "Để gửi dữ liệu lên server bằng Axios", "Để xoá trắng các ô input sau khi submit"]
    answer: 1
    explanation: ".prevent tương đương gọi event.preventDefault(). Nếu thiếu nó, trình duyệt sẽ reload toàn bộ trang khi người dùng bấm Enter hoặc nút Submit."
  - question: "Khi dùng v-model.number=\"age\" trên <input type=\"number\">, giá trị của biến age sẽ là gì nếu người dùng nhập số 25?"
    options: ["Chuỗi '25'", "Số 25 (kiểu number)", "Object { value: 25 }", "undefined"]
    answer: 1
    explanation: "Mặc định mọi input HTML trả về string. Modifier .number giúp Vue tự ép kiểu sang number khi hợp lệ."
  - question: "Chuyện gì xảy ra nếu bạn gắn v-model=\"userName\" mà quên khai báo userName bằng ref()?"
    options: ["Vue tự tạo biến ref mới", "Ô input không đồng bộ hai chiều được và gây lỗi TypeScript/runtime", "Trình duyệt tự lưu vào localStorage", "v-model vẫn chạy bình thường với biến const thường"]
    answer: 1
    explanation: "v-model cần một state phản ứng (như ref) để vừa đọc giá trị hiển thị lên input, vừa ghi ngược lại khi người dùng gõ."
---

## 1. Mục tiêu bài học

- **Hiểu** cách lắng nghe thao tác người dùng (bấm nút, gõ phím, gửi form) bằng `v-on` (viết tắt `@`).
- **Biết** dùng `v-model` để gắn kết hai chiều giữa các thẻ nhập liệu (`<input>`, `<textarea>`, `<select>`, checkbox) và `ref()`.
- **Biết** dùng các modifier thực tế như `@submit.prevent`, `.trim`, `.number` để code form gọn và ít lỗi.

## 2. Giải thích

### Event Handling và `v-model` là gì?

Mọi ứng dụng web đều cần phản hồi lại hành động của người dùng: bấm nút "Thêm Todo", gõ tên User vào ô tìm kiếm, chọn danh mục từ menu thả xuống, rồi bấm "Lưu". Trong Vue, bạn không cần gọi `addEventListener` thủ công rồi tự đọc `input.value` mỗi lần có sự kiện; bạn dùng **`@` (`v-on`)** để bắt sự kiện và **`v-model`** để đồng bộ thẳng ô nhập liệu với biến `ref()`.

Hãy tưởng tượng một **chiếc điện thoại bộ đàm hai chiều**. Dùng `:value` một chiều giống như **loa phát thanh**: bạn chỉ truyền thông tin từ code ra màn hình; người dùng gõ gì vào ô input, biến trong code không hề biết. Còn `v-model` giống như **bộ đàm hai chiều**: code đổi thì chữ trong ô input đổi theo; người dùng gõ vào ô input thì biến `ref` trong `<script setup>` cũng cập nhật ngay lập tức.

### Vì sao dùng `@submit.prevent` và `v-model` thay cho DOM thủ công?

Với JS thuần, để lấy dữ liệu của một form gồm 4 ô nhập, bạn phải gắn `id` cho từng ô, gọi `querySelector`, tự `preventDefault()` lúc submit, rồi tự chuyển chuỗi thành số hay cắt khoảng trắng thừa. Với Vue, `@submit.prevent` chặn reload trang ngay trên thẻ `<form>`, còn `v-model.trim` và `v-model.number` dọn sẵn dữ liệu trước khi đưa vào biến TypeScript.

### So sánh nhanh: `:value` vs `v-model`

| Tiêu chí | `:value` (1 chiều) | `v-model` (2 chiều) |
| --- | --- | --- |
| Hướng dữ liệu | Từ `ref` → DOM | Hai chiều: `ref` ↔ DOM |
| Khi người dùng gõ vào `<input>` | `ref` **không** tự đổi (phải tự bắt `@input`) | `ref` **tự cập nhật** ngay lập tức |
| Hỗ trợ `.trim` / `.number` | Không | **Có** |
| Dùng cho | Hiển thị chỉ đọc hoặc tự kiểm soát sự kiện riêng | Hầu hết các ô nhập trong form |

## 3. Cú pháp

### 3.1. Lắng nghe sự kiện bằng `v-on` (viết tắt `@`)

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag @<eventName>.<modifier>="<handlerOrExpression>">...</tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `@` (viết tắt `v-on:`) | Đăng ký bộ lắng nghe sự kiện DOM | Có | `@` hoặc `v-on:` |
| `<eventName>` | Tên sự kiện DOM (`click`, `submit`, `input`, `keydown`...) | Có | tên sự kiện hợp lệ |
| `.<modifier>` | Hậu tố sửa hành vi (`.prevent`, `.stop`, `.enter`...) | Tuỳ chọn | modifier hợp lệ |
| `<handlerOrExpression>` | Tên hàm xử lý (ví dụ `handleSave`) hoặc biểu thức ngắn | Có | hàm hoặc biểu thức |

**Đọc từ trái sang phải**

```
<form @submit.prevent="handleCreateTodo">
│     ││      │        └─ hàm chạy khi form được gửi
│     ││      └─ tự gọi event.preventDefault() để không reload trang
│     │└─ lắng nghe sự kiện submit của thẻ form
│     └─ viết tắt của v-on:
└─ thẻ HTML form
```

**Lớp 3a. Ví dụ tối thiểu** (bắt sự kiện `@click` và truyền tham số)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

function addStep(step: number) {
  count.value += step
}
</script>

<template>
  <button @click="addStep(2)">+2 (Count: {{ count }})</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (form thêm Todo với `@submit.prevent` và phím `@keyup.enter`)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const todos = ref<string[]>([])
const draftTitle = ref('')

function handleCreateTodo() {
  if (!draftTitle.value) return
  todos.value.push(draftTitle.value)
  draftTitle.value = ''
}
</script>

<template>
  <form @submit.prevent="handleCreateTodo">
    <input v-model.trim="draftTitle" placeholder="New todo title" />
    <button type="submit">Add</button>
  </form>
</template>
```

> Ghi chú: Khi vừa cần truyền tham số riêng vừa cần đọc đối tượng `Event` gốc của trình duyệt, bạn truyền biến đặc biệt `$event`, ví dụ `@click="selectUser(user.id, $event)"`. Các modifier ít dùng hơn như `.capture`, `.self`, `.passive` có thể xem thêm trong tài liệu `Event Handling`.

### 3.2. Đồng bộ dữ liệu form bằng `v-model`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <input v-model.<modifier>="<stateRef>" />
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `v-model` | Tạo liên kết hai chiều giữa thẻ form và state | Có | directive |
| `.<modifier>` | `.trim` (cắt khoảng trắng 2 đầu), `.number` (ép số), `.lazy` (chờ `change`) | Tuỳ chọn | modifier |
| `<stateRef>` | Biến `ref()` (hoặc thuộc tính trong `reactive()`) | Có | `Ref<string \| number \| boolean>` |

**Lớp 3a. Ví dụ tối thiểu** (`<input>` và `<input type="checkbox">`)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const keyword = ref('')
const onlyActive = ref(true)
</script>

<template>
  <input v-model.trim="keyword" placeholder="Search users..." />
  <label>
    <input v-model="onlyActive" type="checkbox" />
    Active only
  </label>
</template>
```

**Lớp 3b. Ví dụ thực tế** (form tạo User gồm text, number và `<select>`)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const age = ref<number | undefined>(undefined)
const role = ref<'member' | 'admin'>('member')
const errorMessage = ref('')

function submitUser() {
  if (!name.value) { errorMessage.value = 'Name is required'; return }
  errorMessage.value = ''
  console.log({ name: name.value, age: age.value, role: role.value })
}
</script>
<template>
  <form @submit.prevent="submitUser">
    <input v-model.trim="name" placeholder="Full name" />
    <input v-model.number="age" type="number" placeholder="Age" />
    <select v-model="role">
      <option value="member">Member</option><option value="admin">Admin</option>
    </select>
    <p v-if="errorMessage">{{ errorMessage }}</p>
    <button type="submit">Save User</button>
  </form>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên `.prevent` khi lắng nghe `@submit` trên `<form>`

```vue
<!-- ❌ Sai: bấm Submit là trình duyệt tự reload lại trang, mất sạch state -->
<form @submit="submitUser">
  <button type="submit">Save</button>
</form>

<!-- ✅ Đúng: thêm .prevent để chặn reload mặc định -->
<form @submit.prevent="submitUser">
  <button type="submit">Save</button>
</form>
```

**Vì sao:** Hành vi mặc định của HTML `<form>` là gửi request thẳng lên URL hiện tại và tải lại trang.

### Lỗi 2. Dùng `{{ }}` bên trong `<textarea>` thay vì `v-model`

```vue
<!-- ❌ Sai: interpolation bên trong textarea không hoạt động trong Vue -->
<textarea>{{ postBody }}</textarea>

<!-- ✅ Đúng: dùng v-model cho textarea -->
<textarea v-model="postBody" />
```

**Vì sao:** HTML `<textarea>` không hỗ trợ nội dung reactive kiểu mustache trong Vue; luôn phải gắn bằng `v-model`.

### Lỗi 3. Truyền nhầm lời gọi hàm có `()` khi chỉ muốn truyền tên hàm

```vue
<!-- ❌ Sai: gọi hàm NGAY LẬP TỨC lúc render thay vì chờ người dùng bấm -->
<button @click="console.log('Clicked')">Click</button>

<!-- ✅ Đúng: viết tên hàm handler hoặc arrow function -->
<button @click="handleClick">Click</button>
```

**Vì sao:** Vue nhận dạng tên hàm (`handleClick`) là method handler; nếu viết biểu thức không phải hàm hoặc cần truyền tham số, chỉ dùng cho biểu thức inline ngắn như `addStep(2)`.

### Lỗi 4. Nghĩ `<input type="number">` tự trả về `number` khi không có `.number`

```vue
<!-- ❌ Hiểu nhầm: age.value thực chất nhận chuỗi '25' sau khi gõ -->
<input v-model="age" type="number" />

<!-- ✅ Đúng: thêm .number để Vue tự ép kiểu sang số -->
<input v-model.number="age" type="number" />
```

**Vì sao:** Thuộc tính `.value` của phần tử DOM `<input>` luôn có kiểu `string`; không có `.number`, phép tính `age.value + 1` sẽ nối chuỗi thành `'251'`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng `@eventName` (viết tắt của `v-on:eventName`) để bắt sự kiện DOM; hay gặp nhất là `@click` và `@submit.prevent`.
- Dùng `v-model` để đồng bộ hai chiều giữa `<input>`, `<textarea>`, `<select>`, checkbox với biến `ref()`.
- Thêm `.trim` để tự cắt khoảng trắng đầu/cuối và `.number` để ép sang kiểu số cho ô nhập số.
- Không dùng `{{ }}` bên trong `<textarea>` — luôn dùng `v-model`.
- Luôn kiểm tra dữ liệu đầu vào (validation) trước khi xử lý submit trong handler.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Event Handling](https://vuejs.org/guide/essentials/event-handling.html): đối chiếu `v-on` (`@`), method vs inline handler, `$event` và event modifiers (`.prevent`, `.stop`) ở mục 3.1.
- [Vue.js: Form Input Bindings](https://vuejs.org/guide/essentials/forms.html): đối chiếu `v-model` trên input/textarea/checkbox/select và các modifier `.trim`, `.number`, `.lazy` ở mục 3.2.

Bài tiếp theo: **07. Component, Props và Emit (`defineProps` / `defineEmits`)**.
