---
title: "Composables: Tái sử dụng logic có state (use...)"
navTitle: "Composables"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 10
goals:
  - "Hiểu Composable là gì và phân biệt được với hàm tiện ích (utility function) thuần tuý."
  - "Biết viết một composable chuẩn với tiền tố use..., trả về object chứa ref để destructure không mất reactivity."
  - "Biết cách dùng composable bên trong <script setup lang=\"ts\"> và nắm quy tắc gọi đồng bộ."
docs:
  - label: "Vue.js: Composables"
    url: "https://vuejs.org/guide/reusability/composables.html"
quiz:
  - question: "Vì sao một composable nên trả về một plain object chứa các ref (ví dụ return { data, isLoading }) thay vì bọc trong reactive()?"
    options: ["Để file nhẹ hơn khi build", "Để component gọi có thể viết const { data, isLoading } = useFetch(...) mà vẫn giữ nguyên reactivity", "Vì reactive() không trả về từ hàm được", "Để tự động lưu vào localStorage"]
    answer: 1
    explanation: "Destructuring từ một plain object chứa các ref sẽ giữ nguyên từng ref phản ứng, còn destructure từ reactive() sẽ làm mất reactivity."
  - question: "Quy ước đặt tên bắt buộc theo tài liệu chính chủ Vue cho mọi composable là gì?"
    options: ["Bắt đầu bằng chữ get (ví dụ getUsers)", "Bắt đầu bằng chữ use (ví dụ useUsers, useAsync)", "Kết thúc bằng chữ Service", "Viết hoa toàn bộ tên hàm"]
    answer: 1
    explanation: "Vue quy ước đặt tên composable bắt đầu bằng `use` theo dạng camelCase (useMouse, useFetch, useToggle) để phân biệt rõ hàm có sử dụng Composition API."
  - question: "Sự khác nhau giữa utility function (ví dụ formatDate) và composable (ví dụ useFetch) là gì?"
    options: ["Utility function chỉ dùng cho CSS", "Composable quản lý state phản ứng (ref/computed/onMounted) theo vòng đời component, còn utility chỉ tính toán không giữ state", "Utility function không viết được bằng TypeScript", "Không có sự khác biệt nào"]
    answer: 1
    explanation: "Hàm tiện ích thuần nhận đầu vào và trả kết quả ngay (stateless). Composable đóng gói cả state phản ứng và lifecycle hook để dùng lại giữa nhiều component."
---

## 1. Mục tiêu bài học

- **Hiểu** *composable* là gì và khi nào nên tách logic ra khỏi component thành composable.
- **Biết** viết một composable đặt tên `use...` trả về object chứa các `ref` (kèm generic TypeScript `<T>`).
- **Biết** dùng composable trong `<script setup>` mà không làm mất reactivity hoặc vi phạm quy tắc lifecycle.

## 2. Giải thích

### Composable là gì?

Khi xây dựng ứng dụng thật, bạn sẽ thấy nhiều component lặp đi lặp lại cùng một đoạn logic có state: component `UserList` cần `data`, `isLoading`, `errorMessage` và gọi API trong `onMounted`; component `PostList` cũng cần y hệt 3 biến đó và cách xử lý lỗi đó; nhiều modal lại cùng có state `isOpen` kèm hàm `open` / `close` / `toggle`. **Composable** là một hàm bình thường (tên bắt đầu bằng `use...`) dùng Composition API (`ref`, `computed`, `watch`, `onMounted`, `onUnmounted`) để đóng gói đoạn logic đó cho nhiều component dùng lại.

Hãy tưởng tượng một **ổ cắm điện đa năng tháo lắp được**. Hàm tiện ích thuần (*utility function* như `formatCurrency`) giống như chiếc kéo: cắt xong là hết việc, không giữ trạng thái gì. **Composable** giống như **cụm ổ cắm có công tắc và cầu chì riêng**: mỗi phòng (mỗi component) cắm vào sẽ có một cụm công tắc độc lập, tự bật tắt đèn (`isLoading`), tự ngắt cầu chì khi dọn phòng (`onUnmounted`) mà các phòng không đụng nhau.

### Vì sao không dùng Mixins hay copy-paste?

Ở Vue 2 trước đây người ta hay dùng *Mixins*, nhưng mixins dễ gây trùng tên biến và khó lần xem biến đó từ đâu tới. Trong Vue 3, khi bạn viết `const { users, isLoading } = useUsers()`, bạn thấy rõ ngay mọi biến đến từ hàm nào, TypeScript tự gợi ý kiểu chính xác và mỗi component gọi `useUsers()` đều có bản sao state độc lập.

### So sánh nhanh: Utility Function vs Composable

| Tiêu chí | Utility Function (`formatDate`) | Composable (`useToggle`, `useFetch`) |
| --- | --- | --- |
| Có giữ state (`ref`/`computed`)? | Không (*stateless*) | **Có** (*stateful*) |
| Có dùng `onMounted` / `onUnmounted`? | Không | **Có** |
| Quy ước đặt tên | Tên động từ (`format...`, `parse...`) | Bắt đầu bằng **`use`** (`use...`) |
| Gọi ở đâu? | Bất kỳ file JS/TS nào | Ở cấp cao nhất của `<script setup>` (hoặc trong composable khác) |

## 3. Cú pháp

### 3.1. Tạo Composable trả về plain object chứa `ref`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/composables/use<FeatureName>.ts
import { ref } from 'vue'

export function use<FeatureName>(<initialParam>: <ParamType>) {
  const <stateVar> = ref<<StateType>>(<initialParam>)

  function <actionName>() {
    // cập nhật <stateVar>.value
  }

  return { <stateVar>, <actionName> }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `use<FeatureName>` | Tên hàm bắt buộc bắt đầu bằng `use` theo quy ước Vue | Có | hàm |
| `<stateVar>` | State phản ứng nội bộ của composable (`ref`, `computed`) | Có | `Ref<T>` |
| `<actionName>` | Các hàm thao tác lên state để component bên ngoài gọi | Tuỳ chọn | hàm |
| `return { <stateVar>, ... }` | Trả về **plain object** chứa các `ref` để destructure không mất reactivity | Có | object thường |

**Đọc từ trái sang phải**

```
const { data: users, isLoading, error } = useFetch<User[]>('/users')
│       │            │          │         │        │       └─ đường dẫn API truyền vào composable
│       │            │          │         │        └─ generic báo kiểu dữ liệu cho data
│       │            │          │         └─ hàm composable (trả về object chứa các ref)
│       │            │          └─ ref chứa thông báo lỗi
│       │            └─ ref boolean trạng thái đang tải
│       └─ đổi tên biến `data` thành `users` (vẫn là Ref<User[] | null>)
└─ destructure trực tiếp ở <script setup>
```

**Lớp 3a. Ví dụ tối thiểu** (`useToggle.ts` dùng lại cho Modal, Drawer, Dropdown)

```ts
// src/composables/useToggle.ts
import { ref } from 'vue'

export function useToggle(initialValue = false) {
  const isOpen = ref(initialValue)
  const toggle = () => { isOpen.value = !isOpen.value }
  const open = () => { isOpen.value = true }
  const close = () => { isOpen.value = false }
  return { isOpen, toggle, open, close }
}
```

**Lớp 3b. Ví dụ thực tế** (`useFetch.ts` hỗ trợ generic `<T>`, quản lý loading/error/data)

```ts
// src/composables/useFetch.ts
import { onMounted, ref } from 'vue'

export function useFetch<T>(url: string) {
  const data = ref<T | null>(null)
  const isLoading = ref(false)
  const errorMessage = ref('')

  async function execute() {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      data.value = (await res.json()) as T
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Request failed'
    } finally {
      isLoading.value = false
    }
  }

  onMounted(execute)
  return { data, isLoading, errorMessage, refetch: execute }
}
```

### 3.2. Sử dụng Composable trong Component

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
import { use<FeatureName> } from '@/composables/use<FeatureName>'

const { <stateVar>, <actionName> } = use<FeatureName>(<arg>)
</script>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `import { use... }` | Nạp composable từ thư mục `src/composables/` | Có | ES import |
| `const { ... } = use...()` | Gọi **đồng bộ ở top-level** `<script setup>` và destructure kết quả | Có | plain object |

**Lớp 3. Ví dụ cụ thể** (dùng `useFetch<User[]>` trong `UsersView.vue`)

```vue
<script setup lang="ts">
import { useFetch } from '@/composables/useFetch'

interface User { id: number; name: string }

const { data: users, isLoading, errorMessage, refetch } = useFetch<User[]>(
  'https://jsonplaceholder.typicode.com/users',
)
</script>

<template>
  <button @click="refetch">Reload</button>
  <p v-if="isLoading">Loading users...</p>
  <p v-else-if="errorMessage">{{ errorMessage }}</p>
  <ul v-else-if="users">
    <li v-for="user in users" :key="user.id">{{ user.name }}</li>
  </ul>
</template>
```

> Ghi chú: Khi muốn truyền một `ref` hoặc getter thay đổi theo thời gian vào composable (ví dụ URL thay đổi theo `userId`), tài liệu Vue cung cấp `toValue()` và `watchEffect` — xem thêm ở mục Reactive Arguments trong tài liệu chính chủ `Composables`.

## 4. Lỗi thường gặp

### Lỗi 1. Bọc giá trị trả về của composable bằng `reactive()`

```ts
// ❌ Sai: component gọi `const { count } = useCounter()` sẽ mất reactivity
export function useCounter() {
  const state = reactive({ count: 0 })
  return state
}

// ✅ Đúng: trả về plain object chứa ref
export function useCounter() {
  const count = ref(0)
  return { count }
}
```

**Vì sao:** Destructuring các thuộc tính nguyên thuỷ từ `reactive()` làm đứt liên kết theo dõi thay đổi của Vue, còn plain object chứa `ref` thì giữ nguyên.

### Lỗi 2. Đặt composable ở cấp module ngoài hàm dẫn tới dùng chung state

```ts
// ❌ Sai: khai báo ref NGOÀI hàm → mọi component dùng chung 1 biến, dễ rò dữ liệu giữa các màn hình
const isOpen = ref(false)
export function useModal() {
  return { isOpen }
}

// ✅ Đúng: tạo ref BÊN TRONG hàm để mỗi component có state riêng
export function useModal() {
  const isOpen = ref(false)
  return { isOpen }
}
```

**Vì sao:** Code bên ngoài hàm chỉ chạy 1 lần khi import file; đặt `ref()` bên trong hàm đảm bảo mỗi lần gọi tạo một bản sao sạch.

### Lỗi 3. Gọi composable có lifecycle hook bên trong `if` hoặc sau `await`

```ts
// ❌ Sai: onMounted bên trong useFetch sẽ không gắn được vào component nếu gọi sau await
async function load() {
  await someAsyncTask()
  const { data } = useFetch('/users') // Sai ngữ cảnh!
}

// ✅ Đúng: luôn gọi composable đồng bộ ở top-level của <script setup>
const { data } = useFetch('/users')
```

**Vì sao:** Composable có dùng `onMounted` / `onUnmounted` phải chạy đồng bộ lúc `<script setup>` khởi tạo giống như gọi trực tiếp các hook đó.

### Lỗi 4. Đặt tên hàm không theo quy ước `use...`

```ts
// ❌ Khó nhận biết: không biết hàm này có dùng ref/onMounted bên trong hay không
export function fetchUsersLogic() { /* ... */ }

// ✅ Chuẩn Vue: luôn bắt đầu bằng `use`
export function useUsers() { /* ... */ }
```

**Vì sao:** Tiền tố `use` là tín hiệu rõ ràng cho cả đồng đội lẫn công cụ kiểm tra biết hàm này tuân theo quy tắc của Composition API.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Composable** là hàm đặt tên `use...` đóng gói stateful logic (`ref`, `computed`, `watch`, `onMounted`, `onUnmounted`) để tái sử dụng giữa các component.
- Khác với utility function thuần, composable giữ state phản ứng và gắn vào vòng đời component.
- Luôn tạo `ref` **bên trong** hàm composable và trả về **plain object** chứa các `ref` để component destructure an toàn.
- Luôn gọi composable **đồng bộ ở top-level** của `<script setup>`.
- Dùng generic `<T>` khi viết composable dùng lại cho nhiều kiểu dữ liệu API (`useFetch<User[]>`, `useFetch<Todo[]>`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Composables](https://vuejs.org/guide/reusability/composables.html): đối chiếu định nghĩa composable, quy ước đặt tên `use...`, ví dụ `useFetch`, quy ước trả về object chứa `ref` và nguyên tắc gọi đồng bộ ở mục 2–4.

Bài tiếp theo: **11. Provide / Inject: Truyền dữ liệu xuyên nhiều cấp component**.
