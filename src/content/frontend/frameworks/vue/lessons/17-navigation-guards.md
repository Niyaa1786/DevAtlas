---
title: "Navigation Guards: chặn, chuyển hướng và dọn dẹp khi đổi trang"
navTitle: "Navigation guards"
level: core
course: vue
part: "Part B: Vue Router"
order: 17
goals:
  - "Hiểu navigation guard là gì và khi nào nên dùng để chặn hoặc chuyển hướng người dùng."
  - "Tự viết được guard toàn cục `router.beforeEach` dùng `meta` để bắt buộc đăng nhập, và `afterEach` để đổi tiêu đề trang."
  - "Biết dùng `onBeforeRouteLeave` để hỏi xác nhận khi người dùng rời trang có dữ liệu chưa lưu."
docs:
  - label: "Vue Router: Navigation Guards"
    url: "https://router.vuejs.org/guide/advanced/navigation-guards.html"
quiz:
  - question: "Trong router.beforeEach((to, from) => { ... }), muốn chặn hẳn lần điều hướng này thì guard phải làm gì?"
    options: ["return true", "return false", "throw 'cancel'", "Không làm gì cả"]
    answer: 1
    explanation: "Trả về false sẽ huỷ điều hướng. Trả về undefined hoặc true nghĩa là cho đi tiếp. Trả về một route location (ví dụ { name: 'login' }) nghĩa là chuyển hướng sang nơi khác."
  - question: "Vì sao guard chuyển hướng sang trang đăng nhập phải kiểm tra thêm to.name !== 'login'?"
    options: ["Để trang login tải nhanh hơn", "Để tránh vòng lặp chuyển hướng vô hạn", "Vì Vue Router bắt buộc như vậy", "Để lưu lại trang đã xem"]
    answer: 1
    explanation: "Nếu chưa đăng nhập mà guard luôn chuyển sang login, thì chính lần đi tới login cũng bị chặn và chuyển tiếp, lặp mãi không dừng."
  - question: "Route /users/:id có beforeEnter. Người dùng đi từ /users/2 sang /users/3. beforeEnter có chạy lại không?"
    options: ["Có, vì URL đã đổi", "Có, nhưng chỉ khi đổi query", "Không, vì chỉ đổi params, chưa rời route", "Không bao giờ chạy"]
    answer: 2
    explanation: "beforeEnter chỉ chạy khi đi VÀO route từ một route khác. Đổi params, query hay hash trên cùng route thì không kích hoạt. Muốn bắt trường hợp này dùng onBeforeRouteUpdate hoặc guard toàn cục."
---

## 1. Mục tiêu bài học

- **Hiểu** navigation guard là gì và khi nào nên dùng để chặn hoặc chuyển hướng người dùng.
- **Tự viết được** guard toàn cục `router.beforeEach` dùng `meta` để bắt buộc đăng nhập, và `afterEach` để đổi tiêu đề trang.
- **Biết** dùng `onBeforeRouteLeave` để hỏi xác nhận khi người dùng rời trang có dữ liệu chưa lưu.

## 2. Giải thích

### Navigation guard là gì?

Mỗi lần người dùng bấm `RouterLink` hoặc bạn gọi `router.push()`, Vue Router sẽ thực hiện một **điều hướng** (navigation): đổi từ trang hiện tại sang trang đích. **Navigation guard** (tạm dịch: "chốt chặn điều hướng") là một hàm bạn gắn vào quá trình đó để quyết định: cho đi tiếp, chặn lại, hoặc đưa sang nơi khác.

Hãy tưởng tượng một **sân bay**. Trước khi lên máy bay, bạn đi qua nhiều chốt: soát vé ở cổng, kiểm tra an ninh, rồi mới được vào khu vực chờ. Nhân viên ở mỗi chốt có thể cho qua, giữ lại, hoặc chỉ sang quầy khác (ví dụ "vé chưa check-in, mời sang quầy 5"). Sau khi bạn đã lên máy bay, còn có người ghi sổ "hành khách này đã bay". Guard trong Vue Router hoạt động y hệt: có chốt **trước khi vào**, chốt **khi rời đi**, và bước **ghi sổ sau khi đã đến nơi**.

### Vì sao cần guard?

Không có guard, ai biết URL `/admin` cũng gõ vào xem được, và người dùng đang sửa dở form có thể lỡ tay bấm sang trang khác làm mất hết dữ liệu. Guard giải quyết các việc rất thường gặp:

- Trang yêu cầu đăng nhập: chưa đăng nhập thì chuyển sang `/login`.
- Trang chỉ dành cho admin: không đủ quyền thì chặn.
- Rời trang khi còn dữ liệu chưa lưu: hỏi xác nhận trước.
- Đổi tiêu đề tab trình duyệt hoặc gửi thống kê sau mỗi lần đổi trang.

> **Lưu ý quan trọng:** guard chạy ở phía trình duyệt, nên chỉ giúp trải nghiệm người dùng tốt hơn. Nó **không phải** lớp bảo mật thật. Kiểm tra quyền thật sự luôn phải làm ở server.

### Ba vị trí đặt guard

| Vị trí | Hàm | Khi nào chạy | Mức độ dùng |
| --- | --- | --- | --- |
| Toàn cục (trước) | `router.beforeEach` | Mọi lần điều hướng, trước khi xác nhận | Hằng ngày |
| Toàn cục (sau) | `router.afterEach` | Sau khi điều hướng đã xong | Hằng ngày |
| Theo route | `beforeEnter` | Khi đi VÀO route đó | Thỉnh thoảng |
| Trong component | `onBeforeRouteLeave` | Khi sắp RỜI route của component | Hằng ngày |

Ngoài ra còn `router.beforeResolve` (chạy rất muộn, sau khi component bất đồng bộ đã tải xong) và `onBeforeRouteUpdate` (khi cùng component được dùng lại nhưng params đổi). Hai hàm này ít gặp hơn, bài này chỉ nhắc ở phần "Thứ tự chạy".

### Guard nhận gì và trả về gì?

Mọi guard (trừ `afterEach`) nhận hai tham số: `to` (route đang muốn đến) và `from` (route hiện tại). Giá trị trả về quyết định kết quả:

| Trả về | Kết quả |
| --- | --- |
| `undefined` hoặc `true` (hoặc không trả gì) | Cho đi tiếp |
| `false` | Huỷ điều hướng, giữ nguyên ở trang hiện tại |
| Một route location, ví dụ `{ name: 'login' }` hoặc `'/login'` | Chuyển hướng sang nơi đó, giống gọi `router.push()` |

Guard có thể là hàm `async`: Vue Router sẽ chờ nó xong rồi mới đi tiếp.

> **Về tham số `next`:** các bài hướng dẫn cũ còn dùng tham số thứ ba `next()`. Tài liệu hiện tại đánh dấu cách này là **deprecated** (từ Vue Router 5.0.3 sẽ có cảnh báo ở môi trường dev) và khuyên trả giá trị trực tiếp. Bài này chỉ dạy cách `return`.

## 3. Cú pháp

### 3.1. Guard toàn cục `router.beforeEach`

**Lớp 1. Cú pháp tổng quát**

```ts
<routerName>.beforeEach((<to>, <from>) => {
  // kiểm tra điều kiện
  return <result>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<routerName>` | Instance bạn tạo bằng `createRouter(...)` | Có | tên biến |
| `beforeEach` | Đăng ký guard chạy trước MỌI lần điều hướng | Có | hàm |
| `<to>` | Route đích (đã chuẩn hoá): có `path`, `name`, `params`, `query`, `meta`... | Có | `RouteLocationNormalized` |
| `<from>` | Route hiện tại, nơi người dùng đang đứng | Có | `RouteLocationNormalized` |
| `<result>` | `false` (huỷ), route location (chuyển hướng), hoặc `undefined`/`true` (cho qua) | Tuỳ chọn | `boolean \| RouteLocationRaw \| void` |

> **Ký hiệu lạ lần đầu gặp:** `(to, from) => { ... }` là *arrow function* (hàm mũi tên). Dấu `\|` trong cột Kiểu nghĩa là "hoặc".

**Đọc từ trái sang phải**

```
router.beforeEach((to, from) => { return { name: 'login' } })
│      │            │   │                 └─ trả về route location: chuyển hướng
│      │            │   └─ route hiện tại
│      │            └─ route đích
│      └─ đăng ký guard chạy trước mọi điều hướng
└─ instance từ createRouter()
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
router.beforeEach((to, from) => {
  console.log(`Going from ${from.path} to ${to.path}`)
  // không return gì: cho đi tiếp
})
```

**Lớp 3b. Ví dụ thực tế** (chặn trang cần đăng nhập, đúng domain User)

```ts
import { createRouter, createWebHistory } from 'vue-router'
import { isLoggedIn } from '@/composables/useAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue') },
    { path: '/profile', name: 'profile', component: () => import('@/views/ProfileView.vue') },
  ],
})

router.beforeEach((to) => {
  // Chưa đăng nhập mà vào /profile thì chuyển sang login
  if (!isLoggedIn() && to.name === 'profile') {
    return { name: 'login' }
  }
})

export default router
```

Ví dụ trên chỉ canh đúng một trang. Muốn canh nhiều trang mà không phải liệt kê từng tên, ta dùng `meta` ở mục tiếp theo.

### 3.2. Đánh dấu trang bằng `meta` rồi kiểm tra trong guard

`meta` là một object tuỳ ý bạn gắn vào route để "dán nhãn". Guard đọc nhãn đó qua `to.meta`.

**Lớp 1. Cú pháp tổng quát**

```ts
// 1) Dán nhãn lên route
{ path: '<routePath>', component: <ComponentName>, meta: { <metaKey>: <metaValue> } }

// 2) Đọc nhãn trong guard
<routerName>.beforeEach((to) => {
  if (to.meta.<metaKey> && <failCondition> && to.name !== '<redirectRouteName>') {
    return { name: '<redirectRouteName>' }
  }
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `meta` | Object chứa nhãn tự đặt cho route | Tuỳ chọn | `object` |
| `<metaKey>` | Tên nhãn, ví dụ `requiresAuth` | Có (nếu dùng meta) | `string` |
| `<metaValue>` | Giá trị nhãn, ví dụ `true` | Có | `boolean`, `string`... |
| `<failCondition>` | Điều kiện không đạt, ví dụ chưa đăng nhập | Có | biểu thức `boolean` |
| `to.name !== '<redirectRouteName>'` | Điều kiện chống vòng lặp: không chuyển hướng nếu đã đang ở trang đích chuyển hướng | **Rất nên có** | biểu thức `boolean` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
const routes = [
  { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresAuth: true } },
  { path: '/login', name: 'login', component: LoginView },
]

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    return { name: 'login' }
  }
})
```

**Lớp 3b. Ví dụ thực tế** (có kiểu cho `meta`, nhớ trang định vào để quay lại sau khi đăng nhập)

Mặc định `to.meta` có kiểu rộng. Để TypeScript hiểu nhãn của bạn, khai báo thêm kiểu cho `RouteMeta` (file `src/router/meta.d.ts` hoặc ngay trong file router):

```ts
import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean // trang cần đăng nhập
    title?: string // tiêu đề tab trình duyệt
  }
}
```

Rồi viết guard:

```ts
router.beforeEach((to) => {
  const needLogin = to.meta.requiresAuth === true
  // to.name !== 'login' để tránh vòng lặp vô hạn
  if (needLogin && !isLoggedIn() && to.name !== 'login') {
    return {
      name: 'login',
      query: { redirect: to.fullPath }, // lưu trang định vào
    }
  }
})
```

> **Ký hiệu lạ:** `declare module 'vue-router' { interface RouteMeta { ... } }` là cách TypeScript cho phép *mở rộng* kiểu có sẵn của một thư viện. `?` sau tên thuộc tính nghĩa là "có thể không có". `to.fullPath` là đường dẫn đầy đủ gồm cả query và hash.

### 3.3. Hook `router.afterEach`

`afterEach` chạy **sau khi** điều hướng đã hoàn tất. Nó không có quyền chặn hay chuyển hướng, chỉ dùng để làm việc phụ như đổi tiêu đề trang hoặc gửi thống kê.

**Lớp 1. Cú pháp tổng quát**

```ts
<routerName>.afterEach((<to>, <from>, <failure>) => {
  // việc phụ sau khi điều hướng
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<to>` / `<from>` | Route đích / route trước đó | Có | `RouteLocationNormalized` |
| `<failure>` | Có giá trị khi điều hướng thất bại (bị chặn, bị huỷ...); không có khi thành công | Tuỳ chọn | `NavigationFailure \| void` |
| Giá trị trả về | Không có tác dụng: không chặn hay chuyển hướng được | Không | không |

**Lớp 3a. Ví dụ tối thiểu**

```ts
router.afterEach((to) => {
  console.log('Arrived at', to.fullPath)
})
```

**Lớp 3b. Ví dụ thực tế** (đổi tiêu đề tab theo `meta.title`)

```ts
router.afterEach((to, from, failure) => {
  // Chỉ đổi tiêu đề khi điều hướng thành công
  if (!failure && typeof to.meta.title === 'string') {
    document.title = to.meta.title
  }
})
```

### 3.4. Guard riêng của từng route: `beforeEnter`

Nếu chỉ một vài route cần kiểm tra, bạn có thể đặt guard ngay trong cấu hình route.

**Lớp 1. Cú pháp tổng quát**

```ts
{
  path: '<routePath>',
  component: <ComponentName>,
  beforeEnter: (<to>, <from>) => {
    return <result>
  },
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `beforeEnter` | Guard chỉ chạy khi đi VÀO route này từ route khác | Tuỳ chọn | hàm hoặc mảng hàm |
| `<to>` / `<from>` | Giống `beforeEach` | Có | `RouteLocationNormalized` |
| `<result>` | Giống `beforeEach`: `false`, route location, hoặc không trả gì | Tuỳ chọn | như trên |

**Lớp 3. Ví dụ cụ thể**

```ts
const routes = [
  {
    path: '/users/:id',
    name: 'user-detail',
    component: UserDetailView,
    beforeEnter: (to) => {
      // id phải là số, nếu không thì quay về danh sách
      if (!/^\d+$/.test(String(to.params.id))) {
        return { name: 'users' }
      }
    },
  },
]
```

Lưu ý: `beforeEnter` **không** chạy khi chỉ đổi `params`, `query` hay `hash` trên cùng route (ví dụ `/users/2` sang `/users/3`). Với route cha có `children`, `beforeEnter` đặt ở cha cũng không chạy khi chuyển qua lại giữa các con cùng cha.

### 3.5. Guard trong component: `onBeforeRouteLeave`

Dùng trong `<script setup>` để chặn người dùng rời trang khi còn dữ liệu chưa lưu. Hàm này import từ `vue-router`.

**Lớp 1. Cú pháp tổng quát**

```ts
import { onBeforeRouteLeave } from 'vue-router'

onBeforeRouteLeave((<to>, <from>) => {
  return <result>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `onBeforeRouteLeave` | Đăng ký guard chạy khi sắp rời route của component này | Có | hàm (composable) |
| `<to>` | Route đích mà người dùng sắp đến | Có | `RouteLocationNormalized` |
| `<from>` | Route hiện tại (chính trang này) | Có | `RouteLocationNormalized` |
| `<result>` | `false` để ở lại, không trả gì để cho rời đi | Tuỳ chọn | `boolean \| void` |

Hàm này chỉ dùng được bên trong `setup`/`<script setup>` của component được router render. Guard tự bị gỡ khi component bị huỷ.

**Lớp 3a. Ví dụ tối thiểu**

```ts
onBeforeRouteLeave(() => {
  const ok = window.confirm('Leave this page?')
  if (!ok) return false
})
```

**Lớp 3b. Ví dụ thực tế** (form sửa User, cảnh báo khi có thay đổi chưa lưu)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'

const name = ref('')
const isDirty = ref(false) // true khi người dùng đã sửa mà chưa lưu

function onInput(): void {
  isDirty.value = true
}

function save(): void {
  // ... gọi API lưu ở đây
  isDirty.value = false
}

onBeforeRouteLeave(() => {
  if (!isDirty.value) return // không có gì chưa lưu: cho đi
  const ok = window.confirm('You have unsaved changes. Leave anyway?')
  if (!ok) return false // ở lại trang
})
</script>

<template>
  <input v-model="name" placeholder="User name" @input="onInput" />
  <button type="button" @click="save">Save</button>
</template>
```

### 3.6. Thứ tự chạy (để hình dung toàn cảnh)

Khi một điều hướng xảy ra, các chốt chạy theo thứ tự sau (theo tài liệu chính chủ):

1. `beforeRouteLeave` của component sắp rời đi (chính là `onBeforeRouteLeave`).
2. `beforeEach` toàn cục.
3. `beforeRouteUpdate` của component được dùng lại (khi chỉ đổi params).
4. `beforeEnter` trong cấu hình route.
5. Tải các component bất đồng bộ (lazy-load, xem bài 18).
6. `beforeRouteEnter` (chỉ có ở Options API), rồi `beforeResolve` toàn cục.
7. Điều hướng được xác nhận.
8. `afterEach` toàn cục, rồi DOM cập nhật.

Chỉ cần nhớ: **rời trước, kiểm tra chung, kiểm tra riêng, xác nhận, rồi mới ghi sổ**.

## 4. Lỗi thường gặp

### Lỗi 1. Chuyển hướng không có điều kiện dừng (vòng lặp vô hạn)

```ts
// ❌ Sai: đi tới login cũng bị chuyển tiếp sang login, lặp mãi
router.beforeEach((to) => {
  if (!isLoggedIn()) {
    return { name: 'login' }
  }
})

// ✅ Đúng: bỏ qua nếu đã đang ở trang login
router.beforeEach((to) => {
  if (!isLoggedIn() && to.name !== 'login') {
    return { name: 'login' }
  }
})
```

**Vì sao:** chuyển hướng tạo ra một lần điều hướng mới, và lần mới này lại đi qua guard. Nếu điều kiện vẫn đúng, vòng lặp không bao giờ dừng.

### Lỗi 2. Quên `return` khi muốn chuyển hướng

```ts
// ❌ Sai: tạo object nhưng không trả về, điều hướng vẫn đi tiếp
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    { name: 'login' }
  }
})

// ✅ Đúng
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    return { name: 'login' }
  }
})
```

**Vì sao:** Vue Router chỉ biết bạn muốn gì qua giá trị `return`. Không trả gì nghĩa là "cho đi tiếp".

### Lỗi 3. Dùng `next()` kiểu cũ rồi gọi sai số lần

```ts
// ❌ Sai: nếu chưa đăng nhập thì next bị gọi hai lần
router.beforeEach((to, from, next) => {
  if (to.name !== 'login' && !isLoggedIn()) next({ name: 'login' })
  next()
})

// ✅ Đúng: bỏ tham số next, chỉ return giá trị
router.beforeEach((to) => {
  if (to.name !== 'login' && !isLoggedIn()) return { name: 'login' }
})
```

**Vì sao:** khi guard khai báo `next`, Vue Router bắt buộc nó phải được gọi đúng một lần cho mỗi nhánh chạy. Gọi hai lần hoặc không gọi sẽ làm điều hướng treo hoặc báo lỗi. Cách `return` đơn giản hơn và là cách tài liệu mới khuyên dùng.

### Lỗi 4. Tưởng `beforeEnter` chạy khi đổi `params`

```ts
// ❌ Sai: mong muốn "mỗi lần đổi id đều kiểm tra", nhưng /users/2 -> /users/3 không kích hoạt
{
  path: '/users/:id',
  component: UserDetailView,
  beforeEnter: (to) => { /* kiểm tra id */ },
}

// ✅ Đúng: kiểm tra trong guard toàn cục (chạy mỗi lần điều hướng)
router.beforeEach((to) => {
  if (to.name === 'user-detail' && !/^\d+$/.test(String(to.params.id))) {
    return { name: 'users' }
  }
})
```

**Vì sao:** `beforeEnter` chỉ chạy khi vào route từ một route khác. Đổi `params`, `query`, `hash` trên cùng route không tính là "vào lại".

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Navigation guard là chốt chặn trong quá trình điều hướng: trả `false` để huỷ, trả route location để chuyển hướng, không trả gì để cho đi tiếp.
- `router.beforeEach((to, from) => ...)` chạy trước mọi điều hướng. Kết hợp với `meta` (ví dụ `requiresAuth`) để canh nhiều trang cùng lúc, và luôn có điều kiện chống vòng lặp.
- `router.afterEach` chạy sau khi xong, không chặn được, dùng để đổi tiêu đề trang hoặc gửi thống kê.
- `beforeEnter` chỉ chạy khi vào route từ route khác; `onBeforeRouteLeave` dùng trong component để hỏi xác nhận khi còn dữ liệu chưa lưu.
- Guard chỉ cải thiện trải nghiệm ở phía trình duyệt, không thay thế việc kiểm tra quyền ở server. Tránh dùng tham số `next` kiểu cũ.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router. Bạn nên mở trang dưới đây để đối chiếu:

- [Vue Router: Navigation Guards](https://router.vuejs.org/guide/advanced/navigation-guards.html): đối chiếu toàn bộ bài, gồm giá trị trả về của guard (mục 2), `beforeEach`/`afterEach` (3.1 đến 3.3), `beforeEnter` (3.4), `onBeforeRouteLeave` (3.5) và thứ tự chạy (3.6). Trang gốc còn nói thêm về `router.beforeResolve`, guard của Options API (`beforeRouteEnter`) và dùng `inject()` trong guard, những phần ít dùng nên bài này chưa dạy.

Bài tiếp theo: **18. Lazy loading routes** (tải component của route theo yêu cầu, giúp trang đầu tải nhanh hơn).
