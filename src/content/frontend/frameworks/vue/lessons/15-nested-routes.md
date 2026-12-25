---
title: "Nested Routes: Route lồng nhau với children và <RouterView />"
navTitle: "Nested routes"
level: core
course: vue
part: "Part B: Vue Router"
order: 15
goals:
  - "Hiểu khi nào dùng Nested Routes (ví dụ layout có sidebar/tab cố định và chỉ thay phần nội dung con bên trong)."
  - "Biết cấu hình mảng children với path tương đối (không có '/' ở đầu) và route con mặc định (path: '')."
  - "Biết đặt <RouterView /> lồng bên trong component Cha để hiển thị đúng các route con."
docs:
  - label: "Vue Router: Nested Routes"
    url: "https://router.vuejs.org/guide/essentials/nested-routes.html"
  - label: "Vue Router: Getting Started"
    url: "https://router.vuejs.org/guide/"
quiz:
  - question: "Với route cha path: '/users/:id', route con nào dưới đây khớp đúng URL /users/1/posts?"
    options: ["path: '/posts'", "path: 'posts'", "path: '/users/posts'", "path: './posts'"]
    answer: 1
    explanation: "Trong mảng children, đường dẫn con viết tương đối KHÔNG có dấu `/` ở đầu. Nếu viết '/posts', Vue Router hiểu là URL gốc /posts."
  - question: "Muốn hiển thị một component con mặc định ngay khi người dùng vào /users/1 (chưa chọn tab con nào), bạn khai báo path của route con đó là gì?"
    options: ["path: '/'", "path: 'index'", "path: '' (chuỗi rỗng)", "path: 'default'"]
    answer: 2
    explanation: "Route con có path: '' đóng vai trò mặc định bên trong <RouterView /> của component cha."
  - question: "Vì sao bạn đã cấu hình đúng children trong router nhưng khi truy cập /users/1/posts vẫn không thấy component con hiện ra?"
    options: ["Do thiếu <RouterView /> bên trong component cha UserLayout.vue", "Do chưa cài Pinia", "Do Vue Router chỉ hỗ trợ 1 cấp route", "Do phải dùng <RouterLink> thay cho children"]
    answer: 0
    explanation: "Mỗi cấp route lồng nhau cần một thẻ <RouterView /> tương ứng trong component cha để làm chỗ gắn component con."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của *Nested Routes* khi xây dựng bố cục nhiều tầng (Dashboard có sidebar cố định, trang User có các tab Hồ sơ / Bài viết).
- **Biết** khai báo mảng `children` với đường dẫn tương đối và route con mặc định (`path: ''`).
- **Biết** đặt `<RouterView />` bên trong component Cha để hiển thị đúng các trang con.

## 2. Giải thích

### Nested Routes là gì?

Hầu hết ứng dụng thực tế không phải lúc nào cũng thay toàn bộ màn hình khi đổi URL. Ví dụ trong trang cá nhân của một User: URL `/users/1/profile` và `/users/1/posts` đều **giữ nguyên phần đầu (tên User, avatar, thanh tab)**, và chỉ thay đổi vùng nội dung phía dưới giữa *Hồ sơ* và *Bài viết*. Tương tự, trang `/dashboard/users` và `/dashboard/todos` đều giữ nguyên thanh sidebar bên trái. **Nested Routes** cho phép bạn diễn đạt cấu trúc lồng nhau này ngay trong cấu hình router.

Hãy tưởng tượng một **bộ hộp lồng nhau (búp bê Nga)**. Hộp ngoài cùng là **`App.vue`** (chứa Navbar trên cùng và `<RouterView />` cấp 1). Hộp ở giữa là **`UserLayout.vue`** (chứa thông tin User + thanh Tab + `<RouterView />` cấp 2). Hộp trong cùng là **`UserProfile.vue`** hoặc **`UserPosts.vue`**. Khi URL đổi từ `/users/1/profile` sang `/users/1/posts`, chỉ có chiếc hộp trong cùng được tráo ra — hai hộp bên ngoài đứng yên nguyên vẹn.

### Vì sao không lặp lại layout bằng tay trong từng trang con?

Nếu không dùng `children`, bạn sẽ phải import `UserHeader` và `UserTabs` vào đầu cả `UserProfile.vue`, `UserPosts.vue`, `UserTodos.vue`. Mỗi khi đổi tab, cả header lẫn tabs lại bị huỷ và dựng lại (mất vị trí cuộn, có thể gọi lại API thông tin User). Nested Routes giải quyết triệt để vấn đề đó.

### So sánh nhanh: Flat Routes vs Nested Routes

| Tiêu chí | Flat Routes (ngang hàng) | Nested Routes (`children`) |
| --- | --- | --- |
| Cấu hình `routes` | `/users/:id/profile`, `/users/:id/posts` tách rời | Chung cha `/users/:id`, khai báo `children: [...]` |
| Layout chung (Header / Sidebar) | Phải import lặp lại ở từng View | **Viết 1 lần** trong component Cha |
| Khi chuyển giữa 2 tab con | Dựng lại toàn bộ màn hình | Chỉ thay `<RouterView />` bên trong Cha |
| Số thẻ `<RouterView />` | Chỉ 1 thẻ ở `App.vue` | Mỗi cấp Cha thêm 1 `<RouterView />` riêng |

## 3. Cú pháp

### 3.1. Khai báo `children` trong `routes`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/router/index.ts
const routes = [
  {
    path: '/<parentPath>',
    component: <ParentLayout>,
    children: [
      { path: '', name: '<defaultChildName>', component: <DefaultChildView> },
      { path: '<childSegment>', name: '<childName>', component: <ChildView> },
    ],
  },
]
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `path: '/<parentPath>'` | Tiền tố URL chung cho cả Cha lẫn các Con (bắt đầu bằng `/`) | Có | `string` |
| `component: <ParentLayout>` | Component khung bao ngoài (phải có `<RouterView />` bên trong) | Có | component Vue |
| `children` | Mảng các route con sẽ render bên trong `<RouterView />` của Cha | Có | `RouteRecordRaw[]` |
| `path: ''` | Route con mặc định khi người dùng truy cập đúng URL của Cha | Tuỳ chọn | chuỗi rỗng |
| `path: '<childSegment>'` | Đường dẫn tương đối **KHÔNG có `/` ở đầu** (tự ghép sau cha) | Có | `string` |

**Đọc từ trái sang phải**

```
{ path: 'posts', name: 'user-posts', component: UserPosts }
│ │              │                   └─ render vào <RouterView /> trong UserLayout
│ │              └─ tên duy nhất (nên đặt khác với route khác trong toàn app)
│ └─ KHÔNG có `/` ở đầu → tự ghép thành /users/:id/posts
└─ bản ghi route nằm trong mảng `children` của route /users/:id
```

**Lớp 3a. Ví dụ tối thiểu** (trang `/users/:id` có 2 tab con)

```ts
// src/router/index.ts
import UserLayout from '@/views/UserLayout.vue'
import UserProfile from '@/views/UserProfile.vue'
import UserPosts from '@/views/UserPosts.vue'

const routes = [
  {
    path: '/users/:id',
    component: UserLayout,
    children: [
      { path: '', name: 'user-profile', component: UserProfile },
      { path: 'posts', name: 'user-posts', component: UserPosts },
    ],
  },
]
```

**Lớp 3b. Ví dụ thực tế** (Dashboard có sidebar cố định và 2 trang con `users`, `todos`)

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '@/views/DashboardLayout.vue'
import DashboardOverview from '@/views/DashboardOverview.vue'
import UsersView from '@/views/UsersView.vue'
import TodosView from '@/views/TodosView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/dashboard',
      component: DashboardLayout,
      children: [
        { path: '', name: 'dashboard-home', component: DashboardOverview },
        { path: 'users', name: 'dashboard-users', component: UsersView },
        { path: 'todos', name: 'dashboard-todos', component: TodosView },
      ],
    },
  ],
})
```

### 3.2. Đặt `<RouterView />` lồng bên trong component Cha

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- <ParentLayout>.vue -->
<template>
  <div class="layout">
    <nav><!-- Thanh tab hoặc sidebar dùng chung --></nav>
    <section class="content">
      <RouterView />
    </section>
  </div>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<nav>` | Khu vực dùng chung (sidebar, header user, thanh tab) giữ nguyên khi đổi trang con | Tuỳ bố cục | HTML / `<RouterLink>` |
| `<RouterView />` | Điểm gắn component con (`DashboardOverview`, `UsersView`, `TodosView`...) | **Bắt buộc** | thẻ Vue Router |

**Lớp 3. Ví dụ cụ thể** (`UserLayout.vue` hiển thị tab Hồ sơ và Bài viết cho đúng `userId`)

```vue
<!-- src/views/UserLayout.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
const userId = computed(() => String(route.params.id ?? ''))
</script>

<template>
  <div class="user-page">
    <h1>User #{{ userId }}</h1>
    <nav class="tabs">
      <RouterLink :to="`/users/${userId}`">Profile</RouterLink>
      <RouterLink :to="`/users/${userId}/posts`">Posts</RouterLink>
    </nav>
    <div class="tab-content">
      <RouterView />
    </div>
  </div>
</template>
```

> Ghi chú: Với tính năng ít dùng hơn như hiển thị nhiều `<RouterView name="...">` song song (*Named Views*), xem thêm trong tài liệu chính chủ `Vue Router`.

## 4. Lỗi thường gặp

### Lỗi 1. Thêm dấu `/` ở đầu `path` của route con trong `children`

```ts
// ❌ Sai: có dấu `/` ở đầu → Vue Router coi là đường dẫn gốc `/posts`, KHÔNG phải `/users/:id/posts`
children: [
  { path: '/posts', component: UserPosts },
]

// ✅ Đúng: bỏ dấu `/` ở đầu để nối tương đối sau path của cha
children: [
  { path: 'posts', component: UserPosts },
]
```

**Vì sao:** Trong Vue Router, mọi `path` bắt đầu bằng `/` luôn được hiểu là đường dẫn tuyệt đối tính từ gốc tên miền.

### Lỗi 2. Quên đặt `<RouterView />` bên trong component Cha

```vue
<!-- ❌ Sai: UserLayout.vue chỉ có thanh tab, không có <RouterView /> -->
<template>
  <nav>
    <RouterLink to="/users/1/posts">Posts</RouterLink>
  </nav>
</template>

<!-- ✅ Đúng: đặt <RouterView /> tại nơi muốn hiện UserProfile / UserPosts -->
<template>
  <nav><RouterLink to="/users/1/posts">Posts</RouterLink></nav>
  <RouterView />
</template>
```

**Vì sao:** `<RouterView />` trong `App.vue` chỉ render cấp 1 (`UserLayout`). Component con cấp 2 bắt buộc phải có một `<RouterView />` riêng nằm bên trong `UserLayout`.

### Lỗi 3. Đặt `name` ở route Cha khi đã có route con mặc định `path: ''`

```ts
// ❌ Dễ nhầm: điều hướng bằng { name: 'user' } sẽ không hiển thị route con mặc định `path: ''`
{
  path: '/users/:id',
  name: 'user',
  component: UserLayout,
  children: [{ path: '', name: 'user-profile', component: UserProfile }],
}

// ✅ Đúng: đặt name ở route con mặc định `user-profile` và điều hướng tới tên đó
{
  path: '/users/:id',
  component: UserLayout,
  children: [{ path: '', name: 'user-profile', component: UserProfile }],
}
```

**Vì sao:** Theo tài liệu chính chủ Vue Router, khi điều hướng bằng `name` của route cha, route con mặc định (`path: ''`) sẽ không tự render.

### Lỗi 4. Đặt trùng `name` giữa hai route con khác nhau

```ts
// ❌ Sai: hai route ở hai nhánh khác nhau cùng tên 'overview' sẽ ghi đè nhau
children: [{ path: '', name: 'overview', component: UsersOverview }]
// Ở nhóm khác:
children: [{ path: '', name: 'overview', component: TodosOverview }]

// ✅ Đúng: đặt tên rõ ràng theo tiền tố nhóm cha
children: [{ path: '', name: 'users-overview', component: UsersOverview }]
children: [{ path: '', name: 'todos-overview', component: TodosOverview }]
```

**Vì sao:** Tên route (`name`) là duy nhất trên toàn bộ instance router, không phân theo phạm vi cha–con.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Nested Routes** (`children`) giúp tái sử dụng layout cha (Sidebar, Header, Tabs) và chỉ thay nội dung con bên trong.
- Đường dẫn của route con trong `children` viết tương đối, **KHÔNG có `/` ở đầu** (`path: 'posts'`).
- Dùng **`path: ''`** cho route con mặc định; khi đó hãy đặt `name` ở route con thay vì ở route cha.
- Component Cha bắt buộc phải có thẻ **`<RouterView />`** riêng để hiển thị các route con.
- Luôn đặt `name` route duy nhất trong toàn bộ ứng dụng (ví dụ `user-profile`, `user-posts`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Nested Routes](https://router.vuejs.org/guide/essentials/nested-routes.html): đối chiếu `children`, `<RouterView />` lồng nhau, path tương đối không `/` và route con mặc định `path: ''` ở mục 2–4.
- [Vue Router: Getting Started](https://router.vuejs.org/guide/): đối chiếu cách gắn `<RouterView />` gốc ở `App.vue` liên quan đến ví dụ mục 2.

Bài tiếp theo: **16. Điều hướng bằng `<RouterLink>` và `useRouter()`**.
