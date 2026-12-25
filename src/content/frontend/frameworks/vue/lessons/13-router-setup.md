---
title: "Cài đặt và cấu hình Vue Router 4 (createRouter, RouterView)"
navTitle: "Router setup"
level: core
course: vue
part: "Part B: Vue Router"
order: 13
goals:
  - "Hiểu client-side routing trong Single-Page Application (SPA) khác gì chuyển trang HTML truyền thống."
  - "Biết cài đặt vue-router@4, khai báo mảng routes và tạo instance bằng createRouter() + createWebHistory()."
  - "Biết đăng ký router bằng app.use(router) và hiển thị trang hiện tại bằng <RouterView />."
docs:
  - label: "Vue Router: Installation"
    url: "https://router.vuejs.org/installation.html"
  - label: "Vue Router: Getting Started"
    url: "https://router.vuejs.org/guide/"
quiz:
  - question: "Thẻ nào trong App.vue đóng vai trò là 'ô trống' để Vue Router render component ứng với URL hiện tại?"
    options: ["<RouterLink />", "<RouterView />", "<RouteOutlet />", "<slot name=\"route\" />"]
    answer: 1
    explanation: "<RouterView /> là vị trí hiển thị component tương ứng với route đang khớp. <RouterLink /> chỉ dùng để tạo đường dẫn chuyển trang."
  - question: "Trong src/main.ts, bạn phải gọi lệnh gì TRƯỚC app.mount('#app') để kích hoạt Vue Router cho toàn ứng dụng?"
    options: ["app.register(router)", "app.use(router)", "router.mount(app)", "provide('router', router)"]
    answer: 1
    explanation: "Vue Router là một plugin của Vue, nên cần gắn bằng app.use(router) trước khi mount."
  - question: "Khi dùng createWebHistory() trên production (như Vercel), điều gì xảy ra nếu người dùng bấm F5 ở trang con /users mà server chưa cấu hình fallback?"
    options: ["Trang tải lại bình thường", "Server có thể trả lỗi 404 vì không có file users.html thật trên ổ cứng", "Vue Router tự chuyển về hash mode", "Trình duyệt tự tạo file HTML"]
    answer: 1
    explanation: "HTML5 History Mode dùng URL sạch (/users), nên cần cấu hình server rewrite mọi đường dẫn về index.html (trên Vercel dùng vercel.json)."
---

## 1. Mục tiêu bài học

- **Hiểu** *client-side routing* trong SPA giúp đổi màn hình theo URL mà không tải lại cả trang web.
- **Biết** cài `vue-router@4`, cấu hình `routes` và tạo router bằng `createRouter()` + `createWebHistory()`.
- **Biết** gắn plugin vào ứng dụng với `app.use(router)` và đặt `<RouterView />` đúng chỗ trong `App.vue`.

## 2. Giải thích

### Vue Router là gì?

Ở Part A, mọi thứ chúng ta viết đều nằm gọn trong `App.vue`. Nhưng một ứng dụng thật luôn có nhiều trang: Trang chủ (`/`), Danh sách người dùng (`/users`), Chi tiết bài viết (`/posts`), Giới thiệu (`/about`). Trong **Single-Page Application (SPA)**, trình duyệt chỉ tải duy nhất một file `index.html`. **Vue Router** là thư viện định tuyến chính chủ giúp theo dõi URL trên thanh địa chỉ và tự động thay component tương ứng vào màn hình mà **không reload lại toàn bộ trang**.

Hãy tưởng tượng một **chiếc tivi có nhiều kênh**. Với web truyền thống (multi-page), mỗi lần bấm chuyển trang giống như bạn **tắt máy ra ngoài mua một cái tivi khác**. Với Vue Router, chiếc tivi (`App.vue` gồm thanh menu/navbar cố định) vẫn ở nguyên đó; **bảng kênh (`routes`)** ánh xạ số kênh (`/` → `HomeView`, `/users` → `UsersView`), còn màn hình hiển thị ở giữa chính là **`<RouterView />`**.

### Vì sao dùng `createWebHistory()`?

Vue Router 4 hỗ trợ hai chế độ lịch sử chính: `createWebHashHistory()` (URL có dấu `#`, ví dụ `/#/users`) và `createWebHistory()` (URL sạch đẹp, ví dụ `/users`). Trong dự án hiện đại deploy trên Vercel, Netlify hay Nginx, bạn hầu như luôn dùng **`createWebHistory()`** vì URL thân thiện với người dùng và SEO.

### So sánh nhanh: Traditional MPA vs SPA (Vue Router)

| Tiêu chí | Web nhiều trang (MPA) | SPA với Vue Router |
| --- | --- | --- |
| Khi chuyển trang | Trình duyệt tải lại cả HTML, CSS, JS | Chỉ đổi component bên trong `<RouterView />` |
| Thanh Navbar / Sidebar | Phải vẽ lại từ đầu mỗi lần | **Giữ nguyên**, không bị chớp tắt |
| Trạng thái (state) JS | Bị mất khi đổi trang | Giữ nguyên trong bộ nhớ |
| Yêu cầu server deploy | Có sẵn file từng trang | Cần rewrite fallback về `index.html` |

### Cài đặt

Nếu dự án chưa có Vue Router, cài bản 4 (dành cho Vue 3):

```bash
npm install vue-router@4
```

*(Hoặc khi tạo dự án mới bằng `npm create vue@latest`, chọn `Yes` ở mục Vue Router.)*

## 3. Cú pháp

### 3.1. Tạo router bằng `createRouter()` và `createWebHistory()`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import <ViewComponent> from '@/views/<ViewComponent>.vue'

const routes = [
  { path: '<urlPath>', name: '<routeName>', component: <ViewComponent> },
]

const <routerName> = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default <routerName>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `routes` | Mảng các bản ghi ánh xạ URL sang component hiển thị | Có | `RouteRecordRaw[]` |
| `path` | Đường dẫn URL (bắt đầu bằng `/`, ví dụ `/users`) | Có | `string` |
| `name` | Tên định danh route (giúp đổi URL mà không phải sửa nhiều chỗ) | Nên có | `string` |
| `component` | Component Vue sẽ hiển thị khi URL khớp | Có | component Vue |
| `history` | Chế độ quản lý lịch sử trình duyệt (`createWebHistory(...)`) | Có | `RouterHistory` |

**Đọc từ trái sang phải**

```
{ path: '/users', name: 'users', component: UsersView }
│ │               │              └─ component hiển thị trong <RouterView />
│ │               └─ tên duy nhất để điều hướng bằng { name: 'users' }
│ └─ đường dẫn URL cần khớp trên thanh địa chỉ
└─ một bản ghi route (RouteRecordRaw) trong mảng routes
```

**Lớp 3a. Ví dụ tối thiểu** (`src/router/index.ts`)

```ts
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', name: 'home', component: HomeView }],
})

export default router
```

**Lớp 3b. Ví dụ thực tế** (nhiều trang: Home, Users, Todos + bắt đường dẫn không tồn tại)

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import UsersView from '@/views/UsersView.vue'
import TodosView from '@/views/TodosView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/users', name: 'users', component: UsersView },
    { path: '/todos', name: 'todos', component: TodosView },
  ],
})

export default router
```

### 3.2. Đăng ký router và đặt `<RouterView />`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')
```

```vue
<!-- src/App.vue -->
<template>
  <header><!-- Thanh menu cố định --></header>
  <main>
    <RouterView />
  </main>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `app.use(router)` | Cài plugin Vue Router vào app (mở khoá `<RouterView>`, `<RouterLink>`, `useRoute`, `useRouter`) | Có | gọi trước `.mount()` |
| `<RouterView />` | Component giữ chỗ render view khớp với URL hiện tại | Có | thẻ Vue |

**Lớp 3. Ví dụ cụ thể** (`App.vue` hoàn chỉnh kèm thanh điều hướng)

```vue
<!-- src/App.vue -->
<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav class="navbar">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/users">Users</RouterLink>
    <RouterLink to="/todos">Todos</RouterLink>
  </nav>

  <main>
    <RouterView />
  </main>
</template>
```

> Ghi chú: Với các route động như `/users/:id`, chúng ta sẽ học ở **bài 14**; cách dùng nâng cao của `<RouterLink>` và `useRouter()` sẽ học ở **bài 16**.

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `app.use(router)` SAU `app.mount('#app')`

```ts
// ❌ Sai: mount xong mới gắn router → <RouterView /> chưa hiểu là gì khi render lần đầu
const app = createApp(App)
app.mount('#app')
app.use(router)

// ✅ Đúng: luôn gắn router TRƯỚC khi mount
const app = createApp(App)
app.use(router)
app.mount('#app')
```

**Vì sao:** Vue cần plugin router sẵn sàng trước khi biên dịch và render cây component gốc lần đầu.

### Lỗi 2. Quên đặt `<RouterView />` trong `App.vue`

```vue
<!-- ❌ Sai: đổi URL nhưng màn hình không hiển thị view nào cả -->
<template>
  <nav>
    <RouterLink to="/users">Users</RouterLink>
  </nav>
</template>

<!-- ✅ Đúng: phải có <RouterView /> để render component con tương ứng -->
<template>
  <nav><RouterLink to="/users">Users</RouterLink></nav>
  <RouterView />
</template>
```

**Vì sao:** `<RouterView />` chính là nơi Vue Router gắn component khớp với URL hiện tại.

### Lỗi 3. Dùng thẻ `<a href="/users">` thường thay vì `<RouterLink>`

```vue
<!-- ❌ Sai: làm trình duyệt reload lại toàn bộ trang web như web cổ điển -->
<a href="/users">Users</a>

<!-- ✅ Đúng: dùng <RouterLink> để chuyển trang mượt kiểu SPA -->
<RouterLink to="/users">Users</RouterLink>
```

**Vì sao:** Thẻ `<a>` mặc định kích hoạt tải lại trang từ server, làm mất toàn bộ state trong bộ nhớ JS.

### Lỗi 4. Quên dấu `/` ở đầu `path` của route cấp cao nhất

```ts
// ❌ Sai: path gốc thiếu dấu / dẫn đến không khớp URL chuẩn
const routes = [{ path: 'users', component: UsersView }]

// ✅ Đúng: route top-level luôn bắt đầu bằng /
const routes = [{ path: '/users', component: UsersView }]
```

**Vì sao:** Chỉ các route con (`children`, học ở bài 15) mới viết đường dẫn tương đối không có `/` ở đầu.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Vue Router 4** là thư viện định tuyến chính chủ cho Vue 3 giúp xây dựng SPA mượt mà không tải lại trang.
- Khai báo router ở `src/router/index.ts` bằng `createRouter({ history: createWebHistory(), routes })`.
- Gọi **`app.use(router)` trước `app.mount('#app')`** trong `src/main.ts`.
- Đặt **`<RouterView />`** ở nơi muốn hiển thị nội dung từng trang, và dùng **`<RouterLink to="...">`** để điều hướng nội bộ.
- Khi deploy URL sạch (`createWebHistory`), nhớ cấu hình server fallback về `index.html`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Installation](https://router.vuejs.org/installation.html): đối chiếu lệnh cài đặt `vue-router@4` ở mục 2.
- [Vue Router: Getting Started](https://router.vuejs.org/guide/): đối chiếu `createRouter`, `createWebHistory`, `app.use(router)`, `<RouterLink>` và `<RouterView>` ở mục 3–4.

Bài tiếp theo: **14. Dynamic Routes (`:id` và `useRoute`)**.
