---
title: "Typing Vue 3 với TypeScript (defineProps, defineEmits, withDefaults)"
navTitle: "TypeScript with Vue"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 12
goals:
  - "Hiểu vì sao dùng type-based declaration (generic TS) cho defineProps và defineEmits thay vì runtime array/object."
  - "Biết khai báo props có kiểu rõ ràng bằng interface và đặt giá trị mặc định bằng withDefaults()."
  - "Biết khai báo emits chặt chẽ bằng tuple type và typing đúng cho ref / DOM template ref."
docs:
  - label: "Vue.js: TypeScript with Composition API"
    url: "https://vuejs.org/guide/typescript/composition-api.html"
  - label: "Vue.js: <script setup> TypeScript Features"
    url: "https://vuejs.org/api/sfc-script-setup.html"
quiz:
  - question: "Khi dùng type-based defineProps<Props>() có thuộc tính tuỳ chọn (ví dụ compact?: boolean), làm sao đặt giá trị mặc định chuẩn?"
    options: ["Gán thẳng trong interface: compact?: boolean = false", "Dùng withDefaults(defineProps<Props>(), { compact: false })", "Dùng defaultProps() từ vue-router", "Không thể đặt giá trị mặc định với TypeScript"]
    answer: 1
    explanation: "Interface của TypeScript chỉ mô tả kiểu và biến mất khi chạy. withDefaults() giúp gán giá trị mặc định runtime cho props tuỳ chọn."
  - question: "Trong Vue 3.3+, cú pháp ngắn gọn nào đúng để khai báo sự kiện 'update' gửi kèm id (number) và title (string)?"
    options: ["defineEmits<{ update: [id: number, title: string] }>()", "defineEmits(['update: number, string'])", "defineEmits<{ update: string }>()", "defineEmits<number>()"]
    answer: 0
    explanation: "Cú pháp named tuple [id: number, title: string] vừa ngắn gọn vừa giữ nguyên tên tham số để IDE gợi ý rõ ràng."
  - question: "Vì sao template ref trỏ tới thẻ <input> thường được khai báo là ref<HTMLInputElement | null>(null)?"
    options: ["Để tăng tốc độ gõ phím", "Vì trước khi component mount, phần tử DOM chưa tồn tại nên giá trị ban đầu là null", "Vì HTMLInputElement không hỗ trợ trong TypeScript", "Để tránh dùng onMounted"]
    answer: 1
    explanation: "Lúc <script setup> mới chạy, DOM chưa được render nên ref có giá trị null; sau khi mount nó mới giữ phần tử HTMLInputElement."
---

## 1. Mục tiêu bài học

- **Hiểu** lợi ích của *type-based declaration* (`defineProps<T>()`, `defineEmits<T>()`) trong dự án TypeScript strict.
- **Biết** kết hợp `interface`, `defineProps<Props>()` và `withDefaults()` để đặt giá trị mặc định an toàn.
- **Biết** khai báo `defineEmits` theo dạng tuple và gõ đúng kiểu cho `ref<T | null>(null)` cũng như template ref.

## 2. Giải thích

### Vì sao cần Typing chặt cho Component Vue?

Ở bài 07, bạn đã làm quen cơ bản với `defineProps` và `defineEmits`. Khi dự án lớn dần lên vài chục component, rất dễ xảy ra những lỗi nhỏ nhưng khó chịu: truyền nhầm `user.id` (number) vào prop chờ `string`, quên truyền prop bắt buộc `title`, hoặc gõ sai tên sự kiện `@remov` thay vì `@remove`. Khi kết hợp `<script setup lang="ts">` với **type-based declaration**, trình soạn thảo (VS Code) sẽ báo đỏ ngay lúc bạn đang gõ code, trước cả khi bạn mở trình duyệt.

Hãy tưởng tượng một **đầu cắm sạc có khắc rõ thông số và hình dạng chân cắm**. Không có TypeScript giống như dùng một **ổ cắm không có nhãn**: cắm nhầm dây vẫn chui vào được nhưng thiết bị chỉ hỏng lúc bật nguồn (runtime). Khai báo `defineProps<Props>()` và `defineEmits<Emits>()` giống như **thiết kế đầu cắm chuẩn**: cắm sai loại hoặc thiếu chân cắm là bị chặn ngay lập tức.

### So sánh nhanh: Runtime vs Type-based Declaration

| Tiêu chí | Runtime (`defineProps({ ... })`) | Type-based (`defineProps<Props>()`) |
| --- | --- | --- |
| Độ gọn nhẹ | Dài dòng khi nhiều kiểu object/union | Rất gọn, dùng thẳng `interface` TS |
| Kiểm tra kiểu lúc viết code | Hạn chế với object lồng nhau | **Kiểm tra strict đầy đủ** |
| Dùng lại kiểu giữa API và UI | Phải viết lại hai nơi | Import thẳng `interface User` dùng chung |
| Khuyến nghị cho dự án TS | Chỉ dùng khi cần runtime validation | **Lựa chọn mặc định** |

> Ghi chú: Trong Vue 3.5+, bạn cũng có thể dùng *Reactive Props Destructure* (`const { compact = false } = defineProps<Props>()`) để đặt mặc định trực tiếp. Tuy nhiên `withDefaults()` vẫn chạy tốt trên mọi bản Vue 3.x và được dùng rất phổ biến trong các dự án hiện có.

## 3. Cú pháp

### 3.1. Khai báo Props và giá trị mặc định bằng `withDefaults()`

**Lớp 1. Cú pháp tổng quát**

```ts
interface <PropsInterface> {
  <requiredProp>: <PropType>
  <optionalProp>?: <OptionalType>
}

const <propsVar> = withDefaults(defineProps<<PropsInterface>>(), {
  <optionalProp>: <defaultValue>,
})
```

> `<PropsInterface>` là chỗ trống, thay bằng tên interface thật của component (ví dụ `UserCardProps`). Với giá trị mặc định là object hoặc array, phải truyền bằng **arrow function** `() => ({ ... })` hoặc `() => []`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `interface <PropsInterface>` | Định nghĩa hợp đồng dữ liệu Cha phải truyền xuống | Có | interface TS |
| `defineProps<...>()` | Macro khai báo kiểu cho props | Có | compiler macro |
| `withDefaults(..., { ... })` | Macro gán giá trị mặc định runtime cho prop có dấu `?` | Tuỳ chọn | compiler macro |
| `<defaultValue>` | Giá trị dùng khi Cha không truyền prop (hoặc truyền `undefined`) | Có (trong `withDefaults`) | khớp `<OptionalType>` |

**Đọc từ trái sang phải**

```
const props = withDefaults(defineProps<UserCardProps>(), { compact: false })
│     │       │            │           │                   └─ giá trị mặc định nếu Cha bỏ qua compact
│     │       │            │           └─ interface mô tả các props được phép nhận
│     │       │            └─ macro khai báo props theo kiểu TypeScript
│     │       └─ macro bọc ngoài để gán mặc định runtime
│     └─ biến giữ props chỉ đọc trong <script setup>
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (`AppButton.vue`)

```vue
<!-- src/components/AppButton.vue -->
<script setup lang="ts">
interface AppButtonProps {
  variant?: 'primary' | 'secondary'
  disabled?: boolean
}

const props = withDefaults(defineProps<AppButtonProps>(), {
  variant: 'primary',
  disabled: false,
})
</script>

<template>
  <button :class="`btn-${props.variant}`" :disabled="props.disabled">
    <slot />
  </button>
</template>
```

**Lớp 3b. Ví dụ thực tế** (import chung `interface User` và đặt mặc định cho mảng `tags`)

```vue
<!-- src/components/UserCard.vue -->
<script setup lang="ts">
interface User { id: number; name: string; email: string }

interface UserCardProps {
  user: User
  showEmail?: boolean
  tags?: string[]
}

const props = withDefaults(defineProps<UserCardProps>(), {
  showEmail: true,
  tags: () => [], // Mảng/object mặc định BẮT BUỘC bọc trong hàm
})
</script>

<template>
  <article>
    <h3>{{ props.user.name }}</h3>
    <p v-if="props.showEmail">{{ props.user.email }}</p>
  </article>
</template>
```

### 3.2. Typing `defineEmits` và Template Ref

**Lớp 1. Cú pháp tổng quát**

```ts
// 1) Emits dạng named tuple (Vue 3.3+)
const emit = defineEmits<{
  <eventName>: [<paramName>: <ParamType>]
}>()

// 2) Template ref trỏ tới phần tử DOM
const <elRefName> = ref<<HtmlElementType> | null>(null)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<eventName>: [<paramName>: <ParamType>]` | Khai báo tên sự kiện kèm kiểu của từng tham số gửi lên Cha | Có | tuple TS |
| `<HtmlElementType> \| null` | Kiểu thẻ HTML thật (ví dụ `HTMLInputElement`, `HTMLButtonElement`) hoặc `null` lúc chưa mount | Có | union TS |
| `(null)` | Giá trị khởi tạo trước khi DOM được render | Có | `null` |

**Lớp 3. Ví dụ cụ thể** (form chỉnh sửa Todo có focus tự động và emit chặt kiểu)

```vue
<!-- src/components/TodoEditor.vue -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'

const emit = defineEmits<{
  save: [id: number, title: string]
  cancel: []
}>()

const draftTitle = ref('')
const inputEl = ref<HTMLInputElement | null>(null)

onMounted(() => inputEl.value?.focus())

function handleSave() {
  if (!draftTitle.value.trim()) return
  emit('save', 1, draftTitle.value.trim())
}
</script>

<template>
  <input ref="inputEl" v-model="draftTitle" />
  <button @click="handleSave">Save</button>
  <button @click="emit('cancel')">Cancel</button>
</template>
```

> Ghi chú: Với trường hợp phức tạp như truyền `ComponentPublicInstance` hay `PropType<T>` cho Options API, xem thêm trong tài liệu chính chủ `TypeScript with Composition API`.

## 4. Lỗi thường gặp

### Lỗi 1. Gán mặc định mảng/object trực tiếp trong `withDefaults`

```ts
// ❌ Sai: mảng mặc định không bọc trong factory function → các instance có thể dùng chung 1 mảng
withDefaults(defineProps<{ tags?: string[] }>(), {
  tags: [],
})

// ✅ Đúng: bọc bằng arrow function để mỗi component tạo một mảng riêng
withDefaults(defineProps<{ tags?: string[] }>(), {
  tags: () => [],
})
```

**Vì sao:** Giống `data()` trước đây, giá trị tham chiếu (`array`/`object`) mặc định cần được trả về từ hàm để tránh chia sẻ cùng một vùng nhớ giữa nhiều component.

### Lỗi 2. Quên dấu `| null` hoặc optional chaining `?.` cho template ref

```ts
// ❌ Sai: gọi thẳng .focus() không kiểm tra null (TS strict sẽ báo lỗi)
const inputEl = ref<HTMLInputElement | null>(null)
inputEl.value.focus()

// ✅ Đúng: dùng `?.` để an toàn khi phần tử chưa mount hoặc đang bị v-if ẩn
inputEl.value?.focus()
```

**Vì sao:** Khi component chưa mount (hoặc thẻ bị ẩn bởi `v-if`), `inputEl.value` luôn là `null`.

### Lỗi 3. Trộn chung runtime object và type argument trong `defineProps`

```ts
// ❌ Sai: không được vừa truyền generic <Props> vừa truyền object runtime cùng lúc
defineProps<{ title: string }>({
  title: { type: String },
})

// ✅ Đúng: chỉ dùng MỘT cách (ưu tiên type-based + withDefaults)
withDefaults(defineProps<{ title?: string }>(), { title: 'Untitled' })
```

**Vì sao:** Trình biên dịch Vue không cho phép khai báo hai nguồn kiểu cạnh tranh nhau trong cùng một lời gọi `defineProps`.

### Lỗi 4. Khai báo kiểu payload quá chung chung (`object` / `unknown`) thay vì interface cụ thể

```ts
// ❌ Kém an toàn: IDE không gợi ý được thuộc tính id hay title cho component Cha
const emit = defineEmits<{ save: [payload: object] }>()

// ✅ Đúng: khai báo đúng interface/type cụ thể
interface TodoPayload { id: number; title: string }
const emit = defineEmits<{ save: [payload: TodoPayload] }>()
```

**Vì sao:** Kiểu quá rộng (như `object` hoặc lạm dụng `any`) làm mất lợi ích gợi ý và bắt lỗi sớm của TypeScript ở cả component Cha lẫn Con.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Ưu tiên **type-based declaration** (`defineProps<Props>()`, `defineEmits<Emits>()`) để tận dụng kiểm tra kiểu strict của TypeScript.
- Dùng **`withDefaults()`** để đặt giá trị mặc định cho prop tuỳ chọn; nhớ bọc mảng/object mặc định trong arrow function `() => []`.
- Dùng named tuple syntax `[id: number, title: string]` cho `defineEmits` (Vue 3.3+) để vừa gọn vừa rõ tên tham số.
- Template ref trỏ tới phần tử DOM luôn khai báo dạng `ref<HTMLInputElement | null>(null)` và dùng `?.` khi truy cập.
- Không trộn runtime props với type-based props trong cùng một lời gọi; tuyệt đối tránh dùng `any`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: TypeScript with Composition API](https://vuejs.org/guide/typescript/composition-api.html): đối chiếu typing `defineProps`, `withDefaults`, `defineEmits` và template refs ở mục 2–4.
- [Vue.js: `<script setup>` TypeScript Features](https://vuejs.org/api/sfc-script-setup.html): đối chiếu quy tắc compiler macro và named tuple emits ở mục 3.

Bài tiếp theo: **Part B — 13. Cài đặt và cấu hình Vue Router 4**.
