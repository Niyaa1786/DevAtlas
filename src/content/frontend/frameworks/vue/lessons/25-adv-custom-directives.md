---
title: "Custom directives: tự tạo v-xxx để thao tác trực tiếp lên DOM"
navTitle: "Custom directives"
level: advanced
course: vue
part: "Part D: Nâng cao"
order: 25
goals:
  - "Hiểu custom directive là gì, khi nào nên dùng và khi nào nên chọn component hoặc composable thay thế."
  - "Tự viết được directive dạng object có hook (`mounted`, `unmounted`...) và dạng hàm rút gọn, dùng trong `<script setup>` với quy ước tên `vXxx`."
  - "Biết đọc `binding` (`value`, `arg`, `modifiers`), gõ kiểu bằng `Directive<...>` và dọn dẹp tài nguyên khi phần tử bị gỡ."
docs:
  - label: "Vue: Custom Directives"
    url: "https://vuejs.org/guide/reusability/custom-directives"
  - label: "Vue: Typing Custom Global Directives"
    url: "https://vuejs.org/guide/typescript/composition-api#typing-global-custom-directives"
quiz:
  - question: "Khi nào nên viết custom directive?"
    options: ["Mỗi khi cần chia sẻ logic giữa nhiều component", "Khi tính năng chỉ làm được bằng cách thao tác trực tiếp DOM của phần tử thường, mà directive có sẵn không đáp ứng", "Khi cần lưu state dùng chung toàn ứng dụng", "Khi muốn thay thế hoàn toàn component"]
    answer: 1
    explanation: "Tài liệu Vue nêu rõ: chỉ dùng custom directive khi thứ bạn cần chỉ làm được qua thao tác DOM trực tiếp. Chia sẻ logic có state thì dùng composable, dựng giao diện thì dùng component, còn state dùng chung là việc của Pinia."
  - question: "Trong `<script setup>`, bạn phải đặt tên biến thế nào để dùng được `v-focus` trong template?"
    options: ["focus", "vFocus", "directiveFocus", "useFocus"]
    answer: 1
    explanation: "Trong <script setup>, mọi biến camelCase bắt đầu bằng chữ v thường rồi tới chữ hoa đều dùng được như directive. vFocus trở thành v-focus trong template."
  - question: "Directive gắn `addEventListener` lên `document` ở hook `mounted`. Cần làm gì ở hook `unmounted`?"
    options: ["Không cần làm gì, trình duyệt tự dọn", "Gỡ listener bằng removeEventListener để tránh rò rỉ bộ nhớ và handler chạy thừa", "Gọi lại mounted lần nữa", "Chuyển sang hook updated"]
    answer: 1
    explanation: "Listener gắn lên document sống lâu hơn phần tử. Nếu không gỡ ở unmounted, handler vẫn chạy dù phần tử đã biến mất và giữ tham chiếu khiến bộ nhớ không được giải phóng."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** custom directive là gì, khi nào nên dùng và khi nào nên chọn component hoặc composable thay thế.
- **Tự viết được** directive dạng object có hook (`mounted`, `unmounted`...) và dạng hàm rút gọn, dùng trong `<script setup>` với quy ước tên `vXxx`.
- **Biết** đọc `binding` (`value`, `arg`, `modifiers`), gõ kiểu bằng `Directive<...>` và dọn dẹp tài nguyên khi phần tử bị gỡ.

## 2. Giải thích

### Directive là gì và vì sao cần tự tạo?

Bạn đã dùng nhiều **directive** có sẵn: `v-if`, `v-for`, `v-model`, `v-show`. Directive là một thuộc tính đặc biệt trên thẻ, bắt đầu bằng `v-`, báo cho Vue biết "hãy làm thêm việc này với phần tử này". Vue cho phép bạn tự tạo directive của riêng mình, gọi là **custom directive**.

Component dùng để dựng giao diện. Composable dùng để tái sử dụng logic có state. Còn custom directive sinh ra cho một việc rất hẹp: **tái sử dụng logic thao tác DOM mức thấp trên một phần tử thường**. Ví dụ: tự động focus vào ô input, phát hiện click ra ngoài, gắn dữ liệu tuỳ chỉnh vào phần tử.

Hãy tưởng tượng một **miếng dán nhám chống trượt**. Bạn không xây lại cầu thang (component), cũng không viết sổ tay hướng dẫn đi cầu thang (composable). Bạn chỉ dán miếng nhám lên bất kỳ bậc nào, và bậc đó lập tức có thêm đặc tính chống trượt. Custom directive cũng vậy: viết một lần, "dán" lên bất kỳ thẻ nào bằng `v-ten-directive`.

### So sánh ba cách tái sử dụng code

| Cách | Dùng để | Ví dụ |
| --- | --- | --- |
| Component | Dựng một khối giao diện có template riêng | `BaseButton`, `UserCard` |
| Composable | Tái sử dụng logic có state, dùng được trong `setup` | `useCounter()`, `useFetch()` |
| Custom directive | Tái sử dụng thao tác DOM trực tiếp trên phần tử thường | `v-focus`, `v-click-outside` |

### Khi nào KHÔNG nên dùng

Tài liệu Vue khuyên: nếu làm được bằng cú pháp khai báo của directive có sẵn (như `v-bind`, `:class`, `:style`), hãy ưu tiên cách đó vì hiệu quả hơn và thân thiện với server-rendering (SSR, dựng HTML sẵn trên server). Custom directive là phương án cuối cùng khi bạn thực sự cần chạm vào DOM.

### Quy ước đặt tên trong `<script setup>`

Trong `<script setup>`, mọi biến camelCase bắt đầu bằng chữ `v` thường rồi tới chữ hoa đều tự động dùng được như directive. Biến `vFocus` thành `v-focus` trong template. Không cần đăng ký thêm.

### Cài đặt

Không cần cài gì thêm, custom directive là tính năng có sẵn của Vue.

## 3. Cú pháp

### 3.1. Khai báo directive và dùng trong template

**Lớp 1. Cú pháp tổng quát**

```ts
import type { Directive } from 'vue'

const v<DirectiveName>: Directive<<ElementType>, <ValueType>> = {
  <hookName>(el, binding) {
    // thao tác trực tiếp trên el
  },
}
```

```vue
<template>
  <<tagName> v-<directiveName>="<expression>" />
</template>
```

> `<ElementType>` và `<ValueType>` là chỗ trống, thay bằng kiểu thật, ví dụ `HTMLInputElement` và `string`. Khi viết thật bạn có `Directive<HTMLInputElement, string>`. Ký hiệu `Directive<A, B>` là *generic*: kiểu nhận thêm tham số kiểu trong dấu `<>`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `v<DirectiveName>` | Tên biến, bắt đầu bằng `v` + chữ hoa. Trong template viết thành `v-directive-name` | Có | tên biến |
| `Directive<<ElementType>, <ValueType>>` | Kiểu của directive: loại phần tử gắn vào và kiểu giá trị truyền vào | Nên có | kiểu `Directive` của Vue |
| `<hookName>` | Hàm chạy ở một thời điểm trong vòng đời phần tử, ví dụ `mounted` | Có (ít nhất một hook) | hàm |
| `el` | Phần tử DOM thật mà directive gắn vào | Có | `<ElementType>` |
| `binding` | Gói thông tin: giá trị, đối số, modifier (xem mục 3.2) | Tuỳ hook | `DirectiveBinding` |
| `v-<directiveName>="<expression>"` | Cách dùng trong template. Biểu thức sau dấu `=` là giá trị truyền vào | Tuỳ chọn | biểu thức JS |

**Đọc từ trái sang phải**

```
const vFocus: Directive<HTMLInputElement> = { mounted: (el) => el.focus() }
│     │       │         │                     │          │     └─ gọi focus() có sẵn của ô input
│     │       │         │                     │          └─ el: ô input thật trong DOM
│     │       │         │                     └─ hook mounted: chạy khi phần tử đã được chèn vào DOM
│     │       │         └─ kiểu phần tử mà directive gắn vào: ô <input>
│     │       └─ kiểu Directive do Vue cung cấp
│     └─ tên biến: v + Focus nên dùng được là v-focus
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import type { Directive } from 'vue'

// Tự động focus khi ô input xuất hiện
const vFocus: Directive<HTMLInputElement> = {
  mounted: (el) => el.focus(),
}
</script>

<template>
  <input v-focus placeholder="Gõ vào đây" />
</template>
```

**Lớp 3b. Ví dụ thực tế** (ô tìm kiếm user chỉ hiện khi bấm nút, focus ngay khi hiện)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { Directive } from 'vue'

const vFocus: Directive<HTMLInputElement> = {
  mounted: (el) => el.focus(),
}

const isSearchOpen = ref(false)
const keyword = ref('')
</script>

<template>
  <button @click="isSearchOpen = !isSearchOpen">Tìm user</button>
  <input v-if="isSearchOpen" v-model="keyword" v-focus placeholder="Tên user..." />
</template>
```

> Directive này hữu ích hơn thuộc tính `autofocus` của HTML, vì `autofocus` chỉ chạy lúc tải trang, còn `v-focus` chạy cả khi Vue chèn phần tử vào sau đó (như `v-if` ở trên).

### 3.2. Các hook và đối tượng `binding`

**Lớp 1. Cú pháp tổng quát**

```ts
const v<DirectiveName>: Directive<<ElementType>, <ValueType>> = {
  created(el, binding, vnode) {},
  beforeMount(el, binding, vnode) {},
  mounted(el, binding, vnode) {},
  beforeUpdate(el, binding, vnode, prevVnode) {},
  updated(el, binding, vnode, prevVnode) {},
  beforeUnmount(el, binding, vnode) {},
  unmounted(el, binding, vnode) {},
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `created` | Chạy trước khi thuộc tính và listener của phần tử được áp dụng | Tuỳ chọn | hàm |
| `beforeMount` | Chạy ngay trước khi phần tử được chèn vào DOM | Tuỳ chọn | hàm |
| `mounted` | Chạy khi phần tử cùng component cha và các con đã mount. **Hook dùng nhiều nhất** | Tuỳ chọn | hàm |
| `beforeUpdate` / `updated` | Chạy trước / sau khi component cha và các con cập nhật | Tuỳ chọn | hàm |
| `beforeUnmount` / `unmounted` | Chạy trước / khi component cha bị gỡ. Dùng để **dọn dẹp** | Tuỳ chọn | hàm |
| `vnode`, `prevVnode` | Nút ảo (VNode) của phần tử hiện tại và lần render trước. `prevVnode` chỉ có ở `beforeUpdate`, `updated` | Ít dùng | `VNode` |

Đối tượng `binding` có các thuộc tính sau:

| Thuộc tính | Ý nghĩa | Ví dụ với `v-example:foo.bar="baz"` |
| --- | --- | --- |
| `value` | Giá trị truyền vào | giá trị của `baz` |
| `oldValue` | Giá trị lần trước, chỉ có ở `beforeUpdate` và `updated` | giá trị cũ của `baz` |
| `arg` | Đối số sau dấu `:` | `'foo'` |
| `modifiers` | Object các modifier sau dấu `.` | `{ bar: true }` |
| `instance` | Component đang dùng directive này | instance component |
| `dir` | Chính object định nghĩa directive | object directive |

> **Lưu ý của tài liệu gốc:** ngoài `el`, hãy coi các tham số còn lại là **chỉ đọc**, đừng sửa. Nếu cần chia sẻ thông tin giữa các hook, tài liệu gợi ý dùng `dataset` của phần tử.

**Lớp 3a. Ví dụ tối thiểu**

```ts
import type { Directive } from 'vue'

// Thêm class khi phần tử vào DOM
export const vHighlight: Directive<HTMLElement> = {
  mounted: (el) => {
    el.classList.add('is-highlight')
  },
}
```

**Lớp 3b. Ví dụ thực tế** (`v-click-outside`: đóng dropdown khi bấm ra ngoài)

```ts
import type { Directive } from 'vue'

// Lưu handler theo từng phần tử để còn gỡ được ở unmounted
const handlers = new WeakMap<HTMLElement, (event: MouseEvent) => void>()

export const vClickOutside: Directive<HTMLElement, () => void> = {
  mounted(el, binding) {
    const handler = (event: MouseEvent): void => {
      // Click không nằm trong el thì gọi callback người dùng truyền vào
      if (!el.contains(event.target as Node)) binding.value()
    }
    handlers.set(el, handler)
    document.addEventListener('click', handler)
  },
  unmounted(el) {
    const handler = handlers.get(el)
    if (handler) document.removeEventListener('click', handler)
    handlers.delete(el)
  },
}
```

```vue
<template>
  <div v-if="isOpen" v-click-outside="() => (isOpen = false)">Menu user</div>
</template>
```

> **Ký hiệu lạ:** `event.target as Node` là *type assertion* (ép kiểu): bạn khẳng định với TypeScript rằng `event.target` là một `Node`. `WeakMap` là bản đồ khoá-giá trị mà khi phần tử không còn ai dùng thì mục tương ứng tự được dọn. Nếu callback truyền vào có thể thay đổi theo thời gian, nên cập nhật lại ở hook `updated` (cần kiểm tra lại với tài liệu).

### 3.3. Đối số, modifier, hàm rút gọn

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <<tagName> v-<directiveName>:<argument>.<modifier>="<value>" />
</template>
```

```ts
// Dạng hàm rút gọn: chạy ở cả mounted và updated
const v<DirectiveName>: Directive<<ElementType>, <ValueType>> = (el, binding) => {
  // dùng binding.value, binding.arg, binding.modifiers
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `:<argument>` | Đối số tĩnh hoặc động (`:[arg]`), đọc ở `binding.arg` | Tuỳ chọn | `string` |
| `.<modifier>` | Cờ bật tắt, đọc ở `binding.modifiers.<modifier>`, có thể nối nhiều cái | Tuỳ chọn | `true` nếu có mặt |
| `<value>` | Giá trị truyền vào, là bất kỳ biểu thức JS nào, kể cả object literal | Tuỳ chọn | tuỳ kiểu `<ValueType>` |
| Hàm rút gọn | Khi hành vi ở `mounted` và `updated` giống nhau, viết thẳng một hàm thay vì object | Tuỳ chọn | hàm `(el, binding)` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
import type { Directive } from 'vue'

// Đổi màu chữ mỗi khi giá trị thay đổi
export const vColor: Directive<HTMLElement, string> = (el, binding) => {
  el.style.color = binding.value
}
```

```vue
<template>
  <p v-color="'crimson'">Chữ đỏ</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (nhãn trạng thái user, có modifier `.uppercase`)

```ts
import type { Directive } from 'vue'

// v-status.uppercase="user.status"
export const vStatus: Directive<HTMLElement, string> = (el, binding) => {
  el.dataset.status = binding.value // CSS có thể bắt theo [data-status="active"]
  el.classList.toggle('is-upper', Boolean(binding.modifiers.uppercase))
}
```

```vue
<template>
  <span v-status.uppercase="user.status">{{ user.status }}</span>
</template>
```

### 3.4. Đăng ký toàn cục và dùng trên component

**Lớp 1. Cú pháp tổng quát**

```ts
const app = createApp(<RootComponent>)

app.directive('<directiveName>', <directiveDefinition>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `app.directive(...)` | Đăng ký directive cho **mọi** component trong ứng dụng | Có | phương thức |
| `'<directiveName>'` | Tên không có tiền tố `v-`, ví dụ `'focus'` cho `v-focus` | Có | `string` |
| `<directiveDefinition>` | Object hoặc hàm định nghĩa, như `vFocus` ở trên | Có | `Directive` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import { vFocus } from './directives/vFocus'

const app = createApp(App)
app.directive('focus', vFocus) // v-focus dùng được ở mọi nơi
app.mount('#app')
```

**Lớp 3b. Ví dụ thực tế** (gom nhiều directive ở một chỗ)

```ts
// directives/index.ts
import type { App } from 'vue'
import { vFocus } from './vFocus'
import { vClickOutside } from './vClickOutside'

export function registerDirectives(app: App): void {
  app.directive('focus', vFocus)
  app.directive('click-outside', vClickOutside)
}
```

> **Cảnh báo của tài liệu gốc:** không khuyến khích dùng custom directive trên **component**. Directive luôn áp vào phần tử gốc của component. Nếu component có nhiều phần tử gốc (multi-root), directive bị bỏ qua và Vue báo cảnh báo. Khác với thuộc tính thường, directive không chuyển tiếp được bằng `v-bind="$attrs"`. Gõ kiểu cho directive đăng ký toàn cục (mở rộng `GlobalDirectives`) nằm ở trang TypeScript của tài liệu, xem mục Đối chiếu.

## 4. Lỗi thường gặp

### Lỗi 1. Đặt tên biến không theo quy ước `vXxx`

```ts
// ❌ Sai: biến tên focus, template viết v-focus sẽ không tìm thấy directive
const focus = { mounted: (el: HTMLInputElement) => el.focus() }

// ✅ Đúng: bắt đầu bằng v thường + chữ hoa
const vFocus = { mounted: (el: HTMLInputElement) => el.focus() }
```

**Vì sao:** `<script setup>` chỉ coi biến camelCase bắt đầu bằng `v` làm directive. Tên khác thì Vue không nhận ra `v-focus`.

### Lỗi 2. Gắn listener ở `mounted` mà quên gỡ ở `unmounted`

```ts
// ❌ Sai: phần tử biến mất nhưng listener trên document vẫn sống
mounted(el, binding) {
  document.addEventListener('click', () => binding.value())
}

// ✅ Đúng: giữ tham chiếu handler để gỡ khi unmounted
mounted(el, binding) {
  handlers.set(el, handler)
  document.addEventListener('click', handler)
},
unmounted(el) {
  document.removeEventListener('click', handlers.get(el)!)
}
```

**Vì sao:** listener trên `document` sống lâu hơn phần tử. Không gỡ thì handler chạy thừa và rò rỉ bộ nhớ. Ở đây cũng cần giữ chính hàm handler thì mới `removeEventListener` đúng được. (Dấu `!` sau biểu thức nghĩa là "tôi chắc giá trị này không `undefined`", nên chỉ dùng khi thật sự chắc, hoặc kiểm tra `if` như ví dụ 3b.)

### Lỗi 3. Dùng directive cho việc mà `:class` / `:style` làm được

```vue
<!-- ❌ Sai: viết directive chỉ để đổi màu theo trạng thái -->
<p v-color="isError ? 'red' : 'green'">Kết quả</p>

<!-- ✅ Đúng: dùng binding khai báo có sẵn, đơn giản và thân thiện SSR -->
<p :style="{ color: isError ? 'red' : 'green' }">Kết quả</p>
```

**Vì sao:** directive tự viết là phương án cuối cùng khi bắt buộc chạm DOM. Cú pháp khai báo có sẵn hiệu quả hơn và dễ đọc hơn.

### Lỗi 4. Gắn directive lên component nhiều phần tử gốc

```vue
<!-- ❌ Sai: UserRow có hai thẻ gốc, directive bị bỏ qua và có cảnh báo -->
<UserRow v-focus />

<!-- ✅ Đúng: gắn directive lên phần tử thường bên trong component -->
<!-- trong UserRow.vue -->
<input v-focus />
```

**Vì sao:** directive áp vào phần tử gốc của component. Component có nhiều gốc thì Vue không biết áp vào đâu nên bỏ qua.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Custom directive dùng để tái sử dụng thao tác **DOM trực tiếp** trên phần tử thường. Việc khác thì ưu tiên component, composable hoặc binding khai báo.
- Trong `<script setup>`, biến `vXxx` dùng được như `v-xxx`. Ở nơi khác đăng ký bằng `app.directive('xxx', ...)`.
- Directive là object có các hook (`created`, `mounted`, `updated`, `unmounted`...) nhận `el` và `binding`. Nếu `mounted` và `updated` giống nhau, viết dạng hàm rút gọn.
- `binding` có `value`, `oldValue`, `arg`, `modifiers`. Coi chúng là chỉ đọc, chỉ thao tác trên `el`.
- Việc gì mở ra ở `mounted` (listener, timer) thì phải dọn ở `unmounted`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue: Custom Directives](https://vuejs.org/guide/reusability/custom-directives): đối chiếu toàn bộ bài. Mục 3.1 (quy ước `vXxx`, khi nào dùng), mục 3.2 (các hook, `binding`, lưu ý chỉ đọc và `dataset`), mục 3.3 (đối số động, hàm rút gọn, object literal), mục 3.4 (đăng ký toàn cục, cảnh báo dùng trên component).
- [Vue: Typing Custom Global Directives](https://vuejs.org/guide/typescript/composition-api#typing-global-custom-directives): đối chiếu cách gõ kiểu directive đăng ký toàn cục. Trang này bài không dạy chi tiết.

Cách gõ `Directive<HTMLElement, ...>` ở các ví dụ, và ví dụ `v-click-outside` / `v-status` (dùng `WeakMap`, `dataset`) được viết theo hiểu biết sẵn có, **cần kiểm tra lại** với tài liệu TypeScript của Vue, vì trang Custom Directives gốc chỉ dùng ví dụ JavaScript.

Bài tiếp theo: **26. Teleport và Suspense**.
