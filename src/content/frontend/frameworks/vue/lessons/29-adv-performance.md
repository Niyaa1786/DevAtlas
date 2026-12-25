---
title: "Tối ưu hiệu năng: props ổn định, v-once, v-memo và shallowRef"
navTitle: "Performance optimization"
level: advanced
course: vue
part: "Part D: Nâng cao"
order: 29
goals:
  - "Hiểu quy trình đo trước rồi mới tối ưu, và phân biệt hiệu năng tải trang với hiệu năng cập nhật."
  - "Tự áp dụng được props ổn định, `v-once` và `v-memo` để giảm cập nhật thừa trong danh sách lớn."
  - "Biết dùng `shallowRef()` cho dữ liệu lớn bất biến và nhớ quy tắc: chỉ thay cả giá trị gốc mới kích hoạt cập nhật."
docs:
  - label: "Vue: Performance"
    url: "https://vuejs.org/guide/best-practices/performance"
  - label: "Vue: Built-in Directives (v-once, v-memo)"
    url: "https://vuejs.org/api/built-in-directives"
  - label: "Vue: Reactivity API Advanced (shallowRef, triggerRef)"
    url: "https://vuejs.org/api/reactivity-advanced"
quiz:
  - question: "Vì sao truyền `:active='item.id === activeId'` cho từng `ListItem` tốt hơn truyền thẳng `:active-id='activeId'`?"
    options: ["Vì tên prop ngắn hơn", "Vì khi activeId đổi, chỉ những item có kết quả so sánh đổi mới cập nhật, thay vì cập nhật toàn bộ item", "Vì Vue không cho truyền số", "Vì tránh được việc dùng key"]
    answer: 1
    explanation: "Một component con chỉ cập nhật khi ít nhất một prop của nó đổi. Truyền activeId cho mọi item làm tất cả item cập nhật mỗi khi activeId đổi. Truyền kết quả so sánh (boolean) giữ props ổn định, nên chỉ hai item (cái mất và cái được chọn) thay đổi."
  - question: "Với `const list = shallowRef<Post[]>([])`, dòng nào kích hoạt cập nhật giao diện?"
    options: ["list.value.push(newPost)", "list.value[0].title = 'Mới'", "list.value = [...list.value, newPost]", "Cả ba dòng"]
    answer: 2
    explanation: "shallowRef chỉ phản ứng khi .value bị gán lại. push và sửa thuộc tính lồng bên trong không được theo dõi. Phải thay cả mảng bằng một mảng mới, ví dụ dùng spread."
  - question: "`v-memo='[]'` (mảng phụ thuộc rỗng) tương đương với directive nào?"
    options: ["v-show", "v-once", "v-pre", "v-cloak"]
    answer: 1
    explanation: "Tài liệu Vue nêu rõ: v-memo với mảng phụ thuộc rỗng có hiệu quả tương đương v-once, tức là chỉ render một lần rồi bỏ qua mọi lần cập nhật sau."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** quy trình đo trước rồi mới tối ưu, và phân biệt hiệu năng tải trang với hiệu năng cập nhật.
- **Tự áp dụng được** props ổn định, `v-once` và `v-memo` để giảm cập nhật thừa trong danh sách lớn.
- **Biết** dùng `shallowRef()` cho dữ liệu lớn bất biến và nhớ quy tắc: chỉ thay cả giá trị gốc mới kích hoạt cập nhật.

## 2. Giải thích

### Vue vốn đã nhanh, hãy đo trước khi sửa

Tài liệu Vue nhấn mạnh: Vue được thiết kế để nhanh với đa số trường hợp thông thường, bạn **không cần** tối ưu thủ công thường xuyên. Chỉ khi gặp tình huống nặng (danh sách hàng nghìn dòng, dữ liệu rất lớn) mới cần tinh chỉnh thêm. Vì vậy quy tắc số một là **đo trước, sửa sau**.

Có hai loại hiệu năng khác nhau:

| Loại | Câu hỏi | Ví dụ |
| --- | --- | --- |
| Hiệu năng tải trang | Ứng dụng hiện nội dung và tương tác được nhanh đến đâu ở lần đầu vào? | Kích thước bundle, code splitting (bài 18) |
| Hiệu năng cập nhật | Giao diện phản hồi nhanh đến đâu khi người dùng thao tác? | Gõ vào ô tìm kiếm, chọn một dòng trong danh sách |

Bài này tập trung vào **hiệu năng cập nhật**, là phần dễ áp dụng ngay trong code Vue.

Hãy tưởng tượng một **thư viện lớn**. Nếu bạn gắn chuông cảnh báo lên **từng cuốn sách** thì chỉ cần ai chạm vào một cuốn là chuông reo, và hệ thống phải canh hàng chục nghìn cuốn. Còn nếu chỉ gắn chuông ở **cửa vào**, bạn vẫn biết khi nào có người đổi cả kệ sách, mà hệ thống nhẹ đi rất nhiều. Phản ứng sâu (deep reactivity) giống chuông trên từng cuốn, còn `shallowRef` giống chuông ở cửa.

### Bốn kỹ thuật trong bài

| Kỹ thuật | Giảm việc gì | Dùng khi |
| --- | --- | --- |
| Props ổn định | Cập nhật thừa của component con | Danh sách nhiều item cùng phụ thuộc một giá trị chung |
| `v-once` | Mọi cập nhật của một khối | Nội dung dùng dữ liệu lúc chạy nhưng không bao giờ đổi |
| `v-memo` | Cập nhật cây con khi giá trị phụ thuộc không đổi | Danh sách `v-for` rất lớn (trên 1000 dòng) |
| `shallowRef` | Chi phí theo dõi phản ứng sâu | Dữ liệu lớn, lồng nhiều cấp, coi như bất biến |

### Cài đặt

Không cần cài gì thêm, mọi thứ có sẵn trong Vue.

## 3. Cú pháp

### 3.1. Đo trước: `app.config.performance`

**Lớp 1. Cú pháp tổng quát**

```ts
app.config.performance = <isEnabled>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `app.config.performance` | Bật các vạch đánh dấu hiệu năng riêng của Vue trong tab Performance của Chrome DevTools | Tuỳ chọn | `boolean` |
| `<isEnabled>` | `true` để bật. Nên chỉ bật khi đang phát triển | Có | `boolean` |

Công cụ đo thường dùng: tab **Performance** của Chrome DevTools và tiện ích **Vue DevTools** (có tính năng profiling). Với bản đã triển khai thật, dùng PageSpeed Insights hoặc WebPageTest cho hiệu năng tải trang.

**Lớp 3a. Ví dụ tối thiểu**

```ts
// main.ts
const app = createApp(App)
app.config.performance = true
app.mount('#app')
```

**Lớp 3b. Ví dụ thực tế** (chỉ bật khi chạy dev)

```ts
// main.ts
const app = createApp(App)
app.config.performance = import.meta.env.DEV // Vite: true khi dev, false khi build
app.mount('#app')
```

### 3.2. Props ổn định

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <<ChildComponent>
    v-for="<item> in <list>"
    :key="<item>.id"
    :<propName>="<item>.id === <sharedValue>"
  />
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<sharedValue>` | Giá trị chung mà mọi item cùng phụ thuộc, ví dụ id đang chọn | Có | giá trị bất kỳ |
| `<item>.id === <sharedValue>` | Cha tự tính trạng thái của **từng** item rồi truyền xuống dạng boolean | Có | `boolean` |
| `:<propName>` | Prop của con, chỉ nhận kết quả so sánh thay vì giá trị chung | Có | `boolean` |

Nguyên tắc: một component con chỉ cập nhật khi **ít nhất một prop của nó thay đổi**. Hãy giữ props truyền xuống con **ổn định** nhất có thể.

**Đọc từ trái sang phải**

```
<ListItem v-for="item in list" :key="item.id" :active="item.id === activeId" />
│         │                    │              │       └─ cha tính sẵn: item này có đang được chọn không
│         │                    │              └─ prop boolean, ổn định với hầu hết item
│         │                    └─ key giúp Vue nhận biết từng item
│         └─ lặp qua danh sách
└─ component con của từng dòng
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<!-- ❌ Mọi ListItem cập nhật mỗi khi activeId đổi -->
<ListItem v-for="item in list" :key="item.id" :id="item.id" :active-id="activeId" />

<!-- ✅ Chỉ item vừa mất và vừa được chọn mới đổi prop -->
<ListItem v-for="item in list" :key="item.id" :id="item.id" :active="item.id === activeId" />
```

**Lớp 3b. Ví dụ thực tế** (danh sách user, bấm để chọn một user)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import UserRow from './UserRow.vue'

interface User {
  id: number
  name: string
}

defineProps<{ users: User[] }>()
const selectedId = ref<number | null>(null)
</script>

<template>
  <UserRow
    v-for="user in users"
    :key="user.id"
    :user="user"
    :selected="user.id === selectedId"
    @select="selectedId = user.id"
  />
</template>
```

### 3.3. `v-once` và `v-memo`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <<tagName> v-once>...</<tagName>>

  <<tagName>
    v-for="<item> in <list>"
    :key="<item>.id"
    v-memo="[<dependency1>, <dependency2>]"
  >
    ...
  </<tagName>>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `v-once` | Render **một lần**, mọi lần cập nhật sau đều bỏ qua cả cây con. Không nhận biểu thức | Tuỳ chọn | directive |
| `v-memo="[<dependency1>, ...]"` | Ghi nhớ cây con. Nếu **mọi** giá trị trong mảng giống lần render trước thì bỏ qua cập nhật. Mảng có độ dài cố định. Có từ Vue 3.2 | Tuỳ chọn | `any[]` |
| `:key` đi kèm `v-for` | Vue tự suy ra `key` làm một phần phụ thuộc, không cần ghi `item.id` vào mảng | Nên có | `string` hoặc `number` |

> **Cảnh báo của tài liệu gốc:** `v-memo` chỉ để tối ưu **vi mô** ở chỗ nặng, hiếm khi cần. Nếu khai báo mảng phụ thuộc sai, bạn có thể bỏ qua những cập nhật đáng lẽ phải có. Trách nhiệm chọn đúng phụ thuộc là của bạn.

**Lớp 3a. Ví dụ tối thiểu**

```vue
<template>
  <!-- Dùng dữ liệu lúc chạy nhưng không bao giờ đổi -->
  <footer v-once>Phiên bản {{ appVersion }}</footer>
</template>
```

**Lớp 3b. Ví dụ thực tế** (danh sách hơn 1000 Post, chỉ cập nhật dòng đổi trạng thái chọn)

```vue
<script setup lang="ts">
import { ref } from 'vue'

interface Post {
  id: number
  title: string
}

defineProps<{ posts: Post[] }>()
const selectedId = ref<number | null>(null)
</script>

<template>
  <div
    v-for="post in posts"
    :key="post.id"
    v-memo="[post.id === selectedId]"
    @click="selectedId = post.id"
  >
    <p>{{ post.title }}</p>
    <p>{{ post.id === selectedId ? 'Đang chọn' : '' }}</p>
  </div>
</template>
```

> Ý nghĩa của `v-memo="[post.id === selectedId]"`: "chỉ cập nhật dòng này nếu nó vừa chuyển từ không được chọn sang được chọn, hoặc ngược lại". Các dòng không bị ảnh hưởng tái sử dụng vnode cũ và bỏ qua cả bước so sánh.

### 3.4. `shallowRef()`: tắt phản ứng sâu cho dữ liệu lớn

**Lớp 1. Cú pháp tổng quát**

```ts
import { shallowRef } from 'vue'

const <stateName> = shallowRef<<DataType>>(<initialValue>)

<stateName>.value = <newValue>
```

> `<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `Post[]`. Khi viết thật bạn có `shallowRef<Post[]>([])`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `shallowRef<<DataType>>(...)` | Giống `ref()` nhưng **không** biến giá trị bên trong thành phản ứng sâu. Chỉ việc truy cập `.value` là phản ứng | Có | hàm generic |
| `<stateName>.value = <newValue>` | Cách duy nhất để **kích hoạt** cập nhật: gán lại cả giá trị gốc bằng giá trị mới | Có | gán giá trị |
| Dữ liệu bên trong | Được lưu và để nguyên, nên coi như **bất biến**: không sửa tại chỗ | Có | `<DataType>` |

Phản ứng của Vue mặc định là **sâu**: mỗi lần đọc một thuộc tính đều qua proxy để theo dõi phụ thuộc. Việc này tiện, nhưng với dữ liệu rất lớn (mảng lớn các object lồng nhau, một lần render đọc hàng trăm nghìn thuộc tính) sẽ tốn kém. `shallowRef` bỏ chi phí đó, đổi lại bạn phải cập nhật theo kiểu **thay thế cả giá trị**.

**Đọc từ trái sang phải**

```
list.value = [...list.value, newPost]
│    │       │   │           └─ bài viết mới cần thêm
│    │       │   └─ trải (spread) các phần tử hiện có
│    │       └─ tạo MẢNG MỚI
│    └─ gán lại .value: đây mới là thứ kích hoạt cập nhật
└─ shallowRef chứa mảng lớn
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { shallowRef } from 'vue'

const state = shallowRef({ count: 1 })

state.value.count = 2 // KHÔNG kích hoạt cập nhật
state.value = { count: 2 } // CÓ kích hoạt cập nhật
```

**Lớp 3b. Ví dụ thực tế** (danh sách Post lớn lấy từ API, thêm và sửa theo kiểu bất biến)

```ts
import { shallowRef } from 'vue'

interface Post {
  id: number
  title: string
}

const posts = shallowRef<Post[]>([])

function addPost(post: Post): void {
  posts.value = [...posts.value, post] // mảng mới → giao diện cập nhật
}

function renamePost(id: number, title: string): void {
  posts.value = posts.value.map((post) => (post.id === id ? { ...post, title } : post))
}
```

> Nếu lỡ sửa sâu bên trong rồi muốn ép cập nhật, có `triggerRef()`. Đây là cách ít dùng, chỉ nhắc ở mục Đối chiếu. Ưu tiên thay thế giá trị theo kiểu bất biến như trên.

## 4. Lỗi thường gặp

### Lỗi 1. Sửa tại chỗ dữ liệu của `shallowRef`

```ts
// ❌ Sai: push và sửa thuộc tính bên trong không được theo dõi, giao diện đứng yên
posts.value.push(newPost)
posts.value[0].title = 'Mới'

// ✅ Đúng: gán lại .value bằng giá trị mới
posts.value = [...posts.value, newPost]
```

**Vì sao:** `shallowRef` chỉ phản ứng ở mức `.value`. Dữ liệu bên trong được để nguyên nên phải cập nhật bằng cách thay cả giá trị gốc.

### Lỗi 2. Đặt `v-memo` không cùng phần tử với `v-for`

```vue
<!-- ❌ Sai: v-memo nằm trong v-for, không có tác dụng -->
<div v-for="post in posts" :key="post.id">
  <p v-memo="[post.id === selectedId]">{{ post.title }}</p>
</div>

<!-- ✅ Đúng: v-memo và v-for nằm trên CÙNG một phần tử -->
<div v-for="post in posts" :key="post.id" v-memo="[post.id === selectedId]">
  <p>{{ post.title }}</p>
</div>
```

**Vì sao:** tài liệu Vue nêu rõ `v-memo` không hoạt động bên trong `v-for`. Hai directive phải đặt trên cùng phần tử.

### Lỗi 3. Mảng phụ thuộc của `v-memo` thiếu giá trị

```vue
<!-- ❌ Sai: nội dung dùng post.title nhưng title không nằm trong mảng, đổi title giao diện vẫn cũ -->
<div v-for="post in posts" :key="post.id" v-memo="[post.id === selectedId]">
  {{ post.title }}
</div>

<!-- ✅ Đúng: đưa mọi giá trị ảnh hưởng đến hiển thị vào mảng -->
<div v-for="post in posts" :key="post.id" v-memo="[post.id === selectedId, post.title]">
  {{ post.title }}
</div>
```

**Vì sao:** nếu mọi giá trị trong mảng giống lần trước thì cả cây con bị bỏ qua. Thiếu phụ thuộc nghĩa là bỏ qua cả những cập nhật cần có.

### Lỗi 4. Tối ưu khi chưa đo

```vue
<!-- ❌ Sai: rải v-memo và shallowRef khắp nơi "cho chắc" dù danh sách chỉ có 20 dòng -->
<li v-for="todo in todos" :key="todo.id" v-memo="[todo.completed]">{{ todo.title }}</li>

<!-- ✅ Đúng: đo bằng DevTools, chỉ tối ưu đúng chỗ chậm thật sự -->
<li v-for="todo in todos" :key="todo.id">{{ todo.title }}</li>
```

**Vì sao:** Vue đã nhanh với đa số trường hợp. Tối ưu sớm làm code khó đọc và dễ sinh lỗi cập nhật (như lỗi 3) mà không đem lại lợi ích đo được.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Đo trước, sửa sau**: dùng Chrome DevTools, Vue DevTools và `app.config.performance`. Phân biệt hiệu năng tải trang với hiệu năng cập nhật.
- **Props ổn định**: con chỉ cập nhật khi prop đổi, nên để cha tính sẵn trạng thái từng item (`:active="item.id === activeId"`) thay vì truyền giá trị chung cho tất cả.
- `v-once` render một lần rồi bỏ qua. `v-memo="[...]"` bỏ qua cập nhật khi mọi phụ thuộc không đổi, hợp với danh sách `v-for` rất lớn, phải đặt cùng phần tử với `v-for`.
- `shallowRef()` bỏ phản ứng sâu cho dữ liệu lớn. Chỉ gán lại `.value` mới kích hoạt cập nhật, nên cập nhật theo kiểu bất biến.
- Với danh sách hàng nghìn dòng, ngoài các kỹ thuật trên còn có ảo hoá danh sách (list virtualization), xem mục Đối chiếu.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue: Performance](https://vuejs.org/guide/best-practices/performance): đối chiếu mục 2 (hai loại hiệu năng, công cụ đo) và 3.1 (`app.config.performance`), mục 3.2 (Props Stability), mục 3.3 (`v-once`, `v-memo`), mục 3.4 (Reduce Reactivity Overhead for Large Immutable Structures). Các phần ít dùng chỉ nhắc ở đây: chọn kiến trúc (SSR/SSG) cho trang cần tải nhanh, kích thước bundle và tree-shaking, code splitting, độ ổn định của `computed` (từ Vue 3.4), ảo hoá danh sách lớn bằng thư viện cộng đồng, và tránh trừu tượng hoá component không cần thiết.
- [Vue: Built-in Directives (v-once, v-memo)](https://vuejs.org/api/built-in-directives): đối chiếu hành vi `v-once` và `v-memo` (mảng phụ thuộc cố định độ dài, rỗng thì như `v-once`, không hoạt động trong `v-for`).
- [Vue: Reactivity API Advanced (shallowRef, triggerRef)](https://vuejs.org/api/reactivity-advanced): đối chiếu `shallowRef()` và `triggerRef()` (ép kích hoạt sau khi sửa sâu). Cũng có `shallowReactive()`, `markRaw()` ở cùng trang, đều là API nâng cao cần dùng thận trọng.

Các số liệu như ngưỡng "trên 1000 dòng" lấy theo trang Built-in Directives. Ví dụ `UserRow` và dữ liệu `Post`, `User` là minh hoạ của bài. Cách bật `app.config.performance` bằng `import.meta.env.DEV` (của Vite) viết theo hiểu biết sẵn có, **cần kiểm tra lại** với tài liệu Vite.

Bài tiếp theo: **30. Pinia plugins và lưu state (persist)**.
