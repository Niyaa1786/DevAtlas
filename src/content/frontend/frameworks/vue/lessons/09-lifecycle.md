---
title: "Vòng đời Component (Lifecycle Hooks: onMounted, onUnmounted)"
navTitle: "Lifecycle hooks"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 9
goals:
  - "Hiểu các giai đoạn chính trong vòng đời một component Vue (khởi tạo, mount lên DOM, cập nhật, gỡ bỏ)."
  - "Biết dùng onMounted() để gọi API ban đầu hoặc thao tác khi DOM thật đã sẵn sàng."
  - "Biết dùng onUnmounted() để dọn dẹp timer, event listener tránh rò rỉ bộ nhớ (memory leak)."
docs:
  - label: "Vue.js: Lifecycle Hooks"
    url: "https://vuejs.org/guide/essentials/lifecycle.html"
  - label: "Vue.js: Composition API Lifecycle Hooks"
    url: "https://vuejs.org/api/composition-api-lifecycle.html"
quiz:
  - question: "Khi nào callback bên trong onMounted() được chạy?"
    options: ["Trước khi component được tạo", "Ngay sau khi component đã render xong và gắn lên DOM thật", "Mỗi khi có một ref thay đổi giá trị", "Ngay trước khi component bị xoá khỏi màn hình"]
    answer: 1
    explanation: "onMounted() chạy sau khi Vue gắn xong các thẻ HTML của component vào DOM, nên lúc này bạn mới truy cập được DOM hoặc an toàn chạy các tác vụ sau render đầu."
  - question: "Việc nào sau đây BẮT BUỘC nên dọn dẹp trong onUnmounted()?"
    options: ["Đặt lại giá trị của ref cục bộ", "Xoá setInterval hoặc window.removeEventListener đã đăng ký lúc mount", "Gọi console.log", "Import lại component"]
    answer: 1
    explanation: "Timer (setInterval) hoặc listener gắn lên window/document vẫn tiếp tục chạy ngầm sau khi component biến mất nếu bạn không huỷ trong onUnmounted()."
  - question: "Điều gì xảy ra nếu bạn đăng ký onMounted() bên trong một hàm setTimeout(..., 100)?"
    options: ["Chạy bình thường sau 100ms", "Vue cảnh báo và hook không gắn được vào instance hiện tại vì phải gọi đồng bộ trong lúc setup", "Tự động chuyển thành onUpdated()", "Báo lỗi cú pháp TypeScript"]
    answer: 1
    explanation: "Lifecycle hook phải được gọi đồng bộ ở cấp cao nhất của <script setup> để Vue biết nó thuộc về component instance nào."
---

## 1. Mục tiêu bài học

- **Hiểu** 4 giai đoạn vòng đời của một component: khởi tạo (*setup*), gắn lên DOM (*mount*), cập nhật (*update*), gỡ bỏ (*unmount*).
- **Biết** dùng `onMounted()` để tải dữ liệu ban đầu hoặc làm việc với phần tử DOM đã có mặt.
- **Biết** dùng `onUnmounted()` để dọn dẹp timer và event listener, tránh rò rỉ bộ nhớ (*memory leak*).

## 2. Giải thích

### Vòng đời Component là gì?

Mỗi component trong Vue không tồn tại mãi mãi: nó được **tạo ra** khi màn hình cần hiển thị, **gắn lên DOM** để người dùng nhìn thấy, **cập nhật** mỗi khi state/props đổi, rồi **gỡ bỏ khỏi DOM** khi người dùng chuyển trang hoặc `v-if` đổi sang `false`. **Lifecycle hooks** là các hàm cho phép bạn "cắm" code của mình chạy đúng vào những thời điểm quan trọng đó.

Hãy tưởng tượng một **quán ăn mở cửa trong ngày**. Lúc nhân viên vừa tới dọn hàng trước khi mở cửa là giai đoạn **`setup`** (khai báo `ref`, `computed`). Khi mở cửa bật đèn và đón khách ngồi vào bàn là **`onMounted`** — lúc này bàn ghế (DOM) đã có đủ, bạn mới bắt đầu phục vụ hoặc gọi lấy danh sách đơn hàng. Trong ngày có khách thêm món là **`update`**. Cuối ngày đóng cửa, tắt bếp ga và khoá cửa là **`onUnmounted`** — nếu quên tắt bếp (quên xoá `setInterval` hay `window.addEventListener`), hôm sau vẫn tốn điện tốn ga và gây lỗi.

### Vì sao trong `<script setup>` chỉ hay dùng `onMounted` và `onUnmounted`?

Ở Vue 3 `<script setup>`, bản thân phần code chạy ở top-level đã tương đương giai đoạn khởi tạo trước đây (`created`), nên bạn không cần hook riêng để khai báo biến. Trong dự án hằng ngày, 90% trường hợp bạn chỉ cần **`onMounted`** (gọi API lúc mở màn hình, focus ô input, đo kích thước DOM) và **`onUnmounted`** (dọn timer, huỷ lắng nghe phím tắt `Ctrl+K` trên `window`).

### So sánh nhanh các giai đoạn chính

| Giai đoạn | Hook trong `<script setup>` | Khi nào chạy? | Việc hay làm |
| --- | --- | --- | --- |
| Khởi tạo | Viết thẳng trong `<script setup>` | Lúc component được tạo | Khai báo `ref`, `computed`, `watch` |
| Đã gắn DOM | `onMounted(() => ...)` | Sau khi DOM thật đã render lần đầu | Gọi API ban đầu, gắn `window` listener, focus input |
| Cập nhật | `onUpdated(() => ...)` | Sau mỗi lần DOM vẽ lại *(ít dùng)* | Tránh sửa state ở đây (dễ lặp vô tận) |
| Đã gỡ bỏ | `onUnmounted(() => ...)` | Sau khi component bị xoá khỏi DOM | `clearInterval`, `removeEventListener`, abort request |

> Ghi chú: Các hook ít dùng hơn như `onBeforeMount`, `onBeforeUpdate`, `onBeforeUnmount`, `onActivated`/`onDeactivated` (`<KeepAlive>`) có thể tra thêm ở tài liệu chính chủ khi cần.

## 3. Cú pháp

### 3.1. Chạy code sau khi DOM sẵn sàng với `onMounted()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { onMounted } from 'vue'

onMounted(() => {
  <afterMountCode>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `onMounted` | Hàm đăng ký lifecycle hook từ `'vue'` | Có | hàm |
| `() => { ... }` | Callback chỉ chạy **1 lần** ngay sau khi component gắn vào DOM | Có | `() => void` (hoặc `async () => void`) |
| `<afterMountCode>` | Tác vụ gọi API ban đầu, focus input, khởi tạo thư viện DOM... | Có | khối lệnh |

**Đọc từ trái sang phải**

```
onMounted(async () => { await loadUsers() })
│         │             └─ gọi hàm tải danh sách User sau khi DOM đã sẵn sàng
│         └─ callback có thể dùng async/await để gọi API
└─ hook của Vue, phải gọi đồng bộ ở top-level <script setup>
```

**Lớp 3a. Ví dụ tối thiểu** (focus ô tìm kiếm ngay khi mở màn hình)

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'

const searchInput = ref<HTMLInputElement | null>(null)

onMounted(() => {
  searchInput.value?.focus()
})
</script>

<template>
  <input ref="searchInput" placeholder="Type to search..." />
</template>
```

> **Ký hiệu lạ lần đầu gặp:** `ref="searchInput"` trên thẻ `<input>` gọi là **template ref** — Vue tự gán phần tử DOM `<input>` thật vào biến `searchInput.value` sau khi mount.

**Lớp 3b. Ví dụ thực tế** (tải danh sách Post khi mở trang với đủ loading / error state)

```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue'

interface Post { id: number; title: string }
const posts = ref<Post[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

onMounted(async () => {
  isLoading.value = true
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
    if (!res.ok) throw new Error('Failed to load posts')
    posts.value = (await res.json()) as Post[]
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : 'Unknown error'
  } finally { isLoading.value = false }
})
</script>
<template>
  <p v-if="isLoading">Loading...</p>
  <p v-else-if="errorMessage">{{ errorMessage }}</p>
  <ul v-else><li v-for="p in posts" :key="p.id">{{ p.title }}</li></ul>
</template>
```

### 3.2. Dọn dẹp tài nguyên với `onUnmounted()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { onMounted, onUnmounted } from 'vue'

let <resourceHandle>: number | undefined

onMounted(() => {
  // Đăng ký timer hoặc event listener toàn cục
})

onUnmounted(() => {
  // Dọn dẹp đúng tài nguyên đã tạo ở trên
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `onUnmounted` | Hàm đăng ký hook chạy khi component bị gỡ khỏi DOM | Có | hàm |
| `<resourceHandle>` | Biến giữ ID của `setInterval` hoặc tham chiếu hàm listener để huỷ | Có (khi cần huỷ) | `number \| undefined` |

**Lớp 3. Ví dụ cụ thể** (đếm giây và lắng nghe phím `Escape` đúng chuẩn không rò rỉ bộ nhớ)

```vue
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const seconds = ref(0)
let timerId: number | undefined

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') console.log('Pressed Escape')
}

onMounted(() => {
  timerId = window.setInterval(() => { seconds.value++ }, 1000)
  window.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  if (timerId !== undefined) window.clearInterval(timerId)
  window.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <p>Elapsed: {{ seconds }}s</p>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `onMounted` không đồng bộ (bên trong `setTimeout` hoặc sau `await`)

```ts
// ❌ Sai: gọi onMounted sau await làm mất liên kết với component instance
onMounted(async () => {
  await fetch('https://jsonplaceholder.typicode.com/users')
})
// hoặc:
setTimeout(() => {
  onMounted(() => console.log('Too late')) // Cảnh báo từ Vue!
}, 100)

// ✅ Đúng: luôn đặt onMounted / onUnmounted đồng bộ ở cấp cao nhất của <script setup>
onMounted(() => console.log('Mounted cleanly'))
```

**Vì sao:** Vue xác định hook thuộc về component nào dựa vào ngữ cảnh đồng bộ lúc hàm `setup` đang chạy.

### Lỗi 2. Đăng ký `setInterval` hoặc `window.addEventListener` mà quên `onUnmounted`

```ts
// ❌ Sai: mỗi lần mở lại component là sinh thêm 1 timer chạy song song mãi mãi
onMounted(() => {
  window.setInterval(() => console.log('tick'), 1000)
})

// ✅ Đúng: lưu lại timerId và clearInterval trong onUnmounted
let timerId: number | undefined
onMounted(() => {
  timerId = window.setInterval(() => console.log('tick'), 1000)
})
onUnmounted(() => {
  if (timerId !== undefined) window.clearInterval(timerId)
})
```

**Vì sao:** `window` tồn tại suốt vòng đời tab trình duyệt, không tự biến mất theo component.

### Lỗi 3. Truyền hàm ẩn danh mới vào `removeEventListener`

```ts
// ❌ Sai: hai hàm () => ... là hai tham chiếu khác nhau nên removeEventListener KHÔNG có tác dụng
onMounted(() => window.addEventListener('resize', () => console.log('resized')))
onUnmounted(() => window.removeEventListener('resize', () => console.log('resized')))

// ✅ Đúng: tách thành một hàm có tên dùng chung cho cả add và remove
function onResize() { console.log('resized') }
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))
```

**Vì sao:** `removeEventListener` chỉ gỡ được đúng listener nếu bạn truyền vào chính tham chiếu hàm đã dùng khi `addEventListener`.

### Lỗi 4. Truy cập template `ref` quá sớm ở ngoài `onMounted`

```ts
// ❌ Sai: lúc <script setup> mới chạy, thẻ <input> chưa được tạo nên inputRef.value là null
const inputRef = ref<HTMLInputElement | null>(null)
inputRef.value?.focus() // Không chạy!

// ✅ Đúng: đợi vào onMounted mới thao tác DOM
onMounted(() => {
  inputRef.value?.focus()
})
```

**Vì sao:** Code top-level trong `<script setup>` chạy **trước** khi Vue render `<template>` ra DOM thật.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Vòng đời component gồm 4 bước chính: `setup` → `mounted` → `updated` → `unmounted`.
- `onMounted()` chạy 1 lần ngay sau khi DOM của component đã render xong — dùng để gọi API ban đầu, focus input hoặc gắn listener.
- `onUnmounted()` chạy khi component bị gỡ khỏi DOM — luôn dùng để `clearInterval` và `removeEventListener` tránh memory leak.
- Mọi lifecycle hook (`onMounted`, `onUnmounted`...) phải được gọi **đồng bộ ở top-level** của `<script setup>`.
- Với `window.addEventListener`, luôn tách thành hàm có tên để `removeEventListener` gỡ được đúng hàm đó.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Lifecycle Hooks](https://vuejs.org/guide/essentials/lifecycle.html): đối chiếu sơ đồ vòng đời component, `onMounted` và nguyên tắc gọi hook đồng bộ ở mục 2–4.
- [Vue.js: Composition API Lifecycle Hooks](https://vuejs.org/api/composition-api-lifecycle.html): đối chiếu chữ ký TypeScript và mô tả chi tiết `onMounted`, `onUnmounted` ở mục 3.

Bài tiếp theo: **10. Composables: Tái sử dụng logic reactive (`use...`)**.
