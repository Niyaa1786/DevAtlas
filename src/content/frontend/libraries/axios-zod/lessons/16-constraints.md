---
title: "Ràng buộc dữ liệu trong Zod: min, max, int, positive, regex, trim"
navTitle: "Constraints"
level: core
course: axios-zod
part: "Part B: Zod"
order: 16
goals:
  - "Biết gắn các ràng buộc chuỗi thường dùng (.min, .max, .trim, .regex) kèm thông báo lỗi tiếng Việt."
  - "Biết gắn các ràng buộc số thường dùng (.min, .max, .int, .positive) cho tuổi, giá tiền, phân trang."
  - "Hiểu thứ tự gọi .trim() trước .min() để không lọt chuỗi toàn dấu cách."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Nếu người dùng nhập '   ' (3 dấu cách) vào ô tên có schema z.string().min(3), kết quả .safeParse() sẽ ra sao?"
    options: ["Thất bại vì tên rỗng", "Thành công vì '   ' có đủ 3 ký tự! Cần thêm .trim() trước .min(3)", "Tự động cắt khoảng trắng rồi báo lỗi", "Ném lỗi cú pháp"]
    answer: 1
    explanation: ".min(3) chỉ đếm độ dài chuỗi. Luôn đặt .trim() TRƯỚC .min() (z.string().trim().min(3)) để cắt khoảng trắng đầu/cuối trước khi kiểm tra độ dài."
  - question: "Ràng buộc nào đảm bảo số page trong query params là số nguyên dương (1, 2, 3...)?"
    options: ["z.number().min(0)", "z.number().int().positive()", "z.number().max(100)", "z.number().safe()"]
    answer: 1
    explanation: ".int() chặn số thập phân (1.5) và .positive() yêu cầu lớn hơn 0 (chặn 0 và số âm)."
  - question: "Trong Zod v4, cách viết thông báo lỗi tuỳ chỉnh gọn nhất cho .min(6, ...) là gì?"
    options: ["z.string().min(6, { error: 'Tối thiểu 6 ký tự' })", "z.string().min(6, { text: 'Tối thiểu 6 ký tự' })", "z.string().min(6, { label: 'Tối thiểu 6 ký tự' })", "z.string().min(6, { reason: 'Tối thiểu 6 ký tự' })"]
    answer: 0
    explanation: "Zod v4 hợp nhất tham số báo lỗi thành thuộc tính { error: '...' } (hoặc truyền chuỗi trực tiếp làm tham số thứ 2)."
---

## 1. Mục tiêu bài học

- **Biết** kiểm tra độ dài và định dạng chuỗi bằng `.trim()`, `.min()`, `.max()`, `.regex()`.
- **Biết** kiểm tra giới hạn số bằng `.min()`, `.max()`, `.int()`, `.positive()`, `.nonnegative()`.
- **Biết** viết thông báo lỗi tiếng Việt rõ ràng bằng `{ error: '...' }` và đặt đúng thứ tự chuỗi method.

## 2. Giải thích

### Vì sao chỉ kiểm tra đúng kiểu `string` / `number` là chưa đủ?

Ở bài 12, `z.string()` chấp nhận cả chuỗi rỗng `""`, và `z.number()` chấp nhận cả tuổi `-50` hoặc số lượng `3.7`! Trong thực tế, hầu như mọi form đăng ký và tham số API đều có **ràng buộc (constraints)**: tên phải có ít nhất 2 ký tự sau khi cắt khoảng trắng, mật khẩu tối thiểu 8 ký tự, số trang phải là số nguyên lớn hơn 0, mã bưu điện chỉ gồm chữ số.

Hãy tưởng tượng một **nhân viên soát vé ở rạp chiếu phim**. Kiểm tra kiểu (`z.string()`, `z.number()`) giống như kiểm tra *"khách có cầm đúng tấm vé giấy không"*. Gắn ràng buộc (`.min()`, `.max()`, `.int()`, `.positive()`) giống như kiểm tra chi tiết **ghi trên vé**: đúng ngày hôm nay chưa, có đúng độ tuổi quy định (18+) không, mã ghế có đúng định dạng không? Thiếu bước soát chi tiết này, dữ liệu sai nghiệp vụ vẫn lọt thẳng xuống backend.

### Bảng tóm tắt các ràng buộc dùng hằng ngày

| Kiểu | Phương thức | Ý nghĩa | Ví dụ |
| --- | --- | --- | --- |
| `string` | `.trim()` | Cắt khoảng trắng đầu/cuối chuỗi | `'  abc  '` → `'abc'` |
| `string` | `.min(n)` / `.max(n)` | Giới hạn số ký tự tối thiểu / tối đa | `z.string().trim().min(2).max(50)` |
| `string` | `.regex(/.../)` | Khớp biểu thức chính quy | `z.string().regex(/^\d{10}$/)` |
| `number` | `.min(n)` / `.max(n)` | Giới hạn giá trị nhỏ nhất / lớn nhất | `z.number().min(1).max(100)` |
| `number` | `.int()` | Bắt buộc là số nguyên | `1`, `10` *(chặn `1.5`)* |
| `number` | `.positive()` | Lớn hơn `0` (`> 0`) | `1`, `42` *(chặn `0`, `-1`)* |
| `number` | `.nonnegative()` | Lớn hơn hoặc bằng `0` (`>= 0`) | `0`, `100` *(chặn `-5`)* |

> Ghi chú: Các method format chuỗi như email/url/uuid ở **Zod v4** đã chuyển lên top-level (`z.email()`, `z.url()`, `z.uuid()` — xem bài 12). Trong bài này ta tập trung vào các **ràng buộc độ dài, miền giá trị và regex**.

## 3. Cú pháp

### 3.1. Ràng buộc chuỗi (`trim`, `min`, `max`, `regex`)

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <SchemaName> = z.string()
  .trim()
  .min(<minLen>, { error: '<minErrorMsg>' })
  .max(<maxLen>, { error: '<maxErrorMsg>' })
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `.trim()` | Cắt khoảng trắng hai đầu trước khi kiểm tra tiếp | Rất nên có | transform chuỗi |
| `.min(<minLen>, { error })` | Độ dài tối thiểu (kèm thông báo lỗi tuỳ chỉnh) | Tuỳ nghiệp vụ | `number` |
| `.max(<maxLen>, { error })` | Độ dài tối đa | Tuỳ nghiệp vụ | `number` |
| `.regex(/.../, { error })` | Kiểm tra theo mẫu regex (số điện thoại, mã SKU...) | Tuỳ nghiệp vụ | `RegExp` |

**Đọc từ trái sang phải**

```
const nameSchema = z.string().trim().min(2, { error: 'Tối thiểu 2 ký tự' }).max(60)
│     │            │          │      │                                      └─ tối đa 60 ký tự
│     │            │          │      └─ kiểm tra độ dài sau khi đã trim
│     │            │          └─ cắt khoảng trắng đầu/cuối TRƯỚC khi đếm ký tự
│     │            └─ bắt buộc là chuỗi string
│     └─ tên schema dùng lại cho User / form đăng ký
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const usernameSchema = z
  .string()
  .trim()
  .min(3, { error: 'Username tối thiểu 3 ký tự.' })
  .max(20, { error: 'Username tối đa 20 ký tự.' })

usernameSchema.parse('  leanne  ') // 'leanne'
```

**Lớp 3b. Ví dụ thực tế** (regex cho slug URL và mật khẩu tối thiểu 8 ký tự)

```ts
import * as z from 'zod'

const slugSchema = z
  .string()
  .trim()
  .min(1, { error: 'Slug không được để trống.' })
  .regex(/^[a-z0-9-]+$/, { error: 'Slug chỉ gồm chữ thường, số và dấu gạch ngang.' })

const passwordSchema = z
  .string()
  .min(8, { error: 'Mật khẩu tối thiểu 8 ký tự.' })
  .max(100, { error: 'Mật khẩu quá dài.' })
```

### 3.2. Ràng buộc số (`min`, `max`, `int`, `positive`)

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <NumSchema> = z.number({ error: '<typeErrorMsg>' })
  .int({ error: '<intErrorMsg>' })
  .min(<minVal>, { error: '<minErrorMsg>' })
  .max(<maxVal>, { error: '<maxErrorMsg>' })
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `.int()` | Chặn số thập phân (`1.5`, `2.9`) | Tuỳ nghiệp vụ | method số |
| `.positive()` | Yêu cầu giá trị `> 0` (tương đương `.gt(0)`) | Tuỳ nghiệp vụ | method số |
| `.nonnegative()` | Yêu cầu giá trị `>= 0` (tương đương `.gte(0)`) | Tuỳ nghiệp vụ | method số |
| `.min()` / `.max()` | Giới hạn khoảng giá trị bao gồm hai đầu `[min, max]` | Tuỳ nghiệp vụ | `number` |

**Lớp 3. Ví dụ cụ thể** (schema phân trang API và giá sản phẩm)

```ts
import * as z from 'zod'

const PaginationSchema = z.object({
  page: z.number().int().positive({ error: 'Trang phải lớn hơn 0.' }),
  limit: z.number().int().min(1).max(100, { error: 'Mỗi trang tối đa 100 mục.' }),
})

const PriceSchema = z.number().nonnegative({ error: 'Giá không được âm.' })

PaginationSchema.parse({ page: 1, limit: 20 }) // ✓
PriceSchema.parse(0)                           // ✓
```

### 3.3. Ví dụ thực tế: Ghép ràng buộc cho form tạo `Post`

```ts
import * as z from 'zod'

export const CreatePostSchema = z.object({
  userId: z.number().int().positive(),
  title: z.string().trim().min(5, { error: 'Tiêu đề tối thiểu 5 ký tự.' }).max(120),
  body: z.string().trim().min(10, { error: 'Nội dung tối thiểu 10 ký tự.' }).max(2000),
  tags: z.array(z.string().trim().min(1)).max(5).default(() => []),
})

export type CreatePostInput = z.infer<typeof CreatePostSchema>
```

> Lưu ý: Bạn cũng có thể viết `z.string().trim().min(2, 'Tối thiểu 2 ký tự')` hoặc `z.string().trim().min(2, { error: 'Tối thiểu 2 ký tự' })`. Dùng dạng object `{ error: '...' }` giúp thống nhất hoàn toàn với tài liệu Zod v4.

### 3.4. Biết thêm: Ràng buộc chuỗi tiện ích `.startsWith()`, `.endsWith()`, `.length()`

Ngoài `.min()` / `.max()`, với các quy tắc chuỗi đơn giản như mã OTP 6 chữ số hay kiểm tra tiền tố URL, bạn có thể dùng thẳng method có sẵn thay vì viết regex phức tạp:

```ts
import * as z from 'zod'

const otpSchema = z.string().length(6, { error: 'Mã OTP phải đúng 6 ký tự.' })
const httpsUrlSchema = z.url().startsWith('https://', { error: 'Chỉ chấp nhận HTTPS.' })

otpSchema.parse('123456')                 // ✓
httpsUrlSchema.parse('https://zod.dev')   // ✓
```

## 4. Lỗi thường gặp

### Lỗi 1. Đặt `.min()` TRƯỚC `.trim()`

```ts
// ❌ Sai: '   ' qua được .min(3) rồi mới bị .trim() thành chuỗi rỗng ''!
const BadName = z.string().min(3).trim()
console.log(BadName.parse('   ')) // '' (Lọt qua kiểm tra!)

// ✅ Đúng: luôn đặt .trim() TRƯỚC .min()
const GoodName = z.string().trim().min(3)
console.log(GoodName.safeParse('   ').success) // false
```

**Vì sao:** Zod chạy chuỗi method theo đúng thứ tự từ trái sang phải.

### Lỗi 2. Nhầm `.positive()` với `.nonnegative()`

```ts
// ❌ Sai: cho phép số lượng tồn kho bằng 0 nhưng lại dùng .positive()
const StockSchema = z.number().int().positive()
StockSchema.safeParse(0) // success: false (vì 0 không > 0)!

// ✅ Đúng: dùng .nonnegative() nếu cho phép bằng 0
const ValidStockSchema = z.number().int().nonnegative()
ValidStockSchema.safeParse(0) // success: true
```

**Vì sao:** `.positive()` là lớn hơn hẳn 0 (`> 0`), còn `.nonnegative()` là lớn hơn hoặc bằng 0 (`>= 0`).

### Lỗi 3. Dùng `.regex()` thiếu ký hiệu đầu/cuối `^` và `$`

```ts
// ❌ Sai: 'abc1234567890xyz' vẫn khớp vì /\d{10}/ chỉ tìm 10 số ở bất kỳ đâu!
const BadPhone = z.string().regex(/\d{10}/)

// ✅ Đúng: khoá đầu ^ và cuối $ để khớp TOÀN BỘ chuỗi
const GoodPhone = z.string().regex(/^\d{10}$/, { error: 'Số điện thoại phải đúng 10 chữ số.' })
```

**Vì sao:** Regex không có `^...$` chỉ kiểm tra chuỗi con nằm bên trong.

### Lỗi 4. Gọi `.trim()` vào mật khẩu của người dùng

```ts
// ❌ Không nên: âm thầm cắt khoảng trắng nếu mật khẩu người dùng cố tình chứa dấu cách
const BadPassword = z.string().trim().min(8)

// ✅ Nên làm: giữ nguyên chuỗi gốc cho mật khẩu
const GoodPassword = z.string().min(8, { error: 'Mật khẩu tối thiểu 8 ký tự.' })
```

**Vì sao:** Mật khẩu là chuỗi bí mật chính xác từng ký tự; cắt khoảng trắng có thể làm người dùng không đăng nhập được.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Luôn đặt **`.trim()` trước `.min()`** cho các ô text (trừ mật khẩu) để chặn chuỗi chỉ toàn khoảng trắng.
- Dùng **`.int()`**, **`.positive()`** (`> 0`), **`.nonnegative()`** (`>= 0`), **`.min()`**, **`.max()`** để khoá chặt miền số.
- Khi viết **`.regex()`**, nhớ gắn **`^`** và **`$`** để khớp toàn bộ chuỗi.
- Tuỳ chỉnh thông báo lỗi bằng **`{ error: '...' }`** theo chuẩn hợp nhất của Zod v4.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `.min()`, `.max()`, `.trim()`, `.regex()`, `.int()`, `.positive()`, `.nonnegative()` và tham số `{ error }` ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách gọi `.parse()` và `.safeParse()` khi vi phạm ràng buộc.

Bài tiếp theo: **17. So sánh `.parse()` vs `.safeParse()` (và async variants)**.
