---
title: "Reactivity với ref() và reactive()"
navTitle: "Reactivity fundamentals"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 3
goals:
  - "Hiểu reactivity trong Vue 3 là gì và vì sao biến JS thường không tự cập nhật giao diện."
  - "Biết khai báo state phản ứng bằng ref() (kể cả generic TypeScript) và phân biệt khi nào dùng .value."
  - "Biết cách dùng reactive() và hiểu các giới hạn khiến tài liệu Vue khuyến nghị ưu tiên ref()."
docs:
  - label: "Vue.js: Reactivity Fundamentals"
    url: "https://vuejs.org/guide/essentials/reactivity-fundamentals.html"
quiz:
  - question: "Khi dùng const count = ref(0) trong <script setup lang=\"ts\">, bạn truy cập hoặc tăng giá trị ở đâu cần .value?"
    options: ["Chỉ trong <template>", "Trong <script setup>; còn trong <template> Vue tự mở hộp (unwrap)", "Cả trong <script setup> lẫn <template>", "Không cần .value ở đâu cả"]
    answer: 1
    explanation: "Trong <script setup>, ref là một object có thuộc tính .value. Trong <template>, Vue tự động unwrap top-level ref nên bạn chỉ cần viết {{ count }}."
  - question: "Vì sao tài liệu chính chủ Vue khuyến nghị dùng ref() làm lựa chọn mặc định thay vì reactive()?"
    options: ["ref() nhanh hơn reactive() 10 lần", "reactive() không chạy được với TypeScript", "reactive() không dùng cho kiểu nguyên thuỷ (number/string/boolean), không gán lại cả object và destructure sẽ mất reactivity", "reactive() đã bị xoá khỏi Vue 3"]
    answer: 2
    explanation: "ref() hoạt động với mọi kiểu dữ liệu, gán lại cả object an toàn (.value = newObj) và giữ được reactivity khi truyền qua composable/hàm."
  - question: "Chuyện gì xảy ra nếu bạn viết const { name } = reactive({ name: 'Leanne', age: 25 })?"
    options: ["name vẫn tự cập nhật giao diện khi user.name đổi", "Vue báo lỗi biên dịch", "name chỉ là chuỗi tĩnh 'Leanne' và mất kết nối reactivity với object gốc", "name tự động biến thành ref"]
    answer: 2
    explanation: "Destructuring một thuộc tính nguyên thuỷ ra khỏi reactive() sẽ ngắt liên kết theo dõi thay đổi của Vue."
---

## 1. Mục tiêu bài học

- **Hiểu** *reactivity* là gì và vì sao gán lại biến `let` thông thường không làm giao diện đổi theo.
- **Biết** khai báo và cập nhật state bằng `ref()` (kể cả kiểu TypeScript `ref<Type>()`) và nhớ đúng quy tắc `.value`.
- **Phân biệt** được `ref()` với `reactive()`, biết lý do tài liệu chính chủ khuyên ưu tiên `ref()`.

## 2. Giải thích

### Reactivity là gì?

Ở bài 01 và 02, các biến như `const currentUser = ...` chỉ hiển thị một lần lúc mở trang. Nếu bạn viết `let count = 0` rồi bấm nút `count++`, giá trị trong bộ nhớ có tăng nhưng **chữ trên màn hình vẫn đứng yên là `0`**. **Reactivity** là cơ chế giúp Vue "nghe lén" mỗi khi dữ liệu thay đổi và tự động vẽ lại đúng phần giao diện liên quan.

Hãy tưởng tượng một **bảng tính Excel**. Khi ô `A1` là số lượng và ô `B1` có công thức hiển thị `A1`, bạn không cần lấy bút xoá sửa tay ô `B1` mỗi khi nhập số mới vào `A1` — bảng tính tự cập nhật ngay lập tức. Một biến `ref()` hoặc `reactive()` giống như ô `A1` được Vue gắn "cảm biến"; biến `let` thường giống như tờ giấy nháp đứng ngoài bảng tính, viết thêm gì Excel cũng không hề hay biết.

### Vì sao cần `ref()` và `reactive()`?

JavaScript vốn không có cách mặc định để biết khi nào một biến nguyên thuỷ (`number`, `string`, `boolean`) bị gán lại. Vì vậy Vue bọc giá trị đó vào một object có getter/setter (với `ref()`) hoặc JavaScript `Proxy` (với `reactive()`). Khi template đọc biến, Vue ghi nhận "thành phần này đang dùng biến đó"; khi bạn đổi giá trị, Vue biết chính xác cần cập nhật chỗ nào trên DOM.

### So sánh nhanh: `ref()` vs `reactive()`

| Tiêu chí | `ref()` (Khuyến nghị mặc định) | `reactive()` |
| --- | --- | --- |
| Kiểu dữ liệu hỗ trợ | **Mọi kiểu** (`number`, `string`, `boolean`, `object`, `array`...) | Chỉ `object`, `array`, `Map`, `Set` |
| Truy cập trong `<script setup>` | Qua `.value` (ví dụ `count.value++`) | Truy cập thẳng (`state.count++`) |
| Truy cập trong `<template>` | Tự unwrap, **không** cần `.value` (`{{ count }}`) | Truy cập thẳng (`{{ state.count }}`) |
| Gán lại cả object (ví dụ kết quả API) | An toàn (`user.value = data`) | **Mất reactivity** nếu gán lại biến gốc |
| Destructure (`const { name } = ...`) | Giữ nguyên biến `ref` | **Mất reactivity** với thuộc tính nguyên thuỷ |

> **Khuyến nghị từ tài liệu chính chủ Vue:** dùng `ref()` làm cách mặc định để khai báo state phản ứng vì code nhất quán và tránh các bẫy mất reactivity của `reactive()`.

## 3. Cú pháp

### 3.1. Khai báo state phản ứng bằng `ref()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { ref } from 'vue'

const <stateName> = ref<<DataType>>(<initialValue>)
// Đọc/ghi trong <script setup>: <stateName>.value
```

> `<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `User | null` hoặc `Todo[]`. Nếu giá trị ban đầu đã rõ kiểu (như `0`, `''`, `false`), TypeScript tự suy luận kiểu nên bạn có thể bỏ phần generic `<DataType>`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `ref` | Hàm tạo biến phản ứng (reactive reference) từ `'vue'` | Có | hàm |
| `<stateName>` | Tên biến giữ object ref | Có | tên biến |
| `<DataType>` | Kiểu dữ liệu bên trong `.value` (*generic*) | Tuỳ chọn (nên có với `null`/mảng rỗng) | kiểu TS |
| `<initialValue>` | Giá trị khởi tạo ban đầu | Có (hoặc `undefined`) | khớp `<DataType>` |
| `.value` | Thuộc tính giữ giá trị thật khi thao tác trong `<script setup>` | Có (trong script) | `<DataType>` |

**Đọc từ trái sang phải**

```
const users = ref<User[]>([])
│     │       │   │       └─ giá trị khởi tạo: mảng rỗng
│     │       │   └─ kiểu dữ liệu bên trong users.value
│     │       └─ hàm tạo reactive ref của Vue
│     └─ tên biến state (trong script dùng users.value, trong template dùng users)
└─ khai báo hằng (chúng ta chỉ đổi users.value, không gán lại biến users)
```

**Lớp 3a. Ví dụ tối thiểu** (bộ đếm)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0) // TS tự hiểu kiểu Ref<number>

function increment() {
  count.value++
}
</script>

<template>
  <!-- Trong template KHÔNG cần viết count.value -->
  <button @click="increment">Count: {{ count }}</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (state loading và danh sách Todo có generic TS)

```vue
<script setup lang="ts">
import { ref } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const isLoading = ref(false)
const todos = ref<Todo[]>([])

function addSampleTodo() {
  todos.value.push({ id: Date.now(), title: 'Review ref()', completed: false })
}
</script>

<template>
  <div>
    <button :disabled="isLoading" @click="addSampleTodo">Add Todo</button>
    <p>Total: {{ todos.length }}</p>
  </div>
</template>
```

### 3.2. Khai báo object phản ứng bằng `reactive()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { reactive } from 'vue'

const <stateName> = reactive<<ObjectType>>({
  <keyName>: <initialValue>,
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `reactive` | Hàm bọc object thành `Proxy` phản ứng của Vue | Có | hàm |
| `<stateName>` | Tên biến object phản ứng | Có | tên biến |
| `<ObjectType>` | Kiểu `interface`/`type` của object | Tuỳ chọn | kiểu object TS |
| `<keyName>: <initialValue>` | Các thuộc tính ban đầu của state | Có | cặp key-value |

**Lớp 3. Ví dụ cụ thể** (nhóm dữ liệu form User)

```vue
<script setup lang="ts">
import { reactive } from 'vue'

interface UserForm {
  name: string
  email: string
}

const form = reactive<UserForm>({ name: '', email: '' })

function resetForm() {
  // Đúng: sửa từng thuộc tính trên object reactive
  form.name = ''
  form.email = ''
}
</script>

<template>
  <p>Name: {{ form.name || 'Guest' }}</p>
  <button @click="resetForm">Reset</button>
</template>
```

> **Xem thêm:** Khi làm việc với object rất lớn và chỉ cần theo dõi thay đổi ở tầng ngoài (không theo dõi sâu), xem thêm `shallowRef()` ở Part D (Nâng cao).

## 4. Lỗi thường gặp

### Lỗi 1. Quên `.value` khi đọc/ghi `ref` trong `<script setup>`

```ts
// ❌ Sai: count là object Ref, không phải số
const count = ref(0)
count++ // Lỗi TypeScript và không tăng được giá trị

// ✅ Đúng: luôn dùng .value trong <script setup>
const count = ref(0)
count.value++
```

**Vì sao:** Bên trong JavaScript, `ref()` bọc giá trị vào một object `{ value: ... }`. Vue chỉ tự mở `.value` ở trong `<template>`.

### Lỗi 2. Dùng `reactive()` cho kiểu nguyên thuỷ

```ts
// ❌ Sai: reactive() chỉ nhận object/array/Map/Set
const isOpen = reactive(false)

// ✅ Đúng: dùng ref() cho boolean, number, string
const isOpen = ref(false)
```

**Vì sao:** Cơ chế `Proxy` của JavaScript không hoạt động trên giá trị nguyên thuỷ; `reactive()` không theo dõi được chúng.

### Lỗi 3. Gán đè cả object `reactive()`

```ts
// ❌ Sai: let state mất kết nối với Proxy gốc trên template
let user = reactive({ name: 'Leanne', email: 'a@example.com' })
user = { name: 'Ervin', email: 'b@example.com' }

// ✅ Đúng: dùng ref() nếu cần thay toàn bộ object
const user = ref({ name: 'Leanne', email: 'a@example.com' })
user.value = { name: 'Ervin', email: 'b@example.com' }
```

**Vì sao:** Khi bạn gán lại biến `user`, template vẫn đang bám vào `Proxy` cũ nên giao diện không cập nhật.

### Lỗi 4. Destructure thuộc tính ra khỏi `reactive()`

```ts
// ❌ Sai: title chỉ copy chuỗi tĩnh, đổi state.title thì biến title không đổi theo
const state = reactive({ title: 'Initial', count: 0 })
const { title } = state

// ✅ Đúng: đọc trực tiếp qua state.title (hoặc tách thành các ref riêng)
console.log(state.title)
```

**Vì sao:** Destructuring lấy giá trị thô tại thời điểm đó và cắt mất kết nối theo dõi thay đổi của `Proxy`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Reactivity** giúp Vue tự cập nhật DOM khi dữ liệu thay đổi — biến `let` thường không làm được điều này.
- Dùng `ref(initialValue)` cho mọi kiểu dữ liệu (và `ref<Type>()` khi cần khai báo rõ kiểu như `Todo[]`, `User | null`).
- Nhớ quy tắc vàng: **trong `<script setup>` dùng `.value`, trong `<template>` KHÔNG cần `.value`**.
- `reactive()` chỉ dùng được cho object/array/Map/Set và bị mất reactivity nếu gán lại cả biến hoặc destructure.
- Theo tài liệu chính chủ Vue, hãy ưu tiên **`ref()`** làm lựa chọn mặc định.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Reactivity Fundamentals](https://vuejs.org/guide/essentials/reactivity-fundamentals.html): đối chiếu cách khai báo `ref()`, `reactive()`, tự unwrap trong template, và các giới hạn của `reactive()` ở mục 2–4.

Bài tiếp theo: **04. Computed properties và Watchers (`computed` / `watch`)**. Nâng cao (tuỳ chọn): tối ưu hiệu năng với `shallowRef`, xem Part D.
