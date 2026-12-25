---
title: "Tuỳ chọn, null và mặc định: optional, nullable, nullish, default"
navTitle: "Optional and defaults"
level: core
course: axios-zod
part: "Part B: Zod"
order: 14
goals:
  - "Phân biệt rõ .optional() (undefined), .nullable() (null) và .nullish() (cả hai)."
  - "Biết dùng .default() để tự điền giá trị mặc định khi trường bị thiếu (undefined)."
  - "Hiểu sự khác nhau giữa kiểu đầu vào (z.input) và đầu ra (z.output) khi dùng .default()."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Trường phone trong JSON API có thể có giá trị string hoặc null (nhưng không bao giờ bị thiếu key). Bạn nên dùng method nào?"
    options: [".optional()", ".nullable()", ".nullish()", ".default('')"]
    answer: 1
    explanation: ".nullable() chấp nhận T | null; .optional() chỉ chấp nhận T | undefined; .nullish() chấp nhận T | null | undefined."
  - question: "Nếu schema là z.boolean().default(false), khi dữ liệu đầu vào là { completed: undefined }, giá trị sau khi .parse() là gì?"
    options: ["undefined", "null", "false", "Ném lỗi ZodError"]
    answer: 2
    explanation: ".default(val) thay thế undefined bằng giá trị mặc định val và cho ra kiểu output không còn undefined (boolean)."
  - question: "Nếu trường age có schema z.number().default(18) và server trả về { age: null }, kết quả sẽ là gì?"
    options: ["18", "null", "undefined", "Ném lỗi ZodError vì .default() chỉ xử lý undefined, không xử lý null"]
    answer: 3
    explanation: ".default() chỉ áp dụng khi đầu vào là undefined. Muốn chấp nhận cả null, hãy dùng .nullable() hoặc .nullish()."
---

## 1. Mục tiêu bài học

- **Phân biệt** chính xác `.optional()`, `.nullable()` và `.nullish()` khi đọc JSON từ API thực tế.
- **Biết** gán giá trị dự phòng sạch sẽ bằng `.default()` (và nhớ dùng factory function cho mảng/object).
- **Hiểu** vì sao `.default()` chỉ thay thế `undefined`, không tự thay thế `null`.

## 2. Giải thích

### Vì sao phải tách bạch `undefined` và `null`?

Khi làm việc với API thật, "không có dữ liệu" có thể xuất hiện theo 2 cách khác nhau: server **bỏ hẳn key đó** (`undefined` — ví dụ `{ id: 1, name: 'Leanne' }` không có `bio`), hoặc server **trả rõ giá trị `null`** (ví dụ `{ id: 1, name: 'Leanne', bio: null }`). Trong JavaScript/TypeScript strict và Zod, **`undefined` và `null` là hai kiểu hoàn toàn khác nhau**. Nếu bạn chỉ viết `.optional()` mà backend trả `bio: null`, Zod vẫn sẽ báo lỗi `ZodError`!

Hãy tưởng tượng một **tờ đơn đăng ký thông tin**. `.optional()` giống như **ô bạn được phép để trống không điền** (`undefined`). `.nullable()` giống như **ô bắt buộc phải điền, nhưng cho phép gạch chữ "Không có"** (`null`). `.nullish()` giống như **ô dễ tính nhất**: bỏ trống hay ghi "Không có" đều được duyệt. Còn **`.default('Member')`** giống như **quầy tiếp nhận tự đóng dấu "Member"** nếu bạn để trống ô chức danh.

### Bảng so sánh nhanh 4 phương thức

| Phương thức | Chấp nhận `undefined`? | Chấp nhận `null`? | Kiểu TS output | Ví dụ JSON hợp lệ |
| --- | --- | --- | --- | --- |
| `.optional()` | **Có** | Không | `T \| undefined` | `{}` hoặc `{ bio: 'Hi' }` |
| `.nullable()` | Không | **Có** | `T \| null` | `{ bio: null }` hoặc `{ bio: 'Hi' }` |
| `.nullish()` | **Có** | **Có** | `T \| null \| undefined` | `{}`, `{ bio: null }`, `{ bio: 'Hi' }` |
| `.default(val)` | **Có** (đổi thành `val`) | Không | `T` *(không còn `undefined`)* | `{}` → `{ role: 'member' }` |

## 3. Cú pháp

### 3.1. Dùng `.optional()`, `.nullable()` và `.nullish()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <SchemaName> = z.object({
  <optField>: z.string().optional(),
  <nullField>: z.string().nullable(),
  <nullishField>: z.string().nullish(),
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu output |
| --- | --- | --- | --- |
| `.optional()` | Cho phép thiếu key hoặc truyền `undefined` | Tuỳ dữ liệu | `T \| undefined` |
| `.nullable()` | Cho phép truyền giá trị `null` (nhưng key vẫn phải tồn tại) | Tuỳ dữ liệu | `T \| null` |
| `.nullish()` | Kết hợp cả `.optional()` và `.nullable()` | Tuỳ dữ liệu | `T \| null \| undefined` |

**Đọc từ trái sang phải**

```
avatarUrl: z.url().nullable().optional()
│          │       │          └─ cũng cho phép thiếu key (undefined)
│          │       └─ cho phép giá trị null
│          └─ nếu có chuỗi thì phải là URL hợp lệ
└─ trường avatarUrl (tương đương viết gọn z.url().nullish())
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const ProfileSchema = z.object({
  name: z.string(),
  nickname: z.string().optional(),
  deletedAt: z.iso.datetime().nullable(),
  bio: z.string().nullish(),
})

ProfileSchema.parse({ name: 'Leanne', deletedAt: null }) // ✓
```

**Lớp 3b. Ví dụ thực tế** (validate response User có các trường tuỳ chọn từ API)

```ts
import * as z from 'zod'

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.email(),
  phone: z.string().optional(),
  website: z.url().nullish(),
  avatarUrl: z.url().nullable(),
})

type User = z.infer<typeof UserSchema>
// website?: string | null | undefined
// avatarUrl: string | null
```

### 3.2. Gán giá trị mặc định bằng `.default()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <fieldSchema> = z.<type>().default(<defaultValue>)
// Hoặc dùng hàm cho object / array:
const <listSchema> = z.array(z.string()).default(() => [])
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `.default(<defaultValue>)` | Nếu đầu vào là `undefined`, Zod tự trả về `<defaultValue>` | Có | `T` hoặc `() => T` |
| `() => []` | Factory function đảm bảo mỗi lần parse nhận một mảng mới | Nên dùng cho array/object | hàm trả `T` |

**Lớp 3. Ví dụ cụ thể** (chuẩn hoá `Todo` và bộ lọc phân trang)

```ts
import * as z from 'zod'

const TodoQuerySchema = z.object({
  page: z.number().default(1),
  limit: z.number().default(10),
  onlyCompleted: z.boolean().default(false),
  tags: z.array(z.string()).default(() => []),
})

const parsed = TodoQuerySchema.parse({})
console.log(parsed) // { page: 1, limit: 10, onlyCompleted: false, tags: [] }
```

### 3.3. Biết thêm: Khi nào dùng `.default()` với `.nullish()`?

Nếu backend trả về `tags: null` thay vì thiếu key `tags`, bạn **không** chỉ dùng `.default([])` được. Hãy dùng `.nullish().transform((v) => v ?? [])` (sẽ học kỹ ở bài 20):

```ts
import * as z from 'zod'

const TagsSchema = z.array(z.string()).nullish().transform((v) => v ?? [])
console.log(TagsSchema.parse(null))      // []
console.log(TagsSchema.parse(undefined)) // []
```

### 3.4. Ví dụ thực tế: So sánh `parse` với 4 trường hợp dữ liệu khác nhau

Bảng kiểm thử nhỏ giúp bạn nhớ ngay phản ứng của từng phương thức trên cùng một object `User`:

```ts
import * as z from 'zod'

const ProfileSchema = z.object({
  name: z.string(),
  phone: z.string().optional(),
  bio: z.string().nullable(),
  role: z.enum(['admin', 'member']).default('member'),
})

console.log(ProfileSchema.parse({ name: 'Leanne', bio: null }))
// => { name: 'Leanne', bio: null, role: 'member' }

console.log(ProfileSchema.safeParse({ name: 'Leanne', phone: null, bio: null }).success)
// => false (vì phone là optional, không nhận null)
```

Mẹo thực tế: với dữ liệu **form nhập liệu**, hầu hết trường không bắt buộc nên dùng `.optional()` kèm chuỗi rỗng; với dữ liệu **JSON từ backend SQL/REST**, nhiều trường rỗng trả về `null` nên `.nullable()` hoặc `.nullish()` an toàn hơn hẳn.

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `.optional()` khi API trả giá trị `null`

```ts
// ❌ Sai: API trả { bio: null } nhưng schema chỉ cho phép undefined
const Schema = z.object({ bio: z.string().optional() })
Schema.safeParse({ bio: null }) // success: false!

// ✅ Đúng: dùng .nullable() hoặc .nullish()
const SafeSchema = z.object({ bio: z.string().nullish() })
SafeSchema.safeParse({ bio: null }) // success: true!
```

**Vì sao:** Trong TypeScript và Zod, `null` không phải `undefined`.

### Lỗi 2. Tưởng `.default()` áp dụng cho cả `null` và chuỗi rỗng `''`

```ts
// ❌ Hiểu nhầm: tưởng title: '' hoặc title: null sẽ tự đổi thành 'Untitled'
const Schema = z.object({ title: z.string().default('Untitled') })
Schema.parse({ title: '' }) // Vẫn trả về ''!
Schema.safeParse({ title: null }) // success: false!

// ✅ Đúng: .default() chỉ kích hoạt khi giá trị là undefined
Schema.parse({}) // { title: 'Untitled' }
```

**Vì sao:** Zod chỉ coi `undefined` là "không có giá trị"; chuỗi rỗng `''` vẫn là một chuỗi hợp lệ.

### Lỗi 3. Đặt `.min(3)` SAU `.optional()`

```ts
// ❌ Sai: ZodOptional không có phương thức .min()
const BadSchema = z.string().optional().min(3)

// ✅ Đúng: luôn đặt ràng buộc TRƯỚC .optional() / .nullable() / .nullish()
const GoodSchema = z.string().min(3).optional()
```

**Vì sao:** Sau khi gọi `.optional()`, schema đã đổi sang lớp bọc `ZodOptional` nên không còn các method riêng của `ZodString`.

### Lỗi 4. Đặt `.default()` trên schema rồi thắc mắc vì sao vẫn cần xử lý dữ liệu thiếu khi `safeParse`

```ts
// Lưu ý: với z.input<typeof Schema>, trường có .default() là TUỲ CHỌN
// Còn với z.output<typeof Schema> (z.infer), trường đó LUÔN CÓ GIÁ TRỊ
const QuerySchema = z.object({ page: z.number().default(1) })
type QueryInput = z.input<typeof QuerySchema>   // { page?: number | undefined }
type QueryOutput = z.output<typeof QuerySchema> // { page: number }
```

**Vì sao:** `z.infer` lấy kiểu **sau khi parse** (`z.output`), còn đầu vào trước khi parse có thể bỏ qua trường đó.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`.optional()`** cho phép `undefined`; **`.nullable()`** cho phép `null`; **`.nullish()`** cho phép cả hai.
- **`.default(value)`** chỉ thay thế **`undefined`**; dùng `() => []` / `() => ({})` cho giá trị mặc định dạng mảng/object.
- Luôn đặt các ràng buộc (`.min()`, `.max()`...) **trước** `.optional()` / `.nullable()` / `.nullish()`.
- Hiểu rõ: kiểu trước khi parse là `z.input`, kiểu sau khi parse (`z.infer`) là `z.output`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `.optional()`, `.nullable()`, `.nullish()`, `.default()` ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách `z.infer` hoạt động với `z.input` và `z.output`.

Bài tiếp theo: **15. Enum, Literal và Union (`z.enum()`, `z.literal()`, `z.union()`)**.
