---
title: "Composable useAsync(): Quản lý loading, error, data và abort"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 26
goals:
  - "Hiểu vì sao nên đóng gói 4 trạng thái (loading, error, empty, data) và AbortController vào một composable useAsync()."
  - "Biết viết hàm generic useAsync<T>(fn) tương thích mượt với mọi service Axios + Zod."
  - "Biết dùng useAsync() trong component Vue để UI luôn gọn sạch và tự dọn request khi rời trang."
docs:
  - label: "Vue.js: Composables"
    url: "https://vuejs.org/guide/reusability/composables.html"
  - label: "Axios: Cancellation"
    url: "https://axios-http.com/docs/cancellation"
quiz:
  - question: "4 trạng thái giao diện bắt buộc phải xử lý khi gọi API trong UI là gì?"
    options: ["start / stop / pause / play", "loading / error / empty / data", "open / close / pending / done", "get / post / patch / delete"]
    answer: 1
    explanation: "Mọi màn hình dữ liệu cần thể hiện rõ khi đang tải, khi lỗi, khi danh sách rỗng và khi có dữ liệu."
  - question: "Vì sao bên trong useAsync() ta cần kiểm tra if (err instanceof AppError && err.code === 'CANCELED') return?"
    options: ["Để tự gọi lại API", "Để không hiển thị lỗi đỏ giả và không ghi đè state khi người dùng huỷ request chủ động", "Để tắt loading ngay cả khi chưa bắt đầu", "Vì TypeScript bắt buộc"]
    answer: 1
    explanation: "Khi AbortController huỷ request cũ, ta chủ động bỏ qua lỗi đó để tránh race condition và thông báo gây hoang mang."
  - question: "Vì sao useAsync() nên gọi controller?.abort() ở cả đầu hàm execute() lẫn trong onUnmounted()?"
    options: ["Chỉ để cho đẹp code", "Đầu execute() huỷ request cũ đang chạy (chống race condition); onUnmounted() dọn sạch khi rời màn hình", "Để tăng tốc độ mạng", "Để tự động lưu cache"]
    answer: 1
    explanation: "Kết hợp cả hai giúp dữ liệu luôn mới nhất và không bao giờ cập nhật state sau khi component đã bị gỡ bỏ."
---

## 1. Mục tiêu bài học

- **Hiểu** cách tách toàn bộ logic lặp lại (`isLoading`, `errorMessage`, `data`, `AbortController`) ra khỏi từng component Vue bằng **`useAsync()`**.
- **Biết** viết **`useAsync<T>(asyncFn)`** chuẩn TypeScript strict, phối hợp hoàn hảo với `AppError` (bài 24) và `userService` (bài 25).
- **Biết** dùng `useAsync()` để vẽ đủ 4 trạng thái UI: **`loading` / `error` / `empty` / `data`**.

## 2. Giải thích

### Vì sao cần `useAsync()`?

Hãy nhìn lại bất kỳ màn hình nào gọi API trong Vue: `UsersView.vue`, `PostsView.vue`, `TodosView.vue`. Màn hình nào cũng phải khai báo lặp đi lặp lại 3 biến `data`, `isLoading`, `errorMessage`, viết khối `try / catch / finally`, kiểm tra lỗi `CANCELED`, tạo `new AbortController()`, rồi lại gọi `onUnmounted(() => controller?.abort())`. Lặp lại đoạn code 25 dòng đó ở 15 component rất dễ sót một bước (như quên reset `errorMessage = ''` hoặc quên `abort` khi unmount).

Hãy tưởng tượng một **chiếc máy pha cà phê tự động có sẵn 1 nút bấm**. Không có `useAsync()`, lần nào muốn uống cà phê (lấy dữ liệu API) bạn cũng phải tự đun nước (`isLoading = true`), canh thời gian (`AbortController`), hứng cặn (`catch AppError`), rồi tắt bếp (`finally`). **`useAsync()`** đóng gói trọn bộ quy trình đó vào một nút **`execute()`** duy nhất: component chỉ cần truyền vào đúng "gói cà phê" (`(signal) => userService.list(signal)`) và vẽ 3 trạng thái `isLoading`, `errorMessage`, `data`.

### Bảng so sánh: Tự quản lý trong component vs `useAsync()`

| Tiêu chí | Tự viết `try/catch/abort` ở mỗi View | Dùng `useAsync()` |
| --- | --- | --- |
| Độ dài script ở component | 25–35 dòng lặp lại | **3–5 dòng** cực sạch |
| Tự huỷ request cũ / khi unmount | Dễ quên | **Tự động 100%** |
| Chuẩn hoá lỗi `AppError` | Phải viết lại ở từng file | **Tích hợp sẵn** qua `normalizeError()` |
| Dùng lại cho `User`, `Post`, `Todo` | Copy-paste | Generic `<T>` tự suy luận kiểu |

## 3. Cú pháp

### 3.1. Định nghĩa composable `src/composables/useAsync.ts`

**Lớp 1. Cú pháp tổng quát**

```ts
import { onUnmounted, ref } from 'vue'
import { normalizeError } from '@/api/errors'

export function useAsync<<ResultType>>(
  asyncFn: (signal: AbortSignal) => Promise<<ResultType>>,
) {
  const data = ref<<ResultType> | null>(null)
  const isLoading = ref(false)
  const errorMessage = ref('')
  // ... execute() + onUnmounted(abort)
  return { data, isLoading, errorMessage, execute, cancel }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<ResultType>` | Kiểu dữ liệu sạch trả về từ service (ví dụ `User[]`) | Có | generic TS |
| `asyncFn(signal)` | Hàm gọi service nhận `AbortSignal` do `useAsync` cấp phát | Có | `(signal: AbortSignal) => Promise<T>` |
| `data` / `isLoading` / `errorMessage` | 3 ref phản ứng để template vẽ đủ 4 trạng thái UI | Có | `Ref<...>` |
| `execute` / `cancel` | Hàm chạy lại (retry/refresh) và hàm huỷ chủ động | Có | hàm |

**Đọc từ trái sang phải**

```
const { data: users, isLoading, errorMessage, execute } = useAsync((signal) => userService.list(signal))
│       │            │          │             │           │        └─ hàm gọi service nhận signal từ useAsync
│       │            │          │             │           └─ composable quản lý vòng đời async + abort
│       │            │          │             └─ gọi lại bất cứ lúc nào (onMounted, nút Thử lại)
│       │            │          └─ thông báo lỗi tiếng Việt từ AppError
│       │            └─ cờ boolean để hiện skeleton/spinner
│       └─ đổi tên data thành users (TS tự suy luận Ref<User[] | null>)
└─ destructure an toàn vì useAsync trả plain object chứa các ref
```

**Lớp 3a. Ví dụ tối thiểu** (`useAsync` cơ bản dùng cho 1 hàm gọi API)

```ts
// src/composables/useAsync.ts
import { onUnmounted, ref } from 'vue'
import { normalizeError } from '@/api/errors'

export function useAsync<T>(asyncFn: (signal: AbortSignal) => Promise<T>) {
  const data = ref<T | null>(null)
  const isLoading = ref(false)
  const errorMessage = ref('')
  let controller: AbortController | null = null
  const cancel = () => { controller?.abort(); controller = null }

  async function execute() {
    cancel()
    const current = (controller = new AbortController())
    isLoading.value = true; errorMessage.value = ''
    try {
      const result = await asyncFn(current.signal)
      if (controller === current) data.value = result
    } catch (err: unknown) {
      const normalized = normalizeError(err)
      if (controller === current && normalized.code !== 'CANCELED') {
        errorMessage.value = normalized.message
      }
    } finally { if (controller === current) isLoading.value = false }
  }
  onUnmounted(cancel)
  return { data, isLoading, errorMessage, execute, cancel }
}
```

### 3.2. Sử dụng `useAsync()` trong `UsersView.vue` (đủ 4 trạng thái UI)

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
import { onMounted } from 'vue'
import { useAsync } from '@/composables/useAsync'
import { <resource>Service } from '@/api/services/<resource>Service'

const { data, isLoading, errorMessage, execute } = useAsync((signal) =>
  <resource>Service.list(signal),
)

onMounted(execute)
</script>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `onMounted(execute)` | Tự tải dữ liệu ngay khi màn hình vừa mở | Tuỳ màn hình | lifecycle hook |
| `v-if="isLoading"` | Hiện trạng thái đang tải | Có | UI state |
| `v-else-if="errorMessage"` | Hiện lỗi kèm nút "Thử lại" gọi `execute` | Có | UI state |
| `v-else-if="!data \|\| data.length === 0"` | Hiện trạng thái danh sách rỗng (`empty`) | Có | UI state |

**Lớp 3b. Ví dụ thực tế** (`src/views/UsersView.vue`)

```vue
<!-- src/views/UsersView.vue -->
<script setup lang="ts">
import { onMounted } from 'vue'
import { useAsync } from '@/composables/useAsync'
import { userService } from '@/api/services/userService'

const { data: users, isLoading, errorMessage, execute } = useAsync((signal) =>
  userService.list(signal),
)

onMounted(execute)
</script>

<template>
  <p v-if="isLoading">Đang tải danh sách người dùng...</p>
  <div v-else-if="errorMessage">
    <p>{{ errorMessage }}</p>
    <button @click="execute">Thử lại</button>
  </div>
  <p v-else-if="!users || users.length === 0">Chưa có người dùng nào.</p>
  <ul v-else>
    <li v-for="user in users" :key="user.id">{{ user.name }} ({{ user.email }})</li>
  </ul>
</template>
```

### 3.3. Biết thêm: Tránh tắt `isLoading` sớm khi request cũ bị huỷ

Nếu bạn bấm `execute()` 2 lần liên tiếp (request #1 bị huỷ và request #2 đang chạy), trong khối `finally` của request #1 có thể chạy sau khi request #2 vừa set `isLoading.value = true`. Mẹo nâng cao: giữ một biến `const current = new AbortController()` cục bộ và chỉ ghi `data` / `errorMessage` / `isLoading` khi **`controller === current`**!

## 4. Lỗi thường gặp

### Lỗi 1. Bọc `return` của `useAsync()` trong `reactive()`

```ts
// ❌ Sai: destructure `const { data, isLoading } = useAsync(...)` sẽ mất reactivity!
return reactive({ data, isLoading, errorMessage, execute })

// ✅ Đúng: luôn trả plain object chứa các ref
return { data, isLoading, errorMessage, execute, cancel }
```

**Vì sao:** Quy tắc composable Vue (bài 10): trả plain object chứa `ref` để component destructure an toàn.

### Lỗi 2. Quên truyền `signal` vào hàm service bên trong callback

```ts
// ❌ Sai: abort() được gọi nhưng request Axios vẫn chạy ngầm tới server!
const { data } = useAsync(() => userService.list())

// ✅ Đúng: chuyển tiếp tham số `signal`
const { data } = useAsync((signal) => userService.list(signal))
```

**Vì sao:** `AbortController` chỉ dừng được request khi `signal` thật sự đi xuống tới `api.request({ signal })`.

### Lỗi 3. Bỏ qua trạng thái `empty` (danh sách rỗng `[]`)

```vue
<!-- ❌ Thiếu trải nghiệm: API trả [] nên màn hình trắng tinh không giải thích -->
<ul v-else>
  <li v-for="user in users" :key="user.id">{{ user.name }}</li>
</ul>

<!-- ✅ Đúng: kiểm tra rõ trường hợp mảng rỗng -->
<p v-else-if="!users || users.length === 0">Chưa có người dùng nào.</p>
```

**Vì sao:** Trạng thái `empty` giúp người dùng biết hệ thống vẫn hoạt động bình thường, chỉ là chưa có dữ liệu.

### Lỗi 4. Gọi `useAsync()` bên trong hàm `@click` thay vì top-level `<script setup>`

```ts
// ❌ Sai: onUnmounted bên trong useAsync sẽ không đăng ký được!
function handleRefresh() {
  const { execute } = useAsync((signal) => userService.list(signal))
  execute()
}

// ✅ Đúng: khai báo useAsync ở top-level, trong handler chỉ gọi execute()
const { execute } = useAsync((signal) => userService.list(signal))
function handleRefresh() { execute() }
```

**Vì sao:** Composable có dùng lifecycle hook (`onUnmounted`) bắt buộc phải gọi đồng bộ ở cấp cao nhất của `<script setup>`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`useAsync<T>(asyncFn)`** đóng gói trọn bộ `data`, `isLoading`, `errorMessage`, `execute`, `cancel` và `onUnmounted(cancel)`.
- Luôn truyền tiếp tham số **`signal`** vào hàm service để huỷ request thật sự.
- Tích hợp **`normalizeError()`** để bỏ qua `CANCELED` và hiển thị thông báo tiếng Việt nhất quán.
- Trong template Vue, luôn vẽ đủ 4 trạng thái: **`loading` / `error` (kèm nút Thử lại) / `empty` / `data`**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, kết hợp tài liệu gốc của Vue 3 và Axios:

- [Vue.js: Composables](https://vuejs.org/guide/reusability/composables.html): đối chiếu quy ước trả về plain object chứa `ref`, gọi đồng bộ và dọn dẹp ở `onUnmounted` ở mục 3–4.
- [Axios: Cancellation](https://axios-http.com/docs/cancellation): đối chiếu cách truyền `signal` vào `userService.list(signal)` và bỏ qua lỗi `CANCELED`.

Bài tiếp theo: **27. Validate Form với Zod + gửi API bằng Axios**.
