---
title: "Computed properties và Watchers (computed / watch)"
navTitle: "Computed and watchers"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 4
goals:
  - "Hiểu sự khác nhau giữa computed (giá trị dẫn xuất có cache) và watch (chạy side effect khi dữ liệu đổi)."
  - "Biết viết computed() để tính toán sạch từ state có sẵn mà không lặp lại logic trong template."
  - "Biết dùng watch() đúng cách để phản ứng khi một ref hoặc getter thay đổi."
docs:
  - label: "Vue.js: Computed Properties"
    url: "https://vuejs.org/guide/essentials/computed.html"
  - label: "Vue.js: Watchers"
    url: "https://vuejs.org/guide/essentials/watchers.html"
quiz:
  - question: "Ưu điểm chính của computed() so với việc gọi một hàm bình thường trong <template> là gì?"
    options: ["computed() gọi được API bất đồng bộ", "computed() tự cache kết quả và chỉ tính lại khi dữ liệu phụ thuộc thay đổi", "computed() tự động lưu kết quả vào localStorage", "computed() không cần dùng .value trong <script setup>"]
    answer: 1
    explanation: "Một hàm thường sẽ chạy lại mỗi lần component re-render, còn computed() nhớ (cache) kết quả cho tới khi dependency thay đổi."
  - question: "Tình huống nào sau đây nên dùng watch() thay vì computed()?"
    options: ["Tính tổng tiền giỏ hàng từ mảng items", "Lọc danh sách todos chưa hoàn thành", "Gọi lại API tìm kiếm user mỗi khi searchQuery thay đổi", "Ghép firstName và lastName thành fullName"]
    answer: 2
    explanation: "computed() chỉ dùng để tính ra giá trị mới (không side effect). Gọi API, ghi log hay thao tác DOM là side effect — dùng watch()."
  - question: "Mặc định, callback của watch(source, callback) có chạy ngay lúc component vừa khởi tạo không?"
    options: ["Có, luôn chạy ngay lần đầu", "Không, nó chỉ chạy khi source thay đổi (trừ khi thêm { immediate: true })", "Chỉ chạy khi source là object", "Chỉ chạy trên production"]
    answer: 1
    explanation: "watch() mặc định là lazy: chỉ chạy khi dữ liệu theo dõi đổi giá trị. Truyền { immediate: true } nếu muốn chạy ngay lần đầu."
---

## 1. Mục tiêu bài học

- **Hiểu** khi nào nên dùng `computed()` (tính giá trị dẫn xuất) và khi nào nên dùng `watch()` (thực hiện *side effect*).
- **Biết** viết `computed()` có cache và suy luận đúng kiểu TypeScript để làm gọn `<template>`.
- **Biết** dùng `watch()` để lắng nghe một `ref` hoặc getter thay đổi (kể cả tuỳ chọn `immediate`).

## 2. Giải thích

### Vì sao cần `computed()` và `watch()`?

Khi giao diện phức tạp dần, bạn sẽ thường gặp hai nhu cầu khác hẳn nhau. Thứ nhất là **tính ra một giá trị mới từ state sẵn có** (ví dụ: số lượng Todo chưa xong, danh sách User sau khi lọc theo từ khoá). Thứ hai là **làm một hành động phụ** (*side effect*) mỗi khi state đổi (ví dụ: người dùng gõ từ khoá tìm kiếm thì gọi API mới).

Hãy tưởng tượng một **quán cà phê**. `computed()` giống như **tổng tiền ghi trên bảng điện tử**: khi khách thêm hoặc bớt món, máy tự cộng lại và giữ nguyên con số đó để mọi người nhìn — dù 10 người hỏi lại "bao nhiêu tiền?", thu ngân không cần bấm máy tính lại từ đầu. Còn `watch()` giống như **chuông báo cho pha chế**: mỗi khi đơn hàng đổi trạng thái sang "Đã đặt", chuông reo để người pha chế đi làm việc khác (pha nước, in hoá đơn, gửi thông báo).

### So sánh nhanh: `computed()` vs `watch()`

| Tiêu chí | `computed()` | `watch()` |
| --- | --- | --- |
| Mục đích chính | Tính ra **giá trị mới** từ state có sẵn | Chạy **hành động phụ** (*side effect*) khi state đổi |
| Có cache không? | **Có** (chỉ tính lại khi dependency đổi) | Không |
| Có `return` giá trị không? | **Bắt buộc** trả về giá trị | Không cần `return` |
| Gọi API / sửa state khác? | **Không nên** (phải thuần khiết) | **Đúng chỗ** |
| Dùng trong `<template>`? | Dùng như `ref` (tự unwrap `.value`) | Không hiển thị trực tiếp |

> Ghi chú: Trong tài liệu chính chủ Vue còn có *writable computed*, `watchEffect()`, `deep: true` và cơ chế cleanup watcher (`onWatcherCleanup`). Đây là nhóm ít dùng hằng ngày hơn — xem thêm ở tài liệu chính chủ khi gặp bài toán cần tới.

## 3. Cú pháp

### 3.1. Tạo giá trị dẫn xuất bằng `computed()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { computed } from 'vue'

const <computedName> = computed(() => {
  return <derivedExpression>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `computed` | Hàm tạo giá trị dẫn xuất có cache từ `'vue'` | Có | hàm |
| `<computedName>` | Tên biến kết quả (dùng `.value` trong script, dùng thẳng trong template) | Có | `ComputedRef<T>` |
| `() => { ... }` | Hàm getter thuần khiết, **không** sửa state bên ngoài | Có | hàm |
| `<derivedExpression>` | Giá trị được tính toán từ các `ref`/`reactive` | Có | kiểu `T` bất kỳ |

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { computed, ref } from 'vue'

const firstName = ref('Leanne')
const lastName = ref('Graham')

// TS tự suy luận kiểu ComputedRef<string>
const fullName = computed(() => `${firstName.value} ${lastName.value}`)
console.log(fullName.value) // 'Leanne Graham'
```

**Lớp 3b. Ví dụ thực tế** (lọc danh sách Todo và đếm việc chưa xong)

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const todos = ref<Todo[]>([
  { id: 1, title: 'Learn ref', completed: true },
  { id: 2, title: 'Learn computed', completed: false },
])

const pendingCount = computed(
  () => todos.value.filter((todo) => !todo.completed).length,
)
</script>

<template>
  <p>Remaining tasks: {{ pendingCount }}</p>
</template>
```

### 3.2. Theo dõi thay đổi bằng `watch()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { watch } from 'vue'

watch(
  <sourceRefOrGetter>,
  (<newValue>, <oldValue>) => {
    <sideEffectCode>
  },
  { immediate: <isImmediate> },
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `watch` | Hàm theo dõi thay đổi dữ liệu từ `'vue'` | Có | hàm |
| `<sourceRefOrGetter>` | Một `ref` (ví dụ `searchQuery`) hoặc getter function `() => user.value.id` | Có | `Ref` hoặc hàm getter |
| `<newValue>` / `<oldValue>` | Giá trị mới và cũ của nguồn được theo dõi | `<oldValue>` tuỳ chọn | khớp kiểu nguồn |
| `<sideEffectCode>` | Công việc chạy khi dữ liệu đổi (gọi API, log, cập nhật state...) | Có | khối lệnh |
| `{ immediate: <isImmediate> }` | Nếu `true`, callback chạy ngay cả lần đầu lúc component mount | Tuỳ chọn (mặc định `false`) | `boolean` |

**Đọc từ trái sang phải**

```
watch(searchQuery, (newQuery) => { fetchUsers(newQuery) }, { immediate: true })
│     │            │               │                       └─ chạy ngay 1 lần khi mount
│     │            │               └─ hành động phụ khi từ khoá đổi
│     │            └─ callback nhận giá trị mới
│     └─ nguồn cần theo dõi (phải là ref, reactive, getter, hoặc mảng các nguồn)
└─ hàm đăng ký watcher của Vue
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { ref, watch } from 'vue'

const searchQuery = ref('')

watch(searchQuery, (newVal, oldVal) => {
  console.log(`Changed from "${oldVal}" to "${newVal}"`)
})
```

**Lớp 3b. Ví dụ thực tế** (theo dõi `userId` để tải lại chi tiết User)

```vue
<script setup lang="ts">
import { ref, watch } from 'vue'

const selectedUserId = ref(1)
const statusText = ref('Idle')

// Chạy ngay lần đầu khi mở trang và mỗi khi selectedUserId đổi
watch(
  selectedUserId,
  (id) => {
    statusText.value = `Loading user #${id}...`
    // Ở bài Axios + Pinia, bạn sẽ gọi fetchUser(id) tại đây
  },
  { immediate: true },
)
</script>

<template>
  <button @click="selectedUserId++">Next User</button>
  <p>{{ statusText }}</p>
</template>
```

> **Lưu ý:** Không thể truyền trực tiếp thuộc tính nguyên thuỷ của `reactive` kiểu `watch(state.id, ...)` — hãy bọc trong hàm getter `watch(() => state.id, ...)`.

## 4. Lỗi thường gặp

### Lỗi 1. Thực hiện side effect hoặc sửa state bên trong `computed()`

```ts
// ❌ Sai: computed không được thay đổi state khác hay gọi API
const total = computed(() => {
  hasChanged.value = true // side effect!
  return price.value * qty.value
})

// ✅ Đúng: computed chỉ tính toán và return giá trị
const total = computed(() => price.value * qty.value)
```

**Vì sao:** `computed()` phải là hàm thuần khiết chỉ phụ thuộc vào đầu vào và trả kết quả; sửa state trong đó dễ gây vòng lặp cập nhật vô tận.

### Lỗi 2. Cố tình gán lại giá trị cho `computed()`

```ts
// ❌ Sai: computed mặc định là chỉ đọc (read-only)
const fullName = computed(() => `${firstName.value} ${lastName.value}`)
fullName.value = 'Ervin Howell' // Cảnh báo runtime & lỗi TS

// ✅ Đúng: cập nhật state gốc mà computed đang phụ thuộc
firstName.value = 'Ervin'
lastName.value = 'Howell'
```

**Vì sao:** Giá trị của `computed()` được sinh ra từ state nguồn; muốn đổi kết quả thì sửa nguồn.

### Lỗi 3. Truyền nhầm `ref.value` vào `watch()`

```ts
// ❌ Sai: searchQuery.value chỉ là chuỗi tĩnh '' tại lúc đăng ký
watch(searchQuery.value, (val) => {
  console.log(val)
})

// ✅ Đúng: truyền chính ref searchQuery
watch(searchQuery, (val) => {
  console.log(val)
})
```

**Vì sao:** `watch()` cần đối tượng phản ứng (`ref` hoặc hàm getter) để lắng nghe thay đổi, không phải một giá trị chuỗi/số chết.

### Lỗi 4. Dùng `watch()` cho việc `computed()` làm gọn hơn nhiều

```ts
// ❌ Rườm rà: tự đồng bộ biến phụ bằng watch
const fullName = ref('')
watch([firstName, lastName], () => {
  fullName.value = `${firstName.value} ${lastName.value}`
}, { immediate: true })

// ✅ Gọn và có cache: dùng computed()
const fullName = computed(() => `${firstName.value} ${lastName.value}`)
```

**Vì sao:** Khi bạn chỉ muốn tạo một giá trị dẫn xuất từ state khác, `computed()` ngắn hơn, dễ đọc hơn và tránh lỗi lệch dữ liệu.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng `computed()` để tính **giá trị mới** từ state có sẵn: có **cache**, không side effect, mặc định read-only.
- Dùng `watch()` khi cần chạy **side effect** (gọi API, ghi log, cập nhật state khác) mỗi khi dữ liệu thay đổi.
- `watch()` mặc định chỉ chạy khi dữ liệu đổi; thêm `{ immediate: true }` để chạy ngay lần đầu.
- Luôn truyền **chính `ref`** hoặc **hàm getter** `() => obj.prop` vào `watch()`, không truyền giá trị nguyên thuỷ rời.
- Quy tắc nhanh: "tính ra biến để hiển thị → `computed`; làm một hành động phụ → `watch`".

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Computed Properties](https://vuejs.org/guide/essentials/computed.html): đối chiếu cơ chế cache, so sánh với method và nguyên tắc hàm thuần khiết ở mục 2–4.
- [Vue.js: Watchers](https://vuejs.org/guide/essentials/watchers.html): đối chiếu nguồn theo dõi hợp lệ của `watch()` và tuỳ chọn `immediate` ở mục 3.2.

Bài tiếp theo: **05. Render có điều kiện và render danh sách (`v-if` / `v-for`)**.
