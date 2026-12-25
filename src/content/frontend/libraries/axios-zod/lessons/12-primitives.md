---
title: "Các kiểu nguyên thuỷ trong Zod v4: string, number, boolean, date, email, url"
navTitle: "Primitives"
level: core
course: axios-zod
part: "Part B: Zod"
order: 12
goals:
  - "Biết khai báo các schema kiểu nguyên thuỷ dùng hằng ngày: z.string(), z.number(), z.boolean(), z.date()."
  - "Biết dùng đúng cú pháp Zod v4 top-level cho định dạng chuỗi: z.email(), z.url(), z.uuid()."
  - "Phân biệt được z.null(), z.undefined() và cách tuỳ chỉnh thông báo lỗi bằng tham số { error }."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Theo tài liệu chính chủ Zod v4, cú pháp nào được khuyến nghị để kiểm tra chuỗi email?"
    options: ["z.string().email() (mới)", "z.email()", "z.format('email')", "z.isEmail()"]
    answer: 1
    explanation: "Zod v4 chuyển các string format phổ biến như email, url, uuid thành hàm top-level (z.email(), z.url(), z.uuid()) để hỗ trợ tree-shaking tốt hơn."
  - question: "Khi bạn gọi z.number().parse('42'), kết quả sẽ là gì?"
    options: ["Trả về số 42", "Trả về chuỗi '42'", "Ném lỗi ZodError vì '42' là string, không phải number", "Trả về NaN"]
    answer: 2
    explanation: "z.number() kiểm tra nghiêm ngặt kiểu number thật (không tự ép kiểu). Muốn tự ép kiểu từ chuỗi, dùng z.coerce.number() (học ở bài 20)."
  - question: "Trong Zod v4, tham số chuẩn để truyền thông báo lỗi tuỳ chỉnh vào schema (ví dụ z.string({ ... })) là gì?"
    options: ["error", "invalidMessage", "text", "label"]
    answer: 0
    explanation: "Zod v4 hợp nhất các tuỳ chọn lỗi cũ thành một thuộc tính { error: '...' } duy nhất."
---

## 1. Mục tiêu bài học

- **Biết** khai báo các schema kiểu nguyên thuỷ dùng hằng ngày: `z.string()`, `z.number()`, `z.boolean()`, `z.date()`.
- **Nắm vững** cú pháp mới của **Zod v4** cho định dạng chuỗi: `z.email()`, `z.url()`, `z.uuid()`.
- **Biết** tuỳ chỉnh thông báo lỗi ngắn gọn bằng `{ error: '...' }` ngay tại chỗ khai báo schema.

## 2. Giải thích

### Kiểu nguyên thuỷ (Primitives) trong Zod là gì?

Mọi cấu trúc dữ liệu phức tạp (dù là `User` có địa chỉ lồng nhau hay một `Post` kèm danh sách bình luận) cuối cùng đều được ghép từ những viên gạch đơn giản nhất: **chuỗi (`string`)**, **số (`number`)**, **đúng/sai (`boolean`)**, và **ngày giờ (`date`)**. Trong Zod, mỗi viên gạch này là một hàm factory trả về schema tương ứng.

Hãy tưởng tượng một **bộ rây phân loại hạt trong xưởng cà phê**. `z.string()` giống như rây chỉ cho hạt chuỗi đi qua; số `123` rơi vào sẽ bị chặn ngay. `z.email()` giống như chiếc **rây tinh hơn**: không chỉ phải là chuỗi, mà còn phải đúng cấu trúc `tên@tên-miền`. Nhờ những chiếc rây này, bạn biết chắc `user.email` không bao giờ là số hay chuỗi rác trước khi đưa vào giao diện.

### Điểm khác biệt quan trọng ở Zod v4

Nếu bạn từng đọc tutorial Zod v3 cũ trên mạng, bạn sẽ thấy người ta viết `z.string().email()`, `z.string().url()`, `z.string().uuid()`. **Từ Zod v4**, các format phổ biến đã được tách thành **hàm top-level**: **`z.email()`**, **`z.url()`**, **`z.uuid()`** để bundle nhẹ hơn (tree-shaking tốt hơn). Dạng cũ vẫn tạm chạy để tương thích ngược nhưng đã bị đánh dấu *deprecated*, nên các bài học mới đều dùng cú pháp v4.

### Bảng tóm tắt các kiểu nguyên thuỷ dùng hằng ngày

| Schema Zod v4 | Kiểu TS suy ra | Ví dụ hợp lệ | Bị chặn (ZodError) |
| --- | --- | --- | --- |
| `z.string()` | `string` | `'Leanne'` | `123`, `null`, `undefined` |
| `z.number()` | `number` | `42`, `3.14` | `'42'`, `NaN`, `null` |
| `z.boolean()` | `boolean` | `true`, `false` | `'true'`, `1`, `0` |
| `z.date()` | `Date` | `new Date()` | `'2026-01-01'` *(chuỗi)* |
| `z.email()` | `string` | `'a@example.com'` | `'not-an-email'` |
| `z.url()` | `string` | `'https://zod.dev'` | `'zod.dev'` *(thiếu protocol)* |
| `z.uuid()` | `string` | UUID chuẩn RFC 9562/4122 | `'abc-123'` |

> Ghi chú: Với trường hợp hiếm hơn như `z.bigint()`, `z.symbol()`, `z.nan()` hay `z.guid()` (UUID lỏng giống v3), bạn có thể tra thêm tại `zod.dev/api`.

## 3. Cú pháp

### 3.1. Các schema nguyên thuỷ cơ bản

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <SchemaName> = z.<primitive>({
  error: '<customErrorMessage>',
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.<primitive>()` | Tên hàm tạo schema: `string`, `number`, `boolean`, `date`, `null`, `undefined` | Có | hàm |
| `{ error: '<customErrorMessage>' }` | Thông báo lỗi tiếng Việt/Anh hiển thị khi sai kiểu (chuẩn Zod v4) | Tuỳ chọn | `string` |

**Đọc từ trái sang phải**

```
const ageSchema = z.number({ error: 'Tuổi phải là một con số' })
│     │           │ │        └─ thông báo lỗi hợp nhất (chuẩn Zod v4)
│     │           │ └─ kiểm tra nghiêm ngặt kiểu number (từ chối string và NaN)
│     │           └─ namespace Zod
│     └─ tên biến schema (quy ước kết thúc bằng Schema)
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const nameSchema = z.string()
const scoreSchema = z.number()
const isActiveSchema = z.boolean()

nameSchema.parse('Leanne Graham') // 'Leanne Graham'
scoreSchema.parse(95)             // 95
isActiveSchema.parse(true)        // true
```

**Lớp 3b. Ví dụ thực tế** (gắn thông báo lỗi tiếng Việt rõ ràng)

```ts
import * as z from 'zod'

const userNameSchema = z.string({ error: 'Tên người dùng phải là chuỗi.' })
const ageSchema = z.number({ error: 'Tuổi phải là số.' })

const result = ageSchema.safeParse('25')
if (!result.success) {
  console.log(result.error.issues[0]?.message) // 'Tuổi phải là số.'
}
```

### 3.2. Định dạng chuỗi top-level trong Zod v4 (`z.email()`, `z.url()`, `z.uuid()`)

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <emailSchema> = z.email({ error: '<errorMessage>' })
const <urlSchema> = z.url({ error: '<errorMessage>' })
const <uuidSchema> = z.uuid({ error: '<errorMessage>' })
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.email()` | Kiểm tra chuỗi có đúng định dạng email chuẩn | Khi cần email | `ZodEmail` (suy ra `string`) |
| `z.url()` | Kiểm tra chuỗi URL hợp lệ (dùng `new URL()` của JS phía dưới) | Khi cần URL | `ZodURL` (suy ra `string`) |
| `z.uuid()` | Kiểm tra UUID nghiêm ngặt theo chuẩn RFC 9562 / RFC 4122 | Khi cần UUID | `ZodUUID` (suy ra `string`) |

**Lớp 3. Ví dụ cụ thể** (validate các trường cơ bản của `User`)

```ts
import * as z from 'zod'

const emailSchema = z.email({ error: 'Email không đúng định dạng.' })
const websiteSchema = z.url({ error: 'Website phải bắt đầu bằng http:// hoặc https://.' })
const idSchema = z.uuid({ error: 'ID không phải UUID hợp lệ.' })

emailSchema.parse('leanne@example.com') // ✓
websiteSchema.parse('https://zod.dev')  // ✓
```

### 3.3. Khi API trả chuỗi ngày tháng (`'2026-12-25'`) thay vì `Date`

Rất nhiều bạn mới bối rối khi `z.date()` báo lỗi với JSON từ API. Lý do là **JSON không có kiểu `Date`** — server luôn gửi ngày giờ dưới dạng chuỗi ISO (`'2026-12-25T08:00:00Z'`). Để kiểm tra chuỗi ISO datetime trong Zod v4, bạn dùng **`z.iso.datetime()`** (hoặc chuyển sang `Date` bằng `z.coerce.date()`, học kỹ ở bài 20).

```ts
import * as z from 'zod'

// Kiểm tra chuỗi ngày giờ ISO từ JSON API
const createdAtSchema = z.iso.datetime()
createdAtSchema.parse('2026-12-25T08:00:00Z') // ✓
```

### 3.4. Ví dụ thực tế: `z.null()`, `z.undefined()` và `z.literal()`

Trong dữ liệu API, đôi khi một trường chỉ được phép là `null` hoặc một giá trị cố định (ví dụ phiên bản API `'v1'`). Các schema này ghép trực tiếp với `z.union()` hoặc `.nullable()` ở các bài tiếp theo:

```ts
import * as z from 'zod'

const apiVersionSchema = z.literal('v1')
const emptyValueSchema = z.null()

apiVersionSchema.parse('v1') // ✓
emptyValueSchema.parse(null) // ✓
```

### 3.5. Kết hợp nhanh nhiều kiểu nguyên thuỷ

Khi kiểm tra nhanh một bản ghi `User` từ JSONPlaceholder, bạn chỉ cần ghép các schema trên:

```ts
import * as z from 'zod'

const idSchema = z.number()
const nameSchema = z.string()
const emailSchema = z.email()
const websiteSchema = z.url()
const verifiedSchema = z.boolean()

console.log({
  id: idSchema.parse(1),
  name: nameSchema.parse('Leanne Graham'),
  email: emailSchema.parse('leanne@example.com'),
  website: websiteSchema.parse('https://example.com'),
  verified: verifiedSchema.parse(true),
})
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `z.date()` để validate ngày tháng trong JSON response

```ts
// ❌ Sai: JSON.parse luôn trả chuỗi string, không bao giờ là object Date!
const createdAtSchema = z.date()
createdAtSchema.parse('2026-12-25T08:00:00Z') // ZodError!

// ✅ Đúng: dùng z.iso.datetime() (giữ string) hoặc z.coerce.date() (bài 20)
const createdAtSchema = z.iso.datetime()
createdAtSchema.parse('2026-12-25T08:00:00Z') // ✓
```

**Vì sao:** `z.date()` chỉ chấp nhận instance thật tạo từ `new Date(...)` trong JavaScript.

### Lỗi 2. Truyền URL thiếu `https://` vào `z.url()`

```ts
// ❌ Sai: z.url() dùng native URL() nên bắt buộc có protocol
z.url().parse('zod.dev') // ZodError!

// ✅ Đúng: có đầy đủ scheme http:// hoặc https://
z.url().parse('https://zod.dev') // ✓
```

**Vì sao:** Theo chuẩn WHATWG URL, `'zod.dev'` không được coi là một URL hoàn chỉnh.

### Lỗi 3. Dùng `z.number()` nhưng truyền chuỗi số `'100'`

```ts
// ❌ Sai: z.number() không tự động chuyển đổi chuỗi sang số
z.number().parse('100') // ZodError!

// ✅ Đúng: truyền số thật, hoặc dùng z.coerce.number() cho ô input HTML (bài 20)
z.number().parse(100) // ✓
```

**Vì sao:** Zod mặc định kiểm tra nghiêm ngặt đúng kiểu để không âm thầm bỏ qua bug từ backend.

### Lỗi 4. Dùng cú pháp chuỗi cũ `z.string().email()` thay vì `z.email()` ở dự án Zod v4 mới

```ts
// Deprecated ở Zod v4 (vẫn chạy tạm nhưng không khuyến nghị cho code mới):
const oldEmail = z.string().email()

// ✅ Chuẩn Zod v4: gọi trực tiếp hàm top-level
const email = z.email()
```

**Vì sao:** Hàm top-level `z.email()`, `z.url()`, `z.uuid()` giúp công cụ build loại bỏ code không dùng tới (tree-shaking) hiệu quả hơn.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Nhóm kiểu nguyên thuỷ cơ bản: **`z.string()`**, **`z.number()`**, **`z.boolean()`**, **`z.date()`**.
- Trong **Zod v4**, dùng hàm top-level **`z.email()`**, **`z.url()`**, **`z.uuid()`** (thay cho `.email()`/`.url()` cũ).
- Dùng tham số **`{ error: '...' }`** để tuỳ chỉnh thông báo lỗi ngắn gọn (chuẩn hợp nhất của Zod v4).
- `z.number()` và `z.boolean()` kiểm tra nghiêm ngặt, **không** tự ép kiểu từ chuỗi.
- JSON không có kiểu `Date`: với chuỗi ISO từ API, dùng **`z.iso.datetime()`** (hoặc `z.coerce.date()` ở bài 20).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.string()`, `z.number()`, `z.boolean()`, `z.date()`, `z.email()`, `z.url()`, `z.uuid()` và `z.iso.datetime()` ở mục 2–3.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách gọi `.parse()` và `.safeParse()` trên schema nguyên thuỷ ở mục 3.

Bài tiếp theo: **13. Schema Object và Array (`z.object()`, `z.array()`, nested schema)**.
