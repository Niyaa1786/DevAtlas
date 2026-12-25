---
title: "Biến đổi và ép kiểu dữ liệu trong Zod: .transform() và z.coerce"
navTitle: "Transforms and coercion"
level: core
course: axios-zod
part: "Part B: Zod"
order: 20
goals:
  - "Hiểu sự khác nhau giữa z.coerce (ép kiểu TRƯỚC khi kiểm tra) và .transform() (biến đổi SAU khi kiểm tra)."
  - "Biết dùng z.coerce.number(), z.coerce.date() cho query params, form input HTML và chuỗi ngày JSON."
  - "Biết dùng .transform() để chuẩn hoá chuỗi (lowercase email), đổi chuỗi ngày sang Date hoặc đổi hình dạng object."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Khi đọc tham số page từ URL query string (?page=2), vì sao z.coerce.number().int().positive() chạy được trong khi z.number() báo lỗi?"
    options: ["Vì URL query luôn là string nên z.coerce.number() gọi Number('2') trước khi kiểm tra", "Vì z.coerce.number() bỏ qua lỗi", "Vì z.number() chỉ nhận số âm", "Không có sự khác nhau nào"]
    answer: 0
    explanation: "Mọi tham số trên URL đều là chuỗi ('2'). z.coerce.number() ép kiểu sang số 2 rồi mới áp dụng .int().positive()."
  - question: "Khi nào hàm bên trong .transform((val) => ...) được Zod chạy?"
    options: ["Trước khi kiểm tra kiểu dữ liệu", "Sau khi dữ liệu đã vượt qua bước validate của schema phía trước", "Chỉ khi safeParse() thất bại", "Ngay lúc khai báo schema"]
    answer: 1
    explanation: ".transform() chạy SAU khi schema gốc đã hợp lệ, nên bên trong callback bạn yên tâm `val` đã đúng kiểu TS."
  - question: "Cẩn thận: z.coerce.boolean().parse('false') sẽ trả về gì?"
    options: ["false", "true (vì JavaScript Boolean('false') là true!)", "null", "Ném lỗi ZodError"]
    answer: 1
    explanation: "z.coerce.boolean() dùng hàm Boolean(input) gốc của JS, nên MỌI chuỗi khác rỗng (kể cả 'false' và '0') đều thành true!"
---

## 1. Mục tiêu bài học

- **Phân biệt** rõ `z.coerce` (ép kiểu đầu vào **trước** khi validate) với `.transform()` (biến đổi giá trị **sau** khi validate).
- **Biết** dùng `z.coerce.number()` và `z.coerce.date()` an toàn cho form HTML, query params và ngày giờ ISO.
- **Biết** tránh bẫy kinh điển của `z.coerce.boolean()` với chuỗi `'false'` và `z.coerce.number()` với chuỗi rỗng `''`.

## 2. Giải thích

### Vì sao cần `z.coerce` và `.transform()`?

Dữ liệu từ thế giới thật hiếm khi sạch sẵn như bạn mong đợi: URL query `?page=2` hay ô `<input>` HTML luôn trả về **chuỗi `'2'`** thay vì số `2`; JSON API trả ngày tạo dưới dạng chuỗi `'2026-12-25T08:00:00Z'` thay vì object `Date`; người dùng nhập email lẫn chữ hoa `'Leanne@EXAMPLE.COM'` cần đưa về chữ thường `'leanne@example.com'`.

Hãy tưởng tượng một **dây chuyền rửa và đóng gói trái cây**. **`z.coerce`** giống như **máy bóc vỏ ngay ở cửa vào** — dù bạn bỏ quả táo còn nguyên hay nằm trong túi giấy (`'42'`), nó ép về dạng số `42` trước rồi mới đưa qua cân kiểm tra (`.int().positive()`). Còn **`.transform()`** giống như **bước thái lát và đóng hộp ở cuối dây chuyền** — chỉ khi quả táo đã đạt chuẩn hợp lệ, bạn mới biến đổi nó thành dạng ứng dụng cần dùng (ví dụ đổi chuỗi email thành chữ thường, đổi chuỗi ISO sang `new Date()`).

### Bảng so sánh: `z.coerce` vs `.transform()`

| Tiêu chí | `z.coerce.<type>()` | `.transform((val) => ...)` |
| --- | --- | --- |
| Thời điểm chạy | **Trước** khi validate | **Sau** khi validate thành công |
| Cách hoạt động | Gọi `Number()`, `String()`, `Boolean()`, `new Date()` | Chạy logic tuỳ biến của bạn |
| Kiểu `z.input` (Zod v4) | `unknown` | Kiểu của schema phía trước |
| Ví dụ điển hình | Ép query `?page=2` → `2` | `.toLowerCase()`, `'a,b'` → `['a', 'b']` |

## 3. Cú pháp

### 3.1. Ép kiểu đầu vào với `z.coerce`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <NumberSchema> = z.coerce.number().int().positive()
const <DateSchema> = z.coerce.date()
const <StringSchema> = z.coerce.string()
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu input (Zod v4) |
| --- | --- | --- | --- |
| `z.coerce.number()` | Gọi `Number(input)` trước khi áp dụng `.int()`, `.min()`... | Khi nhận số dạng chuỗi | `unknown` |
| `z.coerce.date()` | Gọi `new Date(input)` trước khi kiểm tra ngày hợp lệ | Khi cần object `Date` | `unknown` |
| `z.coerce.string()` | Gọi `String(input)` | Hiếm dùng hơn | `unknown` |

**Đọc từ trái sang phải**

```
const pageSchema = z.coerce.number().int().positive()
│     │            │        │        │     └─ sau khi ép phải > 0
│     │            │        │        └─ phải là số nguyên (chặn 2.5)
│     │            │        └─ gọi Number(input) trước khi kiểm tra
│     │            └─ nhóm schema ép kiểu của Zod
│     └─ nhận '2' hoặc 2, luôn trả về number 2
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const PageSchema = z.coerce.number().int().positive()
console.log(PageSchema.parse('3')) // 3 (kiểu number)
console.log(PageSchema.parse(5))   // 5 (kiểu number)
```

**Lớp 3b. Ví dụ thực tế** (parse query phân trang và ngày tạo từ API)

```ts
import * as z from 'zod'

const QuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  createdAfter: z.coerce.date().optional(),
})

const parsed = QuerySchema.parse({ page: '2', limit: '20', createdAfter: '2026-01-01' })
// { page: 2, limit: 20, createdAfter: Date(...) }
```

### 3.2. Biến đổi sau validate với `.transform()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <TransformedSchema> = <BaseSchema>.transform((<val>) => {
  return <newValue>
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<BaseSchema>` | Schema kiểm tra dữ liệu gốc trước khi biến đổi | Có | `ZodType` |
| `.transform((<val>) => ...)` | Nhận giá trị đã hợp lệ và trả về giá trị/kiểu mới | Có | hàm |

**Lớp 3a. Ví dụ tối thiểu** (chuẩn hoá email về chữ thường)

```ts
import * as z from 'zod'

const NormalizedEmailSchema = z.email().transform((email) => email.trim().toLowerCase())
console.log(NormalizedEmailSchema.parse('Leanne@EXAMPLE.COM')) // 'leanne@example.com'
```

**Lớp 3b. Ví dụ thực tế** (tách chuỗi tags `'vue, axios, zod'` thành mảng sạch)

```ts
import * as z from 'zod'

const CsvTagsSchema = z.string().transform((raw) =>
  raw
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0),
)

console.log(CsvTagsSchema.parse('vue, axios, , zod')) // ['vue', 'axios', 'zod']
```

### 3.3. Cách an toàn để parse boolean từ chuỗi query (`'true'` / `'false'`)

Thay vì dùng `z.coerce.boolean()` (rất dễ dính bẫy với `'false'`), hãy dùng `z.enum` + `.transform()`:

```ts
import * as z from 'zod'

const QueryBoolSchema = z
  .enum(['true', 'false'])
  .transform((val) => val === 'true')

console.log(QueryBoolSchema.parse('true'))  // true
console.log(QueryBoolSchema.parse('false')) // false
```

### 3.4. Chuyển chuỗi rỗng `''` thành `undefined` trước khi validate

Trong form HTML, ô không bắt buộc khi bị xoá trống thường gửi `''` thay vì `undefined`. Bạn có thể xử lý gọn bằng `z.union([z.literal(''), z.email()])` hoặc xem thêm **`z.preprocess()`** / **`.pipe()`** ở **Part D (`33-adv-zod-preprocess-pipe`)**.

```ts
import * as z from 'zod'

// Cho phép ô website để trống ('') hoặc là URL hợp lệ
const OptionalUrlSchema = z
  .union([z.literal(''), z.url({ error: 'URL không hợp lệ.' })])
  .transform((val) => (val === '' ? undefined : val))

console.log(OptionalUrlSchema.parse(''))                // undefined
console.log(OptionalUrlSchema.parse('https://zod.dev')) // 'https://zod.dev'
```

Cách này giữ cho dữ liệu gửi lên backend cực sạch: ô nào bỏ trống sẽ là `undefined` thay vì chuỗi rỗng `''`.

### 3.5. Ghi nhớ hành vi `z.coerce` ở Zod v4

Ở Zod v4, mọi schema tạo từ `z.coerce.*` đều có `z.input<typeof Schema>` là `unknown` (thay vì kiểu nguyên thuỷ như v3). Điều này phản ánh trung thực hơn rằng dữ liệu đầu vào trước khi ép kiểu có thể đến từ bất kỳ nguồn nào chưa tin cậy.

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `z.coerce.boolean()` cho chuỗi `'false'` hoặc `'0'`

```ts
// ❌ Sai nghiêm trọng: Boolean('false') === true!
z.coerce.boolean().parse('false') // trả về true!
z.coerce.boolean().parse('0')     // trả về true!

// ✅ Đúng: dùng z.enum(['true', 'false']).transform((v) => v === 'true')
QueryBoolSchema.parse('false') // trả về false
```

**Vì sao:** Trong JavaScript, **mọi** chuỗi khác rỗng đều là truthy khi truyền vào `Boolean(...)`.

### Lỗi 2. Tưởng `z.coerce.number()` biến chuỗi rỗng `''` thành lỗi (nó thành `0`!)

```ts
// ❌ Bất ngờ: Number('') === 0 nên chuỗi rỗng qua được .nonnegative()!
z.coerce.number().nonnegative().parse('') // trả về 0!

// ✅ Đúng: kiểm tra > 0 nếu không cho phép 0, hoặc lọc chuỗi rỗng trước khi parse
z.coerce.number().positive().safeParse('') // success: false
```

**Vì sao:** Quy tắc ép kiểu mặc định của JavaScript biến `''` và `null` thành `0`.

### Lỗi 3. Cố gắn `.min()` SAU `.transform()`

```ts
// ❌ Sai: sau .transform(), kết quả đã thành ZodPipe/ZodTransform không còn .min() của string
const Bad = z.string().transform((s) => s.trim()).min(3)

// ✅ Đúng: đặt ràng buộc TRƯỚC .transform() (hoặc dùng z.string().trim().min(3))
const Good = z.string().trim().min(3)
```

**Vì sao:** Giống `.optional()`, `.transform()` đổi kiểu schema sang dạng khác không còn method của `ZodString`.

### Lỗi 4. Dùng `z.coerce.date()` mà không kiểm tra chuỗi rác

```ts
// Với chuỗi rác 'not-a-date', new Date('not-a-date') là Invalid Date
const result = z.coerce.date().safeParse('not-a-date')
console.log(result.success) // false (Zod đã tự chặn Invalid Date!)
```

**Vì sao:** Đây là một điểm cộng lớn của Zod — `z.coerce.date()` tự loại bỏ `Invalid Date`, bạn chỉ cần nhớ kiểm tra `.safeParse()` hoặc bọc `try/catch`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`z.coerce`** ép kiểu **trước** khi validate (rất tiện cho query params `?page=2`, ô số và ngày giờ).
- **`.transform()`** biến đổi dữ liệu **sau** khi validate thành công (chuẩn hoá email, tách mảng, đổi `string` → `Date`).
- **Cẩn thận 2 bẫy JS**: `z.coerce.boolean().parse('false')` trả **`true`**, và `z.coerce.number().parse('')` trả **`0`**.
- Luôn đặt các ràng buộc `.min()` / `.max()` **trước** `.transform()`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.coerce`, `.transform()` và lưu ý `z.input` là `unknown` ở Zod v4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu luồng parse và transform kết hợp `z.infer`.

Bài tiếp theo: **21. Quy tắc kiểm tra tuỳ chỉnh với `.refine()` và `.superRefine()`**.
