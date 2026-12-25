---
title: "Render functions: dựng giao diện bằng h() thay cho template"
navTitle: "Render functions"
level: advanced
course: vue
part: "Part D: Nâng cao"
order: 27
goals:
  - "Hiểu render function và `h()` là gì, vì sao Vue vẫn khuyên dùng template cho phần lớn trường hợp."
  - "Tự viết được component dùng `setup()` trả về một hàm render, có props, slot và sự kiện, được gõ kiểu đầy đủ."
  - "Biết viết functional component và nắm các quy tắc dễ sai: vnode phải duy nhất, children của component là slot function, built-in component phải import."
docs:
  - label: "Vue: Render Functions & JSX"
    url: "https://vuejs.org/guide/extras/render-function"
  - label: "Vue: Render Function APIs"
    url: "https://vuejs.org/api/render-function"
quiz:
  - question: "Để dùng render function với Composition API, `setup()` cần trả về gì?"
    options: ["Một object chứa state để template dùng", "Một hàm trả về vnode (hoặc chuỗi, mảng vnode)", "Một Promise", "Không trả về gì, Vue tự render"]
    answer: 1
    explanation: "Khi dùng render function, setup() trả thẳng về hàm render. setup() chỉ chạy một lần, còn hàm render được trả về sẽ chạy nhiều lần mỗi khi dữ liệu thay đổi. Trả về giá trị thay vì hàm là lỗi hay gặp."
  - question: "Vì sao đoạn `const p = h('p', 'hi'); return h('div', [p, p])` bị coi là sai?"
    options: ["Vì h() không nhận mảng", "Vì mọi vnode trong cây component phải là duy nhất, không dùng lại cùng một đối tượng", "Vì thẻ p không được nằm trong div", "Vì thiếu key"]
    answer: 1
    explanation: "Tài liệu Vue yêu cầu mọi vnode trong cây phải duy nhất. Muốn lặp nhiều phần tử giống nhau, hãy tạo mới từng cái bằng hàm hoặc Array.from(...).map(() => h(...))."
  - question: "Khi nào nên chọn render function thay vì template?"
    options: ["Luôn luôn, vì nhanh hơn", "Khi cần toàn bộ sức mạnh lập trình của JavaScript mà template khó diễn đạt; còn lại nên dùng template", "Khi muốn dùng Options API", "Khi component không có props"]
    answer: 1
    explanation: "Vue khuyến nghị dùng template trong đa số trường hợp. Render function dành cho tình huống cần sức mạnh đầy đủ của JavaScript, ví dụ sinh cấu trúc giao diện động rất linh hoạt."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** render function và `h()` là gì, vì sao Vue vẫn khuyên dùng template cho phần lớn trường hợp.
- **Tự viết được** component dùng `setup()` trả về một hàm render, có props, slot và sự kiện, được gõ kiểu đầy đủ.
- **Biết** viết functional component và nắm các quy tắc dễ sai: vnode phải duy nhất, children của component là slot function, built-in component phải import.

## 2. Giải thích

### Template thực chất là gì?

Mỗi `<template>` bạn viết cuối cùng được Vue **biên dịch** thành một hàm JavaScript. Hàm đó, khi chạy, trả về một cây mô tả giao diện gọi là **virtual DOM** (DOM ảo). Mỗi nút của cây này gọi là **vnode** (virtual node), chỉ là một object JavaScript thường: loại phần tử, props, children.

**Render function** (hàm render) là cách bạn **tự viết trực tiếp** hàm đó, bỏ qua template. Bạn dùng hàm `h()` để tạo vnode. Tên `h` là viết tắt của *hyperscript* (JavaScript tạo ra HTML). Một tên đầy đủ hơn sẽ là `createVNode()`, nhưng `h` ngắn hơn khi phải gọi rất nhiều lần.

### Vì sao còn cần render function?

Vue khuyên dùng template trong đa số trường hợp vì dễ đọc và được tối ưu khi biên dịch. Render function chỉ đáng dùng khi bạn cần **toàn bộ sức mạnh lập trình của JavaScript**: dùng vòng lặp, điều kiện, hàm, biến một cách tự do để quyết định cây giao diện. Bạn cũng thường gặp nó khi đọc code của thư viện UI.

Hãy tưởng tượng **xếp Lego**. Template giống bản vẽ có sẵn: bạn mô tả hình dáng mong muốn, Vue tự lắp. Render function là tự tay cầm từng viên Lego (`h()`) rồi quyết định xếp viên nào lên viên nào bằng code. Bạn có toàn quyền, nhưng cũng phải tự lo mọi chi tiết.

### Template và render function tương ứng thế nào

| Template | Render function |
| --- | --- |
| `<div id="a">Xin chào</div>` | `h('div', { id: 'a' }, 'Xin chào')` |
| `v-if` | toán tử ba ngôi `cond ? h(...) : h(...)` |
| `v-for` | `list.map((item) => h(...))` |
| `@click="fn"` | prop `onClick: fn` |
| `<slot />` | `slots.default?.()` |

> Nhắc lại: `a ? b : c` là toán tử ba ngôi, còn `x?.()` (optional chaining) nghĩa là chỉ gọi hàm `x` nếu nó tồn tại.

### Cài đặt

Không cần cài gì thêm, `h()` và `defineComponent` có sẵn trong gói `vue`.

## 3. Cú pháp

### 3.1. `h()`: tạo vnode

**Lớp 1. Cú pháp tổng quát**

```ts
import { h } from 'vue'

const <vnodeName> = h(
  <type>,
  <props>,
  <children>,
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<type>` | Loại nút: tên thẻ HTML (`'div'`) hoặc một component đã import | Có | `string` hoặc component |
| `<props>` | Thuộc tính, class, style, sự kiện `onXxx`. Có thể bỏ qua | Tuỳ chọn | object hoặc `null` |
| `<children>` | Nội dung bên trong: chuỗi, mảng vnode/chuỗi, hoặc slot function (cho component) | Tuỳ chọn | chuỗi, mảng, hàm |

Tất cả tham số **trừ `type`** đều tuỳ chọn. Bạn có thể viết `h('div')`, `h('div', 'hello')` (bỏ props), `h('div', { id: 'foo' }, 'hello')`.

**Đọc từ trái sang phải**

```
h('div', { id: 'foo', class: 'bar' }, [h('span', 'hello')])
│  │      │                            └─ children: mảng chứa một vnode con
│  │      └─ props: id, class (class và style hỗ trợ object / mảng như template)
│  └─ type: tên thẻ HTML
└─ hàm tạo vnode
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { h } from 'vue'

const vnode = h('p', 'Xin chào')
// vnode.type === 'p', vnode.children === 'Xin chào'
```

**Lớp 3b. Ví dụ thực tế** (dựng danh sách Todo bằng `map`, tương đương `v-for`)

```ts
import { h } from 'vue'
import type { VNode } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

export function renderTodoList(todos: Todo[]): VNode {
  return h(
    'ul',
    { class: 'todo-list' },
    todos.map((todo) =>
      h('li', { key: todo.id, class: { done: todo.completed } }, todo.title),
    ),
  )
}
```

> Sự kiện truyền qua props có tên `onXxx` (ví dụ `onClick` tương đương `@click`). Với modifier `.once`, `.capture`, `.passive`, nối vào tên bằng camelCase, ví dụ `onClickCapture`.

### 3.2. Component có `setup()` trả về hàm render

**Lớp 1. Cú pháp tổng quát**

```ts
import { defineComponent, h } from 'vue'
import type { PropType } from 'vue'

export default defineComponent({
  name: '<ComponentName>',
  props: {
    <propName>: { type: <PropConstructor> as PropType<<ValueType>>, required: true },
  },
  setup(props, { slots }) {
    return () => h('<tagName>', slots.default?.())
  },
})
```

> `<ValueType>` là chỗ trống, thay bằng kiểu thật, ví dụ `HeadingLevel`. Khi viết thật bạn có `Number as PropType<HeadingLevel>`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `defineComponent({...})` | Khai báo component và giúp TypeScript suy ra kiểu | Nên có | hàm |
| `name` | Tên component, tiện cho debug | Tuỳ chọn | `string` |
| `props` | Khai báo props lúc chạy. Dùng `as PropType<...>` để gõ kiểu cụ thể | Tuỳ chọn | object |
| `setup(props, { slots })` | Chạy **một lần**. Tham số thứ hai gọi là *context*, có `slots`, `emit`, `attrs` | Có | hàm |
| `return () => h(...)` | Trả về **hàm render**. Hàm này chạy lại mỗi khi dữ liệu thay đổi | Có | hàm |
| `slots.default?.()` | Gọi slot mặc định, trả về mảng vnode. Dấu `?.` phòng khi cha không truyền slot | Tuỳ chọn | `VNode[]` hoặc `undefined` |

**Đọc từ trái sang phải**

```
setup(props, { slots }) { return () => h(`h${props.level}`, slots.default?.()) }
│     │      │                │        │  │                  └─ nội dung bên trong từ slot mặc định
│     │      │                │        │  └─ tên thẻ ghép từ level: h1, h2 hoặc h3
│     │      │                │        └─ tạo vnode
│     │      │                └─ HÀM render (chạy lại khi props đổi)
│     │      └─ context: lấy slots ra bằng destructuring
│     └─ props đã gõ kiểu
└─ chạy một lần khi component được tạo
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'HelloText',
  setup() {
    return () => h('p', 'Xin chào')
  },
})
```

**Lớp 3b. Ví dụ thực tế** (tiêu đề có cấp `h1`/`h2`/`h3` chọn qua prop `level`)

```ts
// components/DynamicHeading.ts
import { defineComponent, h } from 'vue'
import type { PropType } from 'vue'

type HeadingLevel = 1 | 2 | 3

export default defineComponent({
  name: 'DynamicHeading',
  props: {
    level: { type: Number as PropType<HeadingLevel>, required: true },
  },
  setup(props, { slots }) {
    // `h${...}` ra 'h1' | 'h2' | 'h3', TypeScript hiểu đúng kiểu
    return () => h(`h${props.level}`, slots.default?.())
  },
})
```

```vue
<script setup lang="ts">
import DynamicHeading from '@/components/DynamicHeading'
</script>

<template>
  <DynamicHeading :level="2">Danh sách user</DynamicHeading>
</template>
```

> **Lưu ý của tài liệu gốc:** `setup()` chỉ chạy một lần, hàm render trả về mới chạy nhiều lần. Vì vậy hãy chắc rằng bạn **trả về hàm** (`return () => ...`) chứ không phải trả thẳng giá trị.

### 3.3. Sự kiện, class và component con

**Lớp 1. Cú pháp tổng quát**

```ts
h('<tagName>', { class: <classValue>, on<EventName>: <handler> }, <children>)

h(<ChildComponent>, { <propName>: <value> }, { default: () => <slotContent> })
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `class: <classValue>` | Giống `:class` trong template: chuỗi, object hoặc mảng | Tuỳ chọn | chuỗi, object, mảng |
| `on<EventName>` | Listener sự kiện, tên bắt đầu bằng `on` + chữ hoa, ví dụ `onClick` | Tuỳ chọn | hàm |
| `<ChildComponent>` | Truyền **chính component đã import**, không cần đăng ký tên | Có (khi dùng component) | component |
| `{ default: () => ... }` | Object các **slot function**. Với component, children phải là hàm hoặc object hàm, không phải mảng | Tuỳ chọn | object hàm |

**Lớp 3a. Ví dụ tối thiểu**

```ts
h('button', { onClick: () => console.log('Đã bấm') }, 'Bấm tôi')
```

**Lớp 3b. Ví dụ thực tế** (dòng Todo bấm để đánh dấu xong, báo lên cha bằng `emit`)

```ts
// components/TodoRow.ts
import { defineComponent, h } from 'vue'
import type { PropType } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

export default defineComponent({
  name: 'TodoRow',
  props: { todo: { type: Object as PropType<Todo>, required: true } },
  emits: { toggle: (id: number): boolean => id > 0 },
  setup(props, { emit }) {
    return () =>
      h(
        'li',
        {
          class: { done: props.todo.completed },
          onClick: () => emit('toggle', props.todo.id),
        },
        props.todo.title,
      )
  },
})
```

```ts
// Truyền slot cho component con: nhớ `null` ở vị trí props
h(MyCard, null, {
  default: () => 'Nội dung chính',
  footer: () => h('small', 'Chân thẻ'),
})
```

> Truyền slot dưới dạng **hàm** cho phép component con gọi chúng khi cần, nên phụ thuộc của slot được theo dõi ở con thay vì ở cha, giúp cập nhật chính xác và hiệu quả hơn.

### 3.4. Functional component

**Lớp 1. Cú pháp tổng quát**

```ts
import { h } from 'vue'
import type { FunctionalComponent } from 'vue'

const <ComponentName>: FunctionalComponent<<PropsType>> = (props, context) => {
  return h('<tagName>', <children>)
}

<ComponentName>.props = ['<propName>']
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `FunctionalComponent<<PropsType>>` | Kiểu của functional component, `<PropsType>` mô tả props | Nên có | kiểu của Vue |
| `(props, context)` | Cùng chữ ký với `setup()`: `props` là tham số đầu, `context` có `attrs`, `emit`, `slots` | Có | hàm |
| Giá trị trả về | Vnode, chuỗi hoặc mảng vnode. Hàm chính là hàm render | Có | `VNode` |
| `<ComponentName>.props = [...]` | Khai báo props. **Nếu không khai báo**, `props` chứa mọi thuộc tính như `attrs` | Nên có | mảng hoặc object |

Functional component **không có state riêng**, không có `this`, không có hook vòng đời. Nó giống hàm thuần: nhận props, trả vnode. Dùng cho những khối giao diện nhỏ chỉ để hiển thị.

**Lớp 3a. Ví dụ tối thiểu**

```ts
function Hello() {
  return 'hello world!' // đây cũng là một component hợp lệ
}
```

**Lớp 3b. Ví dụ thực tế** (huy hiệu trạng thái user)

```ts
// components/StatusBadge.ts
import { h } from 'vue'
import type { FunctionalComponent } from 'vue'

interface StatusBadgeProps {
  status: 'active' | 'inactive'
}

const StatusBadge: FunctionalComponent<StatusBadgeProps> = (props) => {
  return h('span', { class: ['badge', `badge-${props.status}`] }, props.status)
}

StatusBadge.props = ['status']

export default StatusBadge
```

```vue
<template>
  <StatusBadge status="active" />
</template>
```

> Ngoài `h()`, Vue còn cho phép viết bằng **JSX/TSX** (cú pháp giống HTML ngay trong JavaScript). JSX của Vue **khác** JSX của React và cần cấu hình riêng, nên bài này chỉ nhắc, không dạy. Xem mục Đối chiếu.

## 4. Lỗi thường gặp

### Lỗi 1. Trả thẳng giá trị thay vì trả hàm render

```ts
// ❌ Sai: setup() chạy một lần, vnode này không bao giờ cập nhật
setup(props) {
  return h('div', props.message)
}

// ✅ Đúng: trả về HÀM, mỗi lần props đổi hàm này chạy lại
setup(props) {
  return () => h('div', props.message)
}
```

**Vì sao:** `setup()` chỉ chạy một lần. Chỉ hàm được trả về mới chạy lại nhiều lần để tạo giao diện mới.

### Lỗi 2. Dùng lại cùng một vnode nhiều lần

```ts
// ❌ Sai: p được dùng hai lần, vnode bị trùng
const p = h('p', 'hi')
return h('div', [p, p])

// ✅ Đúng: tạo mới từng cái, ví dụ bằng hàm hoặc map
return h(
  'div',
  Array.from({ length: 2 }).map(() => h('p', 'hi')),
)
```

**Vì sao:** theo tài liệu, mọi vnode trong cây component phải duy nhất. Muốn lặp, hãy tạo mới mỗi lần.

### Lỗi 3. Truyền children dạng mảng cho component, hoặc quên `null` khi truyền slot có tên

```ts
// ❌ Sai: component cần slot function, và object slot bị hiểu nhầm là props
h(MyCard, [h('p', 'Nội dung')])
h(MyCard, { default: () => 'Nội dung' })

// ✅ Đúng: truyền hàm, và đặt null vào vị trí props khi dùng object slot
h(MyCard, () => 'Nội dung')
h(MyCard, null, { default: () => 'Nội dung' })
```

**Vì sao:** children của component là **slot function** hoặc object các slot function. Không có `null`, object slot bị coi là props.

### Lỗi 4. Truyền tên built-in component bằng chuỗi thay vì import

```ts
// ❌ Sai: 'Transition' là chuỗi, Vue hiểu là thẻ HTML tên Transition
h('Transition', { mode: 'out-in' }, () => h('div', 'nội dung'))

// ✅ Đúng: import component có sẵn từ 'vue' rồi truyền vào h()
import { h, Transition } from 'vue'
h(Transition, { mode: 'out-in' }, () => h('div', 'nội dung'))
```

**Vì sao:** các built-in component như `Transition`, `KeepAlive`, `Teleport`, `Suspense` tự dùng được trong template, nhưng trong render function bạn phải **import** chúng tường minh.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Template được biên dịch thành hàm render. Render function là tự viết hàm đó bằng `h(type, props, children)` để tạo **vnode**.
- Vue khuyên dùng template trong đa số trường hợp. Chỉ dùng render function khi cần sức mạnh đầy đủ của JavaScript.
- Với Composition API, `setup()` **trả về một hàm** `() => h(...)`. Props, slots, emit lấy từ tham số của `setup`.
- `v-if` thành toán tử ba ngôi, `v-for` thành `map`, `@click` thành `onClick`, `<slot />` thành `slots.default?.()`.
- Quy tắc dễ sai: vnode phải duy nhất, children của component là slot function, built-in component phải import. Functional component là hàm thuần nhận props trả vnode, không có state.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue: Render Functions & JSX](https://vuejs.org/guide/extras/render-function): đối chiếu mục 2 và 3.1 (`h()`, các dạng tham số, vnode), mục 3.2 (khai báo render function trong `setup()`, trả về hàm), mục 3.3 (sự kiện, slot function, `null` khi truyền slot, built-in component), mục 3.4 (functional component, `props`/`emits`, kiểu `FunctionalComponent`). Các phần ít dùng chỉ nhắc ở đây: JSX/TSX và cấu hình kiểu (`jsx: preserve`, `jsxImportSource`), `v-model` thủ công qua `modelValue` và `onUpdate:modelValue`, `withDirectives`, template refs trong render function, và dùng vnode ngay trong `<template>`.
- [Vue: Render Function APIs](https://vuejs.org/api/render-function): đối chiếu chữ ký đầy đủ của `h()` và các hàm đi kèm như `withModifiers`, `resolveComponent`, `mergeProps`.

Ví dụ `DynamicHeading` và `TodoRow` (dùng `defineComponent`, `PropType`, `emits` dạng hàm kiểm tra) được viết theo hiểu biết sẵn có về TypeScript cho Vue, trang tài liệu trên không có ví dụ này, **cần kiểm tra lại** cách gõ kiểu với trang TypeScript của Vue. Với trường hợp tiêu đề động, `<component :is="'h' + level">` trong template cũng có thể đủ, bạn nên cân nhắc trước khi chọn render function.

Bài tiếp theo: **28. Plugins**.
