---
title: "Kết hợp Axios + Zod: Validate API response chuẩn production"
navTitle: "Validating responses"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 22
goals:
  - "Hiểu luồng hoàn chỉnh: gọi API bằng Axios (nhận unknown) rồi mới validate qua Zod schema."
  - "Biết thay generic mù quáng api.get<User>() bằng api.get<unknown>() + UserSchema.parse(res.data)."
  - "Biết xử lý tách biệt lỗi mạng/HTTP (AxiosError) và lỗi sai cấu trúc dữ liệu (ZodError)."
docs:
  - label: "Axios: Response Schema"
    url: "https://axios-http.com/docs/res_schema"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
  - label: "Zod: Error Formatting"
    url: "https://zod.dev/error-formatting"
quiz:
  - question: "Vì sao khi kết hợp Axios + Zod, bạn nên gọi api.get<unknown>('/users') thay vì api.get<User[]>('/users')?"
    options: ["Để Axios chạy nhanh hơn", "Để ép TypeScript buộc bạn đi qua bước Zod.parse() trước khi dùng dữ liệu như User[]", "Vì Axios v1+ xoá generic <User[]>", "Để tự động chuyển JSON thành mảng"]
    answer: 1
    explanation: "Kiểu unknown nhắc nhở rằng dữ liệu từ mạng là chưa tin cậy; chỉ sau khi Schema.parse(res.data) vượt qua thì kết quả mới thật sự có kiểu User[]."
  - question: "Khi backend đột ngột đổi trường 'name' thành 'fullName', hàm UserSchema.parse(res.data) sẽ làm gì?"
    options: ["Âm thầm trả undefined ở giao diện", "Ném ZodError ngay tại tầng service kèm chi tiết trường 'name' bị thiếu", "Tự sửa 'fullName' thành 'name'", "Gọi lại API thêm lần nữa"]
    answer: 1
    explanation: "Nhờ validate ngay tại ranh giới API, bug lệch schema được phát hiện lập tức thay vì lan sâu vào component UI."
  - question: "Trong khối catch bắt lỗi từ một service kết hợp Axios + Zod, ta nên kiểm tra hai loại lỗi nào?"
    options: ["Chỉ cần kiểm tra SyntaxError", "axios.isAxiosError(error) và error instanceof z.ZodError", "Chỉ cần error.code", "Chỉ cần typeof error === 'string'"]
    answer: 1
    explanation: "Lỗi mạng/HTTP do Axios sinh ra (AxiosError), còn lỗi dữ liệu sai định dạng do Zod sinh ra (ZodError)."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của ranh giới an toàn (*trust boundary*): coi mọi JSON từ API là `unknown` cho tới khi Zod xác nhận hợp lệ.
- **Biết** kết hợp `api.get<unknown>()` với `Schema.parse(res.data)` ngay trong tầng service.
- **Biết** tách rõ 2 nguyên nhân thất bại trong `catch`: lỗi HTTP/mạng (`AxiosError`) và lỗi sai format (`ZodError`).

## 2. Giải thích

### Vì sao phải kết hợp cả Axios và Zod?

Ở Part A, bạn đã có **Axios** để gửi request, gắn token, đặt timeout và huỷ request rất gọn. Ở Part B, bạn đã có **Zod** để định nghĩa schema một lần và kiểm tra dữ liệu thật lúc chạy. Khi đứng riêng lẻ, Axios chỉ bảo đảm *"đã nhận được HTTP 200 kèm cục JSON"* — nó **không** biết cục JSON đó có bị thiếu trường `email` hay sai kiểu `id` hay không. Ngược lại, Zod không tự đi lấy dữ liệu qua mạng. Ghép hai thứ lại tạo thành bức tường bảo vệ chuẩn production cho mọi ứng dụng Frontend.

Hãy tưởng tượng một **nhà máy thực phẩm**. **Axios** là **đội xe tải đông lạnh** giao nguyên liệu từ nhà cung cấp về tới cổng đúng giờ, biết báo khi kẹt xe hay hỏng máy (`timeout`, `404`, `500`). **Zod** là **bộ phận kiểm định chất lượng (QC)** đứng ngay cửa kho: mở từng thùng nguyên liệu ra kiểm tra hạn sử dụng và cân nặng trước khi đưa vào dây chuyền nấu ăn (component Vue). Thiếu QC, chỉ cần nhà cung cấp giao nhầm 1 thùng hàng hỏng là cả nhà hàng phải ngưng hoạt động.

### Bảng so sánh: Chỉ Axios generic vs Axios + Zod

| Tiêu chí | Chỉ `api.get<User[]>()` | `api.get<unknown>()` + `UsersSchema.parse()` |
| --- | --- | --- |
| Khi API trả đúng format | Hoạt động bình thường | Hoạt động bình thường (trả đúng `User[]`) |
| Khi API đổi tên trường / trả `null` | **Crash âm thầm** sâu trong UI | **Chặn ngay ở service** bằng `ZodError` |
| Nguồn kiểu TypeScript | Viết tay `interface User` | Tự suy luận từ `UserSchema` (`z.infer`) |
| Dễ phát hiện bug khi debug | Khó lần xem dữ liệu hỏng từ đâu | Log rõ đường dẫn `issue.path` bằng `z.prettifyError()` |

## 3. Cú pháp

### 3.1. Validate response trực tiếp trong hàm service

**Lớp 1. Cú pháp tổng quát**

```ts
import { api } from '@/api/client'
import { <SchemaName>, type <ModelType> } from '@/schemas/<modelFile>'

export async function <serviceFn>(signal?: AbortSignal): Promise<<ModelType>> {
  const res = await api.get<unknown>('<urlOrPath>', { signal })
  return <SchemaName>.parse(res.data)
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `api.get<unknown>(...)` | Khai báo dữ liệu mạng là chưa tin cậy (`unknown`) | Rất nên dùng | `AxiosResponse<unknown>` |
| `signal?: AbortSignal` | Cho phép huỷ request từ component/store | Nên có | `AbortSignal \| undefined` |
| `<SchemaName>.parse(res.data)` | Kiểm tra runtime; đúng thì trả `<ModelType>`, sai thì ném `ZodError` | Có | `<ModelType>` |

**Đọc từ trái sang phải**

```
return UserSchema.parse(res.data)
│      │          │     └─ dữ liệu thô kiểu unknown nhận từ Axios
│      │          └─ xác nhận đúng hình dạng runtime; sai sẽ throw ZodError
│      └─ schema khai báo ở src/schemas/user.ts
└─ trả về kiểu User đã được kiểm chứng cho component UI
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'
import { api } from '@/api/client'

const TodoSchema = z.object({ id: z.number(), title: z.string(), completed: z.boolean() })
type Todo = z.infer<typeof TodoSchema>

async function fetchTodo(id: number): Promise<Todo> {
  const res = await api.get<unknown>(`/todos/${id}`)
  return TodoSchema.parse(res.data)
}
```

**Lớp 3b. Ví dụ thực tế** (tách schema sang `src/schemas/user.ts` và gọi từ `userService.ts`)

```ts
// src/schemas/user.ts
import * as z from 'zod'

export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.email(),
  phone: z.string().optional(),
})
export const UsersListSchema = z.array(UserSchema)
export type User = z.infer<typeof UserSchema>
```

```ts
// src/api/services/userService.ts
import { api } from '@/api/client'
import { UserSchema, UsersListSchema, type User } from '@/schemas/user'

export async function getUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await api.get<unknown>('/users', { signal })
  return UsersListSchema.parse(res.data)
}

export async function getUserById(id: number, signal?: AbortSignal): Promise<User> {
  const res = await api.get<unknown>(`/users/${id}`, { signal })
  return UserSchema.parse(res.data)
}
```

### 3.2. Bắt và phân biệt `AxiosError` vs `ZodError`

**Lớp 1. Cú pháp tổng quát**

```ts
import axios from 'axios'
import * as z from 'zod'

try {
  const data = await <serviceFn>()
} catch (error: unknown) {
  if (axios.isCancel(error)) return
  if (error instanceof z.ZodError) {
    // Dữ liệu server trả sai schema
    console.error(z.prettifyError(error))
  } else if (axios.isAxiosError(error)) {
    // Lỗi HTTP 4xx/5xx, timeout hoặc mất mạng
    console.error(error.response?.status, error.message)
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `axios.isCancel(error)` | Bỏ qua nếu chính ta chủ động huỷ bằng `AbortController` | Nên có | `boolean` |
| `error instanceof z.ZodError` | Bắt riêng lỗi lệch format JSON giữa backend và schema | Có | `boolean` |
| `z.prettifyError(error)` | In rõ trường nào sai format để dev sửa nhanh | Tuỳ nhu cầu | `string` |
| `axios.isAxiosError(error)` | Bắt lỗi HTTP/mạng/timeout | Có | `boolean` |

**Lớp 3. Ví dụ cụ thể** (validate cả response trả về sau khi `POST` tạo mới Todo)

```ts
import * as z from 'zod'
import { api } from '@/api/client'

const TodoSchema = z.object({ id: z.number(), title: z.string(), completed: z.boolean() })
const CreateTodoInputSchema = TodoSchema.omit({ id: true })
type Todo = z.infer<typeof TodoSchema>

export async function createTodo(rawInput: z.input<typeof CreateTodoInputSchema>): Promise<Todo> {
  const body = CreateTodoInputSchema.parse(rawInput) // Validate cả dữ liệu gửi lên
  const res = await api.post<unknown>('/todos', body)
  return TodoSchema.parse(res.data)                  // Và validate dữ liệu trả về
}
```

### 3.3. Biết thêm: Chế độ log chi tiết cho dev, thông báo gọn cho người dùng

Khi `ZodError` xảy ra trên production, người dùng cuối không nên thấy dòng kỹ thuật `Invalid input: expected string at users[0].email`. Hãy in `z.prettifyError(error)` ra console ở môi trường dev (`if (import.meta.env.DEV)`) và hiển thị câu thân thiện như *"Dữ liệu máy chủ trả về không hợp lệ."* trên giao diện.

### 3.4. Quy trình 3 bước khi thêm một endpoint mới

1. Lấy mẫu JSON thực tế của endpoint (từ Swagger/Postman hoặc Network tab).
2. Khai báo schema trong `src/schemas/<model>.ts` và export kiểu bằng `z.infer`.
3. Gọi `api.get<unknown>()` (hoặc `request()` ở bài 23) và trả về kết quả đã `.parse()`.

## 4. Lỗi thường gặp

### Lỗi 1. Vẫn viết `api.get<User[]>('/users')` rồi không gọi Zod

```ts
// ❌ Sai: dễ sinh ảo giác an toàn dù chưa hề kiểm tra runtime
const res = await api.get<User[]>('/users')
return res.data

// ✅ Đúng: nhận unknown rồi đi qua Zod schema
const res = await api.get<unknown>('/users')
return UsersListSchema.parse(res.data)
```

**Vì sao:** Generic của Axios biến mất khi build JS; chỉ `.parse()` của Zod mới chạy kiểm tra thật.

### Lỗi 2. Kiểm tra schema lỏng lẻo hơn hoặc chặt quá mức so với API thật

```ts
// Ví dụ: trường `phone` đôi lúc server trả null → dùng .nullish() thay vì ép z.string()
const SafeUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  phone: z.string().nullish(),
})
```

**Vì sao:** Khai báo quá chặt khiến mọi response hợp lệ có `null` đều bị chặn; hãy xem mẫu JSON thật của endpoint trước khi viết schema.

### Lỗi 3. Bắt `ZodError` rồi nuốt lỗi trả về mảng rỗng `[]`

```ts
// ❌ Nguy hiểm: che giấu việc backend vừa đổi API
catch (error: unknown) {
  if (error instanceof z.ZodError) return []
}

// ✅ Đúng: log lỗi rõ đường dẫn rồi đẩy lên để UI báo trạng thái lỗi thật
```

**Vì sao:** Nuốt `ZodError` khiến bug lệch hợp đồng API tồn tại âm thầm rất lâu mà đội phát triển không biết.

### Lỗi 4. Đặt `UserSchema` bên trong file `.vue` thay vì `src/schemas/`

```ts
// ❌ Khó tái sử dụng: nhiều component cùng dùng User thì phải copy schema
// ✅ Đúng: đặt tại src/schemas/user.ts và gọi validate ở src/api/services/
```

**Vì sao:** Tách schema và service khỏi component là quy tắc kiến trúc giúp code gọn và dễ test.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Coi mọi response JSON từ mạng là **`unknown`**: gọi **`api.get<unknown>()`** rồi mới **`Schema.parse(res.data)`**.
- Có thể validate **cả request body** (`.omit({ id: true })`) trước khi `POST` lẫn **response body** sau khi nhận về.
- Trong `catch (error: unknown)`, phân biệt rõ 3 nhánh: **`isCancel`**, **`ZodError`** (sai cấu trúc dữ liệu), và **`isAxiosError`** (lỗi HTTP/mạng/timeout).
- Trên UI chỉ hiển thị thông báo thân thiện; chi tiết `z.prettifyError(error)` ghi log cho dev.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, kết hợp tài liệu gốc của Axios và Zod v4:

- [Axios: Response Schema](https://axios-http.com/docs/res_schema): đối chiếu `res.data` truyền vào `Schema.parse()` ở mục 3.1.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `.parse()`, `ZodError` và `z.infer` ở mục 3.
- [Zod: Error Formatting](https://zod.dev/error-formatting): đối chiếu `z.prettifyError(error)` dùng khi log lỗi lệch schema ở mục 3.2–3.3.

Bài tiếp theo: **23. Viết helper `request()` dùng chung cho Axios + Zod**.
