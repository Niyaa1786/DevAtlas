---
title: "Render có điều kiện và danh sách (v-if / v-show / v-for)"
navTitle: "Conditionals and lists"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 5
goals:
  - "Hiểu sự khác nhau giữa v-if (thêm/xoá khỏi DOM) và v-show (ẩn bằng CSS display: none)."
  - "Biết hiển thị các trạng thái loading, error, empty và dữ liệu bằng v-if / v-else-if / v-else."
  - "Biết lặp mảng bằng v-for kèm :key duy nhất và tránh đặt v-if chung thẻ với v-for."
docs:
  - label: "Vue.js: Conditional Rendering"
    url: "https://vuejs.org/guide/essentials/conditional.html"
  - label: "Vue.js: List Rendering"
    url: "https://vuejs.org/guide/essentials/list.html"
quiz:
  - question: "Khác biệt chính giữa v-if và v-show khi điều kiện là false là gì?"
    options: ["v-show xoá phần tử khỏi DOM, v-if ẩn bằng CSS", "v-if không render phần tử ra DOM, còn v-show vẫn render và đặt display: none", "Không có khác biệt nào", "v-show chỉ dùng được trên thẻ <template>"]
    answer: 1
    explanation: "v-if là conditional rendering thật (tốn công khi bật/tắt liên tục), còn v-show chỉ bật/tắt CSS display (phù hợp phần tử đổi trạng thái thường xuyên)."
  - question: "Vì sao Vue khuyến nghị KHÔNG đặt v-if và v-for trên cùng một thẻ HTML?"
    options: ["Vue 3 không hỗ trợ hai directive cùng lúc", "v-if được ưu tiên chạy TRƯỚC v-for nên không truy cập được biến item của vòng lặp", "v-for làm mất style scoped", "Làm chậm Vite dev server"]
    answer: 1
    explanation: "Trong Vue 3, v-if có độ ưu tiên cao hơn v-for, nên điều kiện v-if sẽ báo lỗi vì chưa có biến của v-for. Hãy lọc mảng bằng computed() hoặc bọc <template v-for>."
  - question: "Giá trị nào tốt nhất để truyền vào :key khi lặp danh sách User từ API?"
    options: ["index của mảng", "Math.random()", "user.id duy nhất và ổn định", "user.name"]
    answer: 2
    explanation: ":key phải duy nhất và gắn cố định với từng phần tử dữ liệu (như user.id) để Vue tái sử dụng và cập nhật đúng DOM khi thêm, xoá, sắp xếp."
---

## 1. Mục tiêu bài học

- **Hiểu** khi nào dùng `v-if` (thêm/xoá DOM theo điều kiện) và khi nào dùng `v-show` (ẩn/hiện bằng CSS).
- **Biết** trình bày các trạng thái `loading` / `error` / `empty` / có dữ liệu bằng `v-if`, `v-else-if`, `v-else`.
- **Biết** render danh sách bằng `v-for` kèm `:key` duy nhất và nắm quy tắc tách `v-if` khỏi `v-for`.

## 2. Giải thích

### Render có điều kiện và render danh sách là gì?

Trong thực tế, hầu như màn hình nào cũng cần trả lời hai câu hỏi: **"lúc này nên hiện khối nào?"** (đang tải thì hiện vòng xoay loading, lỗi thì hiện thông báo đỏ, rỗng thì báo "Chưa có dữ liệu") và **"làm sao in ra cả danh sách?"** (10 người dùng, 20 bài viết, 50 công việc Todo).

Hãy tưởng tượng một **sân khấu kịch**. Dùng `v-if` giống như **dựng và dỡ đạo cụ**: cảnh nào không diễn thì tháo hẳn khỏi sân khấu cho gọn nhẹ; khi nào cần diễn cảnh đó mới dựng lại. Dùng `v-show` giống như **kéo tấm rèm che**: đạo cụ vẫn nằm sẵn ngay đó, chỉ là khán giả tạm không thấy — nên khi cần đóng/mở liên tục thì nhanh hơn nhiều. Còn `v-for` giống như **máy in hàng loạt**: bạn chỉ đưa vào một tờ khuôn (`<li>...</li>`) và một danh sách dữ liệu, Vue tự nhân bản đúng số lượng mục cần thiết.

### Vì sao luôn cần `:key` trong `v-for`?

Khi mảng thay đổi (ví dụ bạn xoá phần tử đầu tiên hoặc sắp xếp lại), Vue cố tái sử dụng các thẻ DOM đang có để chạy nhanh. Nếu có `:key="user.id"` duy nhất, Vue biết chính xác thẻ `<li>` nào thuộc về `User` nào để di chuyển hoặc xoá đúng chỗ, không làm xáo trộn nội dung ô `<input>` hay trạng thái checkbox bên trong.

### So sánh nhanh: `v-if` vs `v-show`

| Tiêu chí | `v-if` | `v-show` |
| --- | --- | --- |
| Khi điều kiện `false` | **Không có** trong DOM | Vẫn nằm trong DOM, gắn `display: none` |
| Bật/tắt thường xuyên | Tốn công dựng/xoá hơn | Rất nhanh |
| Dùng với `<template>`? | **Có** | Không |
| Dùng với `v-else`? | **Có** | Không |
| Gợi ý dùng | State loading/error/empty, phân quyền, modal ít mở | Tab/bộ lọc bật tắt liên tục |

## 3. Cú pháp

### 3.1. Render có điều kiện với `v-if`, `v-else-if`, `v-else`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag v-if="<conditionA>">...</tag>
  <tag v-else-if="<conditionB>">...</tag>
  <tag v-else>...</tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `v-if="<conditionA>"` | Chỉ render thẻ khi biểu thức trả về truthy | Có | biểu thức boolean/truthy |
| `v-else-if="<conditionB>"` | Nhánh điều kiện kế tiếp (phải nằm **ngay sau** `v-if` hoặc `v-else-if`) | Tuỳ chọn | biểu thức boolean/truthy |
| `v-else` | Nhánh mặc định khi các điều kiện trên đều sai (không nhận giá trị) | Tuỳ chọn | không có |

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { ref } from 'vue'

const isLoggedIn = ref(false)
</script>

<template>
  <p v-if="isLoggedIn">Welcome back!</p>
  <p v-else>Please sign in.</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hiển thị đủ 4 trạng thái `loading` / `error` / `empty` / dữ liệu)

```vue
<script setup lang="ts">
import { ref } from 'vue'

const isLoading = ref(false)
const errorMessage = ref('')
const todos = ref<string[]>(['Read Vue docs'])
</script>

<template>
  <p v-if="isLoading">Loading todos...</p>
  <p v-else-if="errorMessage">Error: {{ errorMessage }}</p>
  <p v-else-if="todos.length === 0">No todos yet.</p>
  <p v-else>Loaded {{ todos.length }} todo(s).</p>
</template>
```

### 3.2. Render danh sách bằng `v-for` và `:key`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <tag v-for="(<item>, <index>) in <items>" :key="<item>.<uniqueId>">
    {{ <item>.<field> }}
  </tag>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<item>` | Tên biến đại diện cho từng phần tử trong vòng lặp | Có | biến tạm trong template |
| `<index>` | Vị trí `0, 1, 2...` trong mảng (có thể bỏ nếu không dùng) | Tuỳ chọn | `number` |
| `in <items>` | Mảng phản ứng hoặc `computed` cần lặp | Có | mảng (`T[]`) |
| `:key="<item>.<uniqueId>"` | Định danh duy nhất và ổn định của phần tử (thường là `id`) | **Rất nên có** | `string \| number` |

**Đọc từ trái sang phải**

```
<li v-for="todo in activeTodos" :key="todo.id">{{ todo.title }}</li>
│   │      │    │  │            │              └─ nội dung hiển thị mỗi dòng
│   │      │    │  │            └─ khoá duy nhất giúp Vue theo dõi đúng phần tử
│   │      │    │  └─ danh sách đã lọc (computed)
│   │      │    └─ từ khoá phân cách (có thể dùng `of`)
│   │      └─ tên biến đại diện cho 1 Todo
│   └─ directive lặp danh sách
└─ thẻ được nhân bản theo số phần tử
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { ref } from 'vue'

const tags = ref(['vue', 'typescript', 'vite'])
</script>

<template>
  <ul>
    <li v-for="tag in tags" :key="tag">{{ tag }}</li>
  </ul>
</template>
```

**Lớp 3b. Ví dụ thực tế** (lọc mảng bằng `computed` rồi render danh sách User)

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

interface User {
  id: number
  name: string
  active: boolean
}

const users = ref<User[]>([
  { id: 1, name: 'Leanne Graham', active: true },
  { id: 2, name: 'Ervin Howell', active: false },
])

const activeUsers = computed(() => users.value.filter((u) => u.active))
</script>

<template>
  <ul>
    <li v-for="user in activeUsers" :key="user.id">
      {{ user.name }}
    </li>
  </ul>
</template>
```

> Ghi chú: `v-for` còn hỗ trợ lặp qua thuộc tính object (`v-for="(value, key) in obj"`) và lặp theo số (`v-for="n in 5"`). Đây là nhóm ít dùng hơn — xem thêm trong tài liệu `List Rendering`.

## 4. Lỗi thường gặp

### Lỗi 1. Đặt `v-if` và `v-for` trên cùng một thẻ

```vue
<!-- ❌ Sai: trong Vue 3, v-if chạy TRƯỚC v-for nên không thấy biến `todo` -->
<li v-for="todo in todos" v-if="!todo.completed" :key="todo.id">
  {{ todo.title }}
</li>

<!-- ✅ Đúng: lọc trước bằng computed() rồi mới v-for -->
<li v-for="todo in pendingTodos" :key="todo.id">
  {{ todo.title }}
</li>
```

**Vì sao:** Vue 3 ưu tiên `v-if` cao hơn `v-for`, nên khi kiểm tra `!todo.completed` biến `todo` vẫn chưa tồn tại. Lọc bằng `computed()` vừa đúng cú pháp vừa có cache.

### Lỗi 2. Thiếu `:key` hoặc dùng `Math.random()` làm key

```vue
<!-- ❌ Sai: key thay đổi mỗi lần render khiến Vue phá rồi dựng lại cả DOM -->
<li v-for="user in users" :key="Math.random()">{{ user.name }}</li>

<!-- ✅ Đúng: dùng id ổn định từ dữ liệu -->
<li v-for="user in users" :key="user.id">{{ user.name }}</li>
```

**Vì sao:** `:key` phải ổn định giữa các lần render; dùng `Math.random()` khiến mọi lợi ích tái sử dụng DOM bị mất hoàn toàn.

### Lỗi 3. Dùng `v-else` cách xa `v-if`

```vue
<!-- ❌ Sai: có thẻ <div> chen giữa v-if và v-else -->
<p v-if="isReady">Ready</p>
<div>Some spacer</div>
<p v-else>Loading...</p>

<!-- ✅ Đúng: v-else phải đứng liền kề ngay sau v-if / v-else-if -->
<p v-if="isReady">Ready</p>
<p v-else>Loading...</p>
```

**Vì sao:** Vue chỉ ghép `v-else` / `v-else-if` với phần tử anh em liền trước đó; chen thẻ khác ở giữa sẽ làm đứt chuỗi điều kiện.

### Lỗi 4. Đặt `v-show` trên thẻ `<template>`

```vue
<!-- ❌ Sai: v-show không hoạt động trên <template> -->
<template v-show="isVisible">
  <p>Hello</p>
</template>

<!-- ✅ Đúng: dùng v-if cho <template>, hoặc đặt v-show lên thẻ thật như <div> -->
<div v-show="isVisible">
  <p>Hello</p>
</div>
```

**Vì sao:** `<template>` không tạo ra thẻ HTML thật trên DOM nên không thể gắn thuộc tính CSS `display: none`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `v-if` / `v-else-if` / `v-else` thêm hoặc xoá phần tử khỏi DOM; rất hợp để xử lý trạng thái `loading` / `error` / `empty`.
- `v-show` giữ phần tử trong DOM và ẩn bằng `display: none`; phù hợp khi bật/tắt thường xuyên.
- `v-for="item in items" :key="item.id"` dùng để lặp mảng — luôn dùng `:key` duy nhất và ổn định.
- **Không** đặt `v-if` và `v-for` trên cùng một thẻ; hãy lọc mảng trước bằng `computed()`.
- `v-else` và `v-else-if` bắt buộc đứng ngay sau `v-if`; không dùng `v-show` trên `<template>`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Conditional Rendering](https://vuejs.org/guide/essentials/conditional.html): đối chiếu `v-if`, `v-else-if`, `v-else`, `v-show`, dùng với `<template>` và cảnh báo `v-if` với `v-for` ở mục 2–4.
- [Vue.js: List Rendering](https://vuejs.org/guide/essentials/list.html): đối chiếu `v-for`, duy trì trạng thái bằng `:key` và lưu ý không kết hợp `v-if` với `v-for` ở mục 3.2 và mục 4.

Bài tiếp theo: **06. Xử lý sự kiện và Form (`v-on` / `v-model`)**.
