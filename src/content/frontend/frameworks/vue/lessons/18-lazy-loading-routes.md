---
title: "Lazy loading routes: chỉ tải trang khi người dùng cần"
navTitle: "Lazy-loaded routes"
level: core
course: vue
part: "Part B: Vue Router"
order: 18
goals:
  - "Hiểu lazy loading route là gì và vì sao nó giúp trang đầu tải nhanh hơn."
  - "Tự viết được route dùng dynamic import `component: () => import('...')` thay cho import tĩnh."
  - "Phân biệt được lazy loading của route với async component (`defineAsyncComponent`) và biết khi nào dùng cái nào."
docs:
  - label: "Vue Router: Lazy Loading Routes"
    url: "https://router.vuejs.org/guide/advanced/lazy-loading.html"
quiz:
  - question: "Cách viết nào đúng để lazy load component cho route /about?"
    options: ["component: import('./AboutView.vue')", "component: () => import('./AboutView.vue')", "component: await import('./AboutView.vue')", "component: defineAsyncComponent('./AboutView.vue')"]
    answer: 1
    explanation: "component nhận một HÀM trả về Promise của component. Hàm này chỉ được gọi khi người dùng vào route lần đầu. Nếu viết import(...) không có hàm bọc ngoài, file bị tải ngay lập tức, mất tác dụng lazy loading (và router sẽ cảnh báo)."
  - question: "Vì sao import tĩnh `import AboutView from './AboutView.vue'` ở đầu file router làm hỏng lợi ích của lazy loading?"
    options: ["Vì nó làm TypeScript báo lỗi", "Vì component bị gộp vào bundle chính, tải ngay từ đầu", "Vì nó làm route không khớp URL", "Vì nó chỉ chạy được ở môi trường dev"]
    answer: 1
    explanation: "Import tĩnh nghĩa là bundler phải đóng gói component đó cùng file chính. Muốn tách thành chunk riêng, mọi nơi dùng component này đều phải dùng dynamic import, không còn import tĩnh nào khác."
  - question: "Có thể dùng defineAsyncComponent làm component của một route không?"
    options: ["Có, đây là cách khuyến nghị", "Không, route component chỉ cần là một hàm trả về dynamic import", "Chỉ được trong Vue Router 3", "Chỉ được khi route có children"]
    answer: 1
    explanation: "Tài liệu Vue Router nói rõ: không dùng async component làm route component. Async component vẫn dùng được BÊN TRONG một route component, còn bản thân route component chỉ cần là hàm dynamic import."
---

## 1. Mục tiêu bài học

- **Hiểu** lazy loading route là gì và vì sao nó giúp trang đầu tải nhanh hơn.
- **Tự viết được** route dùng dynamic import `component: () => import('...')` thay cho import tĩnh.
- **Phân biệt** được lazy loading của route với async component (`defineAsyncComponent`) và biết khi nào dùng cái nào.

## 2. Giải thích

### Lazy loading route là gì?

Khi bạn build app Vue, bundler (Vite) gom toàn bộ code thành một hoặc vài file JavaScript. Nếu mọi trang (Home, Users, Profile, Admin...) đều nằm chung một file, người dùng phải tải **cả app** chỉ để xem trang chủ. App càng lớn, lần tải đầu càng chậm.

**Lazy loading** (tạm dịch: "tải lười", tức tải khi cần) giải quyết việc này: code của mỗi trang được tách thành một file nhỏ riêng, gọi là **chunk**, và chỉ tải khi người dùng thật sự vào trang đó. Kỹ thuật tách này gọi là **code splitting**.

Hãy tưởng tượng việc **đi học**. Nếu mỗi sáng bạn nhét cả tủ sách vào cặp, cặp nặng trĩu và đi rất chậm. Thông minh hơn là chỉ mang sách của các môn hôm nay, môn nào cần thêm thì lấy sau. Lazy loading chính là "chỉ mang sách hôm nay": trang chủ nhẹ, trang nào cần mới tải thêm.

### Nó hoạt động thế nào?

Vue Router hỗ trợ sẵn **dynamic import** (`import()` dạng hàm, chuẩn của JavaScript, trả về một Promise). Thay vì đưa cho route một component đã import sẵn, bạn đưa cho nó một **hàm** biết cách đi lấy component. Theo tài liệu, router chỉ gọi hàm đó khi vào trang lần đầu tiên, rồi dùng bản đã tải cho các lần sau, nên không tải lại mỗi lần bấm.

### Nên dùng ở đâu?

Tài liệu chính chủ khuyên nên dùng dynamic import cho **tất cả** route. Đây là thói quen tốt và gần như không tốn thêm công sức, vì chỉ đổi cách viết một dòng.

### So sánh nhanh

| | Import tĩnh | Dynamic import (lazy) |
| --- | --- | --- |
| Cách viết | `import HomeView from '...'` | `() => import('...')` |
| Khi nào tải | Ngay lúc mở app | Lúc vào route lần đầu |
| Nằm ở đâu khi build | Gộp vào bundle chính | Chunk riêng |
| Phù hợp | Component dùng ở mọi nơi | Hầu hết các trang (view) |

### Cài đặt

Không cần cài thêm gì. Vue Router và Vite đã hỗ trợ sẵn dynamic import.

## 3. Cú pháp

### 3.1. Route với `component: () => import(...)`

**Lớp 1. Cú pháp tổng quát**

```ts
{
  path: '<routePath>',
  name: '<routeName>',
  component: () => import('<componentPath>'),
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<routePath>` | Đường dẫn URL của route | Có | `string` |
| `<routeName>` | Tên route, dùng khi chuyển hướng bằng `{ name: '...' }` | Tuỳ chọn | `string` |
| `() =>` | Hàm mũi tên bọc ngoài, giúp việc tải bị **hoãn** đến khi router gọi | Có | hàm |
| `import('<componentPath>')` | Dynamic import: tải file khi được gọi, trả về Promise của component | Có | `Promise` |
| `<componentPath>` | Đường dẫn tới file `.vue`, **phải ghi đủ đuôi `.vue`** | Có | `string` |

> **Ký hiệu lạ lần đầu gặp:** *Promise* là "lời hứa sẽ có kết quả sau", quen thuộc từ `async/await`. `@/` trong đường dẫn là *alias* trỏ tới thư mục `src/` (đã cấu hình trong `vite.config.ts`).

**Đọc từ trái sang phải**

```
component: () => import('@/views/UserListView.vue')
│          │  │  │      └─ đường dẫn tới file .vue (ghi đủ đuôi)
│          │  │  └─ dynamic import: tải file khi được gọi
│          │  └─ mũi tên: tạo hàm, hoãn việc tải
│          └─ hàm rỗng không tham số
└─ tuỳ chọn của route: component hiển thị khi khớp URL
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
const routes = [
  {
    path: '/about',
    component: () => import('@/views/AboutView.vue'),
  },
]
```

**Lớp 3b. Ví dụ thực tế** (router hoàn chỉnh, domain User)

```ts
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('@/views/UserListView.vue'),
    },
    {
      path: '/users/:id',
      name: 'user-detail',
      component: () => import('@/views/UserDetailView.vue'),
    },
  ],
})

// Nếu tải chunk thất bại (mất mạng...), báo lỗi thay vì im lặng
router.onError((error) => {
  console.error('Failed to load route', error)
})

export default router
```

Khi build, Vite sẽ tạo mỗi view một chunk riêng. Bạn có thể kiểm tra bằng cách chạy build và xem thư mục `dist/assets`: sẽ thấy nhiều file JS nhỏ thay vì một file lớn.

> Về `router.onError()`: tài liệu navigation guards nhắc hàm này nhận lỗi khi guard `throw`. Việc dùng nó để bắt lỗi tải chunk là hiểu biết sẵn có, **cần kiểm tra lại** ở phần `onError` trong API docs.

### 3.2. Async component bên trong route: `defineAsyncComponent`

Lazy loading route và **async component** của Vue trông giống nhau nhưng là hai tính năng khác nhau. Async component dùng để tải lười một component **nằm trong trang** (ví dụ một biểu đồ nặng), không dùng làm route.

**Lớp 1. Cú pháp tổng quát**

```ts
const <ComponentName> = defineAsyncComponent(() => import('<componentPath>'))
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<ComponentName>` | Tên component, dùng trong template như component bình thường | Có | tên biến (PascalCase) |
| `defineAsyncComponent` | Hàm của Vue, bọc hàm dynamic import thành component tải lười | Có | hàm (import từ `vue`) |
| `() => import('<componentPath>')` | Hàm trả về Promise của component, giống ở mục 3.1 | Có | hàm |

**Lớp 3. Ví dụ cụ thể** (một biểu đồ nặng nằm trong trang User, chỉ tải khi trang này được mở)

```vue
<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

// Biểu đồ nặng: chỉ tải khi trang này render nó
const UserActivityChart = defineAsyncComponent(
  () => import('@/components/UserActivityChart.vue')
)
</script>

<template>
  <h1>User dashboard</h1>
  <UserActivityChart />
</template>
```

**Quy tắc ghi nhớ:** `component` của route chỉ cần là hàm `() => import(...)`, **không** bọc thêm `defineAsyncComponent`. `defineAsyncComponent` dành cho component bên trong trang.

> Bài này viết `defineAsyncComponent` theo hiểu biết sẵn có (docs Vue Router chỉ nhắc để phân biệt). **Cần kiểm tra lại** các tuỳ chọn khác của nó (loading/error component, delay) ở phần async components của tài liệu Vue.

### 3.3. Biết thêm: gom nhiều component vào một chunk (tuỳ chọn)

Đôi khi bạn muốn các trang cùng nhóm (ví dụ ba trang của User) nằm chung một chunk để tải bằng một request. Với Vite, tài liệu chỉ cách cấu hình `build.rollupOptions.output.manualChunks` trong `vite.config`. Đây là phần ít dùng, bài này không đi sâu. Nếu cần, hãy đọc mục "Grouping Components in the Same Chunk" ở trang tài liệu gốc (xem mục 7).

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `import()` ngay, không bọc trong hàm

```ts
// ❌ Sai: component là một Promise, file bị tải ngay khi tạo router
{ path: '/users', component: import('@/views/UserListView.vue') }

// ✅ Đúng: bọc trong hàm mũi tên để hoãn việc tải
{ path: '/users', component: () => import('@/views/UserListView.vue') }
```

**Vì sao:** `component` cần một hàm để router tự quyết định khi nào gọi. Viết `import(...)` trần là chạy ngay lập tức, mất tác dụng lazy loading.

### Lỗi 2. Dùng `defineAsyncComponent` làm component của route

```ts
// ❌ Sai: tài liệu Vue Router nói không dùng async component làm route component
{
  path: '/users',
  component: defineAsyncComponent(() => import('@/views/UserListView.vue')),
}

// ✅ Đúng: chỉ cần hàm dynamic import
{
  path: '/users',
  component: () => import('@/views/UserListView.vue'),
}
```

**Vì sao:** lazy loading của route và async component là hai cơ chế riêng. Route đã tự biết xử lý hàm trả về Promise, bọc thêm là thừa và không được hỗ trợ.

### Lỗi 3. Vẫn import tĩnh cùng component ở nơi khác

```ts
// ❌ Sai: main.ts import tĩnh UserListView, nên nó bị gộp vào bundle chính
import UserListView from '@/views/UserListView.vue'
// ... và router lại lazy load chính file đó
{ path: '/users', component: () => import('@/views/UserListView.vue') }

// ✅ Đúng: chỉ dùng dynamic import cho view này ở mọi nơi
{ path: '/users', component: () => import('@/views/UserListView.vue') }
```

**Vì sao:** nếu bất kỳ nơi nào import tĩnh một file, bundler buộc phải đưa file đó vào bundle chính, và việc tách chunk riêng không còn ý nghĩa.

### Lỗi 4. Quên đuôi `.vue` trong đường dẫn

```ts
// ❌ Sai: Vite không tự đoán đuôi .vue
component: () => import('@/views/UserListView')

// ✅ Đúng: ghi đủ đuôi
component: () => import('@/views/UserListView.vue')
```

**Vì sao:** với file `.vue`, bundler cần đường dẫn đầy đủ. Thiếu đuôi sẽ báo lỗi không tìm thấy module khi chạy hoặc build.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Lazy loading route tách mỗi trang thành chunk riêng, chỉ tải khi người dùng vào trang lần đầu, giúp lần tải đầu nhẹ hơn.
- Cách viết: `component: () => import('@/views/XxxView.vue')`. Phải có hàm mũi tên bọc ngoài và ghi đủ đuôi `.vue`.
- Tài liệu chính chủ khuyên dùng dynamic import cho tất cả route.
- Không dùng `defineAsyncComponent` làm route component. Nó chỉ dành cho component nằm bên trong một trang.
- Chỉ cần một nơi import tĩnh cùng file là chunk riêng không còn tác dụng. Muốn gom nhiều trang vào một chunk thì cấu hình `manualChunks` (phần tuỳ chọn).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router. Bạn nên mở trang dưới đây để đối chiếu:

- [Vue Router: Lazy Loading Routes](https://router.vuejs.org/guide/advanced/lazy-loading.html): đối chiếu mục 3.1 (dynamic import cho route), mục "Lỗi thường gặp" số 2 (không dùng async component làm route component) và mục 3.3 (gom chunk với Vite `manualChunks`). Trang gốc còn nói về cấu hình webpack và việc dùng functional component làm route (cần `displayName`), những phần ít dùng nên bài này không dạy.

Phần `defineAsyncComponent` ở mục 3.2 được viết theo hiểu biết sẵn có, **cần kiểm tra lại** với tài liệu Vue về async components.

Bài tiếp theo: **19. Pinia intro** (bắt đầu Part C: Pinia, quản lý state dùng chung cho toàn app).
