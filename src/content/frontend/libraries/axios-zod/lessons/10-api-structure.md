---
title: "Tổ chức tầng API sạch sẽ: client.ts, endpoints và services/"
navTitle: "API layer structure"
level: core
course: axios-zod
part: "Part A: Axios"
order: 10
goals:
  - "Hiểu vì sao phải tách tầng gọi API (client, services, types) ra khỏi component giao diện."
  - "Biết dựng cấu trúc thư mục src/api/ chuẩn, dễ mở rộng cho các tài nguyên User, Post, Todo."
  - "Biết kết hợp tất cả kiến thức Part A (instance, generic, interceptor, AbortSignal, error helper) thành một luồng hoàn chỉnh."
docs:
  - label: "Axios: The Axios Instance"
    url: "https://axios-http.com/docs/instance"
  - label: "Axios: Interceptors"
    url: "https://axios-http.com/docs/interceptors"
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
quiz:
  - question: "Trong cấu trúc tách lớp chuẩn, file nào chịu trách nhiệm gọi axios.create() và gắn interceptor?"
    options: ["Từng component Vue", "src/api/client.ts", "src/types/user.ts", "src/main.ts"]
    answer: 1
    explanation: "Tập trung axios.create() và interceptor trong duy nhất src/api/client.ts giúp mọi service dùng chung một cấu hình nhất quán."
  - question: "Component Vue nên làm việc trực tiếp với thứ nào sau đây?"
    options: ["axios.get('https://...') kèm chuỗi URL cứng", "Hàm service như userService.getUsers() trả về Promise<User[]>", "AxiosHeaders và cấu hình baseURL", "Đối tượng AxiosError thô chưa xử lý"]
    answer: 1
    explanation: "Component chỉ nên lo hiển thị UI (loading / error / empty / data) và gọi hàm service; mọi chi tiết HTTP nằm gọn trong tầng src/api/."
  - question: "Lợi ích lớn nhất khi tách riêng file src/api/services/todoService.ts khi chuẩn bị sang Part B & C (Zod) là gì?"
    options: ["Chạy nhanh hơn trên trình duyệt", "Bạn có thể thêm bước validate Zod ngay bên trong service mà KHÔNG cần sửa code của component UI", "Không cần viết TypeScript nữa", "Tự động cache kết quả vào localStorage"]
    answer: 1
    explanation: "Tầng service tạo ranh giới sạch giữa dữ liệu mạng và giao diện — đổi cách fetch hay thêm Zod đều gói gọn trong đúng một file."
---

## 1. Mục tiêu bài học

- **Hiểu** lợi ích của việc tách biệt hoàn toàn tầng API khỏi component UI trong dự án thực tế.
- **Biết** tổ chức thư mục `src/api/` rõ ràng gồm `client.ts`, `errorMessage.ts` và các file service theo domain (`userService.ts`, `todoService.ts`).
- **Biết** ráp nối trọn bộ kỹ năng Part A (instance, generic, interceptor, `AbortSignal`, error helper) sẵn sàng đón Zod ở Part B–C.

## 2. Giải thích

### Vì sao không gọi thẳng `axios.get()` trong component Vue?

Ở những bài đầu, gọi thẳng `axios.get('https://...')` trong `<script setup>` giúp bạn học nhanh cú pháp. Nhưng trong một dự án có 15 màn hình cùng cần lấy danh sách `User`, nếu nhúng URL và cấu hình Axios thẳng vào từng `.vue`, bạn sẽ gặp 3 rắc rối lớn: **lặp code** khắp nơi, **khó kiểm soát lỗi** đồng nhất, và mỗi khi backend đổi URL `/users` thành `/v2/users` bạn phải lục tung cả thư mục `views/` và `components/`.

Hãy tưởng tượng một **nhà hàng chuyên nghiệp**. Người phục vụ ở ngoài sảnh (component `.vue`) chỉ nhận yêu cầu từ khách và mang món ăn ra bàn (`loading` / `error` / `data`); họ **không** tự chạy ra chợ mua nguyên liệu hay tự nêm gia vị. Bộ phận **bếp (`src/api/services/`)** lo chế biến từng món (`userService`, `todoService`). Còn **kho nguyên liệu chung (`src/api/client.ts`)** quản lý đầu mối giao hàng (`baseURL`), thẻ ra vào (`request interceptor`), kiểm tra hàng lỗi (`response interceptor`) và thời gian chờ (`timeout`).

### Sơ đồ phân lớp thư mục `src/api/`

```text
src/
├─ api/
│  ├─ client.ts           # axios.create(), timeout, request/response interceptors
│  ├─ errorMessage.ts     # getApiErrorMessage(error) dùng axios.isAxiosError()
│  └─ services/
│     ├─ userService.ts   # getUsers, getUserById
│     ├─ postService.ts   # getPosts, getPostById
│     └─ todoService.ts   # getTodos, createTodo, toggleTodo, deleteTodo
├─ types/
│  └─ models.ts           # interface User, Post, Todo dùng chung
└─ views/
   └─ UsersView.vue       # Chỉ gọi userService + quản lý UI states
```

### Bảng phân vai rõ ràng giữa các lớp

| Lớp | Chịu trách nhiệm | KHÔNG làm gì |
| --- | --- | --- |
| `src/api/client.ts` | Tạo instance, `baseURL`, `timeout`, interceptors | Không biết gì về `User`, `Todo` hay giao diện Vue |
| `src/api/services/*.ts` | Gọi endpoint cụ thể, nhận `signal`, bóc `.data` | Không lưu `ref()` UI, không gọi `alert()` / toast |
| `src/views/*.vue` / Store | Quản lý `isLoading`, `errorMessage`, `data`, huỷ ở `onUnmounted` | Không viết chuỗi URL cứng hay `axios.create()` |

## 3. Cú pháp

### 3.1. File `src/api/client.ts` tổng hợp (từ bài 04, 06, 07)

**Lớp 1. Cú pháp tổng quát**

```ts
// src/api/client.ts
import axios from 'axios'

export const <instanceName> = axios.create({
  baseURL: <baseUrlFromEnv>,
  timeout: <timeoutMs>,
  headers: { Accept: 'application/json' },
})

<instanceName>.interceptors.request.use((config) => {
  // Gắn token động nếu có
  return config
})

<instanceName>.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(error),
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `export const <instanceName>` | Một instance duy nhất export cho mọi service dùng chung | Có | `AxiosInstance` |
| `<baseUrlFromEnv>` | Địa chỉ API lấy từ `import.meta.env.VITE_API_BASE_URL` | Nên có | `string` |
| `interceptors.request` | Nơi gắn token `Authorization` động trước mỗi request | Tuỳ dự án | hàm chặn |
| `interceptors.response` | Nơi xử lý lỗi chung (`401`, `500`) trước khi đẩy ra service | Tuỳ dự án | hàm chặn |

**Lớp 3. Ví dụ cụ thể** (`src/api/client.ts` gọn, đúng chuẩn TypeScript strict)

```ts
// src/api/client.ts
import axios from 'axios'

export const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  try {
    const token = window.localStorage.getItem('access_token')
    if (token) config.headers.set('Authorization', `Bearer ${token}`)
  } catch {
    // Bỏ qua nếu môi trường chặn localStorage
  }
  return config
})
```

### 3.2. Gom nhóm hàm theo domain trong `src/api/services/<resource>Service.ts`

**Lớp 1. Cú pháp tổng quát**

```ts
// src/api/services/<resource>Service.ts
import { api } from '@/api/client'
import type { <ModelType> } from '@/types/models'

export const <resource>Service = {
  async list(signal?: AbortSignal): Promise<<ModelType>[]> {
    const res = await api.get<<ModelType>[]>('/<resource>', { signal })
    return res.data
  },
  async getById(id: number, signal?: AbortSignal): Promise<<ModelType>> {
    const res = await api.get<<ModelType>>(`/<resource>/${id}`, { signal })
    return res.data
  },
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<resource>Service` | Object gom mọi hàm API liên quan tới một tài nguyên (User, Todo, Post) | Có | object module |
| `signal?: AbortSignal` | Cho phép component huỷ request khi rời trang hoặc gõ nhanh | Nên có | `AbortSignal \| undefined` |
| `return res.data` | Bóc `.data` ngay trong service để UI chỉ thấy dữ liệu sạch | Có | `<ModelType>` |

**Đọc từ trái sang phải**

```
const users = await userService.list(controller.signal)
│     │             │           │    └─ tín hiệu để huỷ request khi rời màn hình
│     │             │           └─ hàm service trả về Promise<User[]> (đã bóc .data)
│     │             └─ module gom toàn bộ thao tác API cho User
│     └─ chờ kết quả
└─ biến nhận thẳng kiểu User[], không chạm tới AxiosResponse
```

**Lớp 3. Ví dụ cụ thể** (`src/api/services/todoService.ts` đủ CRUD cơ bản)

```ts
// src/api/services/todoService.ts
import { api } from '@/api/client'

export interface Todo { id: number; userId: number; title: string; completed: boolean }

export const todoService = {
  async list(signal?: AbortSignal): Promise<Todo[]> {
    const res = await api.get<Todo[]>('/todos', { params: { _limit: 10 }, signal })
    return res.data
  },
  async create(input: Omit<Todo, 'id'>): Promise<Todo> {
    const res = await api.post<Todo>('/todos', input)
    return res.data
  },
  async toggle(id: number, completed: boolean): Promise<Todo> {
    const res = await api.patch<Todo>(`/todos/${id}`, { completed })
    return res.data
  },
  async remove(id: number): Promise<void> {
    await api.delete(`/todos/${id}`)
  },
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Để `service` trực tiếp sửa `ref` của component hoặc hiện `toast`

```ts
// ❌ Sai: gắn chặt tầng API vào giao diện, không tái sử dụng được cho Store hay test
export async function loadTodos(isLoading: Ref<boolean>) {
  isLoading.value = true
  const res = await api.get('/todos')
  isLoading.value = false
  return res.data
}

// ✅ Đúng: service thuần tuý nhận dữ liệu → trả Promise<Todo[]>
export async function getTodos(): Promise<Todo[]> {
  const res = await api.get<Todo[]>('/todos')
  return res.data
}
```

**Vì sao:** Tách bạch API khỏi UI giúp dùng lại cùng một service ở component Vue, Pinia Store, hay unit test.

### Lỗi 2. Hardcode URL đầy đủ lặp lại trong từng file service

```ts
// ❌ Sai: sau này đổi domain API phải sửa mọi file service
await api.get('https://jsonplaceholder.typicode.com/users')

// ✅ Đúng: chỉ dùng đường dẫn tương đối vì baseURL đã đặt trong client.ts
await api.get('/users')
```

**Vì sao:** Nếu truyền URL tuyệt đối (`https://...`), Axios sẽ bỏ qua `baseURL` trong `client.ts`.

### Lỗi 3. Trả thẳng `res` (`AxiosResponse`) ra tận component

```ts
// ❌ Rườm rà: component nào cũng phải nhớ gõ `res.data` và biết tới Axios
export const getUsers = () => api.get<User[]>('/users')

// ✅ Sạch hơn: bóc `.data` ngay trong service
export const getUsers = async (): Promise<User[]> => {
  const res = await api.get<User[]>('/users')
  return res.data
}
```

**Vì sao:** UI không nên phụ thuộc vào thư viện HTTP bạn đang dùng bên dưới.

### Lỗi 4. Dùng nhầm `catch` nuốt lỗi trong service khiến UI không biết request thất bại

```ts
// ❌ Nguy hiểm: API lỗi 500 nhưng UI tưởng danh sách rỗng bình thường ("Chưa có dữ liệu")
export async function getUsers(): Promise<User[]> {
  try {
    return (await api.get<User[]>('/users')).data
  } catch {
    return [] // Che giấu lỗi thật!
  }
}

// ✅ Đúng: để lỗi lan ra nơi gọi (component/store) tự quyết định hiển thị thông báo lỗi
export async function getUsers(): Promise<User[]> {
  const res = await api.get<User[]>('/users')
  return res.data
}
```

**Vì sao:** Biến lỗi server thành mảng rỗng khiến người dùng không biết hệ thống đang hỏng hay thật sự chưa có dữ liệu.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Tách tầng API thành 3 phần rõ ràng: **`client.ts`** (instance + interceptor), **`errorMessage.ts`** (đổi lỗi kỹ thuật sang thông báo dễ hiểu), và **`services/*Service.ts`** (các hàm gọi endpoint).
- Mọi service chỉ dùng đường dẫn tương đối (`/users`, `/todos`), nhận `signal?: AbortSignal` tuỳ chọn, **bóc `.data`** và để lỗi lan ra cho nơi gọi.
- Component Vue / Pinia Store chỉ gọi service và quản lý 4 trạng thái giao diện: **`loading` / `error` / `empty` / `data`**.
- **Hoàn tất Part A: Axios!** Từ bài 11 chúng ta sẽ sang **Part B: Zod** để kiểm tra dữ liệu thật lúc chạy (runtime validation).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, tổng hợp các thực hành chuẩn bám theo tài liệu gốc của Axios:

- [Axios: The Axios Instance](https://axios-http.com/docs/instance): đối chiếu cấu hình `client.ts` và tái sử dụng một instance chung ở mục 3.1.
- [Axios: Interceptors](https://axios-http.com/docs/interceptors): đối chiếu việc đặt interceptor tập trung tại `client.ts` ở mục 2–3.
- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu nguyên tắc không nuốt lỗi trong tầng service ở mục 4.

Bài tiếp theo: **Part B — 11. Zod là gì? Vì sao TypeScript vẫn chưa đủ?**.
