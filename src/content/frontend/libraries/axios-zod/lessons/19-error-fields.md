---
title: "Đọc và hiển thị lỗi theo từng field: z.flattenError, z.treeifyError (Zod v4)"
navTitle: "Formatting errors"
level: core
course: axios-zod
part: "Part B: Zod"
order: 19
goals:
  - "Hiểu cấu trúc của ZodError và mảng error.issues (path, message, code)."
  - "Biết dùng z.flattenError(error) (chuẩn Zod v4) để lấy fieldErrors hiển thị ngay dưới từng ô input của form."
  - "Biết dùng z.treeifyError(error) cho object lồng nhau và z.prettifyError(error) khi ghi log dev."
docs:
  - label: "Zod: Error Formatting (v4)"
    url: "https://zod.dev/error-formatting"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Trong Zod v4, hàm top-level nào phù hợp nhất để chuyển ZodError của một form phẳng thành object { formErrors, fieldErrors }?"
    options: ["error.flatten() (mới)", "z.flattenError(error)", "z.getFields(error)", "z.toMap(error)"]
    answer: 1
    explanation: "Zod v4 chuyển các helper format lỗi thành hàm standalone top-level: z.flattenError(err), z.treeifyError(err), z.prettifyError(err)."
  - question: "Với lỗi ở trường lồng nhau users[0].address.city, hàm nào giữ nguyên được cấu trúc cây (properties / items)?"
    options: ["z.flattenError(error)", "z.treeifyError(error)", "z.prettifyError(error)", "String(error)"]
    answer: 1
    explanation: "z.treeifyError(error) giữ đầy đủ cấu trúc cây với .properties cho object và .items cho mảng."
  - question: "Nếu chỉ muốn lấy 1 chuỗi nhiều dòng đẹp mắt để console.error khi debug schema API, bạn nên dùng hàm nào của Zod v4?"
    options: ["z.prettifyError(error)", "JSON.stringify(error)", "z.flattenError(error)", "error.name"]
    answer: 0
    explanation: "z.prettifyError(error) xuất ra thông báo lỗi dễ đọc kèm đường dẫn trường bị sai (→ at ...)."
---

## 1. Mục tiêu bài học

- **Hiểu** cấu trúc `result.error.issues` khi `safeParse()` thất bại.
- **Biết** dùng **`z.flattenError(error)`** (chuẩn Zod v4) để gắn đúng thông báo lỗi dưới từng ô `<input>` trong form.
- **Phân biệt** được khi nào dùng **`z.treeifyError(error)`** (dữ liệu lồng nhau) và **`z.prettifyError(error)`** (log debug).

## 2. Giải thích

### Vì sao cần format lỗi thay vì in thẳng `result.error`?

Khi một form đăng ký có 3 ô (`name`, `email`, `age`) và người dùng nhập sai cả 3 ô, Zod **không dừng ở lỗi đầu tiên** — nó gom toàn bộ lỗi vào một mảng `result.error.issues`. Nếu bạn chỉ lấy `issues[0].message` rồi hiện ở đầu form, người dùng sửa xong ô 1 bấm lưu lại mới thấy lỗi ô 2, rất khó chịu. Để hiện lỗi **ngay bên dưới đúng từng ô input**, bạn cần chuyển `ZodError` thành dạng dictionary theo từng field.

Hãy tưởng tượng một **bảng phân loại thư ở bưu điện**. `result.error.issues` giống như **một chồng phong bì trộn lẫn**: lá thứ nhất báo sai `email`, lá thứ hai báo sai `age`, lá thứ ba lại báo sai `email` (thiếu `@` và quá ngắn). **`z.flattenError(error)`** giúp **chia thư vào đúng từng ngăn có nhãn tên ô (`fieldErrors.email`, `fieldErrors.age`)**. Nếu dữ liệu lồng nhau nhiều tầng (hộp trong hộp), **`z.treeifyError(error)`** vẽ nguyên cả sơ đồ cây; còn **`z.prettifyError(error)`** in ra một tờ tóm tắt ngắn gọn để bạn đọc nhanh trong terminal/console.

### Điểm mới của Zod v4 (rất quan trọng!)

Nếu xem tài liệu Zod v3 cũ, bạn sẽ thấy `result.error.flatten()` và `result.error.format()`. Ở **Zod v4**, các phương thức đó đã bị **deprecated** và thay bằng **3 hàm top-level**:

| Hàm Zod v4 | Đầu ra | Dùng tốt nhất khi nào? |
| --- | --- | --- |
| `z.flattenError(err)` | `{ formErrors: string[], fieldErrors: Record<string, string[]> }` | Form phẳng 1 cấp (`name`, `email`, `password`) |
| `z.treeifyError(err)` | Cấu trúc cây lồng `.properties` / `.items` | JSON API lồng sâu (`user.address.city`, mảng object) |
| `z.prettifyError(err)` | Chuỗi nhiều dòng dễ đọc (`✖ ... → at field`) | Log console khi debug dev |

## 3. Cú pháp

### 3.1. Lấy lỗi theo field form bằng `z.flattenError()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const result = <SchemaName>.safeParse(<formInput>)
if (!result.success) {
  const { formErrors, fieldErrors } = z.flattenError(result.error)
  // Lỗi của một ô cụ thể: fieldErrors.<fieldName>?.[0]
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.flattenError(result.error)` | Hàm standalone của Zod v4 chuyển `ZodError` thành dạng phẳng | Có | hàm |
| `formErrors` | Mảng lỗi chung ở cấp toàn object (ví dụ lỗi từ `.refine` chéo 2 trường) | Có | `string[]` |
| `fieldErrors` | Object gom mảng lỗi theo từng tên trường cấp 1 | Có | `{ [K]?: string[] }` |

**Đọc từ trái sang phải**

```
const firstEmailError = z.flattenError(result.error).fieldErrors.email?.[0]
│     │                 │              │             │           │     └─ lấy thông báo đầu tiên
│     │                 │              │             │           └─ danh sách lỗi của ô email
│     │                 │              │             └─ object gom lỗi theo từng field
│     │                 │              └─ ZodError khi safeParse() thất bại
│     │                 └─ hàm chuẩn Zod v4 (thay cho .flatten() cũ)
│     └─ chuỗi thông báo tiếng Việt (hoặc undefined nếu ô email hợp lệ)
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const UserFormSchema = z.object({
  name: z.string().trim().min(2, { error: 'Tên tối thiểu 2 ký tự.' }),
  email: z.email({ error: 'Email không hợp lệ.' }),
})

const result = UserFormSchema.safeParse({ name: 'A', email: 'bad' })
if (!result.success) {
  const { fieldErrors } = z.flattenError(result.error)
  console.log(fieldErrors.name?.[0])  // 'Tên tối thiểu 2 ký tự.'
  console.log(fieldErrors.email?.[0]) // 'Email không hợp lệ.'
}
```

**Lớp 3b. Ví dụ thực tế** (helper gán lỗi vào reactive `ref` cho component form Vue)

```ts
import { ref } from 'vue'
import * as z from 'zod'

const RegisterSchema = z.object({
  name: z.string().trim().min(2, { error: 'Tên tối thiểu 2 ký tự.' }),
  email: z.email({ error: 'Email không đúng định dạng.' }),
})

const fieldErrors = ref<Partial<Record<'name' | 'email', string[]>>>({})

function submitForm(payload: { name: string; email: string }) {
  const result = RegisterSchema.safeParse(payload)
  if (!result.success) {
    fieldErrors.value = z.flattenError(result.error).fieldErrors
    return
  }
  fieldErrors.value = {}
  console.log('Submitted:', result.data)
}
```

### 3.2. Đọc lỗi object lồng nhau bằng `z.treeifyError()` và log dev bằng `z.prettifyError()`

**Lớp 1. Cú pháp tổng quát**

```ts
const <treeVar> = z.treeifyError(result.error)
const <logString> = z.prettifyError(result.error)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.treeifyError(err)` | Chuyển lỗi thành cây có `.errors`, `.properties`, `.items` | Khi dữ liệu lồng sâu | object cây |
| `z.prettifyError(err)` | Xuất chuỗi nhiều dòng rõ đường dẫn lỗi để in log | Khi debug | `string` |

**Lớp 3. Ví dụ cụ thể** (validate dữ liệu `User` có `address.city` bị sai)

```ts
import * as z from 'zod'

const UserSchema = z.object({
  name: z.string(),
  address: z.object({ city: z.string().min(2, { error: 'Tên thành phố quá ngắn.' }) }),
})

const result = UserSchema.safeParse({ name: 'Leanne', address: { city: 'A' } })
if (!result.success) {
  const tree = z.treeifyError(result.error)
  console.log(tree.properties?.address?.properties?.city?.errors)
  console.log(z.prettifyError(result.error))
}
```

### 3.3. Đọc trực tiếp mảng `result.error.issues` (khi cần tự định dạng)

Mỗi phần tử trong `result.error.issues` gồm 3 thuộc tính hay dùng nhất: `path` (mảng đường dẫn, ví dụ `['address', 'city']`), `message` (thông báo lỗi) và `code` (mã loại lỗi):

```ts
if (!result.success) {
  for (const issue of result.error.issues) {
    console.error(`[${issue.path.join('.')}] ${issue.message}`)
  }
}
```

### 3.4. Ví dụ hiển thị lỗi trong template Vue

Khi `fieldErrors` đã được điền từ `z.flattenError(result.error).fieldErrors`, bạn hiển thị lỗi gọn nhẹ ngay dưới mỗi ô `<input>`:

```vue
<template>
  <label for="email">Email</label>
  <input id="email" v-model="form.email" type="email" />
  <p v-if="fieldErrors.email?.[0]" class="error-text">
    {{ fieldErrors.email[0] }}
  </p>
</template>
```

Cách này giúp người dùng sửa đúng từng ô cùng lúc thay vì phải bấm gửi lại nhiều lần.

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `result.error.flatten()` / `result.error.format()` cũ trong Zod v4

```ts
// ❌ Deprecated trong Zod v4 (nên tránh khi viết code mới):
const flattened = result.error.flatten()

// ✅ Chuẩn Zod v4: gọi hàm top-level z.flattenError()
const flattened = z.flattenError(result.error)
```

**Vì sao:** Zod v4 tách hàm định dạng lỗi ra ngoài để tree-shaking gọn nhẹ hơn và thống nhất API.

### Lỗi 2. Đọc `fieldErrors.email[0]` mà quên optional chaining `?.`

```ts
// ❌ Sai: nếu ô email hợp lệ, fieldErrors.email là undefined → crash TypeError!
const msg = fieldErrors.email[0]

// ✅ Đúng: luôn dùng `?.` và fallback chuỗi rỗng hoặc v-if
const msg = fieldErrors.email?.[0] ?? ''
```

**Vì sao:** `fieldErrors` chỉ chứa các trường **bị lỗi**; trường hợp lệ sẽ không xuất hiện trong object này.

### Lỗi 3. Dùng `z.flattenError()` cho schema lồng sâu nhiều cấp rồi mất vị trí index

```ts
// Hạn chế: với tags[2], z.flattenError chỉ gom chung vào fieldErrors.tags
// ✅ Đúng: nếu cần chỉ rõ lỗi nằm ở phần tử thứ mấy của mảng, dùng z.treeifyError()
const tree = z.treeifyError(result.error)
```

**Vì sao:** `z.flattenError()` chỉ được thiết kế tối ưu cho form phẳng một cấp.

### Lỗi 4. Quên xoá `fieldErrors.value = {}` khi người dùng gửi lại thành công

```ts
// ❌ Sai: lần 1 lỗi, lần 2 nhập đúng vẫn còn chữ đỏ dưới ô input
if (result.success) {
  console.log(result.data)
}

// ✅ Đúng: reset lỗi trước khi tiếp tục
fieldErrors.value = {}
```

**Vì sao:** Biến reactive `fieldErrors` không tự dọn khi lần submit tiếp theo hợp lệ.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Mảng **`result.error.issues`** là dữ liệu lỗi gốc gồm `path`, `message`, `code`.
- Trong **Zod v4**, dùng 3 hàm top-level:
  - **`z.flattenError(err)`** → `{ formErrors, fieldErrors }` cho form phẳng.
  - **`z.treeifyError(err)`** → cấu trúc cây `.properties` / `.items` cho dữ liệu lồng sâu.
  - **`z.prettifyError(err)`** → chuỗi nhiều dòng dễ đọc để debug.
- Luôn dùng optional chaining **`fieldErrors.email?.[0]`** vì trường hợp lệ không có trong `fieldErrors`.
- Luôn reset `fieldErrors.value = {}` khi validate thành công.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Error Formatting](https://zod.dev/error-formatting): đối chiếu `z.flattenError`, `z.treeifyError`, `z.prettifyError` và các hàm deprecated ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách kiểm tra `result.error` sau `.safeParse()`.

Bài tiếp theo: **20. Biến đổi và ép kiểu dữ liệu (`transform` và `z.coerce`)**.
