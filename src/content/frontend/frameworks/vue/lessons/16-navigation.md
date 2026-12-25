---
title: "Điều hướng: RouterLink và useRouter"
navTitle: "Navigation"
level: core
course: vue
part: "Part B: Vue Router"
order: 16
goals:
  - "Hiểu khi nào dùng <RouterLink> (link khai báo trong template) và khi nào dùng useRouter() (điều hướng trong script sau một sự kiện)."
  - "Biết viết <RouterLink> với to dạng chuỗi và dạng object { name, params, query }, đồng thời nhận ra class active."
  - "Tự gọi được router.push, router.replace và router.back, tránh lỗi params bị bỏ qua khi đã truyền path."
docs:
  - label: "Vue Router: Programmatic Navigation"
    url: "https://router.vuejs.org/guide/essentials/navigation.html"
  - label: "Vue Router: Named Routes"
    url: "https://router.vuejs.org/guide/essentials/named-routes.html"
  - label: "Vue Router: Composition API"
    url: "https://router.vuejs.org/guide/advanced/composition-api.html"
quiz:
  - question: "Bấm một <RouterLink> tương đương với lời gọi nào?"
    options: ["router.replace(...)", "router.push(...)", "router.go(-1)", "router.back()"]
    answer: 1
    explanation: "Tài liệu Vue Router nói rõ: bấm <RouterLink> chính là gọi router.push. Lịch sử trình duyệt được thêm một mục mới, nên nút Back quay lại được trang trước."
  - question: "router.push({ path: '/users', params: { id: '1' } }) đưa trình duyệt tới URL nào?"
    options: ["/users/1", "/users?id=1", "/users", "/users/1?id=1"]
    answer: 2
    explanation: "Khi object đã có path, params bị bỏ qua. Muốn ghép id vào URL hãy dùng name kèm params, hoặc tự viết đủ path '/users/1'."
  - question: "Sau khi lưu form, bạn muốn tới trang User mà nút Back không quay lại form nữa. Bạn gọi hàm nào?"
    options: ["router.push(...)", "router.replace(...)", "router.forward()", "router.go(1)"]
    answer: 1
    explanation: "router.replace đổi URL nhưng không thêm mục lịch sử mới. router.push thì thêm một mục, nên Back sẽ quay lại form."
---

## 1. Mục tiêu bài học

- **Hiểu** khi nào dùng `<RouterLink>` và khi nào dùng `useRouter()`.
- **Biết** viết link bằng chuỗi hoặc object `{ name, params, query }`, và đọc class active trên link đang khớp.
- **Tự gọi** được `router.push`, `router.replace` và `router.back` đúng tình huống.

## 2. Giải thích

### Hai cách đổi trang, một ý nghĩa

Ở bài trước, URL đã khớp đúng component. Bài này trả lời câu hỏi tiếp theo: **làm sao người dùng (hoặc code của bạn) chuyển sang URL đó**. Vue Router có hai cửa:

- **`<RouterLink>`** viết trong template. Nó render thành thẻ `<a href="...">` thật. Người dùng bấm thì chuyển trang, không tải lại cả `index.html`.
- **`useRouter()`** lấy instance router trong `<script setup>`. Bạn gọi `router.push(...)` khi việc chuyển trang phụ thuộc vào code: lưu xong, bấm nút, request thành công.

Hai cửa này là một. Tài liệu chính chủ nói: bấm `<RouterLink :to="...">` tương đương gọi `router.push(...)`.

Hãy hình dung một toà nhà. **`<RouterLink>`** là **biển chỉ đường gắn sẵn trên tường**: ai đi ngang cũng thấy, bấm là vào đúng phòng. **`router.push`** là **bạn gọi lễ tân sau khi xong một việc** ("đã lưu Todo, đưa tôi sang trang chi tiết"). Cả hai đều dẫn tới cùng một hành lang URL. Khác nhau ở chỗ biển thì khai báo trước, còn cuộc gọi thì xảy ra lúc chạy.

### Vì sao không dùng thẻ `<a href>` thường?

`<a href="/users/1">` bắt trình duyệt **tải lại trang**. SPA mất state, gọi lại API, nháy trắng. `<RouterLink>` vẫn là thẻ `<a>` (nên Ctrl+click, click phải, `target="_blank"` vẫn mở tab mới như link bình thường), nhưng click trái thì Vue Router chặn tải lại và chỉ đổi component trong `<RouterView />`.

`useRouter()` tồn tại vì Composition API không có `this.$router`. Bạn gọi composable **một lần ở đầu `<script setup>`**, giữ biến `router`, rồi dùng trong hàm xử lý sự kiện. Đọc URL hiện tại vẫn là `useRoute()` (bài dynamic routes). Đổi URL là `useRouter()`.

### So sánh nhanh

| Cách | Khi nào dùng | Lịch sử trình duyệt |
| --- | --- | --- |
| `<RouterLink :to="...">` | Menu, danh sách User, tab — link biết trước | Thêm một mục (`push`) |
| `<RouterLink replace>` | Link mà Back không nên quay lại trang này | Ghi đè mục hiện tại |
| `router.push(...)` | Sau submit, sau `await`, trong hàm | Thêm một mục |
| `router.replace(...)` | Sau đăng nhập, sau lưu form | Ghi đè mục hiện tại |
| `router.back()` | Nút "Quay lại" | Lùi một mục, giống nút Back |

`router.push`, `router.replace` và `router.go` trả về một **Promise**. Promise đó xong khi điều hướng kết thúc, và reject nếu điều hướng không thành công. Với nút bấm thường bạn không cần `await`. Khi bạn `await`, hãy bọc `try/catch` nếu cần biết thành công hay thất bại.

> Lưu ý: tuỳ biến thẻ gốc bằng prop `custom` và `v-slot`, hoặc composable `useLink`, là phần ít dùng. Bài này không dạy. Đối chiếu ở trang Composition API trong mục 7.

## 3. Cú pháp

### 3.1. `<RouterLink>` với `to` chuỗi hoặc object

**Lớp 1. Cú pháp tổng quát**

```vue
<RouterLink to="/<path>"><linkLabel></RouterLink>

<RouterLink
  :to="{
    name: '<routeName>',
    params: { <paramName>: '<paramValue>' },
    query: { <queryKey>: '<queryValue>' },
  }"
>
  <linkLabel>
</RouterLink>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<path>` | Đường dẫn viết tay, bắt đầu bằng `/` | Một trong hai: chuỗi hoặc object | `string` |
| `<routeName>` | Tên `name` đã khai báo trong `routes` | Nên dùng thay cho `path` cứng | `string` |
| `<paramName>` / `<paramValue>` | Đoạn động trên URL, ví dụ `id` của User | Khi route có param | `string` hoặc `number` |
| `<queryKey>` / `<queryValue>` | Phần sau dấu `?`, ví dụ `?tab=posts` | Tuỳ chọn | `string` |
| `<linkLabel>` | Chữ người dùng nhìn thấy trên link | Có | chữ hoặc element con |

Dấu `:` trong `:to` là `v-bind` (đã gặp ở Part A): giá trị bên phải là biểu thức JavaScript. Viết `to="/users"` (không có `:`) thì Vue hiểu cả cụm là chuỗi.

Khi link khớp route hiện tại, Vue Router gắn class **`router-link-active`**. Khi khớp đúng đích (kể cả params), nó thêm **`router-link-exact-active`** và `aria-current="page"`. Link tới route cha vẫn mang `router-link-active` khi bạn đang ở route con. Muốn tên class khác, truyền `activeClass` và `exactActiveClass`.

**Đọc từ trái sang phải**

```
<RouterLink :to="{ name: 'user', params: { id: '1' } }">Profile</RouterLink>
│            │     │                      └─ id thay cho :id trên path
│            │     └─ name đã khai báo, router tự ghép URL và tự encode
│            └─ v-bind: object JavaScript, không phải chuỗi
└─ render ra <a href="/users/1">
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink to="/users">Users</RouterLink>
    <RouterLink :to="{ name: 'user', params: { id: '1' } }">Ada</RouterLink>
  </nav>
</template>
```

**Lớp 3b. Ví dụ thực tế** (mỗi User một link, kèm query mở tab Posts)

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router'

const users = [
  { id: '1', name: 'Ada' },
  { id: '2', name: 'Linus' },
]
</script>

<template>
  <ul>
    <li v-for="user in users" :key="user.id">
      <RouterLink :to="{ name: 'user-posts', params: { id: user.id }, query: { tab: 'posts' } }">
        {{ user.name }}
      </RouterLink>
    </li>
  </ul>
</template>
```

Link của Ada trỏ tới `/users/1/posts?tab=posts` nếu route `user-posts` được khai báo đúng path đó.

### 3.2. `useRouter()` và `router.push`

**Lớp 1. Cú pháp tổng quát**

```ts
import { useRouter } from 'vue-router'

const router = useRouter()

router.push('/<path>')
router.push({
  name: '<routeName>',
  params: { <paramName>: '<paramValue>' },
  query: { <queryKey>: '<queryValue>' },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `useRouter()` | Lấy router đã `app.use`. Gọi ở đầu `<script setup>`, không gọi trong hàm con | Có | hàm composable |
| `router.push` | Thêm một mục lịch sử rồi chuyển trang | Có, nếu muốn đi tới URL mới | hàm |
| `name` | Tên route. Ưu tiên cách này: không hard-code URL, param được encode sẵn | Nên có | `string` |
| `params` | Giá trị điền vào param. Bị **bỏ qua** nếu object đã có `path` | Khi route có param | `string` hoặc `number` |
| `query` | Query string. Vẫn dùng được cùng `path` (khác `params`) | Tuỳ chọn | object |

`params` của param thường phải là `string` hoặc `number`. Kiểu khác sẽ bị đổi thành chuỗi. Với param lặp (ít dùng), tài liệu yêu cầu truyền mảng.

**Đọc từ trái sang phải**

```
router.push({ name: 'user-posts', params: { id: userId }, query: { tab: 'posts' } })
│      │      │                    │                        └─ ?tab=posts, không nằm trên path
│      │      │                    └─ điền :id, router tự encode
│      │      └─ tên route, không viết tay '/users/...'
│      └─ thêm lịch sử (Back quay lại được)
└─ instance lấy từ useRouter()
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { useRouter } from 'vue-router'

const router = useRouter()

function openUsers() {
  router.push('/users')
}
```

**Lớp 3b. Ví dụ thực tế** (tạo Todo xong thì mở trang chi tiết)

```ts
import { useRouter } from 'vue-router'

const router = useRouter()

async function createTodo(title: string) {
  const todo = await saveTodo(title) // { id: string, title: string }
  await router.push({ name: 'todo', params: { id: todo.id } })
}

async function saveTodo(title: string) {
  return { id: '42', title }
}
```

### 3.3. `replace` và `back`

**Lớp 1. Cú pháp tổng quát**

```ts
router.replace('/<path>')
router.replace({ name: '<routeName>', params: { <paramName>: '<paramValue>' } })
router.back()
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `router.replace` | Đổi URL, ghi đè mục lịch sử hiện tại | Khi không muốn Back quay lại | hàm |
| `replace` trên `<RouterLink>` | Cùng ý nghĩa `replace`, viết trên link | Tuỳ chọn | boolean |
| `router.back()` | Lùi một bước, giống `router.go(-1)` và nút Back | Khi có nút "Quay lại" | hàm |
| `router.go(<step>)` | Nhảy nhiều bước. Số dương là tiến, số âm là lùi. Hết lịch sử thì **im lặng**, không báo lỗi | Tuỳ chọn | `number` |

**Lớp 3. Ví dụ cụ thể** (lưu User xong thì rời form; nút Back trên trang chi tiết)

```vue
<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function leaveEditor(userId: string) {
  router.replace({ name: 'user', params: { id: userId } })
}

function goBack() {
  router.back()
}
</script>

<template>
  <button type="button" @click="goBack">Back</button>
  <button type="button" @click="leaveEditor('1')">Save</button>
</template>
```

`leaveEditor` dùng `replace`: người dùng bấm Back của trình duyệt sẽ không rơi lại form vừa lưu.

## 4. Lỗi thường gặp

### Lỗi 1. Quên dấu `:` nên object bị hiểu thành chuỗi

```vue
<!-- ❌ Sai: không có dấu `:`, to là chuỗi ký tự "{ name: 'user' ... }", không phải object -->
<RouterLink to="{ name: 'user', params: { id: '1' } }">Ada</RouterLink>

<!-- ✅ Đúng: :to bind biểu thức JavaScript -->
<RouterLink :to="{ name: 'user', params: { id: '1' } }">Ada</RouterLink>
```

**Vì sao:** Không có `v-bind`, mọi thứ trong dấu ngoặc kép là chữ. Router không đọc được `name` và `params`.

### Lỗi 2. Truyền `params` cùng `path`

```ts
// ❌ Sai: params bị bỏ qua, URL dừng ở /users
router.push({ path: '/users', params: { id: '1' } })

// ✅ Đúng: dùng name, hoặc viết đủ path
router.push({ name: 'user', params: { id: '1' } })
router.push({ path: '/users/1' })
```

**Vì sao:** Tài liệu Programmatic Navigation ghi rõ: `params` không có tác dụng khi object đã có `path`. `query` thì vẫn gắn được cạnh `path`.

### Lỗi 3. Gọi `useRouter()` bên trong hàm xử lý sự kiện

```ts
// ❌ Sai: useRouter() dùng inject, phải gọi đồng bộ trong setup
function onSave() {
  const router = useRouter()
  router.push('/users')
}

// ✅ Đúng: gọi một lần ở đầu script setup, hàm con chỉ dùng biến đã lấy
const router = useRouter()

function onSave() {
  router.push('/users')
}
```

**Vì sao:** `useRouter()` đọc router qua `inject`. Vue chỉ cho `inject` trong lúc setup, không phải lúc click sau đó.

### Lỗi 4. Tự ghép param có dấu `/` hoặc khoảng trắng vào chuỗi path

```ts
const username = 'eduardo/san martin'

// ❌ Sai: dấu / bị hiểu là thêm một đoạn URL, khoảng trắng không được encode
router.push(`/users/${username}`)

// ✅ Đúng: name + params để router tự encode
router.push({ name: 'user', params: { username } })
```

**Vì sao:** Nếu bạn buộc phải viết chuỗi, mỗi đoạn động cần `encodeURIComponent`. Hàm này cũng encode dấu `/`. Cách `name` + `params` khỏi phải tự encode và tránh gõ nhầm path.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`<RouterLink>`** là thẻ `<a>` không tải lại trang. Bấm nó chính là **`router.push`**.
- Ưu tiên `:to="{ name, params, query }"` thay vì hard-code URL. **`params` bị bỏ qua nếu đã có `path`**.
- Link khớp route thì có class `router-link-active`; khớp đúng đích thì thêm `router-link-exact-active`.
- **`router.replace`** ghi đè lịch sử (hợp sau khi lưu form). **`router.back()`** lùi một bước.
- Gọi **`useRouter()` ở đầu `<script setup>`**, không gọi bên trong hàm click.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue Router 4. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue Router: Programmatic Navigation](https://router.vuejs.org/guide/essentials/navigation.html): đối chiếu `router.push` / `replace` / `go` / `back`, bảng tương đương với `<RouterLink>`, và quy tắc `params` bị bỏ qua khi có `path` ở mục 3.
- [Vue Router: Named Routes](https://router.vuejs.org/guide/essentials/named-routes.html): đối chiếu `name` + `params` trên cả `<RouterLink>` và `router.push`, cùng lý do mỗi `name` phải duy nhất.
- [Vue Router: Composition API](https://router.vuejs.org/guide/advanced/composition-api.html): đối chiếu `useRouter()` trong `<script setup>` (thay cho `this.$router`) và composable `useLink` cho trường hợp ít dùng.

Bài tiếp theo: **17. Navigation Guards**.
