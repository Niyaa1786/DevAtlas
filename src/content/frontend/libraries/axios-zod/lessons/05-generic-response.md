---
title: "Typing response với Generic: axios.get<T>() và AxiosResponse<T>"
navTitle: "Typing responses"
level: core
course: axios-zod
part: "Part A: Axios"
order: 5
goals:
  - "Hiểu generic <T> trong Axios khai báo kiểu của response.data chứ không phải toàn bộ response."
  - "Biết typing response bọc trong cấu trúc chung của backend (ví dụ ApiResponse<T>) và dùng AxiosResponse<T>."
  - "Nhớ rõ giới hạn: generic chỉ kiểm tra lúc viết code (compile-time), không kiểm tra dữ liệu thật lúc chạy."
docs:
  - label: "Axios: Response Schema"
    url: "https://axios-http.com/docs/res_schema"
  - label: "Axios: Getting Started"
    url: "https://axios-http.com/docs/intro"
  - label: "TypeScript: Generics"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
quiz:
  - question: "Khi bạn gọi const res = await api.get<User[]>('/users'), biến res có kiểu TypeScript là gì?"
    options: ["User[]", "AxiosResponse<User[]>", "Promise<User[]>", "User"]
    answer: 1
    explanation: "res là cả object response (AxiosResponse<User[]>), còn thuộc tính res.data mới có kiểu User[]."
  - question: "Nếu server thật trả về { data: User[], total: 10 }, bạn nên truyền kiểu gì vào api.get<...>()?"
    options: ["api.get<User[]>", "api.get<ApiResponse<User[]>> với interface ApiResponse<T> { data: T; total: number }", "api.get<number>", "api.get<object>"]
    answer: 1
    explanation: "Generic trong Axios phải mô tả đúng toàn bộ JSON body mà server trả về trong response.data."
  - question: "Nếu bạn viết api.get<User>('/users/1') nhưng server bất ngờ trả về { fullName: 'Leanne' } thay vì { name: 'Leanne' }, TypeScript có báo lỗi lúc chạy không?"
    options: ["Có, TypeScript chặn ngay trên trình duyệt", "Không, kiểu TS biến mất khi chạy nên res.data.name sẽ âm thầm là undefined", "Axios tự chuyển fullName sang name", "Trình duyệt tự báo lỗi 500"]
    answer: 1
    explanation: "Generic chỉ giúp gợi ý code lúc phát triển (compile-time). Muốn kiểm tra dữ liệu thật lúc chạy (runtime), bạn cần Zod (học ở Part B và C)."
---

## 1. Mục tiêu bài học

- **Hiểu** generic `<T>` trong `api.get<T>()` mô tả kiểu dữ liệu của **`res.data`**, còn cả biến `res` có kiểu `AxiosResponse<T>`.
- **Biết** tạo wrapper generic kiểu `ApiResponse<T>` / `PaginatedResponse<T>` cho các backend trả dữ liệu có lớp bọc.
- **Hiểu rõ** giới hạn của generic: chỉ kiểm tra lúc viết code, **không** thay thế bước validate runtime bằng Zod.

## 2. Giải thích

### Generic trong Axios là gì?

Ở bài 01, bạn đã thấy dòng `axios.get<User[]>('/users')`. Nếu không truyền `<User[]>`, TypeScript không biết server sẽ trả về thứ gì, nên kiểu gợi ý của `res.data` thường không giúp bạn tự hoàn thành `.name`, `.email` hay bắt lỗi gõ nhầm `.usernaem`. Generic `<T>` giống như cách bạn nói trước với TypeScript: *"Món hàng bên trong hộp `res.data` có hình dạng `User[]` nhé"*.

Hãy tưởng tượng một **chiếc hộp giao hàng có nhãn mô tả bên ngoài**. Cả chiếc hộp là **`AxiosResponse<T>`** (gồm băng dính `headers`, mã vận đơn `status`, và đồ bên trong `data`). Generic **`<T>`** chính là **tờ nhãn dán ngoài hộp** ghi *"Bên trong là 10 cuốn sách (`Post[]`)"*. Nhân viên kho (TypeScript) tin vào tờ nhãn đó để sắp xếp kệ dễ dàng — nhưng tờ nhãn **không** mở hộp ra kiểm tra thật! Nếu người gửi bỏ nhầm gạch vào hộp, phải tới lúc bạn dùng **Zod** (nhân viên kiểm hàng runtime ở Part B–C) mới phát hiện được.

### Vì sao cần `ApiResponse<T>`?

Rất nhiều backend thực tế không trả thẳng mảng `[...]` như JSONPlaceholder, mà bọc dữ liệu vào một khung chung, ví dụ: `{ success: true, data: [...], total: 50 }`. Nếu mỗi endpoint lại viết tay một interface mới lặp đi lặp lại `success`, `total`, bạn sẽ rất mỏi tay. Tạo một interface generic `PaginatedResponse<T>` giúp tái sử dụng sạch sẽ cho cả `User`, `Post`, lẫn `Todo`.

### So sánh nhanh: Có generic vs Không có generic

| Tiêu chí | `api.get('/users')` | `api.get<User[]>('/users')` |
| --- | --- | --- |
| Gợi ý IDE cho `res.data` | Không rõ thuộc tính bên trong | Tự gợi ý `id`, `name`, `email` |
| Bắt lỗi gõ sai tên trường | Không | Báo đỏ ngay trong VS Code |
| Kiểm tra dữ liệu thật lúc chạy | Không | **Cũng không** (cần Zod!) |

## 3. Cú pháp

### 3.1. Truyền generic cơ bản cho phương thức Axios

**Lớp 1. Cú pháp tổng quát**

```ts
import type { AxiosResponse } from 'axios'

const <resName>: AxiosResponse<<DataType>> = await api.get<<DataType>>('<urlOrPath>')
const <dataName>: <DataType> = <resName>.data
```

> `<DataType>` là chỗ trống, thay bằng kiểu thật như `User`, `User[]`, hoặc `Todo`. Lưu ý dùng `import type` vì `AxiosResponse` chỉ là kiểu TypeScript, sẽ bị xoá gọn khi build.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `AxiosResponse<T>` | Kiểu đầy đủ của object response mà Axios trả về | Tuỳ chọn (TS tự suy luận) | generic type |
| `api.get<DataType>` | Khai báo kiểu kỳ vọng cho riêng thuộc tính `res.data` | Nên có | generic method |
| `<resName>.data` | Dữ liệu JSON đã parse, có kiểu đúng bằng `<DataType>` | Có (khi lấy dữ liệu) | `<DataType>` |

**Đọc từ trái sang phải**

```
const res = await api.get<User[]>('/users') // res có kiểu AxiosResponse<User[]>
│     │     │     │   │   │       └─ endpoint tương đối
│     │     │     │   │   └─ kiểu của RIÊNG res.data (không phải của res)
│     │     │     │   └─ phương thức HTTP GET
│     │     │     └─ instance tạo bằng axios.create()
│     │     └─ chờ Promise hoàn thành
│     └─ object chứa { data, status, headers, config }
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { api } from '@/api/client'

interface User { id: number; name: string; email: string }

const res = await api.get<User>('/users/1')
console.log(res.status)    // 200
console.log(res.data.name) // TS hiểu kiểu string
```

**Lớp 3b. Ví dụ thực tế** (dùng với `POST` — generic kiểu response có thể khác payload gửi lên)

```ts
import { api } from '@/api/client'

interface Todo { id: number; userId: number; title: string; completed: boolean }
type CreateTodoPayload = Omit<Todo, 'id'>

export async function createTodo(payload: CreateTodoPayload): Promise<Todo> {
  // Tham số 1 kiểu response là <Todo>, payload gửi lên là CreateTodoPayload
  const res = await api.post<Todo>('/todos', payload)
  return res.data
}
```

### 3.2. Dùng wrapper generic `PaginatedResponse<T>` / `ApiResponse<T>`

**Lớp 1. Cú pháp tổng quát**

```ts
interface <WrapperName><<ItemType>> {
  data: <ItemType>
  <metaField>: <MetaType>
}

const <resName> = await api.get<<WrapperName><<DataType>>>('<urlOrPath>')
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<WrapperName><ItemType>` | Interface bọc chung (ví dụ `ApiResponse<T>`, `PaginatedResponse<T>`) | Có | generic interface |
| `data: <ItemType>` | Phần dữ liệu chính thay đổi theo từng endpoint | Có | `<ItemType>` |
| `<metaField>` | Thông tin đi kèm từ backend (`total`, `page`, `message`...) | Tuỳ backend | `number` / `string` |

**Lớp 3. Ví dụ cụ thể** (cấu trúc trả về giống DummyJSON `/users` có `users`, `total`, `skip`, `limit`)

```ts
// src/types/api.ts
export interface ApiListResponse<T> {
  items: T[]
  total: number
  page: number
}

// src/api/userApi.ts
import { api } from '@/api/client'
import type { ApiListResponse } from '@/types/api'

interface User { id: number; name: string }

export async function fetchUserPage(page: number): Promise<ApiListResponse<User>> {
  const res = await api.get<ApiListResponse<User>>('/users', { params: { page } })
  return res.data // { items: User[], total: number, page: number }
}
```

> Ghi chú: Trong TypeScript + Axios, `api.post<TResponse, AxiosResponse<TResponse>, TBody>` còn nhận tới 3 tham số generic, nhưng ở 99% tình huống thực tế bạn chỉ cần truyền tham số đầu tiên `<TResponse>` là đủ rõ và gọn.

### 3.3. Ví dụ thực tế: Bọc thành service function để UI không chạm `AxiosResponse`

Thay vì để component Vue đọc `res.data`, hãy bóc `.data` ngay trong tầng service (`src/api/postApi.ts`). Nhờ vậy component chỉ làm việc trực tiếp với `Post[]` / `Post`:

```ts
// src/api/postApi.ts
import { api } from '@/api/client'

export interface Post {
  id: number
  userId: number
  title: string
  body: string
}

export async function getPostsByUser(userId: number): Promise<Post[]> {
  const res = await api.get<Post[]>('/posts', { params: { userId } })
  return res.data
}

export async function getPostById(id: number): Promise<Post> {
  const res = await api.get<Post>(`/posts/${id}`)
  return res.data
}
```

Cách tách này giúp sau này ở **Part C**, khi bạn thay `return res.data` bằng `return PostSchema.parse(res.data)` (Zod), toàn bộ component Vue ở ngoài **không cần sửa một dòng nào**.

## 4. Lỗi thường gặp

### Lỗi 1. Nhầm `api.get<User[]>()` trả về thẳng `User[]`

```ts
// ❌ Sai: res là AxiosResponse<User[]>, không phải mảng User[]
const users: User[] = await api.get<User[]>('/users')

// ✅ Đúng: đọc qua res.data
const res = await api.get<User[]>('/users')
const users: User[] = res.data
```

**Vì sao:** Trừ khi bạn cố tình viết response interceptor bóc sẵn `.data`, mọi lời gọi Axios luôn trả về `AxiosResponse<T>`.

### Lỗi 2. Quên lớp bọc `data` khi backend trả JSON lồng nhau

```ts
// ❌ Sai: nếu server trả { items: [...], total: 10 }, viết User[] sẽ sai kiểu thực tế
const res = await api.get<User[]>('/users')
console.log(res.data.length) // Runtime: undefined!

// ✅ Đúng: mô tả đúng cấu trúc thật của JSON response
const res = await api.get<ApiListResponse<User>>('/users')
console.log(res.data.items.length)
```

**Vì sao:** TypeScript chỉ tin vào generic bạn viết; nó không biết JSON thật từ server có hình dạng thế nào.

### Lỗi 3. Dùng `import { AxiosResponse }` thay vì `import type`

```ts
// Có thể gây lỗi với verbatimModuleSyntax trong tsconfig strict
import { AxiosResponse } from 'axios'

// ✅ Đúng: dùng import type cho các kiểu chỉ dùng lúc biên dịch
import type { AxiosResponse } from 'axios'
```

**Vì sao:** Trong dự án Vite + TS strict hiện đại, `import type` đảm bảo trình biên dịch xoá sạch import không cần thiết ở bản build JS.

### Lỗi 4. Đặt niềm tin tuyệt đối vào generic mà bỏ qua Zod

```ts
// ❌ Hiểu nhầm: "Đã viết <User> thì chắc chắn email không bao giờ bị null"
const res = await api.get<User>('/users/1')
console.log(res.data.email.toLowerCase()) // Có thể crash TypeError nếu server trả null!

// ✅ Tư duy đúng: với API thật quan trọng, validate bằng Zod (học ở Part B–C)
```

**Vì sao:** Mọi generic TypeScript bị xoá hoàn toàn khi biên dịch sang JavaScript chạy trên trình duyệt.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `api.get<T>(url)` trả về **`AxiosResponse<T>`** — dữ liệu JSON nằm trong **`res.data`** với kiểu **`T`**.
- Luôn dùng `import type { AxiosResponse } from 'axios'` trong dự án TypeScript strict.
- Với backend có cấu trúc bọc chung, hãy tạo generic interface dùng lại như `ApiListResponse<T>`.
- Đừng nhầm lẫn: generic **`<T>` chỉ có tác dụng lúc viết code**, **không** kiểm tra dữ liệu thật lúc chạy (việc đó dành cho Zod).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios và TypeScript. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Response Schema](https://axios-http.com/docs/res_schema): đối chiếu cấu trúc `AxiosResponse` (`data`, `status`, `headers`, `config`) ở mục 2–3.
- [Axios: Getting Started](https://axios-http.com/docs/intro): đối chiếu các lời gọi phương thức cơ bản ở mục 3.1.
- [TypeScript: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): đối chiếu khái niệm generic type `<T>` dùng trong `ApiListResponse<T>` ở mục 3.2.

Bài tiếp theo: **06. Request Interceptor (gắn token và xử lý trước khi gửi request)**.
