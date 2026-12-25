---
title: "Component, Props và Emit: Giao tiếp Cha ↔ Con"
navTitle: "Components, props, emits"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 7
goals:
  - "Hiểu mô hình chia nhỏ giao diện thành component và luồng dữ liệu một chiều (props down, events up)."
  - "Biết truyền dữ liệu từ component cha xuống component con bằng defineProps()."
  - "Biết gửi sự kiện từ component con lên component cha bằng defineEmits() và lắng nghe bằng @eventName."
docs:
  - label: "Vue.js: Components Basics"
    url: "https://vuejs.org/guide/essentials/component-basics.html"
  - label: "Vue.js: Props"
    url: "https://vuejs.org/guide/components/props.html"
  - label: "Vue.js: Component Events"
    url: "https://vuejs.org/guide/components/events.html"
quiz:
  - question: "Luồng dữ liệu chuẩn giữa component Cha và component Con trong Vue là gì?"
    options: ["Props đi từ Con lên Cha, Emit đi từ Cha xuống Con", "Props đi từ Cha xuống Con, Emit sự kiện đi từ Con lên Cha", "Cả Props và Emit đều chỉ dùng trong Pinia", "Component Con tự sửa trực tiếp prop nhận từ Cha"]
    answer: 1
    explanation: "Vue tuân theo luồng dữ liệu một chiều (one-way data flow): Cha truyền dữ liệu xuống qua props, Con báo lại thay đổi lên Cha bằng emit."
  - question: "Trong <script setup lang=\"ts\">, macro nào dùng để khai báo các sự kiện mà component con có thể phát ra?"
    options: ["defineProps()", "defineEmits()", "useEmits()", "createEvent()"]
    answer: 1
    explanation: "defineEmits() là compiler macro dùng trong <script setup> để khai báo tên và tham số của các custom event."
  - question: "Điều gì xảy ra nếu component Con sửa trực tiếp giá trị prop (ví dụ props.user.name = 'New' hoặc props.count++)?"
    options: ["Vue tự động đồng bộ ngược lên Cha một cách an toàn", "Trình duyệt tự tạo prop mới", "Gây lỗi hoặc cảnh báo từ Vue vì props là chỉ đọc (read-only), làm khó lần dấu dữ liệu", "Không có tác dụng gì cả"]
    answer: 2
    explanation: "Props là chỉ đọc ở phía Con để tránh Con vô tình làm biến đổi state của Cha. Muốn đổi dữ liệu, Con hãy emit sự kiện để Cha tự cập nhật."
---

## 1. Mục tiêu bài học

- **Hiểu** vì sao cần tách màn hình lớn thành nhiều component nhỏ và nắm nguyên tắc *"props down, events up"*.
- **Biết** khai báo và truyền dữ liệu từ Cha xuống Con bằng `defineProps()`.
- **Biết** phát sự kiện từ Con lên Cha bằng `defineEmits()` và bắt lại ở Cha bằng `@eventName`.

## 2. Giải thích

### Component, Props và Emit là gì?

Khi một trang web dài hàng trăm dòng code (gồm thanh tìm kiếm, thẻ User, danh sách Todo, hộp thoại xác nhận), nhét tất cả vào `App.vue` sẽ rất khó đọc và không tái sử dụng được. Vue cho phép bạn tách mỗi khối UI thành một **component** riêng (ví dụ `UserCard.vue`, `TodoItem.vue`). Khi tách riêng như vậy, hai câu hỏi xuất hiện ngay: làm sao Cha đưa dữ liệu vào Con (**Props**), và làm sao Con báo cho Cha biết người dùng vừa bấm nút xoá (**Emit**)?

Hãy tưởng tượng mối quan hệ **Bếp trưởng (Cha) và Phụ bếp (Con)**. Bếp trưởng đưa cho phụ bếp tờ phiếu ghi món cần làm — tờ phiếu đó là **Props** (chỉ đọc: phụ bếp xem để làm theo, không được tự ý lấy bút gạch sửa thực đơn gốc). Khi phụ bếp cắt xong nguyên liệu hoặc thấy hết hàng, phụ bếp nhấn chuông báo lại cho bếp trưởng — tiếng chuông kèm lời nhắn đó là **Emit**. Mọi quyết định thay đổi dữ liệu gốc vẫn nằm ở Bếp trưởng.

### Vì sao không cho Con sửa thẳng Props của Cha?

Nếu một component Cha truyền cùng dữ liệu `user` xuống 3 component Con khác nhau và Con nào cũng tự ý sửa thẳng dữ liệu đó, khi có bug bạn sẽ không biết component nào đã làm hỏng state. Nguyên tắc **one-way data flow** (luồng dữ liệu một chiều) giữ cho ứng dụng dễ đoán và dễ sửa lỗi.

### So sánh nhanh: Props vs Emit

| Tiêu chí | Props (`defineProps`) | Emit (`defineEmits`) |
| --- | --- | --- |
| Hướng truyền | **Cha → Con** | **Con → Cha** |
| Quyền ở component Con | **Chỉ đọc** (read-only) | Phát sự kiện kèm dữ liệu (payload) |
| Cú pháp ở template Cha | `:propName="value"` | `@eventName="handler"` |
| Mục đích | Hiển thị / cấu hình component Con | Thông báo hành động người dùng lên Cha |

> Ghi chú: Với `<script setup lang="ts">`, `defineProps` và `defineEmits` là **compiler macro** — bạn dùng trực tiếp mà không cần `import`. Chi tiết nâng cao về typing TypeScript cho props/emits (như `withDefaults`) sẽ đào sâu riêng ở **bài 12**.

## 3. Cú pháp

### 3.1. Nhận dữ liệu từ Cha bằng `defineProps()`

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const <propsVar> = defineProps<{
  <propName>: <PropType>
  <optionalProp>?: <OptionalType>
}>()
</script>

<template>
  <div>{{ <propsVar>.<propName> }}</div>
</template>
```

> `<PropType>` là chỗ trống, thay bằng kiểu thật như `string`, `number` hoặc `User`. Trong `<template>`, bạn có thể viết gọn `{{ <propName> }}` hoặc `{{ props.<propName> }}`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `defineProps<...>()` | Macro khai báo các prop component Con nhận từ Cha | Có | compiler macro |
| `<propsVar>` | Tên biến (thường đặt `props`) để đọc prop trong `<script setup>` | Tuỳ chọn (nếu chỉ dùng ở template thì không cần gán biến) | object chỉ đọc |
| `<propName>: <PropType>` | Tên prop và kiểu dữ liệu TypeScript bắt buộc Cha phải truyền | Có | cặp tên: kiểu |
| `<optionalProp>?` | Dấu `?` đánh dấu prop tuỳ chọn (Cha có thể bỏ qua) | Tuỳ chọn | thuộc tính optional |

**Đọc từ trái sang phải**

```
const props = defineProps<{ user: User; compact?: boolean }>()
│     │       │             │           └─ prop tuỳ chọn kiểu boolean
│     │       │             └─ prop bắt buộc tên user, kiểu User
│     │       └─ macro khai báo props (không cần import)
│     └─ biến giữ các props để đọc trong script (props.user)
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (component `StatusBadge.vue`)

```vue
<!-- src/components/StatusBadge.vue -->
<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <span class="badge">{{ label }}</span>
</template>
```

**Lớp 3b. Ví dụ thực tế** (component Cha truyền `User` xuống `UserCard.vue`)

```vue
<!-- src/components/UserCard.vue -->
<script setup lang="ts">
interface User {
  id: number
  name: string
  email: string
}

defineProps<{ user: User }>()
</script>

<template>
  <article>
    <h3>{{ user.name }}</h3>
    <p>{{ user.email }}</p>
  </article>
</template>
```

### 3.2. Gửi sự kiện lên Cha bằng `defineEmits()`

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const <emitFn> = defineEmits<{
  <eventName>: [<payloadName>: <PayloadType>]
}>()

function <triggerHandler>(<arg>: <PayloadType>) {
  <emitFn>('<eventName>', <arg>)
}
</script>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `defineEmits<...>()` | Macro khai báo danh sách sự kiện Con được phép phát | Có | compiler macro |
| `<emitFn>` | Tên hàm để gọi phát sự kiện (thường đặt là `emit`) | Có | hàm |
| `<eventName>` | Tên sự kiện (dùng camelCase trong script, ví dụ `removeTodo`) | Có | tên event |
| `[<payloadName>: <PayloadType>]` | Danh sách tham số gửi kèm theo sự kiện (có thể `[]` nếu không gửi gì) | Có (trong TS type) | tuple tham số |

**Lớp 3a. Ví dụ tối thiểu** (nút bấm báo sự kiện `close`)

```vue
<!-- src/components/CloseButton.vue -->
<script setup lang="ts">
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <button @click="emit('close')">Close</button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (`TodoItem.vue` nhận `todo` qua prop và phát `remove` kèm `id` lên `App.vue`)

```vue
<!-- src/components/TodoItem.vue -->
<script setup lang="ts">
interface Todo { id: number; title: string }

defineProps<{ todo: Todo }>()
const emit = defineEmits<{ remove: [id: number] }>()
</script>

<template>
  <li>
    <span>{{ todo.title }}</span>
    <button @click="emit('remove', todo.id)">Delete</button>
  </li>
</template>
```

Ở component Cha (`App.vue`), bạn dùng `TodoItem` như sau:

```vue
<!-- src/App.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import TodoItem from './components/TodoItem.vue'

const todos = ref([{ id: 1, title: 'Learn props and emit' }])

function handleRemove(id: number) {
  todos.value = todos.value.filter((item) => item.id !== id)
}
</script>

<template>
  <ul>
    <TodoItem v-for="t in todos" :key="t.id" :todo="t" @remove="handleRemove" />
  </ul>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Sửa trực tiếp giá trị prop trong component Con

```ts
// ❌ Sai: props là chỉ đọc, không được gán lại
const props = defineProps<{ count: number }>()
props.count++

// ✅ Đúng: phát sự kiện để component Cha tự tăng count
const emit = defineEmits<{ increment: [] }>()
emit('increment')
```

**Vì sao:** Props tuân theo luồng một chiều từ Cha xuống Con. Nếu Con tự sửa prop, dữ liệu giữa Cha và Con bị lệch và Vue sẽ cảnh báo.

### Lỗi 2. Quên dấu `:` khi truyền dữ liệu động (số, boolean, object) vào prop

```vue
<!-- ❌ Sai: truyền chuỗi "1" thay vì số 1, hoặc chuỗi "false" (truthy) -->
<UserCard user-id="1" is-compact="false" />

<!-- ✅ Đúng: dùng v-bind `:` để truyền đúng kiểu number / boolean / object -->
<UserCard :user-id="1" :is-compact="false" />
```

**Vì sao:** Không có dấu `:`, HTML luôn coi giá trị trong ngoặc kép là `string`.

### Lỗi 3. Phát sự kiện chưa khai báo hoặc sai tên ở `defineEmits`

```ts
// ❌ Sai: khai báo 'delete' nhưng lại gọi emit('remove')
const emit = defineEmits<{ delete: [id: number] }>()
emit('remove', 1) // Lỗi TypeScript và Cha không nhận được

// ✅ Đúng: tên sự kiện khi gọi emit() phải khớp với defineEmits
const emit = defineEmits<{ remove: [id: number] }>()
emit('remove', 1)
```

**Vì sao:** TypeScript kiểm tra chặt tên sự kiện và kiểu payload dựa trên những gì bạn đã khai báo trong `defineEmits`.

### Lỗi 4. Dùng nhầm `import { defineProps }`

```ts
// ❌ Sai (không cần thiết và có thể gây cảnh báo): defineProps là compiler macro
import { defineProps } from 'vue'

// ✅ Đúng: dùng thẳng trong <script setup>
const props = defineProps<{ title: string }>()
```

**Vì sao:** `defineProps` và `defineEmits` được trình biên dịch Vue xử lý lúc build nên luôn có sẵn trong `<script setup>`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Tách UI lớn thành các component nhỏ giúp code gọn, rõ trách nhiệm và tái sử dụng được.
- Giao tiếp Cha ↔ Con theo nguyên tắc **one-way data flow**: **Props đi xuống, Events đi lên**.
- Component Con dùng `defineProps<...>()` để nhận dữ liệu chỉ đọc từ Cha; luôn nhớ dùng `:` khi truyền số/boolean/object.
- Component Con dùng `defineEmits<...>()` để phát sự kiện kèm payload lên Cha; Cha lắng nghe bằng `@eventName`.
- `defineProps` và `defineEmits` là compiler macro trong `<script setup>`, không cần `import`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Components Basics](https://vuejs.org/guide/essentials/component-basics.html): đối chiếu khái niệm tách component, truyền props và lắng nghe event ở mục 2–3.
- [Vue.js: Props](https://vuejs.org/guide/components/props.html): đối chiếu `defineProps()`, truyền giá trị tĩnh vs động và quy tắc one-way data flow ở mục 3.1 và mục 4.
- [Vue.js: Component Events](https://vuejs.org/guide/components/events.html): đối chiếu `defineEmits()`, phát sự kiện kèm tham số và bắt sự kiện ở Cha ở mục 3.2.

Bài tiếp theo: **08. Slots (`<slot>`, Named Slots và Scoped Slots cơ bản)**.
