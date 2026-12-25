---
title: "Provide / Inject: Truyền dữ liệu xuyên nhiều cấp component"
navTitle: "Provide and inject"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 11
goals:
  - "Hiểu vấn đề prop drilling và khi nào nên dùng provide / inject thay cho props."
  - "Biết cung cấp dữ liệu bằng provide() ở component tổ tiên và nhận bằng inject() ở component con cháu."
  - "Biết dùng InjectionKey<T> (Symbol) để giữ an toàn kiểu TypeScript và tránh trùng tên key."
docs:
  - label: "Vue.js: Provide / Inject"
    url: "https://vuejs.org/guide/components/provide-inject.html"
  - label: "Vue.js: TypeScript with Composition API"
    url: "https://vuejs.org/guide/typescript/composition-api.html"
quiz:
  - question: "Provide / Inject sinh ra để giải quyết vấn đề nào?"
    options: ["Gọi API nhanh hơn Axios", "Tránh phải truyền props vòng vo qua nhiều component trung gian không dùng tới dữ liệu đó (prop drilling)", "Thay thế hoàn toàn v-model trong form", "Thay thế thẻ <slot> trong Card"]
    answer: 1
    explanation: "Khi dữ liệu nằm ở Cha rất cao nhưng chỉ Cháu sâu bên dưới mới cần, truyền props qua từng tầng trung gian rất rối. Provide / Inject truyền thẳng từ tổ tiên xuống hậu duệ."
  - question: "Vì sao tài liệu Vue khuyến nghị dùng Symbol (hoặc InjectionKey<T>) làm key thay vì chuỗi thường trong dự án lớn?"
    options: ["Chuỗi thường không truyền được ref()", "Symbol giúp đảm bảo duy nhất (không đụng tên key) và InjectionKey<T> giúp TypeScript tự suy luận kiểu khi inject", "Symbol tự lưu dữ liệu vào localStorage", "inject() chỉ nhận Symbol ở Vue 3"]
    answer: 1
    explanation: "Symbol là định danh duy nhất nên không bao giờ bị ghi đè nhầm khi nhiều thư viện/module dùng chung tên key."
  - question: "Chuyện gì xảy ra nếu component Con gọi inject('theme') nhưng không có component tổ tiên nào gọi provide('theme', ...)?"
    options: ["Ứng dụng dừng ngay lập tức", "Trả về undefined (hoặc giá trị mặc định nếu bạn truyền tham số thứ 2 vào inject)", "Vue tự tìm trong Pinia", "Báo lỗi biên dịch Vite"]
    answer: 1
    explanation: "Nếu không tìm thấy provider tương ứng ở cây component phía trên, inject() trả về undefined (kèm cảnh báo dev) trừ khi bạn cung cấp default value."
---

## 1. Mục tiêu bài học

- **Hiểu** vấn đề *prop drilling* và nhận diện được tình huống nên dùng `provide` / `inject`.
- **Biết** cung cấp dữ liệu (tĩnh hoặc `ref`) bằng `provide()` và nhận lại ở component cháu bằng `inject()`.
- **Biết** dùng `Symbol` kèm `InjectionKey<T>` để đảm bảo an toàn kiểu TypeScript và tránh xung đột tên.

## 2. Giải thích

### Provide / Inject là gì?

Ở bài 07, bạn đã dùng `props` để truyền dữ liệu từ Cha xuống Con trực tiếp. Nhưng trong ứng dụng thực tế, cây component thường lồng 4–5 tầng: `App` → `DashboardLayout` → `Sidebar` → `UserMenu` → `ThemeButton`. Nếu `App` giữ biến `currentUser` hoặc `theme` và chỉ `ThemeButton` cần dùng, việc truyền prop qua `DashboardLayout`, `Sidebar`, `UserMenu` chỉ để "chuyển hộ" rất rối và khó bảo trì — hiện tượng này gọi là **prop drilling**.

Hãy tưởng tượng một **đài phát sóng nội bộ trong toà nhà**. Truyền `props` giống như **chuyền tay tờ giấy từ tầng 5 xuống tầng 4, tầng 3, tầng 2 rồi mới tới tầng 1** — người ở tầng giữa chẳng đọc nhưng vẫn phải cầm đưa tiếp. **`provide()`** giống như người quản lý ở tầng 5 phát thông tin lên một tần số riêng (`key`), còn **`inject()`** giống như bất kỳ phòng nào ở tầng dưới muốn nghe thì bật đúng tần số đó để nhận thẳng, không làm phiền các tầng trung gian.

### Vì sao không dùng Provide / Inject cho mọi thứ?

Dù rất tiện, bạn **không** nên thay toàn bộ `props` bằng `provide/inject`. Với quan hệ Cha–Con trực tiếp (chỉ cách 1 tầng), `props` vẫn rõ ràng hơn nhiều vì bạn nhìn ngay trên thẻ `<UserCard :user="user" />` là biết component nhận gì. Hãy dành `provide/inject` cho dữ liệu ngữ cảnh dùng chung theo nhánh cây (theme, ngôn ngữ hiện tại, thông tin user đang đăng nhập, nhóm component `Tabs` / `TabPanel`).

### So sánh nhanh: Props vs Provide / Inject

| Tiêu chí | Props (`defineProps`) | `provide()` / `inject()` |
| --- | --- | --- |
| Khoảng cách truyền | **Cha → Con trực tiếp** (1 cấp) | **Tổ tiên → Hậu duệ** (bất kỳ độ sâu nào) |
| Component trung gian | Phải nhận và chuyển tiếp hộ | **Không cần biết** tới dữ liệu đó |
| Độ rõ ràng khi đọc code | Rất cao (thấy ngay ở template) | Kém rõ hơn (phải tìm nơi `provide`) |
| Nên dùng khi | Truyền dữ liệu bình thường | Bị *prop drilling* qua ≥ 3 cấp hoặc component lồng nhau |

> Ghi chú: Với state toàn cục phức tạp cần chia sẻ giữa nhiều trang độc lập, bạn sẽ dùng **Pinia** (học ở Part C).

## 3. Cú pháp

### 3.1. Cung cấp dữ liệu bằng `provide()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { provide } from 'vue'

provide(<injectionKey>, <valueOrRef>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `provide` | Hàm đăng ký cung cấp dữ liệu cho mọi component con cháu | Có | hàm |
| `<injectionKey>` | Tên định danh duy nhất (nên dùng `Symbol` / `InjectionKey<T>`) | Có | `string \| InjectionKey<T>` |
| `<valueOrRef>` | Giá trị tĩnh hoặc `ref` phản ứng (hoặc object chứa ref + hàm cập nhật) | Có | `T` |

**Lớp 3a. Ví dụ tối thiểu** (truyền chuỗi đơn giản)

```ts
// Trong component Cha / Tổ tiên (ví dụ App.vue)
import { provide, ref } from 'vue'

const theme = ref<'light' | 'dark'>('light')
provide('theme', theme)
```

**Lớp 3b. Ví dụ thực tế** (dùng `InjectionKey<T>` để an toàn tuyệt đối với TypeScript)

```ts
// src/keys/userContext.ts — đặt key ở file riêng để Cha và Con dùng chung
import type { InjectionKey, Ref } from 'vue'

export interface User {
  id: number
  name: string
}

export const currentUserKey: InjectionKey<Ref<User | null>> = Symbol('currentUser')
```

```vue
<!-- src/App.vue (Provider) -->
<script setup lang="ts">
import { provide, ref } from 'vue'
import { currentUserKey, type User } from '@/keys/userContext'

const currentUser = ref<User | null>({ id: 1, name: 'Leanne Graham' })
provide(currentUserKey, currentUser)
</script>
```

> **Ký hiệu lạ lần đầu gặp:** `InjectionKey<T>` là một kiểu TypeScript có sẵn của Vue (mở rộng từ `Symbol`). Khi bạn gắn kiểu đó cho `Symbol('currentUser')`, cả `provide` lẫn `inject` sẽ tự biết chính xác kiểu dữ liệu mà không cần ép kiểu tay.

### 3.2. Nhận dữ liệu ở component hậu duệ bằng `inject()`

**Lớp 1. Cú pháp tổng quát**

```ts
import { inject } from 'vue'

const <injectedVar> = inject(<injectionKey>, <defaultValue>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `inject` | Hàm tìm dữ liệu từ tổ tiên gần nhất đã `provide` cùng key | Có | hàm |
| `<injectionKey>` | Đúng `string` hoặc `InjectionKey<T>` mà tổ tiên đã dùng | Có | `string \| InjectionKey<T>` |
| `<defaultValue>` | Giá trị dự phòng nếu không có tổ tiên nào `provide` | Tuỳ chọn | `T` (hoặc `undefined` nếu bỏ qua) |

**Đọc từ trái sang phải**

```
const currentUser = inject(currentUserKey, ref(null))
│     │             │      │               └─ giá trị mặc định nếu không tìm thấy provider
│     │             │      └─ Symbol key có kiểu InjectionKey<Ref<User | null>>
│     │             └─ hàm lấy dữ liệu từ component tổ tiên
│     └─ TS tự suy luận đúng kiểu Ref<User | null>
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (nhận `theme` bằng key chuỗi có default)

```vue
<script setup lang="ts">
import { inject } from 'vue'

const theme = inject<string>('theme', 'light')
</script>

<template>
  <p>Current theme: {{ theme }}</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (nhận `currentUser` từ `InjectionKey` ở component cháu sâu)

```vue
<!-- src/components/UserGreeting.vue -->
<script setup lang="ts">
import { inject, ref } from 'vue'
import { currentUserKey } from '@/keys/userContext'

// Không cần prop drilling qua Layout hay Sidebar
const currentUser = inject(currentUserKey, ref(null))
</script>

<template>
  <p v-if="currentUser">Signed in as {{ currentUser.name }}</p>
  <p v-else>Guest user</p>
</template>
```

> Ghi chú: Theo tài liệu chính chủ Vue, khi cần cho phép component con cháu thay đổi dữ liệu đã `provide`, cách sạch nhất là đặt hàm cập nhật ngay cạnh state ở component Provider rồi truyền cả hai xuống (tránh để nhiều component con tự ý sửa chung một `ref`).

**Lớp 3c. Pattern thực tế (cung cấp kèm hàm cập nhật để dễ kiểm soát)**

```vue
<!-- Trong component Provider -->
<script setup lang="ts">
import { provide, readonly, ref } from 'vue'

const theme = ref<'light' | 'dark'>('light')

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// Bọc readonly để Con chỉ đọc `theme`, muốn đổi thì gọi `toggleTheme`
provide('themeContext', { theme: readonly(theme), toggleTheme })
</script>
```

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `provide()` hoặc `inject()` bất đồng bộ (sau `await` hoặc trong hàm click)

```ts
// ❌ Sai: inject() bên trong event handler sẽ không gắn được vào instance hiện tại
function handleClick() {
  const theme = inject('theme') // Cảnh báo từ Vue & trả về undefined
  console.log(theme)
}

// ✅ Đúng: gọi đồng bộ ở top-level của <script setup>
const theme = inject('theme', 'light')
function handleClick() {
  console.log(theme)
}
```

**Vì sao:** Giống lifecycle hook, `provide()` và `inject()` phải chạy đồng bộ trong lúc `setup` để Vue xác định đúng vị trí trong cây component.

### Lỗi 2. Dùng `inject()` để nhận dữ liệu từ component Con hoặc anh em

```ts
// ❌ Sai hiểu lầm: provide ở component Con, rồi cố inject ở Cha hoặc component kế bên
// Cây chỉ truyền MỘT CHIỀU từ trên (tổ tiên) xuống dưới (hậu duệ)

// ✅ Đúng: đưa provide() lên component tổ tiên chung gần nhất của cả hai
```

**Vì sao:** `inject()` chỉ đi ngược lên phía trên cây component để tìm `provide()`, không bao giờ tìm xuống Con hay sang ngang.

### Lỗi 3. Dùng sai tên chuỗi key (gõ nhầm 1 ký tự)

```ts
// ❌ Sai: provider viết 'currentUser', consumer viết 'curentUser' (mất 1 chữ r)
provide('currentUser', user)
const injected = inject('curentUser') // Trả về undefined, TS không báo lỗi!

// ✅ Đúng: dùng hằng InjectionKey / Symbol export từ một file chung
provide(currentUserKey, user)
const injected = inject(currentUserKey)
```

**Vì sao:** Chuỗi thuần rất dễ sai chính tả âm thầm; `InjectionKey<T>` được TypeScript kiểm tra ngay khi gõ code.

### Lỗi 4. Truyền giá trị thô thay vì `ref` khi cần dữ liệu phản ứng

```ts
// ❌ Sai: chỉ truyền chuỗi tĩnh 'light' tại lúc khởi tạo — sau đó đổi theme.value thì Con không biết
const theme = ref('light')
provide('theme', theme.value)

// ✅ Đúng: truyền chính biến ref `theme`
provide('theme', theme)
```

**Vì sao:** Giống `watch()`, `.value` cắt rời liên kết reactivity; truyền cả `ref` giúp mọi component `inject` tự cập nhật khi đổi.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `provide()` và `inject()` giúp truyền dữ liệu thẳng từ component tổ tiên xuống con cháu sâu, tránh **prop drilling**.
- Chỉ dùng khi dữ liệu đi qua nhiều cấp trung gian; với Cha–Con trực tiếp vẫn ưu tiên `props`.
- Luôn ưu tiên dùng **`InjectionKey<T>`** (`Symbol`) đặt ở file riêng để tránh đụng tên key và có kiểm tra kiểu TypeScript đầy đủ.
- Truyền chính **`ref`** vào `provide()` nếu muốn các component con cháu tự cập nhật khi dữ liệu thay đổi.
- Cả `provide()` và `inject()` phải gọi **đồng bộ ở top-level** của `<script setup>`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Provide / Inject](https://vuejs.org/guide/components/provide-inject.html): đối chiếu khái niệm prop drilling, `provide()`, `inject()`, default value, dùng `Symbol` và lưu ý đồng bộ ở mục 2–4.
- [Vue.js: TypeScript with Composition API](https://vuejs.org/guide/typescript/composition-api.html): đối chiếu mục typing `provide`/`inject` bằng `InjectionKey<T>` ở mục 3.

Bài tiếp theo: **12. Typing Vue 3 với TypeScript (`defineProps`, `defineEmits`, `ref` nâng cao)**.
