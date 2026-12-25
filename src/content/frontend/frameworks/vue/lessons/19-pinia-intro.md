---
title: "Pinia là gì? Cài đặt và đăng ký Pinia vào app Vue"
navTitle: "Pinia setup"
level: core
course: vue
part: "Part C: Pinia"
order: 19
goals:
  - "Hiểu Pinia là gì, store giải quyết vấn đề gì và khi nào nên (hoặc không nên) dùng."
  - "Biết cài Pinia và đăng ký vào app bằng `createPinia()` + `app.use(pinia)`."
  - "Nhận ra ba phần của một store (state, getters, actions) và đối chiếu được với `ref`, `computed`, hàm trong component."
docs:
  - label: "Pinia: Introduction"
    url: "https://pinia.vuejs.org/introduction.html"
  - label: "Pinia: Getting Started"
    url: "https://pinia.vuejs.org/getting-started.html"
  - label: "Pinia: Using a store outside of a component"
    url: "https://pinia.vuejs.org/core-concepts/outside-component-usage.html"
quiz:
  - question: "Ba phần của một Pinia store tương đương với những gì trong một component?"
    options: ["props, emit, slots", "state = data/ref, getters = computed, actions = methods", "state = computed, getters = ref, actions = watch", "template, style, script"]
    answer: 1
    explanation: "State giống dữ liệu (ref/data), getters giống computed, actions giống hàm/methods. Đây là cách nhớ nhanh nhất để chuyển từ kiến thức component sang store."
  - question: "Bước nào là bắt buộc để các component dùng được store?"
    options: ["Chỉ cần import defineStore là đủ", "Tạo pinia bằng createPinia() và đăng ký bằng app.use(pinia)", "Khai báo store trong App.vue", "Cài thêm Vuex"]
    answer: 1
    explanation: "Store tự lấy instance pinia đã được đăng ký vào app. Nếu thiếu app.use(pinia), việc gọi useXxxStore() sẽ báo lỗi chưa có Pinia đang hoạt động."
  - question: "Dữ liệu nào hợp để đưa vào Pinia store nhất?"
    options: ["Trạng thái mở/đóng của một dropdown chỉ nằm trong một component", "Giá trị tạm của biến đếm trong vòng for", "Thông tin người dùng đang đăng nhập, hiển thị ở navbar và nhiều trang", "Ô input nào đang được focus"]
    answer: 2
    explanation: "Store dành cho dữ liệu dùng ở nhiều nơi hoặc cần giữ khi chuyển trang. Dữ liệu chỉ phục vụ một component thì nên để ngay trong component đó."
---

## 1. Mục tiêu bài học

- **Hiểu** Pinia là gì, store giải quyết vấn đề gì và khi nào nên (hoặc không nên) dùng.
- **Biết** cài Pinia và đăng ký vào app bằng `createPinia()` + `app.use(pinia)`.
- **Nhận ra** ba phần của một store (state, getters, actions) và đối chiếu được với `ref`, `computed`, hàm trong component.

## 2. Giải thích

### Pinia là gì?

Trong app Vue, mỗi component có dữ liệu riêng (`ref`, `reactive`). Khi hai component ở xa nhau cần **cùng một dữ liệu** (ví dụ danh sách Todo hiện ở trang chính và số lượng Todo hiện ở navbar), bạn có vài cách: chuyền `props` xuống nhiều tầng, gửi `emit` ngược lên, hoặc dùng `provide/inject` (bài 11). Các cách này chạy được nhưng càng nhiều component càng rối.

**Pinia** là thư viện quản lý **state dùng chung** (*global state*, trạng thái toàn app) cho Vue. Bạn khai báo dữ liệu một lần trong một **store**, rồi bất kỳ component nào cũng đọc và sửa được. Theo tài liệu chính chủ, Pinia là lựa chọn được khuyến nghị thay cho Vuex (thư viện cũ cùng mục đích), với API đơn giản hơn và hỗ trợ TypeScript tốt.

Hãy tưởng tượng một **chuỗi cửa hàng tiện lợi**. Nếu mỗi cửa hàng tự ghi sổ tồn kho riêng rồi nhắn tin cho nhau, số liệu sẽ lệch ngay. Chuỗi thật có một **kho dữ liệu trung tâm**: cửa hàng nào bán hàng cũng cập nhật vào đó, cửa hàng nào cần xem cũng xem từ đó. **Store** chính là kho trung tâm, còn mỗi component là một cửa hàng.

### Một store gồm những gì?

Store có **ba khái niệm**, tương ứng với thứ bạn đã biết trong component:

| Phần của store | Tương đương trong component | Vai trò |
| --- | --- | --- |
| **state** | `ref` / `data` | Dữ liệu gốc (danh sách Todo, user đang đăng nhập) |
| **getters** | `computed` | Giá trị tính ra từ state (số Todo chưa xong) |
| **actions** | hàm / `methods` | Nơi chứa logic: thêm, xoá, gọi API |

### Khi nào nên và không nên dùng store?

| Nên đưa vào store | Nên giữ trong component |
| --- | --- |
| Thông tin user hiển thị ở navbar và nhiều trang | Trạng thái mở/đóng của một dropdown chỉ nằm trong một trang |
| Dữ liệu cần giữ khi chuyển trang (form nhiều bước) | Giá trị ô input đang gõ dở |
| Danh sách dùng ở nhiều component | Dữ liệu chỉ một component đọc |

Lưu ý: không phải app nào cũng cần state dùng chung. Tài liệu chính chủ cảnh báo là đừng lạm dụng store. Nếu một phần logic chỉ để tái sử dụng cách viết thì dùng composable (bài 10) hợp hơn.

### Cài đặt

```bash
npm install pinia @vue/devtools-api
```

Theo trang Getting Started hiện tại của Pinia, từ **v4** bạn cần cài thêm `@vue/devtools-api` (thư viện phụ trợ cho công cụ devtools). Nếu bạn cài phiên bản khác, hãy mở trang docs ở mục 7 để xem yêu cầu đúng với phiên bản đó.

## 3. Cú pháp

### 3.1. Đăng ký Pinia vào app

**Lớp 1. Cú pháp tổng quát**

```ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import <RootComponent> from './<RootComponent>.vue'

const <piniaName> = createPinia()
const <appName> = createApp(<RootComponent>)

<appName>.use(<piniaName>)
<appName>.mount('<selector>')
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `createPinia` | Hàm của Pinia, tạo ra "kho gốc" (root store) quản lý mọi store | Có | hàm |
| `<piniaName>` | Tên biến giữ instance pinia vừa tạo | Có | tên biến |
| `<RootComponent>` | Component gốc của app, thường là `App` | Có | component |
| `<appName>` | Tên biến giữ app Vue | Có | tên biến |
| `<appName>.use(<piniaName>)` | Cài Pinia vào app như một **plugin** (phần mở rộng) | Có | lời gọi hàm |
| `'<selector>'` | Phần tử HTML để gắn app, thường là `'#app'` | Có | `string` |

> **Ký hiệu lạ lần đầu gặp:** `.use()` là cách Vue cài plugin. Bạn đã gặp nó ở bài 13 với Vue Router, Pinia dùng chung cách này.

**Đọc từ trái sang phải** (dạng viết gọn một dòng, rất hay gặp)

```
createApp(App).use(createPinia()).mount('#app')
│        │     │   │            │     └─ gắn app vào phần tử #app
│        │     │   │            └─ bước cuối: hiển thị app lên trang
│        │     │   └─ tạo instance pinia
│        │     └─ cài pinia vào app
│        └─ component gốc
└─ tạo app Vue
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
// main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.mount('#app')
```

**Lớp 3b. Ví dụ thực tế** (dùng cùng Vue Router, đúng thứ tự)

```ts
// main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router' // router đã học ở Part B

const app = createApp(App)

app.use(createPinia()) // cài Pinia
app.use(router)        // cài Router
app.mount('#app')      // luôn mount SAU KHI đã use xong các plugin
```

### 3.2. Bức tranh tổng thể của một store

Chi tiết cách khai báo ở bài 20 và 21. Ở đây bạn chỉ cần nhìn "hình dạng" để biết store dùng thế nào.

**Lớp 1. Cú pháp tổng quát**

```ts
export const <useStoreName> = defineStore('<storeId>', () => {
  const <stateName> = ref(<initialValue>)                    // state
  const <getterName> = computed(() => <expression>)          // getter
  function <actionName>() {                                  // action
    <statements>
  }
  return { <stateName>, <getterName>, <actionName> }
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `defineStore` | Hàm của Pinia để định nghĩa một store | Có | hàm |
| `'<storeId>'` | Tên (id) duy nhất của store trong cả app | Có | `string` |
| `<useStoreName>` | Hàm bạn gọi ở component để lấy store, quy ước đặt tên `useXxxStore` | Có | tên hàm |
| `<stateName>` | Dữ liệu của store, khai báo bằng `ref` | Tuỳ store | `Ref<...>` |
| `<getterName>` | Giá trị tính ra, khai báo bằng `computed` | Tuỳ chọn | `ComputedRef<...>` |
| `<actionName>` | Hàm thay đổi state hoặc gọi API | Tuỳ chọn | hàm |
| `return { ... }` | Liệt kê những gì component được phép dùng | Có | `object` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
// stores/counter.ts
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

**Lớp 3b. Ví dụ thực tế** (domain Todo, có empty state)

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
  const pendingCount = computed(() => todos.value.filter((t) => !t.completed).length)

  function addTodo(title: string) {
    todos.value.push({ id: Date.now(), title, completed: false })
  }

  return { todos, pendingCount, addTodo }
})
```

```vue
<!-- TodoList.vue -->
<script setup lang="ts">
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore() // mọi component gọi dòng này đều nhận CÙNG một store
</script>

<template>
  <p v-if="store.todos.length === 0">Chưa có việc nào.</p>
  <ul v-else>
    <li v-for="todo in store.todos" :key="todo.id">{{ todo.title }}</li>
  </ul>
  <p>Còn {{ store.pendingCount }} việc chưa xong</p>
  <button @click="store.addTodo('Learn Pinia')">Thêm việc</button>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên đăng ký Pinia vào app

```ts
// ❌ Sai: có store nhưng chưa app.use(pinia) -> gọi useTodoStore() sẽ báo lỗi chưa có Pinia
const app = createApp(App)
app.mount('#app')

// ✅ Đúng
const app = createApp(App)
app.use(createPinia())
app.mount('#app')
```

**Vì sao:** `useXxxStore()` lấy instance pinia đã đăng ký vào app. Không có pinia thì store không biết lưu dữ liệu ở đâu.

### Lỗi 2. Gọi store ngoài component quá sớm

```ts
// ❌ Sai: chạy ngay lúc import file, lúc đó pinia có thể chưa được cài
const userStore = useUserStore()
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !userStore.isLoggedIn) return '/login'
})

// ✅ Đúng: gọi bên trong hàm, hàm chỉ chạy khi router đã hoạt động
router.beforeEach((to) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.isLoggedIn) return '/login'
})
```

**Vì sao:** theo tài liệu, ngoài component thì `useStore()` chỉ chạy được sau khi `app.use(pinia)`. Cách an toàn là đặt lời gọi vào trong hàm sẽ chạy muộn hơn.

### Lỗi 3. Nhét state cục bộ vào store

```ts
// ❌ Sai: chỉ một dropdown trong một trang dùng, không cần store toàn app
export const useDropdownStore = defineStore('dropdown', () => {
  const isOpen = ref(false)
  return { isOpen }
})

// ✅ Đúng: để ngay trong component
const isOpen = ref(false)
```

**Vì sao:** store càng nhiều thì app càng khó theo dõi. Chỉ dùng store cho dữ liệu thật sự cần chia sẻ.

### Lỗi 4. Dùng store thay cho props cha-con đơn giản

```vue
<!-- ❌ Sai: cha chỉ truyền một chuỗi cho con trực tiếp mà lại tạo store -->
<ChildTitle />  <!-- con tự đọc useTitleStore() -->

<!-- ✅ Đúng: quan hệ cha-con một tầng thì dùng props -->
<ChildTitle :title="pageTitle" />
```

**Vì sao:** props thể hiện rõ luồng dữ liệu. Store dành cho trường hợp dữ liệu đi qua nhiều tầng hoặc nhiều nhánh khác nhau.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Pinia là thư viện quản lý state dùng chung cho Vue, là lựa chọn được khuyến nghị thay cho Vuex.
- Store gồm state (như `ref`), getters (như `computed`), actions (như hàm).
- Cài bằng `npm install pinia @vue/devtools-api` (từ v4 cần thêm gói devtools-api), rồi `app.use(createPinia())` trước `app.mount()`.
- Gọi `useXxxStore()` ở nhiều component sẽ nhận cùng một store, nên dữ liệu luôn đồng bộ.
- Chỉ đưa vào store dữ liệu dùng ở nhiều nơi. Dữ liệu cục bộ của một component thì để trong component.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Pinia. Bạn nên mở các trang dưới đây để đối chiếu:

- [Pinia: Introduction](https://pinia.vuejs.org/introduction.html): đối chiếu phần "Pinia là gì" và so sánh với Vuex ở mục 2.
- [Pinia: Getting Started](https://pinia.vuejs.org/getting-started.html): đối chiếu cách cài đặt (kèm yêu cầu `@vue/devtools-api` từ v4), mục 3.1, phần "Store là gì" và "Khi nào nên/không nên dùng store".
- [Pinia: Using a store outside of a component](https://pinia.vuejs.org/core-concepts/outside-component-usage.html): đối chiếu lỗi thường gặp số 2 (gọi store trước khi cài pinia, ví dụ trong navigation guard).

Phần giải thích về `provide/inject` và composable chỉ để so sánh, nội dung đó thuộc bài 11 và bài 10.

Bài tiếp theo: **20. `defineStore`: option store và setup store**.
