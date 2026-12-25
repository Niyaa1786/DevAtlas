---
title: "So sánh .parse() và .safeParse() (và khi nào dùng cái nào)"
navTitle: "Parse and safeParse"
level: core
course: axios-zod
part: "Part B: Zod"
order: 17
goals:
  - "Hiểu sự khác nhau về hành vi và kiểu trả về giữa .parse() và .safeParse()."
  - "Biết chọn đúng .parse() cho tầng service (kết hợp try/catch) và .safeParse() cho form UI."
  - "Biết khi nào cần biến thể bất đồng bộ .parseAsync() và .safeParseAsync()."
docs:
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
quiz:
  - question: "Phương thức nào KHÔNG ném exception khi dữ liệu không hợp lệ mà trả về object có thuộc tính success?"
    options: [".parse()", ".safeParse()", ".check()", ".validate()"]
    answer: 1
    explanation: ".safeParse() trả về discriminated union { success: true, data } hoặc { success: false, error }, giúp xử lý lỗi không cần try/catch."
  - question: "Trong tầng service gọi API (đã được component/store bọc try/catch ở ngoài), bạn nên ưu tiên dùng phương thức nào?"
    options: [".parse() để lỗi ZodError lan thẳng ra catch chung", ".safeParse() rồi return null", "Không cần gọi Zod ở tầng service", "Luôn dùng console.log thay vì báo lỗi"]
    answer: 0
    explanation: "Trong service function async, .parse() giúp trả về đúng Promise<User> sạch và đẩy ZodError lên nơi gọi xử lý thống nhất với AxiosError."
  - question: "Nếu schema có chứa .refine(async (val) => ...) bất đồng bộ, bạn bắt buộc phải dùng phương thức nào?"
    options: [".parse()", ".safeParse()", ".parseAsync() hoặc .safeParseAsync()", ".awaitParse()"]
    answer: 2
    explanation: ".parse() và .safeParse() là đồng bộ nên sẽ ném lỗi nếu schema chứa hàm kiểm tra async."
---

## 1. Mục tiêu bài học

- **Hiểu rõ** sự khác biệt về luồng điều khiển và kiểu TypeScript giữa `.parse()` và `.safeParse()`.
- **Biết** áp dụng quy tắc thực tế: **`.parse()` trong tầng API service**, **`.safeParse()` trong form UI / dữ liệu người dùng**.
- **Biết** tới biến thể bất đồng bộ `.parseAsync()` / `.safeParseAsync()` khi schema có check async.

## 2. Giải thích

### Vì sao Zod có cả `.parse()` lẫn `.safeParse()`?

Hai hàm này dùng chung 100% logic kiểm tra dữ liệu — điểm khác biệt duy nhất là **cách báo tin khi dữ liệu bị sai**. Trong lập trình JavaScript/TypeScript, đôi lúc bạn muốn lỗi "văng ra" (*throw*) để khối `try/catch` chung ở ngoài bắt gọn (ví dụ trong hàm gọi API `userService.getUsers()`). Ngược lại, lúc xử lý người dùng nhập form hoặc đọc `localStorage`, bạn lại muốn kiểm tra êm ái bằng `if (!result.success)` mà không phải viết `try/catch` dài dòng.

Hãy tưởng tượng bạn **mở một hộp sữa trong siêu thị**. **`.parse()`** giống như **quy tắc "sai là còi báo động kêu ngay"** — nếu hộp sữa hết hạn, chuông reo vang và dừng toàn bộ dây chuyền để bộ phận xử lý sự cố (`catch`) tới giải quyết. Còn **`.safeParse()`** giống như **kiểm tra bình tĩnh rồi trả phiếu**: *"Đạt (`success: true`) — lấy hộp sữa ra (`data`)"*, hoặc *"Không đạt (`success: false`) — đọc lý do trên phiếu (`error`)"*.

### Bảng so sánh nhanh

| Tiêu chí | `.parse(data)` | `.safeParse(data)` |
| --- | --- | --- |
| Khi dữ liệu **hợp lệ** | Trả thẳng `data` (kiểu `T`) | Trả `{ success: true, data: T }` |
| Khi dữ liệu **không hợp lệ** | **Ném (`throw`)** `ZodError` | Trả `{ success: false, error: ZodError }` |
| Có cần `try/catch`? | Có (nếu không sẽ crash) | **Không** (dùng `if (result.success)`) |
| Nơi dùng phù hợp nhất | `src/api/services/*.ts`, parse biến môi trường lúc khởi động | Form validation, đọc `localStorage`, query params |
| Biến thể async | `.parseAsync(data)` | `.safeParseAsync(data)` |

## 3. Cú pháp

### 3.1. Dùng `.parse()` (ném lỗi khi sai)

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

try {
  const <dataVar> = <SchemaName>.parse(<rawInput>)
  // Dùng <dataVar> an toàn ở đây
} catch (<errorVar>: unknown) {
  if (<errorVar> instanceof z.ZodError) {
    // Đọc danh sách lỗi chi tiết ở <errorVar>.issues
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `.parse(<rawInput>)` | Validate đồng bộ; trả `T` hoặc throw `ZodError` | Có | hàm |
| `error instanceof z.ZodError` | Thu hẹp kiểu `unknown` trong `catch` về `ZodError` | Rất nên có | type guard |
| `error.issues` | Mảng các lỗi cụ thể (path, message, code...) | Có (khi xử lý lỗi) | `ZodIssue[]` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const IdSchema = z.number().int().positive()

try {
  const id = IdSchema.parse(-5)
  console.log(id)
} catch (error: unknown) {
  if (error instanceof z.ZodError) {
    console.error(error.issues[0]?.message)
  }
}
```

**Lớp 3b. Ví dụ thực tế** (dùng `.parse()` trong `userService.ts` để giữ kiểu trả về sạch)

```ts
import * as z from 'zod'
import { api } from '@/api/client'

const UserSchema = z.object({ id: z.number(), name: z.string(), email: z.email() })
export type User = z.infer<typeof UserSchema>

export async function getUserById(id: number): Promise<User> {
  const res = await api.get<unknown>(`/users/${id}`)
  // Sai format sẽ tự ném ZodError ra cho component/store bắt chung
  return UserSchema.parse(res.data)
}
```

### 3.2. Dùng `.safeParse()` (không ném lỗi)

**Lớp 1. Cú pháp tổng quát**

```ts
const <resultVar> = <SchemaName>.safeParse(<rawInput>)

if (!<resultVar>.success) {
  // Nhánh lỗi: đọc <resultVar>.error.issues
  return
}

// Nhánh thành công: <resultVar>.data chắc chắn có kiểu T
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `.safeParse(<rawInput>)` | Trả về union có cờ `success`, không bao giờ throw | Có | `ZodSafeParseResult<T>` |
| `if (!result.success)` | Early return nhánh lỗi giúp TS thu hẹp phần còn lại | Rất nên dùng | control flow |
| `result.error` | Chỉ tồn tại khi `success === false` | Có | `ZodError` |
| `result.data` | Chỉ tồn tại khi `success === true` | Có | `T` |

**Đọc từ trái sang phải**

```
const result = LoginSchema.safeParse(formState)
│     │        │           │         └─ dữ liệu form chưa chắc hợp lệ
│     │        │           └─ validate êm ái, không ném exception
│     │        └─ schema đăng nhập (email + password)
│     └─ { success: true, data } | { success: false, error }
└─ khai báo hằng
```

**Lớp 3. Ví dụ cụ thể** (validate form tạo Todo trong component Vue)

```ts
import * as z from 'zod'

const CreateTodoSchema = z.object({
  title: z.string().trim().min(3, { error: 'Tiêu đề tối thiểu 3 ký tự.' }),
})

function validateTodoForm(input: unknown) {
  const result = CreateTodoSchema.safeParse(input)
  if (!result.success) {
    return { ok: false as const, message: result.error.issues[0]?.message ?? 'Dữ liệu lỗi.' }
  }
  return { ok: true as const, data: result.data }
}
```

### 3.3. Biết thêm: `.parseAsync()` và `.safeParseAsync()`

Khi schema của bạn có hàm `.refine()` hoặc `.transform()` bất đồng bộ (ví dụ gọi API kiểm tra username đã tồn tại chưa), bắt buộc dùng biến thể async kèm `await`:

```ts
import * as z from 'zod'

const UsernameSchema = z.string().min(3).refine(
  async (val) => val !== 'admin',
  { error: 'Username này đã được sử dụng.' },
)

const result = await UsernameSchema.safeParseAsync('admin')
console.log(result.success) // false
```

### 3.4. Mẹo chọn nhanh theo ngữ cảnh thực tế

| Ngữ cảnh trong dự án Vue + Axios | Nên dùng | Lý do |
| --- | --- | --- |
| Service gọi API (`userService.getUsers`) | `.parse()` | Để lỗi `ZodError` đi chung luồng `catch` với `AxiosError` |
| Xử lý submit form đăng ký / tạo Todo | `.safeParse()` | Hiển thị lỗi ngay cạnh ô nhập, không cần `try/catch` |
| Đọc JSON từ `localStorage` | `.safeParse()` | Dữ liệu cũ/lỗi thì fallback về mặc định an toàn |
| Validate `import.meta.env` lúc khởi động | `.parse()` | Thiếu biến môi trường quan trọng nên dừng sớm |

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `.parse()` trực tiếp với dữ liệu `localStorage` hoặc form mà không có `try/catch`

```ts
// ❌ Sai: người dùng sửa JSON trong localStorage là cả app trắng trang ngay!
const saved = ThemeSchema.parse(JSON.parse(raw))

// ✅ Đúng: dùng safeParse và fallback an toàn
const parsed = ThemeSchema.safeParse(raw)
const theme = parsed.success ? parsed.data : 'light'
```

**Vì sao:** Mọi dữ liệu bên ngoài ứng dụng đều có thể hỏng bất cứ lúc nào.

### Lỗi 2. Đọc `result.data` hoặc `result.error` trước khi kiểm tra `result.success`

```ts
// ❌ Sai: TypeScript strict báo lỗi Property 'data' does not exist
const result = UserSchema.safeParse(raw)
console.log(result.data)

// ✅ Đúng: thu hẹp kiểu bằng if (result.success)
if (result.success) {
  console.log(result.data)
} else {
  console.log(result.error.issues)
}
```

**Vì sao:** `result` là discriminated union hai nhánh tách biệt.

### Lỗi 3. Dùng `.parse()` với schema có `async` refine

```ts
// ❌ Sai: ném lỗi vì không thể chạy async trong hàm đồng bộ
UsernameSchema.parse('leanne')

// ✅ Đúng: dùng await kèm .parseAsync() / .safeParseAsync()
await UsernameSchema.parseAsync('leanne')
```

**Vì sao:** Hàm `.parse()` đồng bộ không thể chờ một `Promise` hoàn thành.

### Lỗi 4. Nuốt mất `ZodError` trong `catch` bằng cách trả về object giả

```ts
// ❌ Nguy hiểm: che giấu bug schema lệch với backend
try {
  return UserSchema.parse(res.data)
} catch {
  return { id: 0, name: '', email: '' }
}

// ✅ Đúng: để ZodError lan ra ngoài hoặc log rõ path/issues rồi ném lỗi có kiểm soát
```

**Vì sao:** Dữ liệu giả khiến UI trông có vẻ chạy bình thường nhưng thực chất đang hiển thị thông tin sai hoàn toàn.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`.parse(data)`** trả về `T` hoặc **ném `ZodError`** — hợp với tầng service và dữ liệu bắt buộc.
- **`.safeParse(data)`** trả về **`{ success: true, data } | { success: false, error }`** — hợp với form UI, `localStorage`, query params.
- Luôn kiểm tra **`if (result.success)`** trước khi đọc `result.data` / `result.error`.
- Khi schema có kiểm tra bất đồng bộ (`async`), dùng **`.parseAsync()`** hoặc **`.safeParseAsync()`**.
- Không nuốt mất `ZodError` bằng dữ liệu giả; hãy log rõ `error.issues` để dễ sửa khi backend đổi format.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `.parse()`, `.parseAsync()`, `.safeParse()`, `.safeParseAsync()` ở mục 2–4.
- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `ZodError` và `error.issues`.

Bài tiếp theo: **18. Suy luận kiểu tự động với `z.infer`, `z.input`, `z.output`**.
