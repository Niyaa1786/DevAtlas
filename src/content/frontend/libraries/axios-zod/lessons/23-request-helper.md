---
title: "Viết helper request() dùng chung kết hợp Axios + Zod"
navTitle: "Request helper"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 23
goals:
  - "Hiểu vì sao nên gom mẫu gọi Axios + Zod.parse() lặp đi lặp lại thành một helper request() duy nhất."
  - "Biết viết hàm generic request<TSchema>(config, schema) tự suy luận kiểu trả về từ Zod schema."
  - "Biết dùng helper request() gọn nhẹ trong mọi service (get, post, patch, delete)."
docs:
  - label: "Axios: Request Config"
    url: "https://axios-http.com/docs/req_config"
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "TypeScript: Generics"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
quiz:
  - question: "Lợi ích chính của việc tạo một helper request(config, schema) dùng chung cho cả dự án là gì?"
    options: ["Xoá bỏ hoàn toàn nhu cầu viết Zod schema", "Không phải lặp lại api.request<unknown>() + schema.parse(res.data) + log dev ở từng hàm service", "Tự động tạo backend API", "Thay thế hoàn toàn Axios"]
    answer: 1
    explanation: "Mọi request đi qua đúng 1 cửa: gọi Axios, validate Zod, log lỗi thống nhất và tự trả về đúng kiểu z.output<TSchema>."
  - question: "Vì sao hàm request<T extends z.ZodType>(config, schema: T): Promise<z.output<T>> có thể tự biết kiểu trả về mà không cần truyền generic thủ công?"
    options: ["Nhờ TypeScript tự suy luận T từ đối số `schema` bạn truyền vào", "Vì Zod chạy bên trong trình duyệt", "Vì Axios trả về generic mặc định", "Do hàm dùng kiểu unknown"]
    answer: 0
    explanation: "Khi bạn gọi request({ url: '/users' }, UsersListSchema), TS tự suy luận T = typeof UsersListSchema và kiểu trả về là User[]."
  - question: "Khi gọi DELETE /todos/1 mà server trả về body rỗng {}, bạn nên truyền schema gì (hoặc viết helper riêng như thế nào)?"
    options: ["z.number()", "Tạo hàm requestVoid() hoặc dùng z.unknown() nếu không cần kiểm tra nội dung body", "z.array(z.string())", "Không thể dùng DELETE với helper"]
    answer: 1
    explanation: "Nhiều API DELETE trả 204 No Content hoặc {}, nên một hàm requestVoid() (hoặc z.unknown()) gọn hơn nhiều."
---

## 1. Mục tiêu bài học

- **Hiểu** cách gom mẫu lặp `api.request<unknown>()` + `schema.parse(res.data)` thành một hàm **`request()`** duy nhất.
- **Biết** viết generic **`<T extends z.ZodType>`** để TypeScript tự suy luận kiểu trả về mà không phải gõ tay generic ở nơi gọi.
- **Biết** tái sử dụng `request()` và `requestVoid()` trong các file service CRUD cực ngắn gọn.

## 2. Giải thích

### Vì sao cần helper `request()`?

Ở bài 22, bạn đã thấy mỗi hàm service đều lặp lại cùng một đoạn code: gọi `api.get<unknown>(...)`, gọi `Schema.parse(res.data)`, và nếu muốn log lỗi dev hay chuyển đổi lỗi chuẩn hoá (học ở bài 24) thì phải viết lặp ở cả 30–50 hàm service! Chỉ cần gom bước đó vào một hàm **`request()`** đặt tại `src/api/request.ts`, mọi hàm service sẽ ngắn gọn chỉ còn 2–3 dòng cực kỳ dễ đọc.

Hãy tưởng tượng một **cổng hải quan tự động duy nhất** ở cảng hàng hoá. Thay vì mỗi phòng ban (`userService`, `postService`, `todoService`) tự thuê riêng một nhân viên đi nhận hàng, kiểm định và ghi sổ lỗi, tất cả chỉ cần gửi phiếu yêu cầu (`config`) kèm bản tiêu chuẩn chất lượng (`schema`) vào **cổng `request()`**. Cổng này tự điều xe Axios lấy hàng, tự chạy máy quét Zod, tự ghi biên bản nếu có sai sót và giao tận tay đúng món hàng sạch đã có đủ nhãn kiểu TypeScript.

### Bảng so sánh: Không có helper vs Có `request()`

| Tiêu chí | Viết lặp ở từng service | Dùng helper `request()` |
| --- | --- | --- |
| Độ dài mỗi hàm service | 5–10 dòng lặp lại | **2–3 dòng** rõ ràng |
| Đảm bảo 100% endpoint qua Zod | Dễ quên ở endpoint mới | **Bắt buộc** truyền `schema` |
| Chuẩn hoá lỗi (bài 24) | Phải bọc `try/catch` khắp nơi | **Gom tại đúng 1 file** `src/api/request.ts` |
| Suy luận kiểu TS | Tự gõ `Promise<User[]>` | TS tự suy luận từ `schema` |

## 3. Cú pháp

### 3.1. Viết hàm `request(config, schema)` chuẩn TypeScript strict

**Lớp 1. Cú pháp tổng quát**

```ts
import type { AxiosRequestConfig } from 'axios'
import * as z from 'zod'
import { api } from '@/api/client'

export async function request<<SchemaType> extends z.ZodType>(
  config: AxiosRequestConfig,
  schema: <SchemaType>,
): Promise<z.output<<SchemaType>>> {
  const res = await api.request<unknown>(config)
  return schema.parse(res.data)
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<SchemaType extends z.ZodType>` | Ràng buộc tham số generic phải là một schema Zod hợp lệ | Có | generic constraint |
| `config: AxiosRequestConfig` | Cấu hình Axios (`url`, `method`, `params`, `data`, `signal`, `timeout`) | Có | object config |
| `schema: <SchemaType>` | Schema dùng để validate `res.data` runtime | Có | `ZodType` |
| `Promise<z.output<<SchemaType>>>` | Kiểu trả về sạch khớp đúng output sau khi Zod parse/transform | Có | generic promise |

**Đọc từ trái sang phải**

```
const users = await request({ url: '/users', signal }, UsersListSchema)
│     │             │       │                          └─ schema quyết định cả validate lẫn kiểu TS
│     │             │       └─ AxiosRequestConfig (mặc định method GET)
│     │             └─ helper dùng chung tại src/api/request.ts
│     └─ chờ kết quả đã qua kiểm tra runtime
└─ TS tự suy luận đúng kiểu User[] mà không cần viết <User[]>
```

**Lớp 3a. Ví dụ tối thiểu** (`src/api/request.ts`)

```ts
// src/api/request.ts
import type { AxiosRequestConfig } from 'axios'
import * as z from 'zod'
import { api } from '@/api/client'

export async function request<TSchema extends z.ZodType>(
  config: AxiosRequestConfig,
  schema: TSchema,
): Promise<z.output<TSchema>> {
  const res = await api.request<unknown>(config)
  return schema.parse(res.data)
}
```

**Lớp 3b. Ví dụ thực tế** (thêm `requestVoid()` cho `DELETE` và log dev khi `ZodError`)

```ts
// src/api/request.ts
import type { AxiosRequestConfig } from 'axios'
import * as z from 'zod'
import { api } from '@/api/client'

export async function request<TSchema extends z.ZodType>(
  config: AxiosRequestConfig,
  schema: TSchema,
): Promise<z.output<TSchema>> {
  const res = await api.request<unknown>(config)
  const parsed = schema.safeParse(res.data)
  if (!parsed.success) {
    if (import.meta.env.DEV) {
      console.error(`[Schema mismatch] ${config.url}`, z.prettifyError(parsed.error))
    }
    throw parsed.error
  }
  return parsed.data
}

export async function requestVoid(config: AxiosRequestConfig): Promise<void> {
  await api.request<unknown>(config)
}
```

### 3.2. Dùng `request()` trong `src/api/services/todoService.ts`

**Lớp 1. Cú pháp tổng quát**

```ts
import { request, requestVoid } from '@/api/request'
import { <Schema>, <ListSchema> } from '@/schemas/<model>'

export const <resource>Service = {
  list: (signal?: AbortSignal) => request({ url: '/<resource>', signal }, <ListSchema>),
  remove: (id: number) => requestVoid({ method: 'DELETE', url: `/<resource>/${id}` }),
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `request({ url, method, data, signal }, schema)` | Gọi mọi phương thức trả JSON và kiểm chứng qua Zod | Có | `Promise<Output>` |
| `requestVoid({ method: 'DELETE', url })` | Dành cho endpoint trả body rỗng (`204` hoặc `{}`) | Tuỳ nhu cầu | `Promise<void>` |

**Lớp 3. Ví dụ cụ thể** (`src/api/services/todoService.ts`)

```ts
// src/api/services/todoService.ts
import * as z from 'zod'
import { request, requestVoid } from '@/api/request'

export const TodoSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  completed: z.boolean(),
})
export const TodoListSchema = z.array(TodoSchema)
export type Todo = z.infer<typeof TodoSchema>

export const todoService = {
  list: (signal?: AbortSignal) =>
    request({ url: '/todos', params: { _limit: 10 }, signal }, TodoListSchema),
  create: (data: Omit<Todo, 'id'>) =>
    request({ method: 'POST', url: '/todos', data }, TodoSchema),
  toggle: (id: number, completed: boolean) =>
    request({ method: 'PATCH', url: `/todos/${id}`, data: { completed } }, TodoSchema),
  remove: (id: number) => requestVoid({ method: 'DELETE', url: `/todos/${id}` }),
}
```

### 3.3. Biết thêm: Hỗ trợ cả `requestPost` / `requestGet` nếu muốn ngắn hơn nữa

Bạn có thể giữ duy nhất `request(config, schema)` là đủ rõ ràng và linh hoạt cho mọi phương thức HTTP; ở bài 24, chúng ta sẽ bổ sung bước chuyển đổi mọi lỗi (`AxiosError` & `ZodError`) thành lớp lỗi chuẩn hoá ngay bên trong hàm `request()` này.

### 3.4. Gọi thử `todoService` trong component Vue

```ts
import { todoService } from '@/api/services/todoService'

const todos = await todoService.list()
console.log(todos[0]?.title) // TS biết chắc kiểu string | undefined
```

## 4. Lỗi thường gặp

### Lỗi 1. Bọc `schema.safeParse()` rồi quên `throw parsed.error`

```ts
// ❌ Sai: nếu không throw, hàm trả về undefined khi dữ liệu sai schema!
if (!parsed.success) {
  console.error(parsed.error)
  return
}

// ✅ Đúng: luôn throw parsed.error để nơi gọi biết request thất bại
if (!parsed.success) {
  throw parsed.error
}
```

**Vì sao:** `request()` phải giữ đúng hợp đồng `Promise<z.output<TSchema>>` — chỉ resolve khi dữ liệu hợp lệ.

### Lỗi 2. Ép kiểu `return res.data as z.output<TSchema>` thay vì gọi `schema.parse()`

```ts
// ❌ Sai: `as` chỉ đánh lừa TypeScript, KHÔNG hề kiểm tra runtime!
return res.data as z.output<TSchema>

// ✅ Đúng: luôn đi qua schema.parse() hoặc schema.safeParse()
return schema.parse(res.data)
```

**Vì sao:** Mục đích duy nhất của helper này là chặn dữ liệu sai ngay tại ranh giới API.

### Lỗi 3. Dùng `import { AxiosRequestConfig }` thay vì `import type`

```ts
// Có thể gây lỗi khi bật verbatimModuleSyntax trong tsconfig strict:
import { AxiosRequestConfig } from 'axios'

// ✅ Đúng: dùng import type
import type { AxiosRequestConfig } from 'axios'
```

**Vì sao:** `AxiosRequestConfig` chỉ là interface TypeScript, không tồn tại lúc chạy.

### Lỗi 4. Trả kiểu `Promise<T>` sai bằng `z.input<TSchema>` thay vì `z.output<TSchema>`

```ts
// ❌ Nhầm: nếu schema có .transform((s) => new Date(s)), output phải là Date chứ không phải string!
Promise<z.input<TSchema>>

// ✅ Đúng: sau khi parse(), dữ liệu luôn có kiểu z.output<TSchema>
Promise<z.output<TSchema>>
```

**Vì sao:** `schema.parse()` đã chạy xong `.default()` và `.transform()` nên kết quả trả ra là kiểu đầu ra (`z.output`).

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Gom toàn bộ luồng gọi Axios + Zod vào một hàm **`request(config, schema)`** tại `src/api/request.ts`.
- Dùng generic **`<TSchema extends z.ZodType>`** và trả về **`Promise<z.output<TSchema>>`** để TS tự suy luận kiểu.
- Thêm **`requestVoid(config)`** cho các endpoint không trả body (như `DELETE` trả `204`).
- Log chi tiết `z.prettifyError(parsed.error)` chỉ ở `import.meta.env.DEV`, và **luôn `throw` lỗi** để nơi gọi xử lý.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, kết hợp tài liệu gốc của Axios, Zod v4 và TypeScript:

- [Axios: Request Config](https://axios-http.com/docs/req_config): đối chiếu `AxiosRequestConfig` truyền vào `api.request(config)` ở mục 3.1.
- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.ZodType` và `z.output` dùng trong generic constraint ở mục 3.1.
- [TypeScript: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): đối chiếu ràng buộc `<TSchema extends z.ZodType>` ở mục 3.1.

Bài tiếp theo: **24. Tạo lớp lỗi chuẩn hoá (`AppError`, `ApiError`, `ValidationError`)**.
