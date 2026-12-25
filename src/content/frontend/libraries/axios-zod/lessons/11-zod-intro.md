---
title: "Zod là gì? Vì sao TypeScript vẫn chưa đủ để bảo vệ dữ liệu API?"
navTitle: "Zod introduction"
level: core
course: axios-zod
part: "Part B: Zod"
order: 11
goals:
  - "Hiểu sự khác nhau giữa kiểm tra kiểu lúc viết code (compile-time với TS) và lúc chạy (runtime với Zod)."
  - "Biết cài đặt Zod v4 (yêu cầu TypeScript strict) và tạo schema object đầu tiên."
  - "Biết chạy thử schema bằng .parse() / .safeParse() và suy luận kiểu tự động bằng z.infer."
docs:
  - label: "Zod: Introduction"
    url: "https://zod.dev/"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
quiz:
  - question: "Vì sao chỉ dùng TypeScript interface (ví dụ api.get<User>('/users/1')) vẫn không ngăn được lỗi khi API trả sai format?"
    options: ["Vì Axios không hỗ trợ TypeScript", "Vì toàn bộ kiểu TypeScript bị xoá sạch khi biên dịch sang JavaScript chạy trên trình duyệt", "Vì interface chỉ dùng cho số", "Vì trình duyệt chặn generic"]
    answer: 1
    explanation: "TypeScript chỉ kiểm tra lúc viết code (compile-time). Khi chương trình chạy thật (runtime), dữ liệu JSON từ server có thể sai hoàn toàn mà TS không hề hay biết."
  - question: "Lợi ích lớn nhất của Zod so với việc tự viết interface TS rồi lại tự viết hàm if kiểm tra dữ liệu thủ công là gì?"
    options: ["Zod tự động gọi API thay Axios", "Viết schema MỘT LẦN duy nhất — vừa kiểm tra dữ liệu runtime, vừa tự suy luận kiểu TS bằng z.infer", "Zod chạy trên server mà không cần cài npm", "Zod xoá hết mọi lỗi 404/500"]
    answer: 1
    explanation: "Single source of truth: từ một schema Zod bạn vừa có validator lúc chạy, vừa sinh ra type TypeScript khớp 100%."
  - question: "Nếu gọi UserSchema.parse(invalidData) mà dữ liệu không khớp schema, điều gì sẽ xảy ra?"
    options: ["Trả về null", "Trả về { success: false }", "Ném (throw) ra một lỗi ZodError", "Tự động sửa dữ liệu cho đúng"]
    answer: 2
    explanation: ".parse() ném ZodError khi sai format; còn .safeParse() không ném lỗi mà trả về object { success: true/false }."
---

## 1. Mục tiêu bài học

- **Hiểu** vì sao TypeScript đơn thuần **không** kiểm tra được dữ liệu từ API hay form lúc chạy (*runtime*).
- **Biết** cài đặt Zod v4 (yêu cầu `"strict": true` trong `tsconfig.json`) và khai báo schema đầu tiên.
- **Biết** kiểm chứng dữ liệu với `.parse()` / `.safeParse()` ở mức làm quen và lấy kiểu TypeScript từ schema bằng `z.infer`.

## 2. Giải thích

### Zod là gì?

Ở Part A, bạn đã học cách gọi API rất gọn bằng Axios và truyền generic `api.get<User>('/users/1')`. Nhưng hãy nhớ lại cảnh báo quan trọng ở bài 01 và 05: **TypeScript chỉ tồn tại lúc bạn đang gõ code!** Khi dự án build ra file JavaScript để chạy trên trình duyệt, mọi `interface User` và `<User>` đều biến mất sạch. Nếu backend đột ngột đổi trường `name` thành `fullName` hoặc trả `age: "25"` (chuỗi thay vì số), TypeScript không thể chặn được — ứng dụng sẽ âm thầm lỗi hoặc crash ngay trên máy người dùng.

**Zod** là thư viện khai báo *schema* (khuôn mẫu dữ liệu) và kiểm tra dữ liệu lúc chạy (**runtime validation**) theo hướng TypeScript-first. Bạn chỉ cần định nghĩa "một `User` hợp lệ trông như thế nào" **một lần duy nhất** bằng Zod; từ schema đó, bạn vừa kiểm tra được JSON thật từ server, vừa tự rút ra được `type User` cho TypeScript mà không phải viết trùng hai nơi!

Hãy tưởng tượng một **chiếc cổng soi hành lý ở nhà ga**. `interface User` của TypeScript giống như **bản vẽ quy định kích thước vali treo trên tường**: nhân viên dựa vào bản vẽ để thiết kế kệ hành lý lúc chưa mở cửa, nhưng bản vẽ không tự tay đo vali của khách đi qua. Còn **Zod** chính là **chiếc khung sắt đặt ngay cửa soát vé**: mọi kiện hàng từ bên ngoài (`API response`, `form input`, `localStorage`) muốn đi vào trong ứng dụng đều phải nhét lọt qua khung này — nếu dư hoặc thiếu hoặc sai loại, bị chặn lại ngay tại cửa với lý do rõ ràng!

### Vì sao không tự viết `if (typeof data.id === 'number' && ...)` bằng tay?

Với một object có 2 trường, viết `if` bằng tay vẫn được. Nhưng với dữ liệu thật có 10–20 trường lồng nhau (mảng `users`, object `address`, `email` đúng định dạng, chuỗi tối thiểu 3 ký tự), code kiểm tra thủ công vừa dài dòng, vừa dễ lệch với `interface` mỗi khi backend thêm bớt trường. Zod giải quyết trọn vẹn chỉ trong vài dòng ngắn gọn.

### Bảng so sánh nhanh: TypeScript `interface` vs Zod `schema`

| Tiêu chí | TypeScript `interface` | Zod `schema` |
| --- | --- | --- |
| Thời điểm kiểm tra | Chỉ lúc viết code (**compile-time**) | Cả lúc chạy (**runtime**) + suy luận TS |
| Còn tồn tại sau khi build? | **Không** (bị xoá sạch) | **Có** (chạy kiểm tra thật trên trình duyệt) |
| Chặn được JSON sai từ API? | **Không** | **Có** (báo chi tiết sai ở trường nào) |
| Phải khai báo type 2 lần? | Có (nếu tự viết thêm hàm validate) | **Không** (dùng `z.infer<typeof Schema>`) |

### Yêu cầu và cài đặt

Theo tài liệu chính chủ (`zod.dev`), Zod v4 yêu cầu TypeScript **5.5 trở lên** và bật **`"strict": true`** trong `tsconfig.json`. Cài đặt bằng npm:

```bash
npm install zod
```

## 3. Cú pháp

### 3.1. Khai báo schema cơ bản và kiểm tra với `.parse()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <SchemaName> = z.object({
  <fieldA>: z.string(),
  <fieldB>: z.number(),
})

const <parsedVar> = <SchemaName>.parse(<rawInput>)
```

> Ghi chú: Trong tài liệu chính chủ Zod v4, cú pháp import chuẩn là `import * as z from 'zod'` (bạn cũng có thể dùng `import { z } from 'zod'`). Cả hai đều cho ra cùng đối tượng `z`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `import * as z from 'zod'` | Nạp namespace `z` chứa toàn bộ hàm tạo schema của Zod | Có | ES import |
| `z.object({ ... })` | Định nghĩa khuôn mẫu cho một object có các trường cụ thể | Có | `ZodObject` |
| `z.string()` / `z.number()` | Quy tắc kiểm tra kiểu dữ liệu chuỗi / số cho từng trường | Có | schema con |
| `.parse(<rawInput>)` | Kiểm tra dữ liệu; đúng thì trả bản sao có kiểu sạch, sai thì **ném `ZodError`** | Có | hàm |

**Đọc từ trái sang phải**

```
const user = UserSchema.parse(rawData)
│     │      │          │     └─ dữ liệu chưa tin cậy từ API (kiểu unknown)
│     │      │          └─ kiểm tra theo schema; sai sẽ ném ZodError
│     │      └─ khuôn mẫu User khai báo bằng z.object(...)
│     └─ biến kết quả có kiểu User chắc chắn đã qua kiểm tra runtime
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
})

const validUser = UserSchema.parse({ id: 1, name: 'Leanne Graham' })
console.log(validUser.name) // 'Leanne Graham'
```

**Lớp 3b. Ví dụ thực tế** (bắt lỗi `ZodError` khi dữ liệu API sai kiểu)

```ts
import * as z from 'zod'

const TodoSchema = z.object({
  id: z.number(),
  title: z.string(),
  completed: z.boolean(),
})

const rawFromApi: unknown = { id: 'wrong', title: 'Read Zod docs', completed: false }

try {
  const todo = TodoSchema.parse(rawFromApi)
  console.log(todo.title)
} catch (error: unknown) {
  if (error instanceof z.ZodError) {
    console.error('Invalid API data:', error.issues)
  }
}
```

### 3.2. Kiểm tra không ném lỗi bằng `.safeParse()` và rút kiểu bằng `z.infer`

Trong giao diện UI hoặc form, bạn thường không muốn phải bọc `try/catch` liên tục. `.safeParse()` trả về một object có cờ `success` rõ ràng:

**Lớp 1. Cú pháp tổng quát**

```ts
type <ModelType> = z.infer<typeof <SchemaName>>

const <resultVar> = <SchemaName>.safeParse(<rawInput>)
if (<resultVar>.success) {
  // <resultVar>.data có kiểu <ModelType>
} else {
  // <resultVar>.error là ZodError chứa .issues
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.infer<typeof <SchemaName>>` | Tự động trích xuất kiểu TypeScript từ schema Zod | Rất nên dùng | type TS |
| `.safeParse(<rawInput>)` | Validate dữ liệu mà **không ném lỗi** | Có | discriminated union |
| `<resultVar>.success` | `true` nếu hợp lệ, `false` nếu sai format | Có | `boolean` |
| `<resultVar>.data` / `.error` | Chỉ truy cập được đúng nhánh sau khi kiểm tra `if (result.success)` | Có | `<ModelType>` / `ZodError` |

**Lớp 3. Ví dụ cụ thể** (một nguồn sự thật duy nhất cho `User`)

```ts
import * as z from 'zod'

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
})

// TypeScript tự suy ra: { id: number; name: string; email: string }
type User = z.infer<typeof UserSchema>

const result = UserSchema.safeParse({ id: 1, name: 'Leanne', email: 'a@b.com' })
if (result.success) {
  const user: User = result.data
  console.log('Valid user:', user.name)
} else {
  console.error('Validation issues:', result.error.issues)
}
```

> Ghi chú: Trong các bài tiếp theo của Part B, chúng ta sẽ học kỹ từng mảnh: kiểu nguyên thuỷ (bài 12), object/array (bài 13), optional/default (bài 14), `.parse()` vs `.safeParse()` chuyên sâu (bài 17), và `z.infer` (bài 18).

## 4. Lỗi thường gặp

### Lỗi 1. Nghĩ khai báo `UserSchema` là tự động validate (quên gọi `.parse` / `.safeParse`)

```ts
// ❌ Sai: mới chỉ khai báo khuôn, chưa hề chạy kiểm tra
const UserSchema = z.object({ id: z.number(), name: z.string() })
const user = rawData // Vẫn là dữ liệu thô chưa kiểm tra!

// ✅ Đúng: phải gọi .parse() hoặc .safeParse()
const user = UserSchema.parse(rawData)
```

**Vì sao:** Schema Zod giống một chiếc khuôn; chỉ khi truyền dữ liệu vào `.parse()` hoặc `.safeParse()` việc kiểm tra mới thật sự diễn ra.

### Lỗi 2. Đọc `result.data` khi chưa kiểm tra `if (result.success)`

```ts
// ❌ Sai: TypeScript strict báo lỗi vì result có thể đang ở nhánh thất bại
const result = UserSchema.safeParse(rawData)
console.log(result.data.name)

// ✅ Đúng: luôn kiểm tra result.success trước
if (result.success) {
  console.log(result.data.name)
}
```

**Vì sao:** `.safeParse()` trả về union `{ success: true; data: T } | { success: false; error: ZodError }`; phải kiểm tra `success` để thu hẹp kiểu.

### Lỗi 3. Bọc `.safeParse()` trong `try/catch` không cần thiết hoặc quên `try/catch` với `.parse()`

```ts
// ❌ Sai: gọi .parse() trần trụi với dữ liệu form người dùng nhập → crash cả ứng dụng
const user = UserSchema.parse(formInput)

// ✅ Đúng: dùng .safeParse() khi muốn tự xử lý lỗi gọn nhẹ không cần try/catch
const result = UserSchema.safeParse(formInput)
if (!result.success) {
  console.log(result.error.issues)
}
```

**Vì sao:** `.parse()` luôn ném lỗi khi dữ liệu sai; `.safeParse()` được sinh ra để bạn kiểm tra điều kiện êm ái hơn.

### Lỗi 4. Vẫn viết tay `interface User` trùng lặp với `UserSchema`

```ts
// Dễ lệch nhau khi backend thêm trường mới:
interface User { id: number; name: string }
const UserSchema = z.object({ id: z.number(), name: z.string(), email: z.string() })

// ✅ Chuẩn Zod: để Zod làm nguồn sự thật duy nhất
type User = z.infer<typeof UserSchema>
```

**Vì sao:** Viết tay cả hai nơi chắc chắn sẽ dẫn đến lúc sửa chỗ này quên sửa chỗ kia.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- TypeScript chỉ kiểm tra lúc viết code (**compile-time**), không bảo vệ được dữ liệu thật từ API/form lúc chạy (**runtime**).
- **Zod** giúp khai báo schema **một lần duy nhất**: vừa validate runtime, vừa sinh kiểu TS qua **`z.infer<typeof Schema>`**.
- Zod v4 yêu cầu TypeScript 5.5+ và **`"strict": true`** trong `tsconfig.json`.
- Dùng **`.parse()`** khi muốn ném `ZodError` nếu sai; dùng **`.safeParse()`** khi muốn kiểm tra qua `result.success` không cần `try/catch`.
- Luôn kiểm tra `if (result.success)` trước khi đọc `result.data`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Introduction](https://zod.dev/): đối chiếu giới thiệu, yêu cầu TypeScript 5.5+ `"strict": true` và cài đặt ở mục 2.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `z.object()`, `.parse()`, `.safeParse()`, `ZodError.issues` và `z.infer` ở mục 3–4.
- [Zod: Defining Schemas (API)](https://zod.dev/api): trang tra cứu tổng thể các schema sẽ học lần lượt ở Part B.

Bài tiếp theo: **12. Các kiểu nguyên thuỷ trong Zod (`string`, `number`, `boolean`, `date`...)**.
