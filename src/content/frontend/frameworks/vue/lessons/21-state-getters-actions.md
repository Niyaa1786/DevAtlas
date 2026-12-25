---
title: "State, getters, actions: sửa dữ liệu, tính giá trị và đặt logic trong store"
navTitle: "State, getters, actions"
level: core
course: vue
part: "Part C: Pinia"
order: 21
goals:
  - "Hiểu vai trò của state, getters, actions và biết mỗi thứ được viết thế nào trong setup store."
  - "Biết sửa state bằng cách gán trực tiếp hoặc `$patch`, và tự viết được `$reset` cho setup store."
  - "Tự viết được getter có tham số (trả về hàm) và action có tham số, kể cả action gọi một store khác."
docs:
  - label: "Pinia: State"
    url: "https://pinia.vuejs.org/core-concepts/state.html"
  - label: "Pinia: Getters"
    url: "https://pinia.vuejs.org/core-concepts/getters.html"
  - label: "Pinia: Actions"
    url: "https://pinia.vuejs.org/core-concepts/actions.html"
quiz:
  - question: "Muốn getter tìm Todo theo id (có tham số) thì phải làm thế nào?"
    options: ["Thêm tham số trực tiếp vào computed((id) => ...)", "Cho getter trả về một hàm nhận id", "Dùng watch thay cho computed", "Không thể, getter không bao giờ có tham số"]
    answer: 1
    explanation: "Getter thực chất là computed nên không nhận tham số. Cách làm là trả về một hàm: computed(() => (id: number) => ...). Lưu ý khi đó kết quả không còn được cache."
  - question: "Điểm khác biệt quan trọng giữa getters và actions là gì?"
    options: ["Actions không đọc được state", "Getters có thể async còn actions thì không", "Getters chỉ tính giá trị từ state, còn actions có thể async (await gọi API) và thay đổi state", "Không có khác biệt"]
    answer: 2
    explanation: "Tài liệu nhấn mạnh: khác với getters, actions có thể bất đồng bộ. Vì vậy mọi logic thay đổi dữ liệu, gọi API nên nằm trong actions."
  - question: "Với setup store, muốn có `store.$reset()` thì cần làm gì?"
    options: ["Không cần làm gì, luôn có sẵn", "Tự viết hàm $reset đặt lại state rồi return nó", "Gọi store.reload()", "Không thể reset setup store"]
    answer: 1
    explanation: "Chỉ option store có $reset() tự động. Với setup store, bạn phải tự viết hàm $reset và đưa vào return."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của state, getters, actions và biết mỗi thứ được viết thế nào trong setup store.
- **Biết** sửa state bằng cách gán trực tiếp hoặc `$patch`, và tự viết được `$reset` cho setup store.
- **Tự viết được** getter có tham số (trả về hàm) và action có tham số, kể cả action gọi một store khác.

## 2. Giải thích

### Ba phần, ba việc khác nhau

Bài 20 cho bạn biết store khai báo thế nào. Bài này đi sâu vào ba phần bên trong và phân biệt rõ chúng:

- **State**: dữ liệu gốc. Ví dụ `todos`, `user`.
- **Getters**: giá trị **tính ra** từ state, chỉ để đọc. Ví dụ số Todo chưa xong. Giống `computed`.
- **Actions**: hàm làm việc, nơi đặt **logic**: thêm, xoá, gọi API. Giống `methods`. Khác getters, actions có thể bất đồng bộ (`await`).

Hãy tưởng tượng một **máy bán nước tự động**. Các **ngăn chứa lon** là state (đang có bao nhiêu lon mỗi loại). **Màn hình hiển thị** "Tổng còn 12 lon" là getter: tự tính từ các ngăn, bạn không ai gõ tay vào màn hình. Các **nút bấm** "Mua" và "Nạp hàng" là actions: bấm nút thì máy chạy quy trình rồi mới thay đổi số lon. Không ai thò tay vào ngăn lấy nước ngoài quy trình, dù kỹ thuật vẫn cho phép.

### Có nên sửa state trực tiếp không?

Pinia cho phép gán trực tiếp từ component (`store.count++`), không cần bước trung gian rườm rà như Vuex. Dù vậy, **thói quen tốt** là đặt các thay đổi có logic vào action để mọi component dùng chung một cách sửa. Sửa trực tiếp thì hợp với trường hợp đơn giản như `v-model` vào một ô nhập.

### Những thứ ít dùng, chỉ nhắc ở mục đối chiếu

`$subscribe` (theo dõi state đổi), `$onAction` (theo dõi action chạy) và các map helper cho Options API là phần ít dùng hằng ngày, bài này không dạy. Bạn đọc ở các trang docs trong mục 7 khi cần.

## 3. Cú pháp

### 3.1. Sửa state: gán trực tiếp và `$patch`

**Lớp 1. Cú pháp tổng quát**

```ts
// Cách 1: gán trực tiếp
<store>.<stateName> = <newValue>

// Cách 2: $patch bằng object (sửa nhiều thuộc tính cùng lúc)
<store>.$patch({ <stateName>: <newValue>, <otherStateName>: <otherValue> })

// Cách 3: $patch bằng hàm (hợp với mảng: push, splice...)
<store>.$patch((state) => {
  <statements>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<store>` | Biến giữ store, ví dụ `todoStore` | Có | store |
| `<stateName>` | Tên state cần sửa. Phải được khai báo sẵn trong store | Có | tên thuộc tính |
| `$patch` | Hàm có sẵn trên mọi store, gom nhiều thay đổi thành một lần | Tuỳ chọn | hàm |
| `(state) => { ... }` | Dạng hàm của `$patch`, nhận `state` để bạn sửa tự do | Khi dùng dạng hàm | hàm |

> **Ký hiệu lạ:** tên bắt đầu bằng `$` (như `$patch`, `$reset`) là các hàm có sẵn của Pinia trên mọi store, để tránh trùng với tên bạn đặt.

**Lớp 3a. Ví dụ tối thiểu**

```ts
const store = useCounterStore()

store.count++ // sửa trực tiếp
store.$patch({ count: 10 }) // sửa bằng $patch
```

**Lớp 3b. Ví dụ thực tế** (domain Todo)

```ts
const todoStore = useTodoStore()

// Gom nhiều thay đổi liên quan vào một lần, devtools ghi thành MỘT bước
todoStore.$patch((state) => {
  state.todos.push({ id: 1, title: 'Learn Pinia', completed: false })
  state.todos.push({ id: 2, title: 'Write a store', completed: false })
})
```

### 3.2. Đặt lại state với `$reset`

**Lớp 1. Cú pháp tổng quát**

```ts
// Option store: có sẵn
<store>.$reset()

// Setup store: tự viết trong store rồi return
function $reset() {
  <stateName>.value = <initialValue>
}
return { <stateName>, $reset }
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<store>.$reset()` | Đưa state về giá trị ban đầu | Tuỳ chọn | hàm |
| `function $reset()` | Với setup store, Pinia không biết giá trị ban đầu là gì nên bạn tự viết | Có (với setup store) | hàm |
| `<initialValue>` | Giá trị ban đầu bạn muốn quay lại | Có | theo state |

**Lớp 3a. Ví dụ tối thiểu**

```ts
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  function $reset() {
    count.value = 0
  }
  return { count, $reset }
})
```

**Lớp 3b. Ví dụ thực tế** (nút "Xoá hết" trong danh sách Todo)

```ts
// trong useTodoStore
function $reset() {
  todos.value = []
}
return { todos, $reset }

// trong component
// <button @click="todoStore.$reset()">Xoá hết</button>
```

### 3.3. Getters trong setup store

**Lớp 1. Cú pháp tổng quát**

```ts
// Getter thường
const <getterName> = computed(() => <expression>)

// Getter có tham số: trả về một hàm
const <getterName> = computed(() => (<paramName>: <ParamType>) => <expression>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `computed` | Hàm của Vue, tạo giá trị tự tính lại khi state đổi | Có | hàm |
| `<getterName>` | Tên getter, phải có trong `return` của store | Có | tên hằng |
| `() => <expression>` | Hàm tính. Chỉ **đọc** state, không sửa state | Có | arrow function |
| `(<paramName>: <ParamType>) => ...` | Hàm bên trong để nhận tham số khi gọi | Chỉ khi cần tham số | hàm |

Lưu ý: getter trả về hàm thì **không còn được cache** (mỗi lần gọi là chạy lại). Đó là đánh đổi bình thường, không phải lỗi.

**Đọc từ trái sang phải**

```
const getTodoById = computed(() => (id: number) => todos.value.find((t) => t.id === id))
│     │             │        │     │   │          │
│     │             │        │     │   │          └─ tìm Todo có id khớp, có thể ra undefined
│     │             │        │     │   └─ tham số nhận lúc gọi: getTodoById(2)
│     │             │        │     └─ hàm trả về (cái bạn gọi ở component)
│     │             │        └─ hàm tính của computed, chạy lại khi todos đổi
│     │             └─ tạo giá trị tự tính
│     └─ tên getter
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
const count = ref(0)
const doubleCount = computed(() => count.value * 2)
```

**Lớp 3b. Ví dụ thực tế** (domain Todo)

```ts
const todos = ref<Todo[]>([])

const remainingCount = computed(() => todos.value.filter((t) => !t.completed).length)
const completedTodos = computed(() => todos.value.filter((t) => t.completed))
const getTodoById = computed(() => (id: number) => todos.value.find((t) => t.id === id))

return { todos, remainingCount, completedTodos, getTodoById }
```

```vue
<template>
  <!-- getter thường: dùng như thuộc tính -->
  <p>Còn {{ todoStore.remainingCount }} việc</p>
  <!-- getter có tham số: gọi như hàm -->
  <p>Việc số 2: {{ todoStore.getTodoById(2)?.title ?? 'Không tìm thấy' }}</p>
</template>
```

> **Ký hiệu lạ:** `?.` (optional chaining) nghĩa là "nếu bên trái là `undefined` thì dừng, không báo lỗi". `??` trả về giá trị bên phải khi bên trái là `undefined` hoặc `null`.

### 3.4. Actions

**Lớp 1. Cú pháp tổng quát**

```ts
function <actionName>(<paramName>: <ParamType>): <ReturnType> {
  <statements>
}

async function <asyncActionName>(<paramName>: <ParamType>): Promise<<ReturnType>> {
  <statements>
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<actionName>` | Tên hàm, nên là động từ: `addTodo`, `removeTodo` | Có | tên hàm |
| `<paramName>: <ParamType>` | Tham số bạn tự định nghĩa, Pinia không giới hạn | Tuỳ chọn | kiểu TS |
| `: <ReturnType>` | Kiểu trả về. Bạn được tự do trả về bất kỳ giá trị nào | Nên có | kiểu TS |
| `async` / `await` | Dùng khi action phải chờ (gọi API). Bài 24 sẽ dùng thật | Khi cần chờ | từ khoá |

**Lớp 3a. Ví dụ tối thiểu**

```ts
function increment() {
  count.value++
}
```

**Lớp 3b. Ví dụ thực tế** (có kiểm tra đầu vào, trả về kết quả)

```ts
// Trả về true nếu thêm thành công, false nếu tiêu đề rỗng
function addTodo(title: string): boolean {
  const cleanTitle = title.trim()
  if (cleanTitle === '') return false

  todos.value.push({ id: Date.now(), title: cleanTitle, completed: false })
  return true
}
```

### 3.5. Dùng store khác bên trong action

**Lớp 1. Cú pháp tổng quát**

```ts
function <actionName>() {
  const <otherStore> = <useOtherStore>()
  // dùng <otherStore>.<propertyName> ở đây
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<useOtherStore>()` | Gọi store thứ hai ngay **bên trong** action | Có | lời gọi hàm |
| `<otherStore>` | Biến giữ store thứ hai | Có | store |

Gọi bên trong hàm (không phải ở đầu file) để chắc chắn lúc đó Pinia đã sẵn sàng, như lỗi số 2 ở bài 19.

**Lớp 3a. Ví dụ tối thiểu**

```ts
function logCount() {
  const counter = useCounterStore()
  console.log(counter.count)
}
```

**Lớp 3b. Ví dụ thực tế** (chỉ thêm Todo khi đã đăng nhập)

```ts
import { useUserStore } from '@/stores/user'

function addTodoForUser(title: string): boolean {
  const userStore = useUserStore()
  if (userStore.currentUser === null) return false // chưa đăng nhập

  todos.value.push({ id: Date.now(), title, completed: false })
  return true
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Thêm state mà không khai báo trước

```ts
// ❌ Sai: secondCount chưa được khai báo trong store
store.secondCount = 2

// ✅ Đúng: khai báo state trong store rồi return
const secondCount = ref(0)
return { count, secondCount }
```

**Vì sao:** Vue chỉ theo dõi những state được khai báo từ đầu. Tài liệu nói rõ không thể thêm state mới sau khi store đã tạo.

### Lỗi 2. Truyền tham số vào getter thường

```ts
// ❌ Sai: computed không nhận tham số
const getTodoById = computed((id: number) => todos.value.find((t) => t.id === id))

// ✅ Đúng: trả về một hàm nhận tham số
const getTodoById = computed(() => (id: number) => todos.value.find((t) => t.id === id))
```

**Vì sao:** getter là computed, chạy không kèm tham số. Muốn nhận tham số thì trả về hàm để component gọi sau.

### Lỗi 3. Quên `.value` khi sửa `ref` trong setup store

```ts
// ❌ Sai: count là ref, không phải số
function increment() {
  count++
}

// ✅ Đúng
function increment() {
  count.value++
}
```

**Vì sao:** bên trong file store, `count` vẫn là `ref` nên phải `.value`. Ở component, `store.count` thì **không** cần `.value` vì store đã tự mở ref ra.

### Lỗi 4. Gọi `$reset()` trên setup store mà chưa tự viết

```ts
// ❌ Sai: setup store không có sẵn $reset
const store = useCounterStore()
store.$reset()

// ✅ Đúng: tự viết $reset trong store và return nó
function $reset() {
  count.value = 0
}
return { count, $reset }
```

**Vì sao:** option store biết state ban đầu nên reset được. Setup store thì không, nên bạn phải chỉ ra "ban đầu" là gì.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- State là dữ liệu gốc, getters là giá trị tính ra (chỉ đọc), actions là nơi đặt logic và được phép bất đồng bộ.
- Sửa state bằng gán trực tiếp hoặc `$patch` (bản hàm hợp với mảng). Đặt logic chung vào action cho gọn.
- Setup store không có `$reset` sẵn, hãy tự viết và `return` nó.
- Getter có tham số phải trả về một hàm, và khi đó kết quả không được cache.
- Action tự do về tham số và giá trị trả về; có thể gọi store khác bằng cách gọi `useOtherStore()` bên trong action.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Pinia. Bạn nên mở các trang dưới đây để đối chiếu:

- [Pinia: State](https://pinia.vuejs.org/core-concepts/state.html): đối chiếu mục 3.1 (`$patch` dạng object và dạng hàm), mục 3.2 (`$reset` và cách tự viết cho setup store) và lỗi số 1. Trang gốc còn có `$subscribe`, tuỳ chọn `flush`/`detached`, `mapState` cho Options API, những phần ít dùng nên bài này không dạy.
- [Pinia: Getters](https://pinia.vuejs.org/core-concepts/getters.html): đối chiếu mục 3.3 (getter trả về hàm để nhận tham số, và lưu ý không được cache) và mục "Accessing other stores getters".
- [Pinia: Actions](https://pinia.vuejs.org/core-concepts/actions.html): đối chiếu mục 3.4 và 3.5 (actions có thể async, dùng store khác trong action). Trang gốc còn có `$onAction` để theo dõi action, bài này không dạy.

Các ví dụ trong tài liệu gốc viết chủ yếu bằng option store; phần chuyển sang setup store (`computed`, `ref`, `function`) là cách bài này diễn đạt theo quy ước đã nói ở bài 20.

Bài tiếp theo: **22. Pinia với TypeScript**.
