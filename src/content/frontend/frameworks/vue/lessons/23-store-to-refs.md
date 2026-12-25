---
title: "storeToRefs: lấy state và getters ra mà không mất reactivity"
navTitle: "Using storeToRefs"
level: core
course: vue
part: "Part C: Pinia"
order: 23
goals:
  - "Hiểu vì sao destructure trực tiếp từ store làm mất reactivity."
  - "Tự viết được `const { ... } = storeToRefs(store)` để lấy state và getters, và lấy actions bằng destructure thường."
  - "Biết khi nào cần `.value` (trong `<script>`) và khi nào không (trong template), kể cả với getter trả về hàm."
docs:
  - label: "Pinia: Defining a Store (mục Destructuring from a Store)"
    url: "https://pinia.vuejs.org/core-concepts/"
  - label: "Pinia: Getters (getter trả về hàm với storeToRefs)"
    url: "https://pinia.vuejs.org/core-concepts/getters.html"
quiz:
  - question: "Vì sao `const { count } = store` làm count không cập nhật khi store thay đổi?"
    options: ["Vì store là hằng số", "Vì store là object reactive, tách giá trị ra chỉ còn một giá trị thường tại thời điểm đó", "Vì Pinia cấm destructuring", "Vì count là getter"]
    answer: 1
    explanation: "Destructuring chỉ sao chép giá trị hiện tại ra biến mới, biến đó không còn liên kết với store. Giống cách `props` và `reactive` cũng không destructure được."
  - question: "`storeToRefs(store)` xử lý các action như thế nào?"
    options: ["Biến action thành ref", "Bỏ qua action, vì action không phải dữ liệu reactive. Action được destructure trực tiếp từ store", "Báo lỗi nếu store có action", "Biến action thành computed"]
    answer: 1
    explanation: "storeToRefs chỉ tạo ref cho state và getters (kể cả thuộc tính do plugin thêm). Action đã gắn sẵn với store nên destructure thẳng: const { addTodo } = store."
  - question: "Trong <script setup>, đã có `const { todos } = storeToRefs(store)`. Cách đúng để lấy số phần tử?"
    options: ["todos.length", "todos.value.length", "todos().length", "store.todos.value.length"]
    answer: 1
    explanation: "Giá trị storeToRefs trả về là ref, nên trong <script> phải dùng .value. Riêng trong template Vue tự mở ref nên viết todos.length."
---

## 1. Mục tiêu bài học

- **Hiểu** vì sao destructure trực tiếp từ store làm mất reactivity.
- **Tự viết được** `const { ... } = storeToRefs(store)` để lấy state và getters, và lấy actions bằng destructure thường.
- **Biết** khi nào cần `.value` (trong `<script>`) và khi nào không (trong template), kể cả với getter trả về hàm.

## 2. Giải thích

### Vấn đề: viết gọn nhưng mất "sống"

Ở bài 20, bạn dùng `todoStore.todos`, `todoStore.remainingCount` rất nhiều lần. Có lúc bạn muốn viết gọn bằng destructuring (lấy từng thuộc tính của object ra thành biến riêng):

```ts
const { todos, remainingCount } = todoStore
```

Code chạy không lỗi, nhưng màn hình sẽ **không cập nhật** khi store đổi. Lý do: store là một object `reactive`. Destructuring chỉ **sao chép giá trị hiện tại** ra biến mới. Biến mới là một giá trị thường, không còn liên kết với store.

Hãy tưởng tượng một **trận đấu có tỉ số cập nhật liên tục**. Destructure thường giống bạn **chụp ảnh bảng tỉ số**: tấm ảnh mãi mãi ghi 1-0, dù trận đấu đã 3-2. `storeToRefs` giống bạn **bật camera phát trực tiếp** vào bảng tỉ số: bạn xem tỉ số nào thì đó là tỉ số lúc này.

### Giải pháp: `storeToRefs()`

`storeToRefs(store)` là hàm của Pinia: nó tạo ra một `ref` cho mỗi state và getter của store, các `ref` này vẫn liên kết với store. Bạn lấy từng `ref` bằng destructuring mà không mất reactivity. Hàm này **bỏ qua action** và những thứ không reactive, vì action đã gắn sẵn với store, nên có thể destructure thẳng.

### So sánh nhanh bốn cách lấy dữ liệu

| Cách viết | Còn reactive? | Ghi chú |
| --- | --- | --- |
| `store.count` | Có | Luôn đúng, dùng ngay trong template hoặc code |
| `const { count } = store` | **Không** | Chỉ là bản sao một lần |
| `const { count } = storeToRefs(store)` | Có | Là `ref`, trong `<script>` dùng `count.value` |
| `computed(() => store.count)` | Có | Hợp khi cần tính thêm một bước |

Lưu ý: `storeToRefs` không bắt buộc. Nếu bạn thấy `store.count` đủ dễ đọc thì cứ dùng thẳng. Nó chỉ hữu ích khi bạn muốn viết ngắn gọn hoặc truyền riêng từng `ref` đi nơi khác.

## 3. Cú pháp

### 3.1. Lấy state và getters bằng `storeToRefs`

**Lớp 1. Cú pháp tổng quát**

```ts
import { storeToRefs } from 'pinia'
import { <useStoreName> } from '@/stores/<fileName>'

const <storeVariable> = <useStoreName>()
const { <stateName>, <getterName> } = storeToRefs(<storeVariable>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `storeToRefs` | Hàm của Pinia, đổi state và getters thành các `ref` | Có | hàm |
| `<storeVariable>` | Store lấy từ `useXxxStore()`, truyền vào `storeToRefs` | Có | store |
| `{ <stateName>, <getterName> }` | Destructuring: chọn những thuộc tính muốn lấy | Có | tên thuộc tính |
| Kết quả mỗi tên | Một `ref`. Trong `<script>` dùng `.value`, trong template thì không | Có | `Ref<...>` |

> **Ký hiệu lạ:** `{ a, b } = ...` là *destructuring*: lấy riêng từng thuộc tính của object ra thành biến. Với object thường thì đã quen thuộc, điểm đặc biệt ở đây là phải đi qua `storeToRefs`.

**Đọc từ trái sang phải**

```
const { todos, remainingCount } = storeToRefs(todoStore)
│     │                         │              └─ store lấy từ useTodoStore()
│     │                         └─ đổi state + getters thành các ref vẫn liên kết với store
│     └─ chọn 2 thuộc tính: 1 state, 1 getter
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
const store = useCounterStore()
const { count, doubleCount } = storeToRefs(store)
// count, doubleCount là ref: dùng count.value trong <script>
```

**Lớp 3b. Ví dụ thực tế** (domain Todo, có empty state)

```vue
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
const { todos, remainingCount } = storeToRefs(todoStore)
</script>

<template>
  <!-- trong template, Vue tự mở ref nên không cần .value -->
  <p v-if="todos.length === 0">Chưa có việc nào.</p>
  <ul v-else>
    <li v-for="todo in todos" :key="todo.id">{{ todo.title }}</li>
  </ul>
  <p>Còn {{ remainingCount }} việc</p>
</template>
```

### 3.2. Kết hợp: `storeToRefs` cho dữ liệu, destructure thường cho actions

**Lớp 1. Cú pháp tổng quát**

```ts
const <storeVariable> = <useStoreName>()
const { <stateName>, <getterName> } = storeToRefs(<storeVariable>)
const { <actionName> } = <storeVariable>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `storeToRefs(<storeVariable>)` | Lấy state và getters, giữ reactivity | Khi cần dữ liệu | hàm |
| `{ <actionName> } = <storeVariable>` | Action đã gắn sẵn với store, destructure thường là đủ | Khi cần gọi action | hàm |

**Lớp 3a. Ví dụ tối thiểu**

```ts
const store = useCounterStore()
const { count } = storeToRefs(store)
const { increment } = store
```

**Lớp 3b. Ví dụ thực tế** (form thêm Todo)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
const { todos, remainingCount } = storeToRefs(todoStore)
const { addTodo } = todoStore // action: destructure thẳng, KHÔNG qua storeToRefs

const newTitle = ref('') // state cục bộ của form, không cần đưa vào store

function handleSubmit() {
  if (addTodo(newTitle.value)) newTitle.value = ''
}
</script>

<template>
  <input v-model="newTitle" placeholder="Việc cần làm" />
  <button @click="handleSubmit">Thêm</button>
  <p v-if="todos.length === 0">Chưa có việc nào.</p>
  <p v-else>Còn {{ remainingCount }} / {{ todos.length }} việc</p>
</template>
```

### 3.3. Getter trả về hàm với `storeToRefs`

Ở bài 21 getter có tham số được viết bằng cách trả về một hàm. Khi lấy nó qua `storeToRefs`, bạn phải gọi qua `.value` trong `<script>`.

**Lớp 1. Cú pháp tổng quát**

```ts
const { <getterName> } = storeToRefs(<storeVariable>)

// trong <script>: gọi qua .value
const <resultName> = <getterName>.value(<argument>)
```

```vue
<!-- trong template: gọi trực tiếp -->
{{ <getterName>(<argument>) }}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<getterName>` | Getter trả về hàm, sau `storeToRefs` là một `ref` chứa hàm | Có | `Ref<hàm>` |
| `.value(<argument>)` | `.value` lấy hàm ra khỏi ref, rồi gọi hàm kèm tham số | Trong `<script>` | lời gọi hàm |
| `{{ <getterName>(<argument>) }}` | Trong template Vue tự mở ref, gọi như hàm thường | Trong template | lời gọi hàm |

**Lớp 3a. Ví dụ tối thiểu**

```ts
const { getTodoById } = storeToRefs(todoStore)
const todo = getTodoById.value(2) // Todo hoặc undefined
```

**Lớp 3b. Ví dụ thực tế**

```vue
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useTodoStore } from '@/stores/todo'

const { getTodoById } = storeToRefs(useTodoStore())
const firstTodo = getTodoById.value(1) // trong script: có .value
</script>

<template>
  <p>Việc số 2: {{ getTodoById(2)?.title ?? 'Không tìm thấy' }}</p>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Destructure state trực tiếp từ store

```ts
// ❌ Sai: todos chỉ là bản sao, màn hình sẽ không cập nhật khi store đổi
const { todos } = todoStore

// ✅ Đúng
const { todos } = storeToRefs(todoStore)
```

**Vì sao:** store là object reactive. Destructuring tách giá trị ra khỏi nó nên mất liên kết.

### Lỗi 2. Dùng `storeToRefs` để lấy action

```ts
// ❌ Sai: storeToRefs bỏ qua action, addTodo sẽ không có
const { addTodo } = storeToRefs(todoStore)

// ✅ Đúng: action destructure trực tiếp từ store
const { addTodo } = todoStore
```

**Vì sao:** `storeToRefs` chỉ lo dữ liệu reactive. Action là hàm đã gắn sẵn với store nên không cần (và không được) đi qua nó.

### Lỗi 3. Quên `.value` trong `<script>`

```ts
const { todos } = storeToRefs(todoStore)

// ❌ Sai: todos là ref, không phải mảng
if (todos.length === 0) console.log('empty')

// ✅ Đúng
if (todos.value.length === 0) console.log('empty')
```

**Vì sao:** `storeToRefs` trả về các `ref`. Chỉ trong template Vue mới tự mở ref giúp bạn.

### Lỗi 4. Gọi getter trả về hàm mà thiếu `.value` trong `<script>`

```ts
const { getTodoById } = storeToRefs(todoStore)

// ❌ Sai: getTodoById là ref chứa hàm, chưa phải hàm
const todo = getTodoById(2)

// ✅ Đúng
const todo = getTodoById.value(2)
```

**Vì sao:** tài liệu lưu ý riêng điểm này: trong `<script setup>` phải dùng `getTodoById.value` để truy cập hàm bên trong ref.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Store là object reactive: destructure trực tiếp (`const { todos } = store`) làm mất reactivity.
- Dùng `const { todos, remainingCount } = storeToRefs(store)` để lấy state và getters dưới dạng `ref` vẫn liên kết với store.
- Action destructure thẳng từ store: `const { addTodo } = store`. `storeToRefs` bỏ qua action.
- Trong `<script>` phải dùng `.value` với các `ref` này; trong template thì không. Getter trả về hàm gọi bằng `getTodoById.value(2)` trong script.
- Không bắt buộc dùng `storeToRefs`: viết thẳng `store.todos` vẫn luôn đúng.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Pinia. Bạn nên mở các trang dưới đây để đối chiếu:

- [Pinia: Defining a Store](https://pinia.vuejs.org/core-concepts/): đối chiếu mục 2 và 3.1, 3.2 ở phần "Using the store" và "Destructuring from a Store" (vì sao không destructure store, `storeToRefs` bỏ qua action và thuộc tính không reactive, thuộc tính do plugin thêm cũng được tạo ref).
- [Pinia: Getters](https://pinia.vuejs.org/core-concepts/getters.html): đối chiếu mục 3.3 (getter trả về hàm kết hợp `storeToRefs`, phải dùng `.value` trong `<script setup>`).

Phần ví dụ form ở mục 3.2 và so sánh bốn cách lấy dữ liệu là cách bài này diễn đạt lại, đi từ nội dung trên hai trang docs.

Bài tiếp theo: **24. Pinia với Axios: gọi API trong action**.
