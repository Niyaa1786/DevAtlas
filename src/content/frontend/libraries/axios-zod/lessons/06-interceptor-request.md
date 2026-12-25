---
title: "Request Interceptor: Gắn token và xử lý trước khi gửi request"
navTitle: "Request interceptors"
level: core
course: axios-zod
part: "Part A: Axios"
order: 6
goals:
  - "Hiểu request interceptor là gì và vì sao nên gắn token xác thực ở đây thay vì lặp lại ở từng service."
  - "Biết đăng ký api.interceptors.request.use() để chỉnh sửa config động (như Authorization header)."
  - "Biết nhớ return config, return Promise.reject(error) và gỡ bỏ interceptor khi cần."
docs:
  - label: "Axios: Interceptors"
    url: "https://axios-http.com/docs/interceptors"
  - label: "Axios: The Axios Instance"
    url: "https://axios-http.com/docs/instance"
quiz:
  - question: "Trong hàm callback đầu tiên của api.interceptors.request.use((config) => { ... }), điều gì xảy ra nếu bạn QUÊN `return config`?"
    options: ["Axios tự dùng config cũ", "Request bị lỗi vì config tiếp theo là undefined", "Chỉ mất header Authorization", "Không có ảnh hưởng gì"]
    answer: 1
    explanation: "Mọi request interceptor phải trả về object config đã chỉnh sửa để Axios chuyển tiếp sang bước gửi request."
  - question: "Vì sao gắn Bearer token trong request interceptor tốt hơn gắn trong axios.create({ headers: ... })?"
    options: ["Interceptor chạy nhanh hơn", "Interceptor đọc token MỚI NHẤT ngay trước mỗi request (không bị cũ sau khi người dùng đăng nhập/đăng xuất)", "axios.create không hỗ trợ header Authorization", "Interceptor tự mã hoá JWT"]
    answer: 1
    explanation: "axios.create() chỉ chạy 1 lần lúc ứng dụng khởi động, còn request interceptor chạy lại cho TỪNG request gửi đi."
  - question: "Trong callback xử lý lỗi (tham số thứ 2) của request interceptor, bạn nên trả về gì?"
    options: ["return null", "return undefined", "return Promise.reject(error)", "return config"]
    answer: 2
    explanation: "Luôn trả về Promise.reject(error) để lỗi tiếp tục lan ra khối try/catch của nơi gọi API."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của *request interceptor*: trạm kiểm soát chạy ngay trước khi mỗi HTTP request rời trình duyệt.
- **Biết** viết `api.interceptors.request.use()` để gắn động `Authorization` header (và xử lý lỗi request).
- **Biết** tránh các lỗi hay gặp như quên `return config`, nuốt lỗi, hoặc gắn trùng nhiều interceptor.

## 2. Giải thích

### Request Interceptor là gì?

Ở bài 04, chúng ta đã tạo một instance `api` dùng chung bằng `axios.create()`, và có một lưu ý quan trọng: **đừng đọc token từ `localStorage` bên trong `axios.create()`** vì nó chỉ chạy một lần duy nhất lúc trang web vừa mở. Nếu lúc đó người dùng chưa đăng nhập, token là `null`; sau khi người dùng đăng nhập xong, mọi request sau đó vẫn bị thiếu header `Authorization`! **Request Interceptor** là hàm bạn gắn vào `api` để Axios **tự động chạy lại trước MỖI request**.

Hãy tưởng tượng một **cổng kiểm soát an ninh tại sân bay**. Mỗi hành khách (mỗi lời gọi `api.get('/users')`, `api.post('/todos')`...) trước khi lên máy bay (gửi qua mạng tới server) đều phải đi qua cổng này. Nhân viên an ninh (`interceptor`) kiểm tra thẻ lên máy bay mới nhất của bạn (`Authorization: Bearer <token>`), đóng dấu thời gian nếu cần, rồi mới cho đi tiếp (**`return config`**). Nếu có trục trặc ngay lúc kiểm tra, nhân viên trả bạn lại cửa ra kèm lý do (**`return Promise.reject(error)`**).

### Vì sao không tự truyền header ở từng file service?

Một dự án thật có thể có 50–100 lời gọi API. Nếu mỗi hàm `getUsers()`, `createTodo()`, `updatePost()` đều phải lặp lại đoạn `localStorage.getItem('token')` và gắn `headers: { Authorization: ... }`, code sẽ vừa dài vừa dễ bỏ sót một endpoint nào đó. Request interceptor gom logic đó về **đúng một chỗ duy nhất** trong `src/api/client.ts`.

### Bảng so sánh: Gắn token ở 3 nơi khác nhau

| Cách làm | Đọc token mới nhất? | Tránh lặp code? | Đánh giá |
| --- | --- | --- | --- |
| Truyền `headers` ở từng lời gọi `api.get()` | Có | Không (rất lặp) | Chỉ hợp khi 1 endpoint có header đặc biệt |
| Đọc token trong `axios.create({ headers })` | **Không** (bị cũ) | Có | **Sai** cho token động |
| Đọc token trong **Request Interceptor** | **Có** (mỗi request) | **Có** (1 nơi duy nhất) | **Chuẩn production** |

## 3. Cú pháp

### 3.1. Đăng ký Request Interceptor với `interceptors.request.use()`

**Lớp 1. Cú pháp tổng quát**

```ts
<instanceName>.interceptors.request.use(
  (<configVar>) => {
    // Chỉnh sửa config trước khi gửi (ví dụ gắn header động)
    return <configVar>
  },
  (<errorVar>) => {
    return Promise.reject(<errorVar>)
  },
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<instanceName>` | Instance tạo bằng `axios.create()` (ví dụ `api`) | Có | `AxiosInstance` |
| `interceptors.request.use` | Đăng ký một interceptor chạy **trước khi** request gửi đi | Có | hàm |
| `(<configVar>) => { ... return <configVar> }` | Callback thành công nhận `InternalAxiosRequestConfig` và **bắt buộc trả về `config`** | Có | hàm |
| `(<errorVar>) => Promise.reject(<errorVar>)` | Callback chạy nếu có lỗi khi chuẩn bị request | Tuỳ chọn (nên có) | hàm |

**Đọc từ trái sang phải**

```
const id = api.interceptors.request.use(onFulfilled, onRejected)
│     │    │   │            │       │   │            └─ chạy nếu chuẩn bị request bị lỗi
│     │    │   │            │       │   └─ nhận config, sửa header và BẮT BUỘC return config
│     │    │   │            │       └─ đăng ký hàm chặn
│     │    │   │            └─ nhóm interceptor chạy TRƯỚC khi gửi request
│     │    │   └─ danh sách các bộ chặn gắn trên instance
│     │    └─ instance Axios riêng
│     └─ số ID trả về (dùng khi cần gỡ bằng eject(id))
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (gắn log đơn giản trước mỗi request)

```ts
import { api } from '@/api/client'

api.interceptors.request.use((config) => {
  console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`)
  return config
})
```

**Lớp 3b. Ví dụ thực tế** (gắn Bearer token động an toàn với `try/catch` đọc `localStorage`)

```ts
// src/api/client.ts
import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

function readAuthToken(): string | null {
  try {
    return window.localStorage.getItem('access_token')
  } catch {
    return null
  }
}

api.interceptors.request.use(
  (config) => {
    const token = readAuthToken()
    if (token) config.headers.set('Authorization', `Bearer ${token}`)
    return config
  },
  (error) => Promise.reject(error),
)
```

### 3.2. Gỡ bỏ Interceptor bằng `.eject()` (khi cần thiết)

Trong trường hợp hiếm gặp bạn gắn interceptor tạm thời (ví dụ trong unit test hoặc plugin có vòng đời), hàm `.use()` trả về một số ID để bạn gỡ ra:

**Lớp 1. Cú pháp tổng quát**

```ts
const <interceptorId> = <instanceName>.interceptors.request.use((config) => config)
<instanceName>.interceptors.request.eject(<interceptorId>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<interceptorId>` | Con số ID mà `.use()` trả về lúc đăng ký | Có (để gỡ) | `number` |
| `.eject(<interceptorId>)` | Xoá interceptor tương ứng khỏi instance | Tuỳ nhu cầu | hàm |

**Lớp 3. Ví dụ cụ thể**

```ts
const loggerId = api.interceptors.request.use((config) => {
  console.log('Sending request to', config.url)
  return config
})

// Khi không cần log nữa thì gỡ bỏ
api.interceptors.request.eject(loggerId)
```

> Ghi chú: Với interceptor xử lý **sau khi server trả về** (như tự bắt lỗi `401 Unauthorized` hoặc chuẩn hoá dữ liệu), chúng ta sẽ học ở bài kế tiếp: **07. Response Interceptor**.

### 3.3. Biết thêm: Thứ tự chạy khi có nhiều Request Interceptor

Nếu bạn đăng ký 2 request interceptor theo thứ tự A rồi B, Axios thực tế sẽ chạy theo thứ tự ngược lại (LIFO): **B chạy trước, rồi tới A**. Vì vậy đừng để interceptor A và B phụ thuộc ngầm vào thứ tự lẫn nhau.

```ts
api.interceptors.request.use((config) => {
  console.log('Interceptor A') // Chạy SAU
  return config
})
api.interceptors.request.use((config) => {
  console.log('Interceptor B') // Chạy TRƯỚC
  return config
})
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên `return config` trong callback đầu tiên

```ts
// ❌ Sai: không return config → Axios nhận undefined và request vỡ ngay
api.interceptors.request.use((config) => {
  config.headers.set('X-App', 'DevAtlas')
})

// ✅ Đúng: luôn return config ở cuối hàm
api.interceptors.request.use((config) => {
  config.headers.set('X-App', 'DevAtlas')
  return config
})
```

**Vì sao:** Request interceptor hoạt động như một chuỗi chuyển tiếp (*pipeline*); quên `return` sẽ làm đứt chuỗi.

### Lỗi 2. Ghi đè toàn bộ object `config.headers` làm mất header mặc định

```ts
// ❌ Sai: làm mất các header mặc định như Content-Type hay Accept
api.interceptors.request.use((config) => {
  config.headers = { Authorization: `Bearer ${token}` } // Cũng hay gây lỗi TS với AxiosHeaders
  return config
})

// ✅ Đúng: dùng phương thức config.headers.set(...)
api.interceptors.request.use((config) => {
  config.headers.set('Authorization', `Bearer ${token}`)
  return config
})
```

**Vì sao:** Từ Axios v1+, `config.headers` là instance của `AxiosHeaders` nên `.set()` vừa giữ lại các header cũ vừa đúng kiểu TypeScript.

### Lỗi 3. Đăng ký interceptor bên trong component hoặc hàm service

```ts
// ❌ Sai: mỗi lần gọi getUsers() lại gắn thêm 1 interceptor trùng lặp!
export async function getUsers() {
  api.interceptors.request.use((config) => {
    console.log('Duplicate log!')
    return config
  })
  return api.get('/users')
}

// ✅ Đúng: chỉ đăng ký 1 lần ở file khởi tạo src/api/client.ts
```

**Vì sao:** Axios không tự gộp interceptor trùng; đăng ký trong hàm gọi nhiều lần sẽ khiến log/logic chạy nhân đôi, nhân ba, rồi làm chậm ứng dụng.

### Lỗi 4. Nuốt lỗi ở callback thứ 2 thay vì `Promise.reject(error)`

```ts
// ❌ Sai: nuốt lỗi khiến nơi gọi API không bao giờ vào khối catch
api.interceptors.request.use(
  (config) => config,
  (error) => { console.error(error) },
)

// ✅ Đúng: log xong vẫn phải trả lại Promise.reject(error)
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
)
```

**Vì sao:** Nếu không `return Promise.reject(error)`, JavaScript hiểu rằng bạn đã xử lý xong lỗi và trả về `undefined` thay vì báo lỗi lên trên.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Request Interceptor** chạy ngay trước khi mỗi request được gửi đi qua instance `api`.
- Đây là nơi đúng chuẩn để gắn **token xác thực động** (`Authorization: Bearer ...`) thay vì đặt trong `axios.create()`.
- **Luôn nhớ `return config`** trong callback thành công và **`return Promise.reject(error)`** trong callback lỗi.
- Dùng **`config.headers.set('Name', value)`** để không ghi đè mất header mặc định và đúng kiểu Axios v1+.
- Chỉ đăng ký interceptor **một lần** tại `src/api/client.ts` (không đăng ký lặp trong hàm service hay component).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Interceptors](https://axios-http.com/docs/interceptors): đối chiếu `interceptors.request.use()`, thứ tự chạy, và `.eject(id)` ở mục 3–4.
- [Axios: The Axios Instance](https://axios-http.com/docs/instance): đối chiếu cách gắn interceptor riêng cho một instance thay vì `axios` toàn cục ở mục 2–3.

Bài tiếp theo: **07. Response Interceptor (xử lý lỗi 401, chuẩn hoá response)**.
