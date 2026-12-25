---
title: "Slots: Truyền giao diện từ Cha vào Con (<slot>, Named Slots)"
navTitle: "Slots"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 8
goals:
  - "Hiểu khi nào dùng <slot> thay cho props (truyền cấu trúc HTML/component thay vì chỉ chuỗi hay số)."
  - "Biết tạo default slot (kèm nội dung dự phòng fallback) và named slots bằng v-slot (#)."
  - "Biết dùng scoped slot ở mức cơ bản để component Cha nhận dữ liệu ngược từ Con khi tuỳ biến giao diện."
docs:
  - label: "Vue.js: Slots"
    url: "https://vuejs.org/guide/components/slots.html"
quiz:
  - question: "Khi nào bạn nên dùng <slot /> thay vì prop?"
    options: ["Khi cần truyền một số ID hoặc boolean", "Khi muốn Cha tự quyết định phần HTML/component hiển thị bên trong Con (ví dụ nội dung Card hoặc Modal)", "Khi muốn Con gửi sự kiện lên Cha", "Khi cần chia sẻ state toàn cục giữa các trang"]
    answer: 1
    explanation: "Props phù hợp cho dữ liệu (string, number, object), còn slot dùng để truyền cả khối template/HTML linh hoạt vào bên trong component Con."
  - question: "Trong component Cha, cú pháp viết tắt của v-slot:header là gì?"
    options: [":header", "@header", "#header", "$header"]
    answer: 2
    explanation: "Ký hiệu viết tắt của v-slot: là dấu #. Ví dụ <template #header>...</template>."
  - question: "Nếu component Con viết <slot>Submit</slot> và Cha không truyền nội dung gì vào giữa thẻ mở-đóng, màn hình sẽ hiện gì?"
    options: ["Không hiện gì cả", "Hiện chữ 'Submit' (fallback content)", "Báo lỗi thiếu slot", "Hiện chữ 'default'"]
    answer: 1
    explanation: "Nội dung đặt bên trong thẻ <slot>...</slot> ở component Con đóng vai trò fallback, tự hiển thị khi Cha không truyền gì."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của `<slot>` trong việc tạo các component khung linh hoạt như Card, Modal, Alert, Button.
- **Biết** khai báo và sử dụng default slot (kèm fallback content) và named slots (`#header`, `#footer`).
- **Biết** đọc dữ liệu từ Con qua *scoped slot* để Cha tự tuỳ biến cách hiển thị từng dòng dữ liệu.

## 2. Giải thích

### Slot là gì?

Ở bài 07, bạn đã dùng `defineProps` để truyền dữ liệu (`title`, `user`, `todo`) vào component Con. Nhưng hãy thử nghĩ bạn xây một component `AppCard.vue` (khung bo góc có tiêu đề và phần thân): có trang muốn nhét một đoạn văn vào thân Card, trang khác muốn nhét cả bảng danh sách User, trang khác lại muốn đặt thêm nút bấm. Nếu dùng prop kiểu `bodyText: string`, bạn không thể truyền thoải mái các thẻ HTML và component con khác vào được. **Slot** sinh ra để giải quyết đúng việc đó: chừa sẵn "ô trống chứa giao diện" bên trong component Con để Cha tự điền HTML vào.

Hãy tưởng tượng một **khung ảnh rỗng**. Nhà sản xuất tạo sẵn khung gỗ, lớp kính và viền trang trí (đó là `AppCard.vue`). Phần ở giữa chừa trống chính là **`<slot />`**: người mua (component Cha) thích đặt ảnh gia đình, tấm thiệp hay bức tranh vào đều được, không cần sửa lại xưởng làm khung. Nếu người mua chưa bỏ gì vào, khung ảnh có sẵn một tấm ảnh mẫu mặc định — đó gọi là **fallback content**.

### Vì sao cần Named Slots và Scoped Slots?

Một khung Modal hay Card thường không chỉ có một chỗ trống: nó có phần đầu (`header`), phần thân chính (`default`), và phần chân chứa nút (`footer`). **Named slots** giúp bạn đặt tên từng ô trống để Cha đưa đúng nội dung vào đúng vị trí. Còn **scoped slots** giải quyết tình huống ngược lại: Con đang giữ dữ liệu (ví dụ danh sách `users`), nhưng muốn để Cha quyết định giao diện mỗi dòng trông như thế nào.

### So sánh nhanh: Props vs Slots

| Tiêu chí | Props (`defineProps`) | Slots (`<slot>`) |
| --- | --- | --- |
| Thứ truyền từ Cha → Con | **Dữ liệu** (`string`, `number`, `User`, `boolean`) | **Giao diện / Template** (HTML, icon, component khác) |
| Độ linh hoạt UI | Cố định theo template của Con | Cha toàn quyền sắp xếp bố cục bên trong |
| Ví dụ điển hình | `:title`, `:disabled`, `:user` | Nội dung `Button`, thân `Modal`, `header`/`footer` của `Card` |

## 3. Cú pháp

### 3.1. Default Slot và Fallback Content

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- Component Con: <ChildName>.vue -->
<template>
  <div class="<wrapperClass>">
    <slot><fallbackText></slot>
  </div>
</template>

<!-- Component Cha -->
<template>
  <<ChildName>>
    <p><customHtmlContent></p>
  </<ChildName>>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<slot>` | Thẻ giữ chỗ trong Con, nơi nội dung của Cha sẽ được chèn vào | Có (trong Con) | thẻ đặc biệt của Vue |
| `<fallbackText>` | Nội dung mặc định hiện ra nếu Cha dùng thẻ tự đóng `<ChildName />` | Tuỳ chọn | văn bản hoặc HTML |
| `<customHtmlContent>` | Bất kỳ thẻ HTML, biểu thức `{{ }}` hay component nào từ Cha | Tuỳ chọn | template hợp lệ |

**Lớp 3a. Ví dụ tối thiểu** (nút bấm `AppButton.vue` có fallback)

```vue
<!-- src/components/AppButton.vue -->
<template>
  <button class="btn">
    <slot>Submit</slot>
  </button>
</template>
```

Khi gọi ở Cha: `<AppButton />` hiện chữ `Submit`; còn `<AppButton>Save User</AppButton>` hiện chữ `Save User`.

**Lớp 3b. Ví dụ thực tế** (component `AlertBox.vue` nhận icon + văn bản linh hoạt)

```vue
<!-- src/components/AlertBox.vue -->
<template>
  <div class="alert-box" role="alert">
    <slot>Something went wrong.</slot>
  </div>
</template>
```

```vue
<!-- Dùng trong App.vue -->
<template>
  <AlertBox>
    <strong>Error:</strong> Could not load <code>/users</code>.
  </AlertBox>
</template>
```

### 3.2. Named Slots (`name` và `#slotName`)

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- Component Con -->
<template>
  <section>
    <header><slot name="<slotName>" /></header>
    <main><slot /></main>
  </section>
</template>

<!-- Component Cha -->
<template>
  <<ChildName>>
    <template #<slotName>>...</template>
    <template #default>...</template>
  </<ChildName>>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `name="<slotName>"` | Đặt tên cho vị trí slot trong component Con (không đặt tên mặc định là `default`) | Có (với named slot) | chuỗi tên |
| `<template #<slotName>>` | Thẻ bọc ở Cha để chỉ định nội dung chèn vào slot tương ứng (`#` viết tắt `v-slot:`) | Có | directive `#slotName` |
| `#default` | Chỉ định tường minh phần thân mặc định (có thể bỏ `<template #default>` nếu viết trực tiếp) | Tuỳ chọn | directive |

**Đọc từ trái sang phải**

```
<template #header><h2>User Profile</h2></template>
│         ││       └─ nội dung HTML Cha muốn đưa vào vùng header của Con
│         │└─ tên slot khớp với <slot name="header" /> trong Con
│         └─ viết tắt của v-slot:
└─ thẻ bọc không sinh ra thẻ DOM thừa trên trình duyệt
```

**Lớp 3. Ví dụ cụ thể** (component `AppCard.vue` có header, thân và footer)

```vue
<!-- src/components/AppCard.vue -->
<template>
  <article class="card">
    <header v-if="$slots.header" class="card-header">
      <slot name="header" />
    </header>
    <div class="card-body"><slot /></div>
    <footer class="card-footer">
      <slot name="footer" />
    </footer>
  </article>
</template>
```

```vue
<!-- Dùng trong App.vue -->
<template>
  <AppCard>
    <template #header><h3>Leanne Graham</h3></template>
    <p>Email: leannegraham@example.com</p>
    <template #footer><button>Edit Profile</button></template>
  </AppCard>
</template>
```

### 3.3. Scoped Slots cơ bản (Con truyền dữ liệu ra cho Cha tuỳ biến)

Khi Con có sẵn dữ liệu (ví dụ `user`) nhưng muốn Cha tự quyết định cách hiển thị, Con truyền thuộc tính lên thẻ `<slot>` và Cha nhận lại qua `#default="{ ... }"`.

**Lớp 1. Cú pháp tổng quát**

```vue
<!-- Component Con -->
<slot :<propName>="<childValue>" />

<!-- Component Cha -->
<<ChildName> v-slot="{ <propName> }">
  {{ <propName> }}
</<ChildName>>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `:<propName>="<childValue>"` | Dữ liệu Con gửi ra ngoài slot (slot props) | Có | biến/biểu thức trong Con |
| `v-slot="{ <propName> }"` | Cha destructure dữ liệu nhận được từ slot (hoặc dùng `#default="{ ... }"`) | Có | object slot props |

**Lớp 3. Ví dụ cụ thể** (`UserList.vue` lặp danh sách nhưng để Cha tự trang trí từng `user`)

```vue
<!-- src/components/UserList.vue -->
<script setup lang="ts">
interface User { id: number; name: string }
defineProps<{ users: User[] }>()
</script>

<template>
  <ul>
    <li v-for="user in users" :key="user.id">
      <slot :user="user">{{ user.name }}</slot>
    </li>
  </ul>
</template>
```

```vue
<!-- Dùng trong App.vue -->
<template>
  <UserList :users="users" v-slot="{ user }">
    <strong>#{{ user.id }}</strong> — {{ user.name }}
  </UserList>
</template>
```

> Ghi chú: Với tên slot động `#[slotName]`, xem thêm trong tài liệu chính chủ `Slots`.

## 4. Lỗi thường gặp

### Lỗi 1. Đặt `#slotName` trực tiếp lên thẻ `<div>` thay vì `<template>`

```vue
<!-- ❌ Sai: v-slot (#) chỉ dùng được trên <template> hoặc chính thẻ component -->
<AppCard>
  <div #header>User Profile</div>
</AppCard>

<!-- ✅ Đúng: bọc bằng <template #header> -->
<AppCard>
  <template #header><div>User Profile</div></template>
</AppCard>
```

**Vì sao:** Vue yêu cầu `v-slot` / `#` gắn trên `<template>` (hoặc lên thẻ component khi chỉ dùng default slot).

### Lỗi 2. Nhầm phạm vi biến (scope) bên trong nội dung slot

```vue
<!-- ❌ Sai: childTitle nằm trong AppCard.vue, Cha không đọc trực tiếp được -->
<AppCard>
  <p>{{ childTitle }}</p>
</AppCard>

<!-- ✅ Đúng: nội dung viết ở Cha chỉ đọc được biến của Cha (hoặc slot props nếu Con truyền ra) -->
<AppCard>
  <p>{{ parentTitle }}</p>
</AppCard>
```

**Vì sao:** Quy tắc của Vue: *"Mọi thứ trong template Cha được biên dịch trong scope của Cha; mọi thứ trong template Con được biên dịch trong scope của Con."*

### Lỗi 3. Trộn `v-slot` trực tiếp trên thẻ component khi lại có thêm named slot

```vue
<!-- ❌ Sai: gắn v-slot="{ user }" thẳng lên thẻ component nhưng bên trong lại thêm #footer -->
<UserList :users="users" v-slot="{ user }">
  <span>{{ user.name }}</span>
  <template #footer>Total: {{ users.length }}</template>
</UserList>

<!-- ✅ Đúng: tách rõ <template #default="{ user }"> khi có nhiều slot -->
<UserList :users="users">
  <template #default="{ user }"><span>{{ user.name }}</span></template>
  <template #footer>Total: {{ users.length }}</template>
</UserList>
```

**Vì sao:** Cú pháp viết tắt `v-slot` trên thẻ component chỉ dành cho trường hợp chỉ có duy nhất default slot.

### Lỗi 4. Đặt ký hiệu `:` thay vì `#` cho named slot

```vue
<!-- ❌ Sai: `:header` là v-bind:header (truyền prop), KHÔNG phải slot -->
<AppCard>
  <template :header>Title</template>
</AppCard>

<!-- ✅ Đúng: dùng `#header` (viết tắt v-slot:header) -->
<AppCard>
  <template #header>Title</template>
</AppCard>
```

**Vì sao:** Dấu `:` là `v-bind`, dấu `@` là `v-on`, còn dấu `#` mới là `v-slot`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng `<slot>` khi muốn component Cha truyền cấu trúc HTML/component linh hoạt vào Con (thay vì chỉ truyền dữ liệu qua props).
- Nội dung nằm giữa `<slot>...</slot>` ở Con là **fallback content**, hiển thị khi Cha không truyền gì.
- Dùng **named slots** (`<slot name="header" />` ở Con và `<template #header>` ở Cha) khi component có nhiều vùng nội dung.
- Dùng **scoped slots** (`<slot :user="user" />` và `#default="{ user }"`) khi Con giữ dữ liệu nhưng muốn Cha tuỳ biến giao diện.
- Luôn nhớ quy tắc scope: nội dung đặt ở Cha đọc biến của Cha; `#` viết tắt cho `v-slot:`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Slots](https://vuejs.org/guide/components/slots.html): đối chiếu `<slot>`, render scope, fallback content, named slots (`#`) và scoped slots ở mục 2–4.

Bài tiếp theo: **09. Vòng đời Component (`onMounted` / `onUnmounted`)**.
