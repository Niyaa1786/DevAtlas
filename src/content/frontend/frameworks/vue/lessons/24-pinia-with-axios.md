---
title: "Pinia với Axios: gọi API trong action, quản lý loading và lỗi"
navTitle: "Pinia with Axios"
level: core
course: vue
part: "Part C: Pinia"
order: 24
goals:
  - "Hiểu vì sao việc gọi API nên nằm trong action của store và gọi qua một file service riêng."
  - "Tự viết được action `async` có đủ ba trạng thái: đang tải (`isLoading`), lỗi (`errorMessage`) và dữ liệu rỗng."
  - "Biết bắt lỗi với `try/catch/finally`, phân biệt lỗi Axios với lỗi khác, và hiển thị đúng ba trạng thái trong component."
docs:
  - label: "Pinia: Actions"
    url: "https://pinia.vuejs.org/core-concepts/actions.html"
  - label: "Pinia: Using a store outside of a component"
    url: "https://pinia.vuejs.org/core-concepts/outside-component-usage.html"
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
quiz:
  - question: "Vì sao nên đặt `isLoading = false` trong khối `finally` thay vì chỉ trong `try`?"
    options: ["Vì finally chạy nhanh hơn", "Vì finally luôn chạy dù request thành công hay lỗi, nên không bao giờ bị kẹt ở trạng thái đang tải", "Vì try không cho gán state", "Vì Pinia yêu cầu như vậy"]
    answer: 1
    explanation: "Nếu request lỗi, code trong try bị bỏ dở và nhảy sang catch. Đặt isLoading = false ở finally đảm bảo spinner luôn tắt, dù thành công hay thất bại."
  - question: "Điểm khác biệt nào cho phép action gọi API, còn getter thì không?"
    options: ["Action nhanh hơn getter", "Action có thể bất đồng bộ (async/await), getter thì không", "Getter không đọc được state", "Action không được dùng try/catch"]
    answer: 1
    explanation: "Tài liệu Pinia nêu rõ: khác với getters, actions có thể bất đồng bộ nên có thể await gọi API hoặc gọi action khác."
  - question: "Cách tách code nào hợp lý nhất cho việc gọi API trong dự án có Pinia?"
    options: ["Component gọi axios trực tiếp rồi tự lưu vào store", "File service chứa hàm gọi axios, action trong store gọi service rồi lưu kết quả vào state, component chỉ gọi action", "Viết hết axios trong getter", "Viết axios ở file main.ts"]
    answer: 1
    explanation: "Service lo việc nói chuyện với server, store lo giữ dữ liệu và trạng thái, component lo hiển thị. Mỗi lớp một việc, dễ đọc và dễ sửa."
---

## 1. Mục tiêu bài học

- **Hiểu** vì sao việc gọi API nên nằm trong action của store và gọi qua một file service riêng.
- **Tự viết được** action `async` có đủ ba trạng thái: đang tải (`isLoading`), lỗi (`errorMessage`) và dữ liệu rỗng.
- **Biết** bắt lỗi với `try/catch/finally`, phân biệt lỗi Axios với lỗi khác, và hiển thị đúng ba trạng thái trong component.

## 2. Giải thích

### Vì sao gọi API trong action?

Dữ liệu từ API (danh sách Todo, thông tin user) thường được **nhiều component dùng chung**. Nếu mỗi component tự gọi API, bạn sẽ gọi trùng nhiều lần, và mỗi nơi giữ một bản dữ liệu riêng dễ lệch nhau. Đặt việc gọi API vào **action** của store thì chỉ có một nơi gọi, kết quả lưu vào **state**, mọi component cùng đọc từ đó.

Điều này khớp với đặc điểm đã học ở bài 21: action có thể **bất đồng bộ**, nên `await` gọi API ngay trong action được. Thư viện gọi API là gì không quan trọng, miễn là trả về `Promise`. Bài này dùng Axios.

Hãy tưởng tượng việc **nhờ người đi chợ hộ**. Bạn đưa danh sách (tham số của action). Người đó ra chợ (gọi API), mất một lúc, nên bảng ở cửa ghi "Đang đi chợ" (`isLoading`). Về tới nơi thì xếp đồ vào **tủ lạnh chung** (state), cả nhà ai cũng mở được. Nếu chợ đóng cửa thì người đó dán tờ giấy "Chợ nghỉ hôm nay" (`errorMessage`) thay vì để cả nhà đứng chờ vô tận.

### Ba trạng thái luôn phải xử lý

Mọi màn hình có gọi API đều có ba tình huống ngoài "có dữ liệu":

| Trạng thái | State đi kèm | Người dùng thấy gì |
| --- | --- | --- |
| Đang tải | `isLoading = true` | "Đang tải..." |
| Lỗi | `errorMessage` có nội dung | Thông báo lỗi và nút "Thử lại" |
| Rỗng | mảng dữ liệu dài 0 | "Chưa có việc nào." |

### Tách lớp: service, store, component

| Lớp | File | Việc |
| --- | --- | --- |
| Service | `src/api/todoApi.ts` | Gọi Axios, trả dữ liệu. Không biết gì về Vue |
| Store | `src/stores/todo.ts` | Giữ state, gọi service, quản lý loading và lỗi |
| Component | `TodoList.vue` | Gọi action, hiển thị ba trạng thái |

### Cài đặt

```bash
npm install axios
```

Bài này dùng API demo JSONPlaceholder (`https://jsonplaceholder.typicode.com`). Axios được học kỹ ở course riêng, ở đây bạn chỉ cần `axios.get<Kiểu>(url)` và `response.data`.

## 3. Cú pháp

### 3.1. Service: gọi API ở một file riêng

**Lớp 1. Cú pháp tổng quát**

```ts
import axios from 'axios'

export async function <fetchFunctionName>(): Promise<<DataType>> {
  const response = await axios.get<<DataType>>('<urlOrPath>')
  return response.data
}
```

> `<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `Todo[]`. Khi viết thật bạn có `axios.get<Todo[]>(...)`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<fetchFunctionName>` | Tên hàm, nên là động từ: `getTodos`, `createTodo` | Có | tên hàm |
| `async` / `Promise<...>` | Hàm bất đồng bộ, trả về Promise chứa dữ liệu | Có | từ khoá + kiểu |
| `axios.get<<DataType>>` | Gửi GET, báo TS biết `data` có kiểu gì | Có | hàm generic |
| `'<urlOrPath>'` | Địa chỉ API | Có | `string` |
| `response.data` | Dữ liệu server trả về, đã parse JSON | Có | `<DataType>` |

**Đọc từ trái sang phải**

```
const response = await axios.get<Todo[]>(`${BASE_URL}/todos`, { params: { _limit: 10 } })
│     │          │     │     │   │       │                      └─ tuỳ chọn: params thành ?_limit=10 trên URL
│     │          │     │     │   │       └─ đường dẫn: ghép BASE_URL với /todos
│     │          │     │     │   └─ kiểu TS kỳ vọng ở response.data: mảng Todo
│     │          │     │     └─ phương thức HTTP: GET
│     │          │     └─ thư viện Axios
│     │          └─ chờ server trả lời rồi mới chạy tiếp
│     └─ tên biến chứa cả gói response
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import axios from 'axios'

export async function getTodos() {
  const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=5')
  return response.data
}
```

**Lớp 3b. Ví dụ thực tế** (có kiểu, đặt trong `src/api/todoApi.ts`)

```ts
import axios from 'axios'
import type { Todo } from '@/types/todo'

const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function getTodos(limit: number): Promise<Todo[]> {
  const response = await axios.get<Todo[]>(`${BASE_URL}/todos`, {
    params: { _limit: limit },
    timeout: 10000, // quá 10 giây thì báo lỗi
  })
  return response.data
}
```

### 3.2. Action async: tải dữ liệu với `isLoading` và `errorMessage`

**Lớp 1. Cú pháp tổng quát**

```ts
const <dataName> = ref<<DataType>>(<initialValue>)
const <loadingName> = ref(false)
const <errorName> = ref<string | null>(null)

async function <actionName>(): Promise<void> {
  <loadingName>.value = true
  <errorName>.value = null
  try {
    <dataName>.value = await <serviceFunction>()
  } catch (error: unknown) {
    <errorName>.value = <messageExpression>
  } finally {
    <loadingName>.value = false
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<dataName>` | State giữ dữ liệu tải về | Có | `Ref<<DataType>>` |
| `<loadingName>` | State cho biết đang tải hay không | Nên có | `Ref<boolean>` |
| `<errorName>` | State giữ thông báo lỗi, `null` nghĩa là không lỗi | Nên có | `Ref<string \| null>` |
| `try { ... }` | Đoạn code có thể lỗi (gọi API) | Có | khối lệnh |
| `catch (error: unknown)` | Chạy khi `try` lỗi. `unknown` buộc bạn kiểm tra kiểu trước khi dùng | Có | khối lệnh |
| `finally { ... }` | **Luôn** chạy sau cùng, dù thành công hay lỗi | Nên có | khối lệnh |
| `<messageExpression>` | Chuỗi thông báo lỗi thân thiện để lưu vào state | Có | `string` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
async function fetchTodos() {
  isLoading.value = true
  try {
    todos.value = await getTodos(5)
  } finally {
    isLoading.value = false
  }
}
```

**Lớp 3b. Ví dụ thực tế** (store hoàn chỉnh, phân biệt lỗi Axios)

```ts
// stores/todo.ts
import axios from 'axios'
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getTodos } from '@/api/todoApi'
import type { Todo } from '@/types/todo'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([])
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)

  async function fetchTodos(): Promise<void> {
    if (isLoading.value) return // đang tải rồi thì không gọi trùng
    isLoading.value = true
    errorMessage.value = null
    try {
      todos.value = await getTodos(10)
    } catch (error: unknown) {
      errorMessage.value = axios.isAxiosError(error)
        ? `Không tải được danh sách (${error.message})`
        : 'Đã có lỗi không xác định'
    } finally {
      isLoading.value = false
    }
  }

  return { todos, isLoading, errorMessage, fetchTodos }
})
```

> **Ký hiệu lạ:** `a ? b : c` là *toán tử ba ngôi*: nếu `a` đúng thì lấy `b`, sai thì lấy `c`. `axios.isAxiosError(error)` kiểm tra lỗi có phải lỗi do Axios tạo ra không và giúp TypeScript hiểu `error.message` an toàn.

### 3.3. Component: gọi action và hiển thị ba trạng thái

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const <storeVariable> = <useStoreName>()
const { <dataName>, <loadingName>, <errorName> } = storeToRefs(<storeVariable>)
const { <actionName> } = <storeVariable>

onMounted(<actionName>)
</script>

<template>
  <p v-if="<loadingName>">...</p>
  <p v-else-if="<errorName>">...</p>
  <p v-else-if="<dataName>.length === 0">...</p>
  <ul v-else>...</ul>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `storeToRefs(...)` | Lấy state ra mà vẫn reactive (bài 23) | Có | hàm |
| `{ <actionName> } = store` | Lấy action, destructure thường | Có | hàm |
| `onMounted(<actionName>)` | Gọi action khi component hiện lên (bài 9) | Có | lifecycle hook |
| `v-if / v-else-if / v-else` | Chọn đúng một trạng thái để hiển thị, thứ tự: tải → lỗi → rỗng → có dữ liệu | Có | directive |

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { onMounted } from 'vue'
import { useTodoStore } from '@/stores/todo'

const store = useTodoStore()
onMounted(() => store.fetchTodos())
</script>

<template>
  <p v-if="store.isLoading">Đang tải...</p>
  <ul v-else>
    <li v-for="todo in store.todos" :key="todo.id">{{ todo.title }}</li>
  </ul>
</template>
```

**Lớp 3b. Ví dụ thực tế** (đủ loading, lỗi + thử lại, rỗng)

```vue
<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
const { todos, isLoading, errorMessage } = storeToRefs(todoStore)
const { fetchTodos } = todoStore

onMounted(fetchTodos)
</script>

<template>
  <p v-if="isLoading">Đang tải danh sách...</p>
  <div v-else-if="errorMessage">
    <p>{{ errorMessage }}</p>
    <button @click="fetchTodos">Thử lại</button>
  </div>
  <p v-else-if="todos.length === 0">Chưa có việc nào.</p>
  <ul v-else>
    <li v-for="todo in todos" :key="todo.id">{{ todo.title }}</li>
  </ul>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Không bắt lỗi, spinner quay mãi

```ts
// ❌ Sai: API lỗi thì dòng isLoading = false không bao giờ chạy
async function fetchTodos() {
  isLoading.value = true
  todos.value = await getTodos(10)
  isLoading.value = false
}

// ✅ Đúng: finally luôn chạy
async function fetchTodos() {
  isLoading.value = true
  try {
    todos.value = await getTodos(10)
  } finally {
    isLoading.value = false
  }
}
```

**Vì sao:** khi `await` bị lỗi, hàm dừng ngay tại đó. Chỉ khối `finally` mới được đảm bảo chạy tiếp.

### Lỗi 2. Quên `await`

```ts
// ❌ Sai: todos.value nhận một Promise, không phải mảng Todo
todos.value = getTodos(10)

// ✅ Đúng
todos.value = await getTodos(10)
```

**Vì sao:** gọi API mất thời gian. Không `await` thì bạn lưu "lời hứa có kết quả" chứ không phải kết quả.

### Lỗi 3. Không xoá lỗi cũ khi gọi lại

```ts
// ❌ Sai: bấm "Thử lại" thành công nhưng thông báo lỗi cũ vẫn còn
async function fetchTodos() {
  isLoading.value = true
  // quên reset errorMessage
}

// ✅ Đúng: bắt đầu mỗi lần gọi bằng việc xoá lỗi cũ
async function fetchTodos() {
  isLoading.value = true
  errorMessage.value = null
}
```

**Vì sao:** `errorMessage` là state sống lâu theo store. Không đặt lại thì giao diện hiện lỗi của lần trước.

### Lỗi 4. Gọi axios thẳng trong component

```vue
<!-- ❌ Sai: component tự gọi API rồi tự giữ dữ liệu, trùng lặp ở mỗi nơi dùng -->
<script setup lang="ts">
const todos = ref<Todo[]>([])
onMounted(async () => {
  todos.value = (await axios.get<Todo[]>('/todos')).data
})
</script>

<!-- ✅ Đúng: component chỉ gọi action, dữ liệu nằm trong store -->
<script setup lang="ts">
const { todos } = storeToRefs(useTodoStore())
onMounted(() => useTodoStore().fetchTodos())
</script>
```

**Vì sao:** component nên chỉ lo hiển thị. Gọi API và giữ dữ liệu là việc của service và store, để nhiều component dùng chung một nguồn.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Gọi API trong **action** của store (action được phép `async`), lưu kết quả vào state để nhiều component dùng chung.
- Tách lớp: service gọi Axios, store giữ state và logic, component chỉ hiển thị.
- Luôn xử lý ba trạng thái: `isLoading`, `errorMessage`, dữ liệu rỗng.
- Dùng `try/catch/finally`: bắt lỗi ở `catch`, tắt `isLoading` ở `finally`, xoá lỗi cũ trước mỗi lần gọi.
- Với `catch (error: unknown)`, kiểm tra bằng `axios.isAxiosError(error)` trước khi đọc thuộc tính của lỗi.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Pinia. Bạn nên mở các trang dưới đây để đối chiếu:

- [Pinia: Actions](https://pinia.vuejs.org/core-concepts/actions.html): đối chiếu mục 2 và 3.2 (action có thể async, `await` gọi API, thư viện dùng tuỳ ý miễn trả về `Promise`, action trả về giá trị tuỳ ý). Trang gốc dùng thư viện Mande trong ví dụ; bài này đổi sang Axios.
- [Pinia: Using a store outside of a component](https://pinia.vuejs.org/core-concepts/outside-component-usage.html): đối chiếu lưu ý ở bài 19 và 21 về việc chỉ gọi `useXxxStore()` khi Pinia đã được cài. Nếu sau này bạn gọi API ngoài component (ví dụ trong interceptor của Axios), hãy gọi store bên trong hàm, không gọi ở đầu file.
- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu cách Axios báo lỗi cho mã ngoài 2xx và lỗi mạng ở mục 3.2.

Việc dùng `axios.isAxiosError()` ở mục 3.2 được viết theo hiểu biết sẵn có, **cần kiểm tra lại** với tài liệu Axios. Cấu hình `params` và `timeout` ở mục 3.1 cũng nên đối chiếu thêm ở course Axios.

Bài tiếp theo: **25. Custom directives** (bắt đầu Part D: Nâng cao).
