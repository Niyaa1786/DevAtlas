---
title: "Discriminated Unions trong Zod v4: z.discriminatedUnion() nhanh và rõ lỗi"
navTitle: "Discriminated unions"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 36
goals:
  - "Hiểu sự khác nhau giữa z.union() thường và z.discriminatedUnion()."
  - "Biết chọn discriminator key (ví dụ type hoặc status) với giá trị z.literal() duy nhất cho từng nhánh."
  - "Biết narrowing kiểu TypeScript sạch đẹp trong câu lệnh switch/if sau khi parse."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Ưu điểm chính của z.discriminatedUnion('status', [...]) so với z.union([...]) khi kiểm tra nhiều object schema là gì?"
    options: ["Tự động gọi API", "Tra cứu thẳng đúng nhánh dựa vào trường phân biệt 'status' nên chạy nhanh hơn và báo lỗi rõ ràng hơn", "Không cần dùng z.literal()", "Chỉ hỗ trợ 2 nhánh"]
    answer: 1
    explanation: "Thay vì thử lần lượt mọi nhánh rồi báo gộp nhiều lỗi khó hiểu, discriminated union nhảy thẳng tới đúng nhánh dựa trên giá trị discriminator."
  - question: "Mỗi object schema bên trong z.discriminatedUnion('type', [...]) bắt buộc phải có gì?"
    options: ["Trường `id: z.number()`", "Trường `type` có kiểu z.literal(...) với giá trị khác biệt nhau", "Phương thức `.optional()`", "Một getter đệ quy"]
    answer: 1
    explanation: "Giá trị literal của trường discriminator giúp Zod phân biệt duy nhất từng nhánh ngay lập tức."
  - question: "Sau khi parse một discriminated union có trường `type: 'email' | 'sms'`, cấu trúc nào giúp TypeScript tự thu hẹp kiểu từng nhánh gọn nhất?"
    options: ["Vòng lặp for", "switch (result.type) hoặc if (result.type === 'email')", "JSON.parse()", "typeof result"]
    answer: 1
    explanation: "TypeScript nhận diện chính xác literal field `type` để narrow các thuộc tính riêng của từng nhánh trong switch/if."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** vì sao **`z.discriminatedUnion()`** vượt trội hơn `z.union()` khi dữ liệu là danh sách các object có chung một trường phân loại.
- **Biết** thiết kế các nhánh schema với **`z.literal()`** duy nhất (ví dụ API response `success`/`error`, thông báo `email`/`sms`, khối nội dung `text`/`code`/`quiz`).
- **Biết** dùng `switch (event.type)` để TypeScript thu hẹp kiểu an toàn tuyệt đối (*exhaustiveness*).

## 2. Giải thích

### Discriminated Union là gì?

Ở bài 15, bạn đã học `z.union([A, B])` để diễn tả *"khớp A hoặc B"*. Nhưng hãy tưởng tượng bạn có 4 loại object thông báo: `email`, `sms`, `push`, `in_app`. Nếu dùng `z.union()` thường và một object loại `'email'` bị gõ sai trường `to`, Zod sẽ thử lần lượt cả 4 nhánh, thất bại cả 4, rồi ném ra một danh sách lỗi dài khó đọc (*"không khớp email, không khớp sms, không khớp push, không khớp in_app"*).

**`z.discriminatedUnion('type', [...])`** giải quyết gọn gàng bằng một **trường phân loại chung** (*discriminator*), ví dụ `'type'` hoặc `'status'`. Hãy tưởng tượng một **quầy tiếp nhận bưu phẩm phân theo màu tem**: thấy tem **xanh** (`type: 'email'`), nhân viên đưa thẳng vào ô kiểm tra `EmailSchema`; sai ở trường nào là báo đúng trường đó ngay! Không mất công thử nhầm qua 3 ô còn lại.

### Bảng so sánh: `z.union()` vs `z.discriminatedUnion()`

| Tiêu chí | `z.union([A, B, C])` | `z.discriminatedUnion('type', [A, B, C])` |
| --- | --- | --- |
| Cách chọn nhánh | Thử **tuần tự** từ trái sang phải | Tra cứu **trực tiếp** theo giá trị `type` |
| Tốc độ khi nhiều nhánh | Chậm hơn | **Rất nhanh** (O(1) lookup) |
| Thông báo lỗi | Gom lỗi của mọi nhánh đã thử | **Rõ ràng**, chỉ báo lỗi đúng nhánh đã khớp |
| Áp dụng cho | Mọi kiểu (kể cả `string \| number`) | Chỉ các `z.object()` có chung field `z.literal()` |

## 3. Cú pháp

### 3.1. Khai báo `z.discriminatedUnion()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <BranchA> = z.object({
  <discriminatorKey>: z.literal('<valueA>'),
  <fieldA>: z.string(),
})

const <BranchB> = z.object({
  <discriminatorKey>: z.literal('<valueB>'),
  <fieldB>: z.number(),
})

const <UnionSchema> = z.discriminatedUnion('<discriminatorKey>', [<BranchA>, <BranchB>])
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `'<discriminatorKey>'` | Tên trường chung dùng để phân nhánh (thường `'type'`, `'kind'`, `'status'`) | Có | `string` |
| `z.literal('<valueA>')` | Giá trị hằng duy nhất cho mỗi nhánh | Có | `ZodLiteral` |
| `[<BranchA>, <BranchB>]` | Mảng các `ZodObject` có chung trường phân loại | Có | tuple `ZodObject` |

**Đọc từ trái sang phải**

```
const ApiStateSchema = z.discriminatedUnion('status', [LoadingSchema, SuccessSchema, ErrorSchema])
│     │                │                    │         └─ các object schema có `status: z.literal(...)`
│     │                │                    └─ tên trường phân nhánh dùng để tra cứu trực tiếp
│     │                └─ hàm tạo discriminated union của Zod
│     └─ mỗi nhánh chỉ có đúng các thuộc tính hợp lệ cho trạng thái đó
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (phản hồi API phân biệt `status: 'ok'` vs `status: 'error'`)

```ts
import * as z from 'zod'

const ApiResultSchema = z.discriminatedUnion('status', [
  z.object({ status: z.literal('ok'), data: z.array(z.string()) }),
  z.object({ status: z.literal('error'), message: z.string(), code: z.number() }),
])

type ApiResult = z.infer<typeof ApiResultSchema>

const parsed: ApiResult = ApiResultSchema.parse({ status: 'ok', data: ['a', 'b'] })
if (parsed.status === 'ok') console.log(parsed.data.length) // TS biết chắc có `data`
```

**Lớp 3b. Ví dụ thực tế** (xử lý thông báo đa kênh kèm `switch` narrowing)

```ts
import * as z from 'zod'

const EmailNotifySchema = z.object({ type: z.literal('email'), to: z.email(), subject: z.string() })
const SmsNotifySchema = z.object({ type: z.literal('sms'), phone: z.string().min(9), body: z.string() })
const PushNotifySchema = z.object({ type: z.literal('push'), deviceToken: z.string(), title: z.string() })

export const NotificationSchema = z.discriminatedUnion('type', [
  EmailNotifySchema,
  SmsNotifySchema,
  PushNotifySchema,
])
export type Notification = z.infer<typeof NotificationSchema>

function describe(n: Notification): string {
  switch (n.type) {
    case 'email': return `Email → ${n.to}`
    case 'sms': return `SMS → ${n.phone}`
    case 'push': return `Push → ${n.title}`
  }
}
```

### 3.2. Gợi ý mở rộng: Kiểm tra đủ mọi nhánh bằng `never`

Nếu sau này có thêm nhánh `'slack'` vào `NotificationSchema` nhưng quên cập nhật `switch`, một nhánh `default` gán `const _exhaustive: never = n` sẽ khiến TypeScript báo đỏ ngay lập tức!

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled notification type: ${JSON.stringify(value)}`)
}
```

### 3.3. Khi nào vẫn dùng `z.union()` thường?

Nếu các nhánh là kiểu nguyên thuỷ (ví dụ `z.union([z.string(), z.number()])` cho `EntityId`), bạn không có object hay trường discriminator — lúc đó dùng `z.union()` thường là đúng nhất.

### 3.4. Ví dụ thực tế: Kiểm tra mảng sự kiện hỗn hợp từ API

```ts
import * as z from 'zod'
import { NotificationSchema } from '@/schemas/notification'

const NotificationsListSchema = z.array(NotificationSchema)

const parsed = NotificationsListSchema.safeParse([
  { type: 'email', to: 'leanne@example.com', subject: 'Welcome' },
  { type: 'sms', phone: '0901234567', body: 'OTP: 123456' },
])
if (parsed.success) console.log('Valid count:', parsed.data.length)
```

Nhờ `z.discriminatedUnion()`, chỉ cần 1 dòng sai (như email thiếu `@`), Zod báo thẳng lỗi tại `[0, 'to']` thay vì liệt kê hàng loạt lỗi của cả nhánh SMS và Push.

## 4. Lỗi thường gặp

### Lỗi 1. Hai nhánh cùng dùng chung giá trị `z.literal()` cho discriminator

```ts
// ❌ Sai: cả hai nhánh đều có type: z.literal('alert') → Zod báo lỗi trùng discriminator!
z.discriminatedUnion('type', [
  z.object({ type: z.literal('alert'), level: z.string() }),
  z.object({ type: z.literal('alert'), text: z.string() }),
])
```

**Vì sao:** Giá trị của trường discriminator phải **duy nhất** để Zod xác định được chính xác 1 nhánh.

### Lỗi 2. Thiếu trường discriminator ở một trong các nhánh

```ts
// ❌ Sai: nhánh thứ 2 quên khai báo `type`
z.discriminatedUnion('type', [
  z.object({ type: z.literal('user'), name: z.string() }),
  z.object({ title: z.string() }),
])
```

**Vì sao:** Mọi nhánh truyền vào `z.discriminatedUnion('type', ...)` đều bắt buộc phải chứa trường `type`.

### Lỗi 3. Dùng `z.string()` thay vì `z.literal()` cho trường phân nhánh

```ts
// ❌ Sai: z.string() không xác định được giá trị cố định để tra cứu nhánh
z.object({ type: z.string(), title: z.string() })

// ✅ Đúng: dùng z.literal('post')
z.object({ type: z.literal('post'), title: z.string() })
```

**Vì sao:** Discriminated union hoạt động nhờ ánh xạ chính xác từ giá trị hằng (`'post'`, `'user'`) sang đúng schema.

### Lỗi 4. Đặt sai tên chuỗi discriminator ở tham số đầu tiên

```ts
// ❌ Sai: tham số đầu là 'kind' nhưng bên trong object lại khai báo trường 'type'
z.discriminatedUnion('kind', [
  z.object({ type: z.literal('email'), to: z.email() }),
])

// ✅ Đúng: khớp chính xác tên trường
z.discriminatedUnion('type', [
  z.object({ type: z.literal('email'), to: z.email() }),
])
```

**Vì sao:** Chuỗi ở tham số 1 phải trùng khớp tên property phân nhánh trong mọi object.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`z.discriminatedUnion('type', [...])`** nhanh hơn và báo lỗi rõ hơn hẳn `z.union()` cho danh sách object.
- Mọi nhánh đều phải là `z.object()` có chung discriminator key dùng **`z.literal()`** duy nhất.
- Sau khi parse, dùng **`switch (item.type)`** để TypeScript tự thu hẹp kiểu từng nhánh (có thể kèm `assertNever` để không bỏ sót nhánh mới).
- Vẫn dùng **`z.union()`** thường cho các kiểu nguyên thuỷ (ví dụ `string | number`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.discriminatedUnion()` và `z.literal()` ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `z.infer` và narrowing kết quả `.parse()`.

Bài tiếp theo (tuỳ chọn): **37. Tuỳ chỉnh thông báo lỗi toàn cục trong Zod v4 (`z.config({ customError })`)**.
