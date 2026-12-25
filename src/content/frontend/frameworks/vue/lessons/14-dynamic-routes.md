---
title: "Dynamic Routes: Đường dẫn động (:id), useRoute() và trang 404"
navTitle: "Dynamic routes"
level: core
course: vue
part: "Part B: Vue Router"
order: 14
goals:
  - "Hiểu cách dùng dynamic segment (:id) để nhiều URL khác nhau dùng chung một view component."
  - "Biết đọc tham số URL (params) bằng useRoute() và xử lý đúng khi param thay đổi trên cùng component."
  - "Biết cấu hình catch-all route /:pathMatch(.*)* để bắt các đường dẫn không tồn tại (trang 404)."
docs:
  - label: "Vue Router: Dynamic Route Matching"
    url: "https://router.vuejs.org/guide/essentials/dynamic-matching.html"
  - label: "Vue Router: Passing Props to Route Components"
    url: "https://router.vuejs.org/guide/essentials/passing-props.html"
quiz:
  - question: "Với route { path: '/users/:id', component: UserDetailView }, khi truy cập /users/42 thì route.params.id có giá trị và kiểu gì?"
    options: ["Số 42 (number)", "Chuỗi '42' (string)", "Object { id: 42 }", "undefined"]
    answer: 1
    explanation: "Mọi tham số đọc từ URL qua route.params luôn là string (hoặc string[]). Bạn cần Number(route.params.id) nếu muốn dùng dạng số."
  - question: "Khi người dùng chuyển từ /users/1 sang /users/2 (dùng chung UserDetailView), vì sao onMounted() KHÔNG chạy lại?"
    options: ["Vì Vue Router bị lỗi cache", "Vì Vue Router tái sử dụng lại chính instance UserDetailView hiện có cho hiệu năng tốt hơn", "Vì /users/2 không phải route động", "Vì useRoute() chỉ chạy 1 lần"]
    answer: 1
    explanation: "Component được giữ nguyên nên lifecycle hooks như onMounted không chạy lại. Hãy dùng watch(() => route.params.id, ..., { immediate: true }) để tải lại dữ liệu."
  - question: "Đường dẫn nào dùng để bắt mọi URL không khớp (trang 404 Not Found) trong Vue Router 4?"
    options: ["path: '*'", "path: '/404'", "path: '/:pathMatch(.*)*'", "path: '/not-found/:all'"]
    answer: 2
    explanation: "Vue Router 4 bỏ wildcard '*' cũ và dùng custom regex parameter /:pathMatch(.*)* cho catch-all route."
---

## 1. Mục tiêu bài học

- **Hiểu** cách khai báo *dynamic segment* (`:id`, `:slug`) để một component phục vụ hàng nghìn bản ghi User/Post.
- **Biết** đọc `route.params` bằng `useRoute()` và dùng `watch()` để tải lại dữ liệu khi người dùng chuyển giữa `/users/1` → `/users/2`.
- **Biết** tạo route bắt lỗi 404 bằng `/:pathMatch(.*)*` trong Vue Router 4.

## 2. Giải thích

### Dynamic Route là gì?

Ở bài 13, bạn đã khai báo các đường dẫn tĩnh như `/users` hay `/todos`. Nhưng nếu ứng dụng có 1.000 người dùng (`/users/1`, `/users/2`, ... `/users/1000`), chắc chắn bạn không thể tạo 1.000 file component và 1.000 dòng route riêng lẻ. **Dynamic Route** giải quyết việc này bằng cách đánh dấu một phần URL là biến động (bắt đầu bằng dấu hai chấm `:`), ví dụ `/users/:id`.

Hãy tưởng tượng một **tấm biển chỉ đường có khe lắp số phòng**. Bạn không in riêng 100 tấm biển khác nhau; bạn chỉ dùng **một mẫu phòng duy nhất (`UserDetailView.vue`)** và thay đổi số phòng gắn trên URL (`1`, `2`, `42`). Mỗi lần khách gõ đúng số phòng nào, `useRoute()` đọc con số đó ra để gọi API lấy đúng thông tin người dùng tương ứng.

### Vì sao chuyển từ `/users/1` sang `/users/2` thì `onMounted` không chạy lại?

Khi người dùng bấm từ trang hồ sơ User #1 sang hồ sơ User #2, cả hai URL đều trỏ vào cùng component `UserDetailView.vue`. Để tiết kiệm công sức huỷ rồi dựng lại DOM, Vue Router **tái sử dụng** chính component instance đang mở. Hệ quả rất dễ bị bug nếu không biết: `onMounted()` chỉ chạy 1 lần lúc vào `/users/1`, còn khi đổi sang `/users/2` nó không chạy nữa — dữ liệu cũ sẽ đứng yên trên màn hình nếu bạn không `watch(() => route.params.id, ...)`.

### So sánh nhanh: Static Route vs Dynamic Route

| Tiêu chí | Static Route (`/users`) | Dynamic Route (`/users/:id`) |
| --- | --- | --- |
| Số URL khớp | Chỉ đúng 1 URL | Vô số URL theo khuôn mẫu |
| Đọc giá trị trên URL | Không có param | Qua `route.params.id` (`useRoute()`) |
| Chuyển giữa 2 URL cùng component | Khác component nên luôn mount mới | **Tái sử dụng instance** → cần `watch` param |
| Ví dụ thực tế | `/`, `/users`, `/settings` | `/users/:id`, `/posts/:slug` |

## 3. Cú pháp

### 3.1. Khai báo Dynamic Route và Catch-all 404

**Lớp 1. Cú pháp tổng quát**

```ts
// src/router/index.ts
const routes = [
  { path: '/<resource>/:<paramName>', name: '<routeName>', component: <DetailView> },
  // Đặt cuối mảng routes để bắt mọi URL không khớp
  { path: '/:pathMatch(.*)*', name: 'not-found', component: <NotFoundView> },
]
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `:<paramName>` | Dynamic segment bắt phần URL tương ứng và gán vào `route.params` | Có | chuỗi tên param |
| `<DetailView>` | Component dùng chung cho mọi giá trị của param | Có | component Vue |
| `/:pathMatch(.*)*` | Catch-all route chuẩn Vue Router 4 khớp mọi URL sai | Nên có | regex route |

**Đọc từ trái sang phải**

```
{ path: '/users/:id', name: 'user-detail', component: UserDetailView }
│ │      │      │                          └─ view nhận giá trị id qua useRoute().params.id
│ │      │      └─ dynamic segment (ví dụ /users/42 → params.id === '42')
│ │      └─ phần đường dẫn cố định
│ └─ khuôn mẫu URL
└─ bản ghi route
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import UserDetailView from '@/views/UserDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/users/:id', name: 'user-detail', component: UserDetailView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})
```

**Lớp 3b. Ví dụ thực tế** (gồm cả `params` lẫn `query` như `/users?page=2`)

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import UsersView from '@/views/UsersView.vue'
import UserDetailView from '@/views/UserDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/users', name: 'users', component: UsersView },
    { path: '/users/:id', name: 'user-detail', component: UserDetailView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})
```

### 3.2. Đọc `route.params` bằng `useRoute()` và phản ứng khi đổi URL

**Lớp 1. Cú pháp tổng quát**

```ts
import { watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

watch(
  () => route.params.<paramName>,
  (<newParam>) => {
    // Tải dữ liệu mới ứng với <newParam>
  },
  { immediate: true },
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `useRoute()` | Composable trả về đối tượng reactive mô tả URL hiện tại | Có | `RouteLocationNormalizedLoaded` |
| `() => route.params.<paramName>` | Getter function để `watch` theo dõi khi param đổi | Có | `() => string \| string[]` |
| `{ immediate: true }` | Chạy ngay lần đầu khi vừa mở trang (thay cho `onMounted`) | Rất nên có | `boolean` |

**Lớp 3a. Ví dụ tối thiểu** (hiển thị thẳng `id` trên template)

```vue
<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <h1>User #{{ route.params.id }}</h1>
</template>
```

**Lớp 3b. Ví dụ thực tế** (tự tải lại thông tin User khi đổi từ `/users/1` sang `/users/2`)

```vue
<!-- src/views/UserDetailView.vue -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const userName = ref('')
const isLoading = ref(false)

watch(
  () => route.params.id,
  async (rawId) => {
    const id = Array.isArray(rawId) ? rawId[0] : rawId
    if (!id) return
    isLoading.value = true
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    const data = (await res.json()) as { name?: string }
    userName.value = data.name ?? 'Unknown'
    isLoading.value = false
  },
  { immediate: true },
)
</script>
<template><p v-if="isLoading">Loading...</p><h2 v-else>{{ userName }}</h2></template>
```

> Ghi chú: Với các tính năng ít dùng hơn như custom regex cho param (`/:id(\\d+)`), optional param (`/:id?`), hoặc `props: true` để truyền param thẳng vào `defineProps`, xem thêm ở tài liệu chính chủ `Dynamic Route Matching` và `Passing Props`.

## 4. Lỗi thường gặp

### Lỗi 1. Chỉ gọi API trong `onMounted()` mà không `watch()` param

```ts
// ❌ Sai: chuyển từ /users/1 sang /users/2, giao diện vẫn hiện dữ liệu User #1
onMounted(async () => {
  await loadUser(String(route.params.id))
})

// ✅ Đúng: dùng watch kèm immediate: true
watch(
  () => route.params.id,
  (id) => { loadUser(String(id)) },
  { immediate: true },
)
```

**Vì sao:** Vue Router tái sử dụng instance component khi đổi param trên cùng route, nên `onMounted` chỉ chạy duy nhất lần đầu.

### Lỗi 2. Tưởng `route.params.id` là `number`

```ts
// ❌ Sai: so sánh strict `===` giữa string '1' và number 1 luôn trả về false
if (route.params.id === 1) { /* không bao giờ chạy! */ }

// ✅ Đúng: chuyển sang Number hoặc so sánh chuỗi
if (Number(route.params.id) === 1) { /* chạy đúng */ }
```

**Vì sao:** Mọi tham số trích từ URL đều có kiểu `string` (hoặc `string[]` với repeatable param).

### Lỗi 3. Dùng cú pháp `path: '*'` của Vue Router 3 cho trang 404

```ts
// ❌ Sai: báo lỗi runtime trong Vue Router 4
{ path: '*', component: NotFoundView }

// ✅ Đúng: dùng custom regex catch-all chuẩn Vue Router 4
{ path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
```

**Vì sao:** Vue Router 4 đã bỏ wildcard `*` đơn giản để đồng nhất với cơ chế regex chuẩn của route.

### Lỗi 4. Nhầm `useRoute()` với `useRouter()`

```ts
// ❌ Sai: useRouter() dùng để ĐIỀU HƯỚNG (push/replace), không giữ params hiện tại
const router = useRouter()
console.log(router.params.id) // Lỗi TS!

// ✅ Đúng: dùng useRoute() để ĐỌC thông tin URL hiện tại
const route = useRoute()
console.log(route.params.id)
```

**Vì sao:** Nhớ mẹo ngắn: **`useRoute`** (không có `r` cuối) là *thông tin route đang đứng*; **`useRouter`** (có `r` cuối) là *bộ điều khiển chuyển trang*.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **dynamic segment** `:id` (ví dụ `/users/:id`) để nhiều URL cùng dùng chung một view component.
- Dùng **`useRoute()`** để đọc `route.params.id`; lưu ý giá trị từ URL luôn là **`string`** (hoặc `string[]`).
- Vì Vue Router tái sử dụng component khi đổi param, hãy dùng **`watch(() => route.params.id, ..., { immediate: true })`** thay vì chỉ `onMounted`.
- Route 404 chuẩn Vue Router 4 viết là **`{ path: '/:pathMatch(.*)*', component: NotFoundView }`**.
- Phân biệt rõ: `useRoute()` để **đọc** URL hiện tại, `useRouter()` để **điều hướng**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Dynamic Route Matching](https://router.vuejs.org/guide/essentials/dynamic-matching.html): đối chiếu cú pháp `:id`, `route.params`, phản ứng khi param đổi và catch-all `/:pathMatch(.*)*` ở mục 2–4.
- [Vue Router: Passing Props to Route Components](https://router.vuejs.org/guide/essentials/passing-props.html): đối chiếu cách tuỳ chọn truyền params thành props ở ghi chú mục 3.2.

Bài tiếp theo: **15. Nested Routes (`children` và `<RouterView />` lồng nhau)**.
