---
title: "Enum, Literal và Union: z.enum(), z.literal(), z.union()"
navTitle: "Enums, literals, unions"
level: core
course: axios-zod
part: "Part B: Zod"
order: 15
goals:
  - "Biết giới hạn giá trị cố định bằng z.enum() (ví dụ role: 'admin' | 'member') và z.literal()."
  - "Biết biểu diễn dữ liệu có thể mang nhiều kiểu khác nhau bằng z.union()."
  - "Biết kết hợp z.enum() với TypeScript thay cho TypeScript enum truyền thống."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Khi trường status của đơn hàng chỉ được phép nhận 1 trong 3 chuỗi 'pending', 'done', 'cancelled', schema nào phù hợp nhất?"
    options: ["z.string()", "z.enum(['pending', 'done', 'cancelled'])", "z.array(z.string())", "z.boolean()"]
    answer: 1
    explanation: "z.enum() vừa kiểm tra giá trị runtime nằm đúng trong danh sách, vừa suy luận union type 'pending' | 'done' | 'cancelled'."
  - question: "Kiểu dữ liệu TypeScript suy ra từ z.union([z.string(), z.number()]) là gì?"
    options: ["string & number", "string | number", "any", "[string, number]"]
    answer: 1
    explanation: "z.union([A, B]) biểu diễn mối quan hệ HOẶC (A | B)."
  - question: "Nếu bạn dùng z.literal('admin'), dữ liệu nào dưới đây sẽ hợp lệ?"
    options: ["'ADMIN'", "'admin'", "'user'", "true"]
    answer: 1
    explanation: "z.literal() so khớp chính xác tuyệt đối giá trị (phân biệt chữ hoa/thường)."
---

## 1. Mục tiêu bài học

- **Biết** khoá cứng danh sách giá trị hợp lệ bằng `z.enum()` và một giá trị duy nhất bằng `z.literal()`.
- **Biết** chấp nhận nhiều kiểu dữ liệu hợp lệ (quan hệ *HOẶC*) bằng `z.union()`.
- **Biết** lấy mảng giá trị gốc (`.options`) từ `z.enum()` để tái sử dụng cho thẻ `<select>` trên UI Vue.

## 2. Giải thích

### Vì sao `z.string()` không đủ cho `role` hay `status`?

Giả sử trong ứng dụng, `user.role` chỉ có thể là `'admin'`, `'editor'`, hoặc `'member'`. Nếu bạn khai báo `role: z.string()`, thì giá trị sai chính tả `'admn'` hay chuỗi rỗng `''` vẫn lọt qua bình thường. **Enum**, **Literal**, và **Union** giúp bạn khoá chặt tập giá trị cho phép ở cả lúc viết code lẫn lúc chạy thật.

Hãy tưởng tượng một **menu nước uống ở quán cà phê**. `z.string()` giống như tờ giấy trắng *"khách ghi gì cũng được"*. **`z.enum(['coffee', 'tea', 'juice'])`** giống như **menu cố định chỉ cho chọn 1 trong 3 món có sẵn** — ghi món ngoài menu là thu ngân từ chối ngay. **`z.literal('admin')`** là **phiếu đặc quyền chỉ đúng 1 giá trị duy nhất**. Còn **`z.union([z.string(), z.number()])`** giống như quầy thanh toán chấp nhận **tiền mặt HOẶC chuyển khoản**.

### Bảng so sánh nhanh

| Schema | Ý nghĩa | Kiểu TS suy ra | Ví dụ dùng thực tế |
| --- | --- | --- | --- |
| `z.enum(['a', 'b'])` | 1 trong danh sách chuỗi cố định | `'a' \| 'b'` | `role`, `status`, `theme` |
| `z.literal(val)` | Đúng **1 giá trị** duy nhất | `'v1'` / `true` / `200` | `apiVersion`, cờ phân loại |
| `z.union([A, B])` | Khớp schema `A` **HOẶC** schema `B` | `A \| B` | `id` có thể là `string \| number` |

> Ghi chú: Khi union gồm nhiều object có chung một trường phân biệt (như `status: 'ok'` vs `status: 'error'`), bạn có thể dùng **`z.discriminatedUnion()`** để chạy nhanh hơn và báo lỗi rõ hơn — sẽ học kỹ ở bài Nâng cao (`36-adv-zod-discriminated-union`).

## 3. Cú pháp

### 3.1. Giới hạn tập giá trị bằng `z.enum()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <EnumSchema> = z.enum(['<valA>', '<valB>', '<valC>'])
type <EnumType> = z.infer<typeof <EnumSchema>>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.enum([...])` | Khai báo tập chuỗi hợp lệ (phải có ít nhất 1 phần tử) | Có | `ZodEnum` |
| `<EnumType>` | Union type tự suy luận (ví dụ `'todo' \| 'doing' \| 'done'`) | Nên có | string literal union |
| `.options` | Mảng readonly chứa lại các giá trị để đổ ra dropdown `<select>` | Tuỳ nhu cầu | readonly `string[]` |

**Đọc từ trái sang phải**

```
const TodoStatusSchema = z.enum(['pending', 'in_progress', 'done'])
│     │                  │      └─ danh sách các trạng thái hợp lệ (không rỗng)
│     │                  └─ tạo enum schema (kiểm tra runtime + suy luận union TS)
│     └─ tên schema dùng lại trong TodoSchema và form
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const RoleSchema = z.enum(['admin', 'member', 'guest'])
type Role = z.infer<typeof RoleSchema> // 'admin' | 'member' | 'guest'

const role: Role = RoleSchema.parse('member') // ✓
```

**Lớp 3b. Ví dụ thực tế** (dùng chung `RoleSchema.options` cho `<select>` và `UserSchema`)

```ts
import * as z from 'zod'

export const RoleSchema = z.enum(['admin', 'editor', 'member'], {
  error: 'Vai trò không hợp lệ.',
})

export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  role: RoleSchema,
})

// Đổ trực tiếp ra dropdown ở Vue: v-for="r in roleOptions"
export const roleOptions = RoleSchema.options // ['admin', 'editor', 'member']
```

### 3.2. Kết hợp nhiều kiểu bằng `z.union()` và `z.literal()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <UnionSchema> = z.union([<SchemaA>, <SchemaB>])
const <LiteralSchema> = z.literal(<exactValue>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.union([A, B])` | Thử lần lượt từng schema; khớp 1 cái là hợp lệ | Có | `ZodUnion` |
| `z.literal(<exactValue>)` | So khớp chính xác bằng `===` (hỗ trợ `string`, `number`, `boolean`) | Có | `ZodLiteral` |

**Lớp 3. Ví dụ cụ thể** (ID có thể là `number` hoặc `string`, và phản hồi API phân nhánh đơn giản)

```ts
import * as z from 'zod'

const EntityIdSchema = z.union([z.number(), z.string()])
type EntityId = z.infer<typeof EntityIdSchema> // number | string

EntityIdSchema.parse(42)       // ✓
EntityIdSchema.parse('usr_42') // ✓

const ApiStatusSchema = z.union([
  z.object({ ok: z.literal(true), count: z.number() }),
  z.object({ ok: z.literal(false), message: z.string() }),
])
```

### 3.3. Biết thêm: Tái sử dụng mảng `as const` có sẵn

Nếu dự án của bạn đã có sẵn một mảng hằng số khai báo `as const`, bạn có thể truyền thẳng vào `z.enum(...)` mà không phải gõ lại:

```ts
import * as z from 'zod'

const PRIORITIES = ['low', 'medium', 'high'] as const
const PrioritySchema = z.enum(PRIORITIES)
type Priority = z.infer<typeof PrioritySchema> // 'low' | 'medium' | 'high'
```

### 3.4. Ví dụ thực tế: Narrowing kiểu sau khi parse `z.union()`

Sau khi `safeParse()` thành công với một `z.union()`, bạn dùng `if` / `typeof` để TypeScript thu hẹp kiểu chính xác trong từng nhánh:

```ts
import * as z from 'zod'

const ApiResultSchema = z.union([
  z.object({ ok: z.literal(true), items: z.array(z.string()) }),
  z.object({ ok: z.literal(false), errorMessage: z.string() }),
])

function printResult(raw: unknown) {
  const parsed = ApiResultSchema.safeParse(raw)
  if (!parsed.success) return console.error(parsed.error.issues)

  if (parsed.data.ok) {
    // TS hiểu chắc chắn có `items: string[]`
    console.log('Loaded:', parsed.data.items.length)
  } else {
    // TS hiểu chắc chắn có `errorMessage: string`
    console.error('API Error:', parsed.data.errorMessage)
  }
}
```

Đây chính là sức mạnh khi kết hợp `z.literal()` với `z.union()`: dữ liệu vừa được kiểm tra lúc chạy, vừa cho trải nghiệm tự gợi ý chính xác tuyệt đối lúc viết code.

> Mẹo chọn nhanh: có danh sách giá trị chuỗi cố định → **`z.enum()`**; chỉ đúng 1 giá trị phân loại → **`z.literal()`**; kết hợp nhiều schema khác hẳn nhau → **`z.union()`**; nhiều object cùng có 1 trường phân nhánh (ví dụ `type`) → **`z.discriminatedUnion()`** (bài 36).

## 4. Lỗi thường gặp

### Lỗi 1. Truyền mảng thường không có `as const` vào `z.enum()`

```ts
// ❌ Sai: TypeScript hiểu `roles` là string[] (không biết giá trị cố định) → lỗi kiểu
const roles = ['admin', 'member']
const RoleSchema = z.enum(roles)

// ✅ Đúng: thêm `as const` hoặc truyền thẳng mảng literal vào z.enum()
const rolesConst = ['admin', 'member'] as const
const RoleSchema2 = z.enum(rolesConst)
```

**Vì sao:** `z.enum()` cần tuple literal ở compile-time để suy luận chính xác union `'admin' | 'member'`.

### Lỗi 2. Truyền giá trị sai chữ hoa/chữ thường vào `z.enum()`

```ts
// ❌ Sai: enum phân biệt hoa/thường
const RoleSchema = z.enum(['admin', 'member'])
RoleSchema.safeParse('Admin') // success: false!

// ✅ Đúng: truyền đúng chính tả và chữ thường
RoleSchema.safeParse('admin') // success: true!
```

**Vì sao:** Zod kiểm tra so khớp chính xác chuỗi, không tự đổi hoa/thường trừ khi bạn dùng `.transform()` trước (bài 20).

### Lỗi 3. Dùng `z.union()` nhưng đặt thứ tự lỏng lẻo hoặc nhầm với giao kiểu

```ts
// Lưu ý: z.union([A, B]) thử lần lượt từ trái sang phải và dừng ở schema khớp đầu tiên.
// Nếu A là z.string() và B là z.email(), mọi chuỗi đều khớp A trước.
const IdSchema = z.union([z.number(), z.string()])
// Đúng: số 1 khớp z.number(), chuỗi '1' khớp z.string()
```

**Vì sao:** Khi các nhánh có phạm vi chồng lấp, hãy đặt nhánh **cụ thể hơn** lên trước.

### Lỗi 4. Dùng `z.enum()` cho các giá trị không phải chuỗi (ví dụ số `[1, 2, 3]`)

```ts
// ❌ Nhầm: với số, hãy dùng z.union([z.literal(1), z.literal(2)])
// (hoặc đối chiếu enum số ở tài liệu Zod v4)
const PriorityCodeSchema = z.union([z.literal(1), z.literal(2), z.literal(3)])
PriorityCodeSchema.parse(2) // ✓
```

**Vì sao:** Kết hợp `z.union` + `z.literal` rất rõ ràng, tương thích mọi phiên bản và đọc dễ hiểu nhất với người mới.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`z.enum(['a', 'b'])`** khoá chặt danh sách chuỗi hợp lệ và tự sinh union type `'a' | 'b'`.
- Truy cập **`.options`** của `z.enum()` để đổ danh sách ra thẻ `<select>` mà không lặp lại code.
- **`z.literal(value)`** yêu cầu dữ liệu khớp chính xác một giá trị duy nhất.
- **`z.union([A, B])`** biểu diễn dữ liệu khớp `A` **HOẶC** `B` (`A | B`).
- Nếu truyền biến mảng từ ngoài vào `z.enum()`, luôn gắn **`as const`**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.enum()`, `z.literal()`, `z.union()` và gợi ý `z.discriminatedUnion()` ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách suy luận union type bằng `z.infer`.

Bài tiếp theo: **16. Ràng buộc dữ liệu trong Zod (`min`, `max`, `int`, `positive`, `regex`)**.
