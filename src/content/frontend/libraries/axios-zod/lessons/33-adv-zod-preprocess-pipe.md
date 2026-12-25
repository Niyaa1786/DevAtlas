---
title: "Tiền xử lý và nối chuỗi schema trong Zod v4: z.preprocess() và .pipe()"
navTitle: "Preprocess and pipe"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 33
goals:
  - "Hiểu sự khác nhau giữa z.preprocess() (biến đổi dữ liệu thô TRƯỚC khi validate) và .pipe() (nối 2 schema tuần tự)."
  - "Biết xử lý các trường hợp khó của form/API như chuỗi rỗng '' → undefined hoặc JSON string → object."
  - "Hiểu thay đổi nội bộ ở Zod v4: z.preprocess() trả về một ZodPipe và kiểm tra kiểu chặt hơn."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Điểm khác nhau cốt lõi giữa z.preprocess(fn, schema) và schema.transform(fn) là gì?"
    options: ["Không khác nhau", "z.preprocess chạy fn TRƯỚC khi đưa vào schema kiểm tra; còn .transform chạy SAU khi schema đã kiểm tra xong", "z.preprocess chỉ dùng cho số", ".transform không trả về dữ liệu mới"]
    answer: 1
    explanation: "z.preprocess xử lý dữ liệu thô trước bước validate, rất hữu ích khi cần đổi '' → undefined hoặc parse chuỗi JSON."
  - question: "Trong Zod v4, .pipe(nextSchema) làm nhiệm vụ gì?"
    options: ["Chạy song song 2 schema giống z.union", "Chuyển kết quả đầu ra (output) của schema 1 làm đầu vào (input) cho schema 2 để kiểm tra tiếp", "Gộp 2 object schema", "Xoá các trường thừa"]
    answer: 1
    explanation: ".pipe() nối hai schema thành một ống dẫn tuần tự: schemaA.transform(...) → .pipe(schemaB)."
  - question: "Vì sao z.preprocess() có z.input mặc định là unknown?"
    options: ["Vì Zod không kiểm tra kiểu dữ liệu bên trong", "Vì dữ liệu thô đi vào hàm preprocess có thể là bất kỳ giá trị nào chưa tin cậy", "Do lỗi TS", "Vì z.preprocess đã bị xoá"]
    answer: 1
    explanation: "Hàm preprocess nhận raw input từ bên ngoài (form, query, JSON) nên Zod v4 để z.input là unknown."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** khi nào cần **`z.preprocess()`** (dọn dữ liệu thô trước khi validate) và **`.pipe()`** (nối 2 schema tuần tự).
- **Biết** giải quyết gọn các tình huống thực tế như: chuyển chuỗi rỗng `''` thành `undefined` trước khi check `z.email()`, hoặc `JSON.parse` một chuỗi thành object rồi kiểm tra schema.
- **Nắm vững** cách `.pipe()` kiểm tra kiểu nghiêm ngặt trong **Zod v4**.

## 2. Giải thích

### Vì sao đôi lúc `.transform()` và `z.coerce` chưa đủ?

Ở bài 20, bạn đã học `z.coerce` (ép kiểu đơn giản như `Number()`) và `.transform()` (chạy **sau** khi schema gốc đã pass). Nhưng thực tế hay gặp những bài toán "lửng lơ" hơn:
1. Người dùng xoá trắng ô `website` không bắt buộc → form gửi `''`, nếu đưa thẳng vào `z.url().optional()` thì **báo lỗi** vì `''` không phải `undefined`! Bạn cần đổi `''` → `undefined` **trước** khi vào `z.url().optional()`.
2. Bạn muốn cắt/biến đổi một chuỗi sang số (`'42'` → `42`), **rồi mới** kiểm tra kết quả sau biến đổi bằng một schema số phức tạp khác (`.pipe()`).

Hãy tưởng tượng một **dây chuyền lọc nước 2 tầng**. **`z.preprocess()`** là **lưới lọc rác thô ngay trước cửa vào** (nhặt lá cây `''` đổi thành `undefined` trước khi nước chảy vào bình lọc chính `z.url().optional()`). Còn **`.pipe()`** là **ống nối giữa 2 máy lọc nối tiếp nhau**: nước ra khỏi máy lọc 1 (`transform` parse chuỗi JSON thành object) được bơm thẳng vào máy lọc 2 (`UserSchema`) để kiểm định tiếp lần hai.

### Bảng so sánh: `z.coerce` vs `z.preprocess` vs `.pipe`

| Công cụ | Thời điểm biến đổi | Độ linh hoạt | Ví dụ điển hình |
| --- | --- | --- | --- |
| `z.coerce.number()` | Trước validate (cố định `Number()`) | Thấp | `?page=2` → `2` |
| `z.preprocess(fn, S)` | **Trước** validate (tuỳ biến `fn`) | **Rất cao** | `''` → `undefined` trước `z.url()` |
| `A.pipe(B)` | **Giữa** 2 schema (`A` output → `B` input) | **Rất cao** | `z.string().transform(JSON.parse).pipe(UserSchema)` |

## 3. Cú pháp

### 3.1. Tiền xử lý dữ liệu thô bằng `z.preprocess()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <SchemaName> = z.preprocess(
  (rawValue) => <cleanRawValue>,
  <TargetSchema>,
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `(rawValue) => ...` | Hàm nhận giá trị thô kiểu `unknown` và trả giá trị đã dọn sơ bộ | Có | `(val: unknown) => unknown` |
| `<TargetSchema>` | Schema Zod chạy **sau** khi `preprocess` xong | Có | `ZodType` |

**Đọc từ trái sang phải**

```
const optionalAge = z.preprocess((v) => (v === '' ? undefined : v), z.coerce.number().int().optional())
│     │             │            │                                  └─ schema kiểm tra số nguyên sau khi '' đã thành undefined
│     │             │            └─ dọn chuỗi rỗng '' thành undefined TRƯỚC khi ép số (tránh '' thành 0!)
│     │             └─ hàm tiền xử lý của Zod v4 (nội bộ trả về ZodPipe)
│     └─ giải quyết triệt để bẫy z.coerce.number().parse('') === 0!
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (sửa triệt để bẫy `''` biến thành `0` của `z.coerce.number()`)

```ts
import * as z from 'zod'

const OptionalAgeSchema = z.preprocess(
  (val) => (typeof val === 'string' && val.trim() === '' ? undefined : val),
  z.coerce.number().int().min(1).max(120).optional(),
)

console.log(OptionalAgeSchema.parse(''))   // undefined
console.log(OptionalAgeSchema.parse('25')) // 25
```

**Lớp 3b. Ví dụ thực tế** (form `User` có ô `website` không bắt buộc)

```ts
import * as z from 'zod'

const EmptyToUndefined = (val: unknown) =>
  typeof val === 'string' && val.trim() === '' ? undefined : val

export const ProfileUpdateSchema = z.object({
  name: z.string().trim().min(2),
  website: z.preprocess(EmptyToUndefined, z.url({ error: 'URL không hợp lệ.' }).optional()),
  age: z.preprocess(EmptyToUndefined, z.coerce.number().int().positive().optional()),
})

console.log(ProfileUpdateSchema.parse({ name: 'Leanne', website: '', age: '' }))
// { name: 'Leanne', website: undefined, age: undefined }
```

### 3.2. Nối hai schema tuần tự bằng `.pipe()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <PipedSchema> = <FirstSchema>.pipe(<SecondSchema>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<FirstSchema>` | Schema chạy đầu tiên (có thể kèm `.transform(...)`) | Có | `ZodType` |
| `<SecondSchema>` | Schema nhận kết quả đầu ra của `<FirstSchema>` để kiểm tra tiếp | Có | `ZodType` |

**Lớp 3a. Ví dụ tối thiểu** (lấy độ dài chuỗi rồi kiểm tra `>= 5` bằng `z.number()`)

```ts
import * as z from 'zod'

const MinLengthPipe = z
  .string()
  .transform((str) => str.trim().length)
  .pipe(z.number().min(5, { error: 'Chuỗi sau khi cắt khoảng trắng cần ít nhất 5 ký tự.' }))

console.log(MinLengthPipe.parse('  hello  ')) // 5
```

**Lớp 3b. Ví dụ thực tế** (parse an toàn một chuỗi JSON lưu trong `localStorage` rồi kiểm tra bằng `UserSchema`)

```ts
import * as z from 'zod'

const UserSchema = z.object({ id: z.number(), name: z.string() })

const JsonUserSchema = z
  .string()
  .transform((raw, ctx) => {
    try {
      return JSON.parse(raw) as unknown
    } catch {
      ctx.addIssue({ code: 'custom', message: 'Chuỗi JSON không hợp lệ.' })
      return z.NEVER
    }
  })
  .pipe(UserSchema)

const user = JsonUserSchema.parse('{"id":1,"name":"Leanne"}')
console.log(user.name) // 'Leanne'
```

### 3.3. Biết thêm: `z.NEVER` bên trong `.transform()`

Ở ví dụ `JsonUserSchema` trên, **`return z.NEVER`** báo cho Zod dừng ngay đường ống khi `JSON.parse` thất bại để không truyền giá trị rác sang `UserSchema` ở phía sau.

## 4. Lỗi thường gặp

### Lỗi 1. Ném lỗi `throw` bên trong hàm `z.preprocess()` thay vì để `TargetSchema` báo lỗi

```ts
// ❌ Sai: throw Error thường làm thoát khỏi safeParse()!
const Bad = z.preprocess((v) => {
  if (typeof v !== 'string') throw new Error('Must be string')
  return v.trim()
}, z.string())

// ✅ Đúng: nếu không đúng kiểu thì trả nguyên `v` để TargetSchema sinh ZodError chuẩn
const Good = z.preprocess((v) => (typeof v === 'string' ? v.trim() : v), z.string())
```

**Vì sao:** `safeParse()` chỉ bắt `ZodError` do Zod sinh ra; nếu bạn `throw` tay trong `preprocess`, app vẫn crash.

### Lỗi 2. Nối `.pipe()` hai schema không khớp kiểu đầu ra → đầu vào

```ts
// ❌ Lỗi TS trong Zod v4: z.string() xuất ra string, nhưng z.number() mong đợi number
const Bad = z.string().pipe(z.number())

// ✅ Đúng: thêm .transform(Number) hoặc z.coerce.number() ở giữa
const Good = z.string().transform((s) => Number(s)).pipe(z.number().int().positive())
```

**Vì sao:** Zod v4 kiểm tra chặt tính tương thích kiểu giữa schema trước và schema sau trong `.pipe()`.

### Lỗi 3. Dùng `z.preprocess()` chỉ để gọi `Number(v)`

```ts
// Dài dòng không cần thiết:
const AgeA = z.preprocess((v) => Number(v), z.number().int())

// ✅ Gọn hơn: dùng z.coerce.number() khi không cần xử lý riêng chuỗi rỗng
const AgeB = z.coerce.number().int()
```

**Vì sao:** Giữ `z.preprocess()` cho những ca biến đổi đặc biệt (như `'' → undefined`).

### Lỗi 4. Quên rằng `z.input<typeof Schema>` sau `z.preprocess()` là `unknown`

```ts
const S = z.preprocess(EmptyToUndefined, z.string().optional())
type In = z.input<typeof S>   // unknown
type Out = z.output<typeof S> // string | undefined
```

**Vì sao:** Vì hàm tiền xử lý có thể nhận bất kỳ giá trị nào trước khi đưa vào `TargetSchema`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`z.preprocess(fn, schema)`** dọn dữ liệu thô **trước** khi validate — cứu cánh số 1 cho bẫy chuỗi rỗng `''` trong form và `z.coerce.number()`.
- **`.pipe(nextSchema)`** nối 2 schema tuần tự: output của schema 1 đi thẳng vào input của schema 2.
- Trong `z.preprocess`, **không tự `throw` Error** — hãy trả nguyên giá trị lạ để `TargetSchema` sinh `ZodError` chuẩn.
- Khi dùng `.transform()` trước `.pipe()`, có thể gọi `ctx.addIssue(...)` rồi **`return z.NEVER`** để ngắt pipeline sớm khi lỗi (ví dụ `JSON.parse` hỏng).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.preprocess()`, `.pipe()`, `ZodPipe` và `z.NEVER` ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `z.input` / `z.output` khi dùng pipeline transform.

Bài tiếp theo (tuỳ chọn): **34. Branded Types trong Zod (`.brand()`)**.
