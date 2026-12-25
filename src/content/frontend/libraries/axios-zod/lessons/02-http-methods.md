---
title: "Các phương thức HTTP: GET, POST, PUT, PATCH, DELETE"
navTitle: "HTTP methods"
level: core
course: axios-zod
part: "Part A: Axios"
order: 2
goals:
  - "Hiểu ý nghĩa của 5 phương thức HTTP dùng hằng ngày (GET, POST, PUT, PATCH, DELETE) trong thao tác CRUD."
  - "Biết gọi đúng cú pháp Axios cho từng phương thức và phân biệt vị trí truyền data vs config."
  - "Phân biệt được PUT (thay thế toàn bộ bản ghi) với PATCH (cập nhật một phần)."
docs:
  - label: "Axios: Getting Started"
    url: "https://axios-http.com/docs/intro"
  - label: "Axios: Request Config"
    url: "https://axios-http.com/docs/req_config"
  - label: "Axios: Response Schema"
    url: "https://axios-http.com/docs/res_schema"
quiz:
  - question: "Khi bạn chỉ muốn đổi riêng trường completed của một Todo từ false sang true, phương thức HTTP nào đúng ngữ nghĩa nhất?"
    options: ["GET", "POST", "PATCH", "DELETE"]
    answer: 2
    explanation: "PATCH dùng để cập nhật một phần bản ghi, còn PUT dùng khi bạn gửi toàn bộ bản ghi mới để thay thế bản cũ."
  - question: "Trong axios.post(url, data, config), tham số thứ 2 là gì?"
    options: ["Query params trên URL", "Body dữ liệu gửi lên server (payload)", "Headers của request", "Thời gian timeout"]
    answer: 1
    explanation: "Với POST, PUT và PATCH, tham số thứ 2 luôn là data (body gửi lên server); config (headers, params, timeout) nằm ở tham số thứ 3."
  - question: "Với axios.delete('/todos/1', config), nếu cần truyền headers hoặc params thì đặt ở tham số thứ mấy?"
    options: ["Tham số thứ 2 (config)", "Tham số thứ 3", "Không thể truyền headers cho DELETE", "Phải nối trực tiếp vào method"]
    answer: 0
    explanation: "GET và DELETE không nhận body ở tham số thứ 2; tham số thứ 2 của chúng chính là object config."
---

## 1. Mục tiêu bài học

- **Hiểu** ý nghĩa của 5 phương thức HTTP cốt lõi (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) tương ứng với thao tác CRUD.
- **Biết** viết đúng cú pháp Axios cho từng phương thức và đặt đúng chỗ tham số `data` / `config`.
- **Phân biệt** được khi nào dùng `PUT` (thay thế toàn bộ) và khi nào dùng `PATCH` (cập nhật một phần).

## 2. Giải thích

### Vì sao HTTP cần nhiều phương thức khác nhau?

Ở bài 01, bạn mới chỉ "đọc" dữ liệu từ server bằng `axios.get()`. Nhưng một ứng dụng quản lý công việc (Todo) hay người dùng (User) không chỉ đọc: bạn phải **thêm mới**, **chỉnh sửa** và **xoá**. Giao thức HTTP quy ước rõ hành động bạn muốn thực hiện bằng **phương thức (method)**, giúp cả frontend lẫn backend nói cùng một ngôn ngữ RESTful API.

Hãy tưởng tượng một **cuốn sổ quản lý công việc ở văn phòng**. `GET` giống như **mở sổ ra xem**. `POST` giống như **ghi thêm một dòng công việc mới** ở cuối sổ. `PUT` giống như **xé trang cũ đi và viết lại một bản đầy đủ thay thế hoàn toàn**. `PATCH` giống như **chỉ dùng bút đánh dấu sửa riêng ô "Đã xong"** mà không đụng tới các ô khác. Còn `DELETE` là **gạch bỏ hẳn dòng đó khỏi sổ**.

### Bảng so sánh 5 phương thức HTTP dùng hằng ngày

| Method | Thao tác CRUD | Ý nghĩa | Tham số trong Axios | Ví dụ endpoint |
| --- | --- | --- | --- | --- |
| `GET` | Read | Lấy dữ liệu | `(url, config?)` | `GET /users`, `GET /users/1` |
| `POST` | Create | Tạo bản ghi mới | `(url, data?, config?)` | `POST /todos` |
| `PUT` | Update (toàn bộ) | Thay thế toàn bộ bản ghi | `(url, data?, config?)` | `PUT /todos/1` |
| `PATCH` | Update (một phần) | Chỉ sửa vài trường | `(url, data?, config?)` | `PATCH /todos/1` |
| `DELETE` | Delete | Xoá bản ghi | `(url, config?)` | `DELETE /todos/1` |

> Ghi chú: Với `POST`, `PUT`, `PATCH`, khi bạn truyền một JavaScript object vào tham số `data`, Axios tự động chuyển sang chuỗi JSON và gắn header `Content-Type: application/json` giúp bạn — không cần gọi `JSON.stringify()` thủ công như `fetch`.

## 3. Cú pháp

### 3.1. Tạo mới bằng `axios.post()`

**Lớp 1. Cú pháp tổng quát**

```ts
const <responseName> = await axios.post<<DataType>>(
  '<urlOrPath>',
  <payloadData>,
  <configObject>,
)
```

> `<DataType>` là chỗ trống, thay bằng kiểu dữ liệu server trả về sau khi tạo (ví dụ `Todo` hoặc `User`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `axios.post` | Gửi HTTP POST để tạo bản ghi mới | Có | hàm |
| `<DataType>` | Kiểu dữ liệu kỳ vọng ở `response.data` (*generic*) | Nên có | kiểu TS |
| `'<urlOrPath>'` | Đường dẫn endpoint nhận dữ liệu tạo mới | Có | `string` |
| `<payloadData>` | Object dữ liệu gửi trong body request | Thường có | `object` |
| `<configObject>` | Cấu hình phụ: `headers`, `timeout`, `params`... | Tuỳ chọn | `AxiosRequestConfig` |

**Đọc từ trái sang phải**

```
const res = await axios.post<Todo>('/todos', { title: 'Buy milk', completed: false }, { timeout: 5000 })
│     │     │     │     │    │     │         │                                        └─ tham số 3: config
│     │     │     │     │    │     │         └─ tham số 2: body gửi lên server
│     │     │     │     │    │     └─ tham số 1: đường dẫn API
│     │     │     │     │    └─ kiểu dữ liệu response.data
│     │     │     │     └─ phương thức POST
│     │     │     └─ thư viện Axios
│     │     └─ chờ server phản hồi
│     └─ biến giữ response (res.data, res.status = 201)
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import axios from 'axios'

const res = await axios.post('https://jsonplaceholder.typicode.com/todos', {
  title: 'Learn Axios POST',
  completed: false,
})
console.log(res.status, res.data) // 201 { id: 201, title: 'Learn Axios POST', ... }
```

**Lớp 3b. Ví dụ thực tế** (có kiểu TypeScript riêng cho dữ liệu gửi lên và dữ liệu nhận về)

```ts
import axios from 'axios'

interface Todo { id: number; userId: number; title: string; completed: boolean }
type CreateTodoInput = Omit<Todo, 'id'> // Server tự sinh id

async function createTodo(input: CreateTodoInput): Promise<Todo> {
  const res = await axios.post<Todo>(
    'https://jsonplaceholder.typicode.com/todos',
    input,
    { timeout: 10000 },
  )
  return res.data
}
```

### 3.2. Cập nhật bằng `axios.put()` và `axios.patch()`

**Lớp 1. Cú pháp tổng quát**

```ts
// Thay thế toàn bộ bản ghi
const <putRes> = await axios.put<<DataType>>('<urlWithId>', <fullPayload>)

// Chỉ cập nhật một hoặc vài trường
const <patchRes> = await axios.patch<<DataType>>('<urlWithId>', <partialPayload>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `'<urlWithId>'` | Đường dẫn trỏ tới bản ghi cụ thể (ví dụ `/todos/1`) | Có | `string` |
| `<fullPayload>` | Toàn bộ object đầy đủ các trường của bản ghi (`PUT`) | Có | `object` đầy đủ |
| `<partialPayload>` | Chỉ những trường cần đổi (`PATCH`, ví dụ `{ completed: true }`) | Có | `Partial<T>` |

**Lớp 3. Ví dụ cụ thể** (so sánh `PUT` và `PATCH` trên cùng một Todo)

```ts
import axios from 'axios'

interface Todo { id: number; userId: number; title: string; completed: boolean }
const todoUrl = 'https://jsonplaceholder.typicode.com/todos/1'

// PUT: gửi đầy đủ tất cả trường
const replaced = await axios.put<Todo>(todoUrl, {
  id: 1,
  userId: 1,
  title: 'Updated full todo',
  completed: true,
})

// PATCH: chỉ gửi trường muốn thay đổi
const toggled = await axios.patch<Todo>(todoUrl, {
  completed: true,
})
console.log(replaced.data.title, toggled.data.completed)
```

### 3.3. Xoá bản ghi bằng `axios.delete()`

**Lớp 1. Cú pháp tổng quát**

```ts
const <resName> = await axios.delete<<DataType>>('<urlWithId>', <configObject>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `axios.delete` | Gửi HTTP DELETE tới tài nguyên cần xoá | Có | hàm |
| `'<urlWithId>'` | Đường dẫn có ID bản ghi (ví dụ `/todos/1`) | Có | `string` |
| `<configObject>` | Tham số thứ 2 là `config` (nếu hiếm khi cần body, đặt vào `{ data: ... }`) | Tuỳ chọn | `AxiosRequestConfig` |

**Lớp 3. Ví dụ cụ thể** (xoá một Todo và kiểm tra status)

```ts
import axios from 'axios'

async function deleteTodo(id: number): Promise<void> {
  const res = await axios.delete(
    `https://jsonplaceholder.typicode.com/todos/${id}`,
    { timeout: 10000 },
  )
  console.log('Deleted status:', res.status) // 200
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Truyền nhầm `headers` hoặc `timeout` vào tham số thứ 2 của `axios.post()`

```ts
// ❌ Sai: object { headers: ... } bị gửi thành BODY của POST, không phải config!
await axios.post('/todos', { headers: { Authorization: 'Bearer token' } })

// ✅ Đúng: body ở tham số 2, config (headers/timeout) ở tham số 3
await axios.post('/todos', { title: 'Buy milk' }, {
  headers: { Authorization: 'Bearer token' },
})
```

**Vì sao:** Chữ ký của `POST`/`PUT`/`PATCH` là `(url, data, config)`, khác với `GET`/`DELETE` là `(url, config)`.

### Lỗi 2. Tự `JSON.stringify()` dữ liệu truyền vào `axios.post()`

```ts
// ❌ Không nên: biến object thành string dễ làm server nhận sai Content-Type
await axios.post('/todos', JSON.stringify({ title: 'Buy milk' }))

// ✅ Đúng: truyền thẳng object để Axios tự serialize và gắn JSON header
await axios.post('/todos', { title: 'Buy milk' })
```

**Vì sao:** Khác với `fetch`, Axios mặc định xử lý chuyển đổi JSON cho object.

### Lỗi 3. Dùng `PUT` khi chỉ muốn sửa 1 trường

```ts
// ❌ Nguy hiểm trên API thật: gửi thiếu title/userId có thể làm server ghi đè thành null/rỗng
await axios.put('/todos/1', { completed: true })

// ✅ Đúng: dùng PATCH khi chỉ cập nhật một phần
await axios.patch('/todos/1', { completed: true })
```

**Vì sao:** Theo quy ước REST, `PUT` thay thế toàn bộ bản ghi nên những trường không gửi kèm có thể bị xoá mất trên backend thật.

### Lỗi 4. Truyền nhầm object `data` thẳng làm tham số thứ 2 của `axios.delete()`

```ts
// ❌ Sai: { id: 1 } bị coi là AxiosRequestConfig, server KHÔNG nhận được body
await axios.delete('/todos', { id: 1 })

// ✅ Đúng: truyền id trên URL (chuẩn REST phổ biến nhất)
await axios.delete('/todos/1')
```

**Vì sao:** Tham số thứ 2 của `axios.delete` là `config`. Nếu backend hiếm khi yêu cầu body trong `DELETE`, phải bọc là `axios.delete('/todos', { data: { id: 1 } })`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- 5 phương thức CRUD hằng ngày: **`GET`** (đọc), **`POST`** (tạo), **`PUT`** (thay thế toàn bộ), **`PATCH`** (cập nhật một phần), **`DELETE`** (xoá).
- Nhớ đúng thứ tự tham số: `GET`/`DELETE` là **`(url, config)`**; `POST`/`PUT`/`PATCH` là **`(url, data, config)`**.
- Truyền thẳng object vào `data`, **không** cần `JSON.stringify()` như `fetch`.
- Dùng `Partial<T>` với `PATCH` và `Omit<T, 'id'>` với `POST` để TypeScript kiểm tra chặt payload.
- Chỉ dùng `PUT` khi gửi đủ trường của bản ghi; nếu chỉ sửa vài trường thì dùng `PATCH`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Getting Started](https://axios-http.com/docs/intro): đối chiếu tổng quan về các phương thức yêu cầu HTTP ở mục 2.
- [Axios: Request Config](https://axios-http.com/docs/req_config): đối chiếu các trường `method`, `url`, `data`, `timeout`, `headers` ở mục 3–4.
- [Axios: Response Schema](https://axios-http.com/docs/res_schema): đối chiếu `res.status` và `res.data` khi tạo/xoá bản ghi ở mục 3.

Bài tiếp theo: **03. Tuỳ chọn request (`params`, `headers`, `data`, `timeout`)**.
