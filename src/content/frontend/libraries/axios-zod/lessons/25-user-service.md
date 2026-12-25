---
title: "Thực hành tổng hợp: Xây dựng userService.ts chuẩn production"
navTitle: "User service example"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 25
goals:
  - "Biết ráp nối đủ 4 mảnh đã học: schemas/user.ts, api/client.ts, api/request.ts và api/services/userService.ts."
  - "Biết xây dựng đủ thao tác CRUD an toàn runtime (list, getById, create, update, remove) kèm AbortSignal."
  - "Biết dùng z.infer và .omit() / .partial() để tách rõ kiểu dữ liệu đọc về và payload gửi lên."
docs:
  - label: "Axios: The Axios Instance"
    url: "https://axios-http.com/docs/instance"
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Khi tạo payload cho hàm userService.create(input), schema nào nên dùng để kiểm tra input trước khi gửi POST?"
    options: ["UserSchema (bắt buộc cả id)", "CreateUserSchema = UserSchema.omit({ id: true })", "UsersListSchema", "z.unknown()"]
    answer: 1
    explanation: "Khi tạo mới, ID thường do server tự sinh nên cần dùng .omit({ id: true }) cho payload gửi lên."
  - question: "Trong hàm userService.list(params, signal), việc nhận thêm tham số tuỳ chọn signal?: AbortSignal giúp ích gì?"
    options: ["Cho phép component huỷ request khi người dùng gõ nhanh ô tìm kiếm hoặc rời trang", "Tự động cache danh sách user", "Tự động phân trang", "Thay thế timeout"]
    answer: 0
    explanation: "Nhờ truyền tiếp signal xuống request(), UI có thể chủ động abort request cũ để tránh race condition."
  - question: "Nếu endpoint thật trả về { users: [...], total: 100 } (như DummyJSON), userService.list() nên khai báo schema như thế nào?"
    options: ["z.array(UserSchema)", "z.object({ users: z.array(UserSchema), total: z.number() })", "z.number()", "z.string()"]
    answer: 1
    explanation: "Schema response phải khớp chính xác toàn bộ cấu trúc JSON trả về từ endpoint đó."
---

## 1. Mục tiêu bài học

- **Biết** ghép trọn bộ kiến trúc từ bài 22–24 thành một module **`userService.ts`** hoàn chỉnh chạy được với JSONPlaceholder.
- **Biết** thiết kế đủ 5 hàm CRUD (**`list`**, **`getById`**, **`create`**, **`update`**, **`remove`**) có validate cả đầu vào lẫn đầu ra.
- **Biết** giữ file schema và file service sạch sẽ, không dính bất kỳ logic UI Vue nào.

## 2. Giải thích

### Vì sao làm hẳn một bài mẫu hoàn chỉnh `userService.ts`?

Trong thực tế đi làm, khi nhận một tính năng mới (ví dụ quản lý `Users`, `Posts` hoặc `Products`), bạn sẽ lặp lại đúng một khuôn mẫu duy nhất cho mọi tài nguyên. Bài này gom toàn bộ lý thuyết Part A, B và bài 22–24 lại thành một bản thiết kế mẫu có thể copy thẳng vào dự án thật của bạn.

Hãy tưởng tượng bạn **mở một chi nhánh thư viện mới**. Ở các bài trước, bạn đã chế tạo xong từng món: xe chở sách (`client.ts`), máy quét mã vạch (`Zod`), cổng kiểm duyệt tự động (`request.ts`) và mẫu phiếu báo lỗi (`errors.ts`). Bài này là lúc bạn **vận hành trọn gói một quầy mượn–trả hoàn chỉnh (`userService.ts`)** cho riêng mảng độc giả `User`. Sau này cần thêm `postService.ts` hay `todoService.ts`, bạn chỉ việc nhân bản đúng khuôn mẫu này.

### Sơ đồ luồng dữ liệu hoàn chỉnh của `userService`

```text
Component Vue (UsersView.vue)
  │  gọi userService.list({ q }, controller.signal)
  ▼
userService.ts (validate input nếu là create/update)
  │  gọi request({ url: '/users', params, signal }, UsersListSchema)
  ▼
request.ts (api.request<unknown> → schema.parse → normalizeError)
  │  dùng instance api (baseURL, timeout, interceptors)
  ▼
Server API (https://jsonplaceholder.typicode.com/users)
```

### Bảng tóm tắt 5 hàm CRUD trong `userService`

| Hàm | Method & URL | Schema đầu vào | Schema đầu ra | Kiểu trả về |
| --- | --- | --- | --- | --- |
| `list(params?, signal?)` | `GET /users` | — | `UsersListSchema` | `Promise<User[]>` |
| `getById(id, signal?)` | `GET /users/:id` | — | `UserSchema` | `Promise<User>` |
| `create(input)` | `POST /users` | `CreateUserSchema` | `UserSchema` | `Promise<User>` |
| `update(id, input)` | `PATCH /users/:id` | `UpdateUserSchema` | `UserSchema` | `Promise<User>` |
| `remove(id)` | `DELETE /users/:id` | — | `requestVoid` | `Promise<void>` |

## 3. Cú pháp

### 3.1. File schema `src/schemas/user.ts`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/schemas/<resource>.ts
import * as z from 'zod'

export const <Model>Schema = z.object({ /* các trường API */ })
export const <Model>ListSchema = z.array(<Model>Schema)
export const Create<Model>Schema = <Model>Schema.omit({ id: true })
export const Update<Model>Schema = Create<Model>Schema.partial()

export type <Model> = z.infer<typeof <Model>Schema>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `UserSchema` | Khuôn mẫu đầy đủ của 1 bản ghi `User` từ API | Có | `ZodObject` |
| `UsersListSchema` | Khuôn mẫu cho endpoint trả về danh sách `User[]` | Có | `ZodArray` |
| `CreateUserSchema` | Bỏ `id` để kiểm tra payload khi tạo mới | Có | `ZodObject` |
| `UpdateUserSchema` | Chuyển các trường thành optional cho `PATCH` | Có | `ZodObject` |

**Đọc từ trái sang phải**

```
const user = await userService.create({ name: 'Leanne', email: 'leanne@example.com' })
│     │            │           │      └─ được CreateUserSchema kiểm tra TRƯỚC khi gửi POST
│     │            │           └─ gửi POST /users qua helper request()
│     │            └─ object service gom trọn CRUD của domain User
│     └─ kết quả đã qua UserSchema.parse() nên có đầy đủ id, name, email
└─ biến TS kiểu User
```

**Lớp 3a. Ví dụ tối thiểu** (`src/schemas/user.ts` khớp JSONPlaceholder)

```ts
// src/schemas/user.ts
import * as z from 'zod'

export const UserSchema = z.object({
  id: z.number(),
  name: z.string().trim().min(2, { error: 'Tên tối thiểu 2 ký tự.' }),
  username: z.string().trim().min(2),
  email: z.email({ error: 'Email không hợp lệ.' }),
  phone: z.string().optional(),
  website: z.string().optional(),
})

export const UsersListSchema = z.array(UserSchema)
export const CreateUserSchema = UserSchema.omit({ id: true })
export const UpdateUserSchema = CreateUserSchema.partial()

export type User = z.infer<typeof UserSchema>
export type CreateUserInput = z.input<typeof CreateUserSchema>
export type UpdateUserInput = z.input<typeof UpdateUserSchema>
```

**Lớp 3b. Ví dụ thực tế** (khi endpoint có object `address` lồng nhau)

```ts
// Mở rộng UserSchema với AddressSchema (như bài 13)
export const AddressSchema = z.object({
  street: z.string(),
  city: z.string(),
})

export const DetailedUserSchema = UserSchema.extend({
  address: AddressSchema,
})
```

### 3.2. File service `src/api/services/userService.ts`

**Lớp 1. Cú pháp tổng quát**

```ts
import { request, requestVoid } from '@/api/request'
import { <Schemas> } from '@/schemas/<resource>'

export const <resource>Service = {
  list: (signal?: AbortSignal) => request({ url: '/<resource>', signal }, <ListSchema>),
  getById: (id: number, signal?: AbortSignal) =>
    request({ url: `/<resource>/${id}`, signal }, <ItemSchema>),
  create: (input: Create<Model>Input) => {
    const body = Create<Model>Schema.parse(input)
    return request({ method: 'POST', url: '/<resource>', data: body }, <ItemSchema>)
  },
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `list` / `getById` | Đọc danh sách hoặc 1 bản ghi, hỗ trợ huỷ qua `signal` | Có | `Promise<User[]>` / `Promise<User>` |
| `CreateUserSchema.parse(input)` | Chặn payload sai ngay phía client trước khi tốn 1 HTTP request | Nên có | object sạch |
| `requestVoid(...)` | Thực hiện `DELETE` không yêu cầu body JSON trả về | Có | `Promise<void>` |

**Lớp 3. Ví dụ cụ thể** (`src/api/services/userService.ts` hoàn chỉnh)

```ts
// src/api/services/userService.ts
import { request, requestVoid } from '@/api/request'
import {
  CreateUserSchema, UpdateUserSchema, UserSchema, UsersListSchema,
  type CreateUserInput, type UpdateUserInput, type User,
} from '@/schemas/user'

export const userService = {
  list: (signal?: AbortSignal): Promise<User[]> =>
    request({ url: '/users', signal }, UsersListSchema),
  getById: (id: number, signal?: AbortSignal): Promise<User> =>
    request({ url: `/users/${id}`, signal }, UserSchema),
  create: (input: CreateUserInput): Promise<User> =>
    request({ method: 'POST', url: '/users', data: CreateUserSchema.parse(input) }, UserSchema),
  update: (id: number, input: UpdateUserInput): Promise<User> =>
    request({ method: 'PATCH', url: `/users/${id}`, data: UpdateUserSchema.parse(input) }, UserSchema),
  remove: (id: number): Promise<void> =>
    requestVoid({ method: 'DELETE', url: `/users/${id}` }),
}
```

### 3.3. Chú ý thực tế với `JSONPlaceholder` khi thử `POST` / `PATCH`

JSONPlaceholder là API giả lập miễn phí: khi bạn gọi `POST /users`, nó trả lại dữ liệu kèm `id: 11` nhưng **không lưu thật** vào database, và một số trường tuỳ chọn như `username` hoặc `website` nếu không gửi sẽ không có trong response. Khi kiểm thử với JSONPlaceholder, hãy giữ các trường tuỳ chọn ở `.optional()` hoặc thử với `TodoSchema` ngắn gọn trước.

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `z.url()` quá chặt với `website` của JSONPlaceholder

```ts
// Thực tế JSONPlaceholder trả: website: 'hildegard.org' (KHÔNG có https://!)
// ❌ Nếu viết z.url() sẽ bị ZodError ngay trên dữ liệu mẫu!
website: z.url()

// ✅ Đúng: xem JSON thật trước rồi chọn rule khớp (z.string().optional())
website: z.string().optional()
```

**Vì sao:** `z.url()` yêu cầu có protocol `http://` hoặc `https://` — kiểm tra JSON thật trước khi viết schema giúp tránh chặn nhầm dữ liệu hợp lệ.

### Lỗi 2. Quên validate input ở `create()` / `update()` trước khi gửi lên server

```ts
// ❌ Thiếu: gửi thẳng input có thể chứa email sai hoặc tên rỗng lên API
create: (input: CreateUserInput) => request({ method: 'POST', url: '/users', data: input }, UserSchema)

// ✅ Đúng: parse input trước để fail sớm ngay tại client
create: (input: CreateUserInput) => {
  const data = CreateUserSchema.parse(input)
  return request({ method: 'POST', url: '/users', data }, UserSchema)
}
```

**Vì sao:** Chặn dữ liệu sai trước khi gửi giúp tiết kiệm request và đảm bảo chuỗi đã được `.trim()`.

### Lỗi 3. Khai báo kiểu `id: number` cứng khi backend trả UUID string

```ts
// ❌ Sai: nếu backend dùng UUID như '550e8400-e29b-...' thì z.number() sẽ fail toàn bộ
id: z.number()

// ✅ Đúng: dùng z.uuid() (Zod v4) cho UUID hoặc z.number() cho ID tăng dần
id: z.uuid()
```

**Vì sao:** Luôn bám sát đặc tả API thật của backend thay vì đoán.

### Lỗi 4. Trộn `ref()` của Vue vào bên trong `userService.ts`

```ts
// ❌ Sai: service giữ state UI sẽ gây đụng dữ liệu khi nhiều component cùng gọi
const users = ref<User[]>([])
export const userService = { users, async list() { /* ... */ } }

// ✅ Đúng: state nằm ở composable (bài 26) hoặc Pinia store; service chỉ trả Promise
```

**Vì sao:** Giữ `userService` thuần tuý giúp dễ tái sử dụng và dễ viết unit test.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Một domain hoàn chỉnh gồm đúng 2 file tách biệt: **`src/schemas/user.ts`** (schema + `z.infer`) và **`src/api/services/userService.ts`** (CRUD qua `request()`).
- Dùng **`.omit({ id: true })`** cho `CreateUserSchema` và **`.partial()`** cho `UpdateUserSchema` để không lặp code.
- Validate cả **input trước khi gửi** (`POST`/`PATCH`) lẫn **output khi nhận về**.
- Luôn kiểm tra **mẫu JSON thực tế** của backend trước khi khoá chặt rule (như `website` của JSONPlaceholder không có `https://`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, kết hợp tài liệu gốc của Axios và Zod v4:

- [Axios: The Axios Instance](https://axios-http.com/docs/instance): đối chiếu việc tái sử dụng instance `api` thông qua `request.ts` ở mục 2–3.
- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `.omit()`, `.partial()`, `.extend()` dùng cho `CreateUserSchema`/`UpdateUserSchema` ở mục 3.1.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `z.infer` và `z.input` ở mục 3.1.

Bài tiếp theo: **26. Composable `useAsync()` quản lý loading / error / data / abort**.
