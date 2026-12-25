---
title: "defineStore: setup store và option store"
navTitle: "Defining stores"
level: core
course: vue
part: "Part C: Pinia"
order: 20
goals:
  - "Hiểu `defineStore()` nhận những gì (id duy nhất + setup function hoặc options object) và vì sao hàm trả về nên đặt tên `useXxxStore`."
  - "Tự viết được một store bằng setup store, và đọc hiểu được cùng store đó viết bằng option store."
  - "Biết gọi store trong `<script setup>` và tránh 2 lỗi phổ biến: quên `return` state, destructure store."
docs:
  - label: "Pinia: Defining a Store"
    url: "https://pinia.vuejs.org/core-concepts/"
quiz:
  - question: "Trong một setup store, `computed()` tương ứng với phần nào của store?"
    options: ["state", "getters", "actions", "plugins"]
    answer: 1
    explanation: "Quy ước của setup store: ref() trở thành state, computed() trở thành getters, còn function trở thành actions."
  - question: "Vì sao action trong option store không nên viết bằng arrow function?"
    options: ["Vì arrow function không dùng được với async", "Vì Pinia cấm cú pháp ES6", "Vì action cần this để truy cập store, mà arrow function không cung cấp this của store", "Vì arrow function chạy chậm hơn"]
    answer: 2
    explanation: "Trong option store, action dùng this.count để đọc/ghi state. Arrow function không có this riêng nên this.count sẽ không trỏ tới store. Hãy viết dạng increment() { ... }."
  - question: "Quy tắc nào đúng khi viết setup store?"
    options: ["Có thể giữ state riêng tư bằng cách không return nó", "Phải return mọi state để Pinia nhận ra chúng là state", "Chỉ cần return các hàm, không cần return ref", "Không được dùng watch bên trong store"]
    answer: 1
    explanation: "Tài liệu nói rõ: phải return tất cả state. Nếu không, Pinia không nhận ra chúng là state, ảnh hưởng SSR, devtools và plugin. Dùng watch trong setup store thì hoàn toàn được."
---

## 1. Mục tiêu bài học

- **Hiểu** `defineStore()` nhận những gì (id duy nhất + setup function hoặc options object) và vì sao hàm trả về nên đặt tên `useXxxStore`.
- **Tự viết được** một store bằng setup store, và đọc hiểu được cùng store đó viết bằng option store.
- **Biết** gọi store trong `<script setup>` và tránh 2 lỗi phổ biến: quên `return` state, destructure store.

## 2. Giải thích

### `defineStore()` làm gì?

Ở bài 19 bạn đã thấy store là "kho dữ liệu chung". Để tạo một kho như vậy, Pinia cung cấp hàm `defineStore()`. Hàm này nhận hai thứ: **id** (tên duy nhất của store trong cả app) và **phần định nghĩa** (store chứa gì). Nó trả về một hàm, bạn gọi hàm đó ở component để lấy store ra dùng.

Hãy tưởng tượng một **dãy tủ khoá gửi đồ ở nhà ga**. `defineStore('todo', ...)` giống như bạn **đăng ký thuê tủ số "todo"**: tủ có số riêng, không trùng ai. Hàm `useTodoStore()` giống **chiếc chìa khoá**: ai cầm chìa mở ra cũng thấy đúng một cái tủ đó, và đồ bên trong là chung cho mọi người dùng chìa ấy. Pinia không tạo tủ mới mỗi lần bạn mở.

### Hai cách viết phần định nghĩa

| | Setup store | Option store |
| --- | --- | --- |
| Hình thức | Một **hàm**, bên trong dùng `ref`, `computed`, function | Một **object** có `state`, `getters`, `actions` |
| Giống gì | Hàm `setup()` / Composition API | Options API |
| state | `ref()` | `state: () => ({ ... })` |
| getters | `computed()` | `getters: { ... }` |
| actions | `function` | `actions: { ... }` |
| Độ linh hoạt | Cao: dùng được `watch` và composable ngay trong store | Dễ làm quen, gọn |

Tài liệu chính chủ nói bạn cứ chọn kiểu mình thấy thoải mái, cả hai đều hợp lệ. Vì khoá học này dùng Composition API xuyên suốt, **các bài sau chủ yếu dùng setup store**. Option store vẫn được dạy ở đây vì bạn sẽ gặp nó rất nhiều trong tài liệu và code của người khác.

### Quy ước đặt tên

- Hàm trả về của `defineStore()` đặt dạng `useXxxStore` (ví dụ `useTodoStore`, `useUserStore`), giống quy ước của composable.
- Id là chuỗi viết thường, ngắn gọn (`'todo'`, `'user'`). Pinia dùng id này để nối store với devtools.
- Mỗi store một file riêng trong `src/stores/`. Tài liệu khuyên cách này để bundler tách code tốt và TypeScript suy luận kiểu chính xác.

## 3. Cú pháp

### 3.1. `defineStore()` và id

**Lớp 1. Cú pháp tổng quát**

```ts
import { defineStore } from 'pinia'

export const <useStoreName> = defineStore('<storeId>', <definition>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `defineStore` | Hàm của Pinia để định nghĩa store | Có | hàm |
| `<useStoreName>` | Tên hàm bạn gọi ở component, quy ước `useXxxStore`, cần `export` để file khác import | Có | tên hằng |
| `'<storeId>'` | Id duy nhất của store trong cả app | Có | `string` |
| `<definition>` | Phần định nghĩa: một setup function **hoặc** một options object | Có | hàm hoặc `object` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
export const useTodoStore = defineStore('todo', () => {
  return {}
})
```

**Lớp 3b. Ví dụ thực tế** (cách tổ chức file)

```
src/stores/
├─ todo.ts   -> export const useTodoStore = defineStore('todo', ...)
└─ user.ts   -> export const useUserStore = defineStore('user', ...)
```

### 3.2. Setup store

**Lớp 1. Cú pháp tổng quát**

```ts
export const <useStoreName> = defineStore('<storeId>', () => {
  const <stateName> = ref<<StateType>>(<initialValue>)
  const <getterName> = computed(() => <expression>)

  function <actionName>(<paramName>: <ParamType>) {
    <stateName>.value = <newValue>
  }

  return { <stateName>, <getterName>, <actionName> }
})
```

> `<StateType>` là chỗ trống, thay bằng kiểu thật, ví dụ `Todo[]`. Khi viết thật bạn có `ref<Todo[]>([])`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `() => { ... }` | Hàm setup, nơi bạn khai báo mọi thứ của store | Có | arrow function |
| `<stateName>` | Dữ liệu của store, khai báo bằng `ref`. Trở thành **state** | Tuỳ store | `Ref<...>` |
| `<getterName>` | Giá trị tính ra, khai báo bằng `computed`. Trở thành **getter** | Tuỳ chọn | `ComputedRef<...>` |
| `<actionName>` | Hàm thay đổi state. Trở thành **action** | Tuỳ chọn | hàm |
| `.value` | Cách đọc/ghi `ref` bên trong code (đã học ở bài 3) | Có khi dùng `ref` | `<StateType>` |
| `return { ... }` | Danh sách những gì được công khai ra ngoài. **Phải có đủ mọi state** | Có | `object` |

**Đọc từ trái sang phải**

```
const todos = ref<Todo[]>([])
│     │     │   │     │  └─ giá trị khởi đầu: mảng rỗng
│     │     │   │     └─ kiểu của mảng phần tử
│     │     │   └─ kiểu dữ liệu TS (generic): mảng Todo
│     │     └─ tạo dữ liệu reactive
│     └─ tên state của store
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  function increment() {
    count.value++
  }
  return { count, increment }
})
```

**Lớp 3b. Ví dụ thực tế** (domain Todo)

```ts
// stores/todo.ts
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export interface Todo {
  id: number
  title: string
  completed: boolean
}

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([])
  const remainingCount = computed(() => todos.value.filter((t) => !t.completed).length)

  function addTodo(title: string) {
    todos.value.push({ id: Date.now(), title, completed: false })
  }
  function toggleTodo(id: number) {
    const todo = todos.value.find((t) => t.id === id)
    if (todo) todo.completed = !todo.completed
  }
  function removeTodo(id: number) {
    todos.value = todos.value.filter((t) => t.id !== id)
  }

  return { todos, remainingCount, addTodo, toggleTodo, removeTodo }
})
```

### 3.3. Option store (nhận biết)

**Lớp 1. Cú pháp tổng quát**

```ts
export const <useStoreName> = defineStore('<storeId>', {
  state: () => ({
    <stateName>: <initialValue>,
  }),
  getters: {
    <getterName>: (state) => <expression>,
  },
  actions: {
    <actionName>(<paramName>: <ParamType>) {
      this.<stateName> = <newValue>
    },
  },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `state: () => ({ ... })` | Hàm trả về object chứa dữ liệu ban đầu. Là **hàm** để mỗi lần tạo store có dữ liệu mới | Có (nếu có dữ liệu) | hàm trả `object` |
| `getters` | Các giá trị tính ra. Nhận `state` làm tham số đầu | Tuỳ chọn | `object` chứa hàm |
| `actions` | Các hàm thay đổi state, truy cập store bằng `this` | Tuỳ chọn | `object` chứa hàm |
| `this` | Chính là store. **Không** dùng arrow function cho action vì arrow không có `this` của store | Trong actions | store |

**Lớp 3a. Ví dụ tối thiểu**

```ts
export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  getters: {
    doubleCount: (state) => state.count * 2,
  },
  actions: {
    increment() {
      this.count++
    },
  },
})
```

**Lớp 3b. Ví dụ thực tế** (cùng store Todo như 3.2, để so sánh)

```ts
export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [] as Todo[], // `as Todo[]` báo cho TS biết mảng rỗng này chứa Todo
  }),
  getters: {
    remainingCount: (state) => state.todos.filter((t) => !t.completed).length,
  },
  actions: {
    addTodo(title: string) {
      this.todos.push({ id: Date.now(), title, completed: false })
    },
  },
})
```

> **Ký hiệu lạ:** `[] as Todo[]` là *type assertion* (ép kiểu): bạn tự nói với TypeScript "mảng này sẽ chứa `Todo`". Bài 22 sẽ nói kỹ hơn.

### 3.4. Dùng store trong component

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
import { <useStoreName> } from '@/stores/<fileName>'

const <storeVariable> = <useStoreName>()
</script>

<template>
  {{ <storeVariable>.<propertyName> }}
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<useStoreName>` | Hàm bạn đã `export` ở file store | Có | hàm |
| `<storeVariable>` | Biến giữ store, thường đặt `store` hoặc theo tên (`todoStore`) | Có | store |
| `<propertyName>` | State, getter hoặc action nào cũng truy cập qua dấu chấm | Có | theo store |

Store là một object **reactive**, nên đọc getter không cần `.value`. Giống `props`, bạn **không được destructure** nó (xem lỗi 4 và bài 23).

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'

const store = useCounterStore()
</script>

<template>
  <button @click="store.increment()">Count: {{ store.count }}</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (có empty state)

```vue
<script setup lang="ts">
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
</script>

<template>
  <p v-if="todoStore.todos.length === 0">Chưa có việc nào.</p>
  <ul v-else>
    <li v-for="todo in todoStore.todos" :key="todo.id">
      <input type="checkbox" :checked="todo.completed" @change="todoStore.toggleTodo(todo.id)" />
      {{ todo.title }}
      <button @click="todoStore.removeTodo(todo.id)">Xoá</button>
    </li>
  </ul>
  <p>Còn {{ todoStore.remainingCount }} việc</p>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên `return` state trong setup store

```ts
// ❌ Sai: count không được return nên Pinia không coi nó là state
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  function increment() { count.value++ }
  return { increment }
})

// ✅ Đúng
return { count, increment }
```

**Vì sao:** Pinia chỉ nhận những gì được `return`. Thiếu state sẽ làm hỏng devtools, plugin và SSR, và component không đọc được `store.count`.

### Lỗi 2. Dùng arrow function cho action của option store

```ts
// ❌ Sai: arrow function không có this của store
actions: {
  increment: () => {
    this.count++
  },
}

// ✅ Đúng
actions: {
  increment() {
    this.count++
  },
}
```

**Vì sao:** action dựa vào `this` để truy cập store. Arrow function lấy `this` từ bên ngoài nên không trỏ tới store.

### Lỗi 3. Return luôn `route` hay giá trị inject từ store

```ts
// ❌ Sai: route không thuộc về store
export const useSearchStore = defineStore('search', () => {
  const route = useRoute()
  const keyword = ref('')
  return { route, keyword }
})

// ✅ Đúng: dùng route bên trong, chỉ return thứ thuộc về store
export const useSearchStore = defineStore('search', () => {
  const route = useRoute()
  const keyword = ref(String(route.query.q ?? ''))
  return { keyword }
})
```

**Vì sao:** setup store có thể dùng giá trị app đã provide (như router), nhưng đó không phải state của store. Component cần route thì tự gọi `useRoute()`.

### Lỗi 4. Destructure store làm mất reactivity

```vue
<script setup lang="ts">
const store = useCounterStore()

// ❌ Sai: count chỉ là bản sao một lần, sẽ không cập nhật khi store đổi
const { count } = store

// ✅ Đúng: đọc trực tiếp qua store (hoặc dùng storeToRefs ở bài 23)
const double = computed(() => store.count * 2)
</script>
```

**Vì sao:** store là object `reactive`. Lấy giá trị ra khỏi nó bằng destructuring thì chỉ còn một con số bình thường, không còn theo dõi thay đổi.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `defineStore('<id>', <definition>)` tạo store. Id phải duy nhất, hàm trả về đặt tên `useXxxStore`, mỗi store một file.
- Setup store: `ref` là state, `computed` là getters, function là actions. **Phải `return` mọi state.**
- Option store: object có `state` (hàm trả object), `getters`, `actions`. Action dùng `this`, không viết bằng arrow function.
- Trong component gọi `const store = useXxxStore()`, đọc getter không cần `.value`.
- Không destructure store trực tiếp, vì sẽ mất reactivity (cách đúng ở bài 23).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Pinia. Bạn nên mở trang dưới đây để đối chiếu:

- [Pinia: Defining a Store](https://pinia.vuejs.org/core-concepts/): đối chiếu mục 2 (quy ước đặt tên, id), mục 3.2 và 3.3 (setup store, option store, quy tắc `return` đủ state), mục 3.4 (dùng store, không destructure) và lỗi số 3 (không return `route`). Trang gốc còn có phần dùng Pinia với Options API (các map helper) và chọn kiểu nào, bài này không dạy vì ít dùng ở dự án dùng `<script setup>`.

Bài tiếp theo: **21. State, getters, actions chi tiết**.
