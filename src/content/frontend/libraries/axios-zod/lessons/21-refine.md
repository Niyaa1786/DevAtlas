---
title: "Kiểm tra tuỳ chỉnh với .refine() và .superRefine()"
navTitle: "Refinements"
level: core
course: axios-zod
part: "Part B: Zod"
order: 21
goals:
  - "Hiểu khi nào các ràng buộc có sẵn (.min, .regex) không đủ và cần dùng .refine()."
  - "Biết viết .refine() so sánh chéo 2 trường (như password và confirmPassword) kèm path để hiện lỗi đúng ô."
  - "Biết tới .superRefine() khi cần báo nhiều lỗi cùng lúc trong một quy tắc phức tạp."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Error Formatting"
    url: "https://zod.dev/error-formatting"
quiz:
  - question: "Khi nào bạn nên dùng .refine() trên z.object() thay vì gắn lên từng trường riêng lẻ?"
    options: ["Khi cần kiểm tra độ dài tối thiểu của username", "Khi quy tắc phụ thuộc vào 2 hoặc nhiều trường cùng lúc (ví dụ password === confirmPassword)", "Khi kiểm tra email đúng định dạng", "Khi muốn ép kiểu chuỗi sang số"]
    answer: 1
    explanation: "Quy tắc kiểm tra chéo giữa nhiều trường (cross-field validation) cần đặt .refine() trên z.object() để đọc được đồng thời cả hai giá trị."
  - question: "Trong .refine(checkFn, { error: '...', path: ['confirmPassword'] }), thuộc tính `path` dùng để làm gì?"
    options: ["Đường dẫn file schema", "Chỉ định gắn lỗi vào đúng trường confirmPassword để z.flattenError().fieldErrors hiển thị ngay dưới ô đó", "Chuyển hướng URL sau khi submit", "Đổi tên trường trong dữ liệu trả về"]
    answer: 1
    explanation: "Nếu thiếu path, lỗi của .refine() trên object sẽ rơi vào formErrors chung thay vì fieldErrors.confirmPassword."
  - question: "Hàm callback trong .refine((val) => ...) phải trả về true hay false khi dữ liệu HỢP LỆ?"
    options: ["Trả về true khi hợp lệ, false khi lỗi", "Trả về false khi hợp lệ, true khi lỗi", "Trả về chuỗi lỗi", "Trả về null"]
    answer: 0
    explanation: ".refine() giống điều kiện if: trả về true nghĩa là ĐẠT (pass), trả về false nghĩa là KHÔNG ĐẠT (fail → sinh ZodIssue)."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của `.refine()` khi cần viết quy tắc nghiệp vụ riêng mà Zod không có sẵn.
- **Biết** kiểm tra chéo nhiều trường (mật khẩu xác nhận, khoảng ngày `endDate >= startDate`) và gắn **`path`** để báo lỗi đúng ô.
- **Biết** khi nào chuyển từ `.refine()` sang **`.superRefine()`** để trả về nhiều lỗi cùng lúc.

## 2. Giải thích

### Vì sao cần `.refine()` và `.superRefine()`?

Các hàm có sẵn như `.min()`, `.max()`, `z.email()` giải quyết tốt khoảng 80% nhu cầu kiểm tra hằng ngày. Nhưng 20% còn lại là **luật nghiệp vụ riêng** của từng ứng dụng: `password` phải khớp với `confirmPassword`, ngày kết thúc phải sau ngày bắt đầu, email phải thuộc tên miền công ty `@company.com`, hoặc username không được nằm trong danh sách từ cấm. **`.refine()`** cho phép bạn tự viết hàm kiểm tra boolean bất kỳ ngay trên schema.

Hãy tưởng tượng một **người gác cổng có danh sách quy tắc riêng**. Các quy tắc cơ bản (đủ tuổi, đúng loại vé) là các hàm có sẵn của Zod. **`.refine()`** giống như bạn đưa thêm một tờ giấy dặn dò: *"Kiểm tra giúp tôi mật khẩu lần 1 và lần 2 có giống hệt nhau không — đúng thì cho qua (`true`), sai thì ghi chú ngay vào dòng `confirmPassword` (`path: ['confirmPassword']`)"*. Còn **`.superRefine()`** giống như **biên bản kiểm tra chi tiết**: cho phép ghi nhiều lỗi khác nhau trong cùng một lần soát.

### Bảng so sánh: `.refine()` vs `.superRefine()`

| Tiêu chí | `.refine(fn, opts)` | `.superRefine(fn)` |
| --- | --- | --- |
| Số lỗi tạo ra mỗi lần chạy | **1 lỗi** | **0, 1 hoặc nhiều lỗi** (`ctx.addIssue`) |
| Cách báo đạt / lỗi | `return true` (đạt) / `return false` (lỗi) | Tự gọi `ctx.addIssue({ ... })` khi lỗi |
| Độ gọn nhẹ | Rất gọn, dùng cho 90% trường hợp | Dài hơn chút nhưng linh hoạt tối đa |
| Tham số lỗi Zod v4 | `{ error: '...', path: ['field'] }` | `{ code: 'custom', message: '...', path: [...] }` |

## 3. Cú pháp

### 3.1. Kiểm tra chéo 2 trường bằng `.refine()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <SchemaName> = z
  .object({
    <fieldA>: z.string(),
    <fieldB>: z.string(),
  })
  .refine((<data>) => <booleanCondition>, {
    error: '<customErrorMessage>',
    path: ['<targetFieldName>'],
  })
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `(<data>) => <booleanCondition>` | Trả `true` nếu hợp lệ, `false` nếu muốn báo lỗi | Có | `(val) => boolean` |
| `error` | Thông báo lỗi (chuẩn Zod v4) | Rất nên có | `string` |
| `path: ['<targetFieldName>']` | Gắn lỗi vào đúng field để `z.flattenError().fieldErrors` nhận diện | Rất nên có | `(string \| number)[]` |

**Đọc từ trái sang phải**

```
.refine((data) => data.password === data.confirmPassword, { error: 'Không khớp', path: ['confirmPassword'] })
│       │                                                 │                      └─ gắn lỗi vào đúng ô confirmPassword
│       │                                                 └─ thông báo lỗi hiển thị cho người dùng
│       └─ trả true khi khớp, false khi lệch
└─ gắn quy tắc kiểm tra chéo lên z.object(...)
```

**Lớp 3a. Ví dụ tối thiểu** (email phải thuộc tên miền nội bộ)

```ts
import * as z from 'zod'

const CompanyEmailSchema = z
  .email()
  .refine((email) => email.endsWith('@company.com'), {
    error: 'Chỉ chấp nhận email @company.com.',
  })

console.log(CompanyEmailSchema.safeParse('a@gmail.com').success) // false
```

**Lớp 3b. Ví dụ thực tế** (form đăng ký kiểm tra khớp mật khẩu và gắn đúng `path`)

```ts
import * as z from 'zod'

export const RegisterSchema = z
  .object({
    email: z.email({ error: 'Email không hợp lệ.' }),
    password: z.string().min(8, { error: 'Mật khẩu tối thiểu 8 ký tự.' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Mật khẩu xác nhận không khớp.',
    path: ['confirmPassword'],
  })

const res = RegisterSchema.safeParse({ email: 'a@b.com', password: 'password1', confirmPassword: 'password2' })
if (!res.success) {
  console.log(z.flattenError(res.error).fieldErrors.confirmPassword)
}
```

### 3.2. Ví dụ thực tế thứ hai: Khoảng ngày `endDate >= startDate`

```ts
import * as z from 'zod'

const DateRangeSchema = z
  .object({
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
  })
  .refine((data) => data.endDate.getTime() >= data.startDate.getTime(), {
    error: 'Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu.',
    path: ['endDate'],
  })
```

### 3.3. Báo nhiều lỗi cùng lúc bằng `.superRefine()`

**Lớp 1. Cú pháp tổng quát**

```ts
const <SchemaName> = <BaseSchema>.superRefine((<val>, ctx) => {
  if (<badCondition>) {
    ctx.addIssue({
      code: 'custom',
      message: '<errorMessage>',
      path: ['<fieldName>'],
    })
  }
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `ctx` | Ngữ cảnh validation do Zod truyền vào để thêm lỗi | Có | `RefinementCtx` |
| `ctx.addIssue({ code, message, path })` | Đẩy 1 lỗi tuỳ chỉnh vào mảng `error.issues` | Khi phát hiện lỗi | object issue |

**Lớp 3. Ví dụ cụ thể** (kiểm tra đồng thời 2 luật mạnh cho mật khẩu)

```ts
import * as z from 'zod'

const StrongPasswordSchema = z.string().superRefine((pwd, ctx) => {
  if (!/[A-Z]/.test(pwd)) {
    ctx.addIssue({ code: 'custom', message: 'Cần ít nhất 1 chữ in hoa.' })
  }
  if (!/\d/.test(pwd)) {
    ctx.addIssue({ code: 'custom', message: 'Cần ít nhất 1 chữ số.' })
  }
})

const result = StrongPasswordSchema.safeParse('abcdef')
if (!result.success) console.log(result.error.issues.map((i) => i.message))
```

### 3.4. Biết thêm: Khi nào nên dùng `.refine()` với `async`?

Đôi lúc bạn cần kiểm tra với backend xem username hoặc email đã tồn tại hay chưa. Bạn có thể truyền hàm `async` vào `.refine()` và gọi bằng `.safeParseAsync()` (đã học ở bài 17):

```ts
import * as z from 'zod'

const UniqueEmailSchema = z.email().refine(
  async (email) => email !== 'taken@example.com',
  { error: 'Email này đã được đăng ký.' },
)

const res = await UniqueEmailSchema.safeParseAsync('taken@example.com')
console.log(res.success) // false
```

## 4. Lỗi thường gặp

### Lỗi 1. Viết ngược điều kiện `true`/`false` trong `.refine()`

```ts
// ❌ Sai: tưởng trả true là báo lỗi → mọi mật khẩu đúng đều bị chặn!
.refine((data) => data.password !== data.confirmPassword, { error: 'Không khớp' })

// ✅ Đúng: trả `true` khi dữ liệu ĐẠT yêu cầu
.refine((data) => data.password === data.confirmPassword, { error: 'Không khớp' })
```

**Vì sao:** `.refine()` đọc như câu khẳng định: *"đảm bảo rằng điều kiện này là `true`"*.

### Lỗi 2. Quên khai báo `path` khi dùng `.refine()` trên `z.object()`

```ts
// Thiếu `path`: lỗi rơi vào `formErrors` chung, không nằm trong `fieldErrors.confirmPassword`!
.refine((d) => d.password === d.confirmPassword, { error: 'Không khớp' })

// ✅ Đúng: thêm path để UI gắn chữ đỏ đúng ô nhập
.refine((d) => d.password === d.confirmPassword, {
  error: 'Không khớp',
  path: ['confirmPassword'],
})
```

**Vì sao:** Zod không thể tự đoán trường nào trong object chịu trách nhiệm cho điều kiện so sánh chéo.

### Lỗi 3. Dùng `.refine()` bất đồng bộ nhưng vẫn gọi `.parse()` đồng bộ

```ts
// ❌ Sai: ném lỗi vì .parse() không chờ Promise
const AsyncSchema = z.string().refine(async (v) => v.length > 2)
AsyncSchema.parse('abc')

// ✅ Đúng: dùng await kèm .safeParseAsync() hoặc .parseAsync()
await AsyncSchema.safeParseAsync('abc')
```

**Vì sao:** Mọi refine bất đồng bộ bắt buộc phải chạy qua biến thể `*Async`.

### Lỗi 4. Gọi `.pick()` / `.omit()` SAU khi đã gọi `.refine()`

```ts
// Lưu ý: hãy tạo các schema dẫn xuất (.omit/.pick) từ BaseObjectSchema TRƯỚC,
// rồi mới gắn .refine() lên từng schema cần quy tắc riêng!
const BaseUserSchema = z.object({ password: z.string(), confirmPassword: z.string() })
const RegisterSchema = BaseUserSchema.refine((d) => d.password === d.confirmPassword, {
  error: 'Không khớp',
  path: ['confirmPassword'],
})
```

**Vì sao:** Sau khi `.refine()`, schema có thể bị ràng buộc phụ thuộc chéo nên khó cắt lẻ từng trường bằng `.pick()`/`.omit()`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **`.refine(fn, { error, path })`** khi cần quy tắc tuỳ chỉnh hoặc kiểm tra chéo 2 trường (nhớ: trả **`true` là hợp lệ**).
- Luôn truyền **`path: ['fieldName']`** khi gắn `.refine()` lên `z.object()` để lỗi hiện đúng ô trong `z.flattenError().fieldErrors`.
- Dùng **`.superRefine((val, ctx) => ...)`** kèm `ctx.addIssue(...)` khi cần báo **nhiều lỗi** trong một lần kiểm tra.
- **Hoàn tất Part B: Zod!** Từ bài 22 chúng ta sẽ bước vào trọng tâm production: **Part C — Kết hợp Axios + Zod**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `.refine()`, `.superRefine()`, `ctx.addIssue`, `path` và tham số `{ error }` ở mục 2–4.
- [Zod: Error Formatting](https://zod.dev/error-formatting): đối chiếu cách `path` đưa lỗi vào đúng `fieldErrors` của `z.flattenError()`.

Bài tiếp theo: **Part C — 22. Kết hợp Axios + Zod: Validate API response chuẩn production**.
