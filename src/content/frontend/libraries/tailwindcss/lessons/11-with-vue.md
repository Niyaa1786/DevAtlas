---
title: "Kết hợp Tailwind CSS với Vue 3: :class, props variants và tái sử dụng sạch"
navTitle: "Using with Vue"
level: core
course: tailwindcss
part: "Part A: Cơ bản"
order: 11
goals:
  - "Biết gắn class Tailwind động an toàn trong Vue 3 bằng object/array syntax và lookup map."
  - "Xây dựng được component BaseButton.vue có prop variant và size với TypeScript strict."
  - "Biết cách cho phép component cha truyền thêm class từ ngoài (attribute fallthrough) mà không mất class gốc."
docs:
  - label: "Tailwind CSS: Detecting classes in source files"
    url: "https://tailwindcss.com/docs/detecting-classes-in-source-files"
  - label: "Vue Docs: Class and Style Bindings"
    url: "https://vuejs.org/guide/essentials/class-and-style.html"
quiz:
  - question: "Cách nào an toàn nhất để đổi màu nền của một Vue component dựa vào prop `variant` khi dùng Tailwind?"
    options: ["Dùng chuỗi động `bg-${props.variant}-600`", "Dùng object ánh xạ (lookup map) với TÊN CLASS ĐẦY ĐỦ cho từng variant", "Gọi document.querySelector để sửa CSS", "Dùng inline style cho mọi thuộc tính"]
    answer: 1
    explanation: "Lookup map chứa các chuỗi class nguyên vẹn giúp bộ quét tĩnh của Tailwind nhận diện và sinh đủ CSS lúc build."
  - question: "Trong Vue 3, khi component cha viết `<BaseButton class='mt-4' />`, class `mt-4` được xử lý thế nào nếu BaseButton có đúng 1 thẻ gốc `<button>`?"
    options: ["Bị bỏ qua hoàn toàn", "Tự động gộp (merge) vào thuộc tính class của thẻ gốc <button>", "Ghi đè xoá hết class gốc của <button>", "Gây lỗi biên dịch Vue"]
    answer: 1
    explanation: "Cơ chế attribute fallthrough của Vue 3 tự động nối class từ bên ngoài vào class sẵn có của thẻ gốc duy nhất."
  - question: "Vì sao bạn thường không cần viết `<style scoped>` khi dùng Tailwind trong Vue component?"
    options: ["Vue 3 không còn hỗ trợ <style scoped>", "Vì class Tailwind đã đóng gói style cục bộ ngay trên từng thẻ HTML trong <template>", "Vì Tailwind không chạy được trong file .vue", "Vì <style scoped> làm hỏng TypeScript"]
    answer: 1
    explanation: "Hầu hết layout/spacing/color được xử lý gọn ngay trong <template>; chỉ dùng <style scoped> khi cần hiệu ứng hoặc selector đặc biệt."
---

## 1. Mục tiêu bài học

- **Biết** cách viết class động đúng chuẩn trong Vue 3 (`:class` array/object + lookup map) để Tailwind **không** bỏ sót CSS lúc build.
- **Tự xây dựng** component tái sử dụng **`BaseButton.vue`** hỗ trợ `variant` và `size` bằng `<script setup lang="ts">`.
- **Hiểu** cách **tách rõ trách nhiệm** giữa component con và class bố cục (`mt-4`, `w-full`) do component cha truyền vào.

## 2. Giải thích

### Vì sao Vue 3 + Tailwind CSS là cặp đôi rất hợp nhau?

Trong Vue, bạn đã chia nhỏ giao diện thành các **Single-File Component (`.vue`)**. Khi kết hợp với Tailwind, bạn thường không cần nhảy qua lại giữa `<template>` và `<style scoped>` nữa — mở đúng 1 file `.vue` là nhìn thấy cả logic, cấu trúc HTML lẫn toàn bộ giao diện.

Hãy tưởng tượng một **đại lý xe hơi**: nhà máy sản xuất sẵn khung xe tiêu chuẩn (**class gốc** trong `BaseButton.vue`), và có sẵn 3 gói màu sơn nguyên bản (**lookup map** `primary`, `secondary`, `danger`). Khách hàng (component cha) chỉ cần chọn đúng gói màu — không tự pha sơn lúc chạy (`bg-${color}-600`) để tránh sai màu.

### Bảng so sánh: Cách đổi style động trong Vue + Tailwind

| Cách làm | An toàn lúc build? | Dễ đọc? | Khuyên dùng? |
| --- | :---: | :---: | :---: |
| `` :class="`bg-${variant}-600`" `` | ❌ **Không** (mất CSS) | Trung bình | **Tuyệt đối tránh** |
| Object `:class="{ 'bg-indigo-600': active }"` | ✅ Có | Rất cao | Có (khi bật/tắt 1–2 trạng thái) |
| Lookup map `variantClasses[props.variant]` | ✅ Có | Rất cao | **Khuyên dùng** cho `variant`/`size` |

### Quy tắc vàng: Không nhét margin ngoài vào bên trong component con

Đừng gắn sẵn `mt-4` hoặc `mb-6` vào thẻ gốc của `UserCard.vue` hay `BaseButton.vue`. Hãy để **component cha** quyết định khoảng cách giữa các phần tử (`flex flex-col gap-4`, `mt-4`), còn component con chỉ lo vẻ ngoài bên trong nó.

## 3. Cú pháp

### 3.1. Lookup Map + `:class` Array Syntax trong `<script setup lang="ts">`

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    <propName>?: <VariantUnion>
  }>(),
  { <propName>: '<defaultValue>' }
)

const <mapName>: Record<<VariantUnion>, string> = {
  <variantA>: '<fullTailwindClassesA>',
  <variantB>: '<fullTailwindClassesB>',
}
</script>

<template>
  <button :class="['<baseClasses>', <mapName>[props.<propName>]]">
    <slot />
  </button>
</template>
```

> **`Record<VariantUnion, string>`** là utility type của TypeScript giúp đảm bảo bạn không bao giờ quên khai báo class cho một `variant` mới thêm vào.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<VariantUnion>` | Tập hợp các biến thể hợp lệ | Có | ví dụ `'primary' \| 'secondary' \| 'danger'` |
| `withDefaults(...)` | Đặt giá trị mặc định cho prop tuỳ chọn | Nên có | helper của Vue 3 |
| `<mapName>` | Object ánh xạ từ tên variant sang chuỗi class đầy đủ | Có | `Record<Variant, string>` |
| `:class="[base, map[prop]]"` | Gộp class cố định + class động theo prop | Có | Vue array binding |
| `<slot />` | Nơi component cha truyền nội dung nút (chữ, icon) | Nên có | Vue slot |

**Đọc từ trái sang phải**

```
<button :class="[baseClasses, variantClasses[props.variant], sizeClasses[props.size]]">
│       │        │            │                              └─ padding & cỡ chữ theo size
│       │        │            └─ màu nền/viền/hover theo variant (chuỗi class nguyên vẹn)
│       │        └─ style chung: inline-flex, rounded-md, focus-visible, disabled
│       └─ Vue tự nối các chuỗi class thành 1 thuộc tính class sạch sẽ
└─ thẻ gốc duy nhất (tự nhận thêm class như mt-4 từ component cha)
```

**Lớp 3a. Ví dụ tối thiểu** (bật/tắt class trạng thái bằng object syntax cho `Todo`)

```vue
<script setup lang="ts">
defineProps<{ title: string; completed: boolean }>()
</script>

<template>
  <li
    class="flex items-center justify-between rounded-md border px-3 py-2 text-sm transition-colors duration-150"
    :class="completed
      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 line-through'
      : 'border-neutral-200 bg-white text-neutral-900'"
  >
    {{ title }}
  </li>
</template>
```

**Lớp 3b. Ví dụ thực tế** (component `BaseButton.vue` đầy đủ `variant` và `size`)

```vue
<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'danger'
type Size = 'sm' | 'md'

const props = withDefaults(defineProps<{ variant?: Variant; size?: Size }>(), {
  variant: 'primary',
  size: 'md',
})

const baseClasses =
  'inline-flex shrink-0 items-center justify-center rounded-md font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50'

const variantClasses: Record<Variant, string> = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:outline-indigo-600',
  secondary: 'border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
}
</script>

<template>
  <button :class="[baseClasses, variantClasses[props.variant], sizeClasses[props.size]]">
    <slot />
  </button>
</template>
```

### 3.2. Gọi `BaseButton` và truyền class bố cục từ component cha

**Lớp 1. Cú pháp tổng quát**

```vue
<BaseButton variant="<variant>" size="<size>" class="<layoutClassesFromParent>">
  <labelText>
</BaseButton>
```

> Nhờ *attribute fallthrough* của Vue 3, `<layoutClassesFromParent>` (như `mt-4`, `w-full`, `sm:w-auto`) tự động nối vào thẻ `<button>` bên trong `BaseButton.vue`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `variant="<variant>"` | Chọn kiểu nút (có autocomplete TypeScript) | Tuỳ chọn | `'primary' \| 'secondary' \| 'danger'` |
| `size="<size>"` | Chọn kích thước nút | Tuỳ chọn | `'sm' \| 'md'` |
| `class="<layoutClasses>"` | Căn lề, vị trí ngoài do component cha quyết định | Tuỳ chọn | `mt-4`, `w-full`, `sm:w-auto`... |

**Đọc từ trái sang phải**

```
<BaseButton variant="danger" size="sm" class="mt-4 w-full sm:w-auto">Delete user</BaseButton>
│           │                │         └─ layout do cha quyết định (fallback vào thẻ <button>)
│           │                └─ chọn gói kích thước nhỏ
│           └─ chọn gói màu nguy hiểm (đỏ)
└─ component tái sử dụng không chứa logic CSS thừa
```

**Lớp 3. Ví dụ cụ thể** (dùng trong thẻ `UserCard.vue`)

```vue
<template>
  <div class="rounded-lg border border-neutral-200 bg-white p-4">
    <h3 class="text-base font-semibold text-neutral-900">Leanne Graham</h3>
    <div class="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
      <BaseButton variant="secondary" size="sm" class="w-full sm:w-auto">Edit</BaseButton>
      <BaseButton variant="danger" size="sm" class="w-full sm:w-auto">Delete</BaseButton>
    </div>
  </div>
</template>
```

## 4. Lỗi thường gặp

### Lỗi 1. Ghép chuỗi động Tailwind trong template Vue

```vue
<!-- ❌ Sai: Tailwind quét file .vue dạng text thuần, không thấy được bg-red-600 -->
<template>
  <button :class="`bg-${props.color}-600 px-4 py-2 text-white`">Click</button>
</template>

<!-- ✅ Đúng: dùng object lookup chứa nguyên văn từng tên class -->
```

**Vì sao:** Lúc build, code Vue chưa hề chạy nên biến `props.color` không có giá trị cụ thể cho Tailwind quét.

### Lỗi 2. Xung đột khi cha truyền `px-8` đè lên `px-4` có sẵn trong component con

```vue
<!-- ⚠️ Nếu con có px-4 và cha truyền class="px-8", hai class sẽ cùng nằm trên thẻ button;
     kết quả phụ thuộc thứ tự CSS sinh ra chứ không chắc chắn px-8 thắng! -->
<BaseButton class="px-8">Wide</BaseButton>

<!-- ✅ Cách sạch nhất: thêm prop size (như size="lg") thay vì để cha ghi đè padding bên trong -->
```

**Vì sao:** Vue chỉ **nối chuỗi** class chứ không tự lọc class Tailwind trùng thuộc tính (nếu dự án lớn cần ghi đè tuỳ ý mới cân nhắc thư viện gộp class như `tailwind-merge` / `cn`).

### Lỗi 3. Có 2 thẻ gốc trong component khiến class từ cha không tự gộp vào đâu cả

```vue
<!-- ❌ Fragment (2 thẻ ngang hàng): Vue không biết gắn class="mt-4" vào thẻ nào -->
<template>
  <label>Email</label>
  <input class="border border-neutral-300 px-3 py-2" />
</template>

<!-- ✅ Đúng: bọc trong 1 thẻ gốc <div> duy nhất -->
<template>
  <div>
    <label class="block text-sm font-medium">Email</label>
    <input class="mt-1.5 w-full rounded-md border border-neutral-300 px-3 py-2" />
  </div>
</template>
```

**Vì sao:** *Attribute fallthrough* tự động chỉ hoạt động với component có **1 root element** (hoặc dùng `v-bind="$attrs"` thủ công).

### Lỗi 4. Đặt cứng `mt-6` bên trong thẻ gốc của `UserCard.vue`

```vue
<!-- ❌ Khó tái sử dụng khi đặt UserCard trong CSS Grid có gap-4 -->
<template>
  <article class="mt-6 rounded-lg border p-4">...</article>
</template>

<!-- ✅ Đúng: bỏ margin ngoài, để component cha dùng gap-4 hoặc mt-6 -->
```

**Vì sao:** Component có margin cứng sẽ phá vỡ sự đều đặn của lưới Grid/Flex ở nơi gọi nó.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Trong Vue 3, dùng **lookup map** (`Record<Variant, string>`) chứa **tên class nguyên vẹn** để Tailwind phát hiện đủ CSS lúc build.
- Dùng `:class="[baseClasses, variantClasses[props.variant]]"` để ghép class cố định và class theo prop rõ ràng.
- Để **component cha** lo khoảng cách bên ngoài (`mt-4`, `gap-4`); component con chỉ lo phần bên trong.
- Thêm prop (`variant`, `size`) thay vì ghi đè padding/color trực tiếp qua attribute fallthrough.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của Tailwind CSS v4 và Vue 3:

- [Tailwind CSS: Detecting classes in source files](https://tailwindcss.com/docs/detecting-classes-in-source-files): đối chiếu nguyên tắc không ghép tên class động.
- [Vue Docs: Class and Style Bindings](https://vuejs.org/guide/essentials/class-and-style.html): đối chiếu cú pháp `:class` dạng object và array trong Vue 3.

*Chúc mừng bạn đã hoàn thành trọn bộ **Part A: Cơ bản (11/11 bài)** của course Tailwind CSS!*

Bài tiếp theo (tuỳ chọn nâng cao): **12. Tuỳ biến Theme CSS-first với `@theme` trong Tailwind v4** — Part B: Nâng cao.
