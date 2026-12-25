---
title: "Validate Form với Zod v4 + hiển thị lỗi theo từng field khi gửi Axios"
navTitle: "Form validation"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 27
goals:
  - "Biết tái sử dụng chính CreateTodoSchema / CreateUserSchema của API để validate form ở giao diện Vue."
  - "Biết hiển thị lỗi dưới từng ô input bằng z.flattenError(result.error).fieldErrors (chuẩn Zod v4)."
  - "Biết xử lý đầy đủ trạng thái isSubmitting, lỗi validate client, lỗi server và reset form khi thành công."
docs:
  - label: "Zod: Error Formatting"
    url: "https://zod.dev/error-formatting"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
  - label: "Vue.js: Form Input Bindings"
    url: "https://vuejs.org/guide/essentials/forms.html"
quiz:
  - question: "Lợi ích lớn nhất khi dùng chung một schema Zod (như CreateUserSchema) cho cả form UI lẫn hàm POST service là gì?"
    options: ["Không cần dùng v-model nữa", "Quy tắc kiểm tra (độ dài, email, trim) chỉ khai báo một nơi duy nhất, luôn đồng bộ 100%", "Bỏ qua luôn bước validate ở backend", "Tự động gửi form không cần @submit.prevent"]
    answer: 1
    explanation: "Single Source of Truth giúp UI và tầng API luôn tuân theo cùng một luật dữ liệu."
  - question: "Khi form validate THẤT BẠI ở client bằng CreateUserSchema.safeParse(form), ta có nên tiếp tục gọi userService.create() không?"
    options: ["Có, cứ gửi lên server", "Không, gán fieldErrors và return sớm để tiết kiệm request và báo lỗi tức thì", "Chỉ gửi khi email rỗng", "Tự xoá trắng form"]
    answer: 1
    explanation: "Chặn ngay ở client giúp người dùng thấy lỗi lập tức mà không tốn băng thông hay tải server."
  - question: "Trên form có nút 'Lưu', vì sao nên gắn :disabled=\"isSubmitting\" trong lúc request Axios đang chạy?"
    options: ["Để đổi màu nút cho đẹp", "Chống người dùng bấm liên tục 2–3 lần tạo ra nhiều bản ghi trùng lặp (double submit)", "Để trình duyệt lưu mật khẩu", "Vì Zod yêu cầu thuộc tính disabled"]
    answer: 1
    explanation: "Khoá nút trong lúc đang gửi và mở lại ở khối finally giúp tránh gửi trùng POST request."
---

## 1. Mục tiêu bài học

- **Biết** dùng lại schema Zod đã tạo ở `src/schemas/` để kiểm tra dữ liệu form ngay trước khi gọi Axios `POST`.
- **Biết** hiển thị lỗi tiếng Việt dưới đúng từng ô `<input>` bằng **`z.flattenError(result.error).fieldErrors`** (chuẩn Zod v4).
- **Biết** quản lý đủ trạng thái form: `isSubmitting` (chặn double submit), lỗi client theo từng ô, lỗi server (`AppError`) và reset form sau khi lưu thành công.

## 2. Giải thích

### Vì sao không dùng HTML5 `required` / `minlength` là đủ?

Thuộc tính HTML5 mặc định (`required`, `type="email"`) hiển thị bong bóng cảnh báo rất xấu, mỗi trình duyệt một kiểu, khó tuỳ chỉnh tiếng Việt và không thể kiểm tra chéo 2 trường (như mật khẩu xác nhận). Dùng **`novalidate`** trên thẻ `<form>` kết hợp **Zod `safeParse()` + `z.flattenError()`** giúp giao diện lỗi đồng nhất, rõ ràng và dùng chung **đúng 1 schema** với tầng API service.

Hãy tưởng tượng một **quầy nộp hồ sơ hành chính**. Kiểm tra form bằng Zod ở client giống như **nhân viên soát nhanh ngoài cửa**: nếu thiếu tên hoặc ghi sai email, nhân viên đánh dấu đỏ ngay đúng dòng đó để bạn sửa tức thì, không phải xếp hàng chờ điền vào hệ thống (`POST` request). Khi hồ sơ đạt chuẩn, nhân viên mới bấm khoá tạm thời nút gửi (`isSubmitting = true`) để tránh nộp 2 bản trùng, rồi chuyển hồ sơ qua Axios lên máy chủ xử lý.

### Bảng phân biệt 2 tầng lỗi của một form

| Tầng lỗi | Khi nào xảy ra? | Cách bắt | Nơi hiển thị trên UI |
| --- | --- | --- | --- |
| **Lỗi client (Zod)** | Người dùng nhập thiếu/sai ngay tại trình duyệt | `Schema.safeParse(form)` + `z.flattenError()` | Chữ đỏ **ngay dưới từng ô input** |
| **Lỗi server (API)** | Mất mạng, timeout, `409 Conflict`, `500` | `catch (err)` → `AppError.message` | Banner lỗi chung **phía trên nút Lưu** |

## 3. Cú pháp

### 3.1. Luồng xử lý `handleSubmit()` chuẩn production

**Lớp 1. Cú pháp tổng quát**

```ts
async function handleSubmit() {
  fieldErrors.value = {}
  serverError.value = ''

  const parsed = <FormSchema>.safeParse(form)
  if (!parsed.success) {
    fieldErrors.value = z.flattenError(parsed.error).fieldErrors
    return
  }

  isSubmitting.value = true
  try {
    await <serviceFn>(parsed.data)
    // reset form + thông báo thành công
  } catch (err: unknown) {
    serverError.value = normalizeError(err).message
  } finally {
    isSubmitting.value = false
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `fieldErrors.value = {}` | Xoá sạch lỗi cũ trước khi kiểm tra lại | Có | object ref |
| `<FormSchema>.safeParse(form)` | Kiểm tra dữ liệu form mà không ném lỗi | Có | `ZodSafeParseResult` |
| `z.flattenError(parsed.error).fieldErrors` | Gom lỗi theo từng tên trường (chuẩn Zod v4) | Có | dictionary |
| `isSubmitting.value = true` | Khoá nút submit chống bấm trùng 2 lần | Rất nên có | `Ref<boolean>` |
| `finally { isSubmitting.value = false }` | Luôn mở lại nút dù thành công hay thất bại | Có | block `finally` |

**Đọc từ trái sang phải**

```
<form novalidate @submit.prevent="handleSubmit">
│     │          │               └─ hàm chạy validate Zod rồi mới gọi API service
│     │          └─ chặn hành vi reload trang mặc định của trình duyệt
│     └─ tắt tooltip lỗi mặc định của trình duyệt để dùng lỗi Zod đồng nhất
└─ thẻ HTML form
```

**Lớp 3a. Ví dụ tối thiểu** (schema tạo `Todo` dùng chung cho form và API)

```ts
// src/schemas/todo.ts
import * as z from 'zod'

export const CreateTodoSchema = z.object({
  userId: z.number().int().positive().default(1),
  title: z.string().trim().min(3, { error: 'Tiêu đề tối thiểu 3 ký tự.' }).max(100),
  completed: z.boolean().default(false),
})

export type CreateTodoInput = z.input<typeof CreateTodoSchema>
```

**Lớp 3b. Ví dụ thực tế** (component `CreateTodoForm.vue` gọn, tách schema và service)

```vue
<!-- src/components/CreateTodoForm.vue -->
<script setup lang="ts">
import { reactive, ref } from 'vue'
import * as z from 'zod'
import { CreateTodoSchema } from '@/schemas/todo'
import { normalizeError } from '@/api/errors'

const form = reactive({ title: '', completed: false })
const fieldErrors = ref<Partial<Record<'title', string[]>>>({})
const serverError = ref('')
const isSubmitting = ref(false)

async function handleSubmit() {
  fieldErrors.value = {}; serverError.value = ''
  const parsed = CreateTodoSchema.safeParse(form)
  if (!parsed.success) { fieldErrors.value = z.flattenError(parsed.error).fieldErrors; return }
  isSubmitting.value = true
  try {
    // await todoService.create(parsed.data)
    form.title = ''
  } catch (err: unknown) { serverError.value = normalizeError(err).message }
  finally { isSubmitting.value = false }
}
</script>
```

### 3.2. Phần `<template>` hiển thị lỗi ngay dưới ô nhập

```vue
<template>
  <form novalidate @submit.prevent="handleSubmit">
    <div>
      <label for="title">Tiêu đề Todo</label>
      <input
        id="title"
        v-model="form.title"
        :aria-invalid="Boolean(fieldErrors.title?.[0])"
        placeholder="Nhập công việc..."
      />
      <p v-if="fieldErrors.title?.[0]" role="alert">{{ fieldErrors.title[0] }}</p>
    </div>

    <p v-if="serverError" role="alert">{{ serverError }}</p>

    <button type="submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Đang lưu...' : 'Tạo Todo' }}
    </button>
  </form>
</template>
```

### 3.3. Biết thêm: Chuyển sang trải nghiệm tốt hơn với `:aria-invalid` và `role="alert"`

Hai thuộc tính nhỏ `:aria-invalid` (báo ô input đang lỗi) và `role="alert"` (trình đọc màn hình tự đọc thông báo lỗi) giúp form của bạn đạt chuẩn truy cập (accessibility) chuyên nghiệp chỉ với vài ký tự.

### 3.4. Quy trình kiểm thử nhanh một form Axios + Zod

1. Bấm **Tạo** ngay khi ô trống → phải hiện lỗi tiếng Việt dưới ô, **không** gửi request trên tab Network.
2. Nhập dữ liệu hợp lệ khi đang bật *Slow 3G* trong DevTools → nút chuyển `"Đang lưu..."` và bị `disabled`.
3. Thử *Offline* → phải hiện `serverError` thân thiện và nút mở khoá lại nhờ khối `finally`.

## 4. Lỗi thường gặp

### Lỗi 1. Gửi dữ liệu thô `form` thay vì `parsed.data` lên API

```ts
// ❌ Thiếu sót: mất kết quả đã .trim() / .default() / .transform() của Zod!
await todoService.create(form)

// ✅ Đúng: luôn gửi `parsed.data` (dữ liệu đã làm sạch và đúng kiểu output)
await todoService.create(parsed.data)
```

**Vì sao:** `parsed.data` đã cắt khoảng trắng, ép kiểu số và điền giá trị mặc định sạch sẽ.

### Lỗi 2. Quên `novalidate` trên `<form>` nên trình duyệt chặn trước Zod

```vue
<!-- ❌ Nếu còn `required` mà thiếu `novalidate`, trình duyệt hiện popup mặc định tiếng Anh -->
<form @submit.prevent="handleSubmit">
  <input type="email" required />
</form>

<!-- ✅ Đúng: thêm `novalidate` để giao toàn quyền hiển thị lỗi cho Zod -->
<form novalidate @submit.prevent="handleSubmit">
  <input v-model="form.email" type="email" />
</form>
```

**Vì sao:** Có `novalidate`, mọi lỗi đều đi qua cùng một giao diện tiếng Việt đồng nhất của ứng dụng.

### Lỗi 3. Quên khoá nút submit khi `isSubmitting` đang là `true`

```vue
<!-- ❌ Dễ tạo 2 bản ghi trùng khi người dùng bấm đúp nút Lưu -->
<button type="submit">Tạo Todo</button>

<!-- ✅ Đúng: vô hiệu hoá khi đang gửi request -->
<button type="submit" :disabled="isSubmitting">
  {{ isSubmitting ? 'Đang lưu...' : 'Tạo Todo' }}
</button>
```

**Vì sao:** Mạng chậm khiến người dùng tưởng nút chưa ăn và bấm lại nhiều lần.

### Lỗi 4. Đặt `isSubmitting.value = false` ngoài `finally`

```ts
// ❌ Sai: nếu API lỗi nhảy vào catch, nút Lưu bị khoá VĨNH VIỄN!
isSubmitting.value = true
await todoService.create(parsed.data)
isSubmitting.value = false

// ✅ Đúng: luôn tắt isSubmitting trong khối finally
finally {
  isSubmitting.value = false
}
```

**Vì sao:** `finally` đảm bảo luôn chạy dù khối `try` thành công hay văng lỗi.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng chung **1 schema Zod** (`src/schemas/`) cho cả validate form UI lẫn tầng service API.
- Gắn **`novalidate @submit.prevent="handleSubmit"`** lên `<form>` và dùng **`.safeParse()` + `z.flattenError()`** để hiện lỗi dưới từng ô.
- Luôn gửi **`parsed.data`** (không gửi `form` thô) sau khi validate thành công.
- Khoá nút bằng **`:disabled="isSubmitting"`** và mở lại trong **`finally`** để chống bấm đúp.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, kết hợp tài liệu gốc của Zod v4 và Vue 3:

- [Zod: Error Formatting](https://zod.dev/error-formatting): đối chiếu `z.flattenError(parsed.error).fieldErrors` ở mục 3.1.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `.safeParse()` và `parsed.data` ở mục 3–4.
- [Vue.js: Form Input Bindings](https://vuejs.org/guide/essentials/forms.html): đối chiếu `v-model` trên các ô nhập liệu ở mục 3.2.

Bài tiếp theo: **28. Cấu trúc thư mục dự án hoàn chỉnh cho Axios + Zod + Vue**.
