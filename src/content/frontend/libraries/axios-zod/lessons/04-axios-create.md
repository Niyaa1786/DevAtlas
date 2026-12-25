---
title: "Tạo instance riêng với axios.create()"
navTitle: "Creating instances"
level: core
course: axios-zod
part: "Part A: Axios"
order: 4
goals:
  - "Hiểu vì sao dự án thật luôn tạo instance riêng thay vì gọi trực tiếp axios toàn cục."
  - "Biết cấu hình baseURL, timeout và headers mặc định bằng axios.create()."
  - "Biết cách tổ chức file apiClient.ts dùng chung và ghi đè config khi cần cho từng request."
docs:
  - label: "Axios: The Axios Instance"
    url: "https://axios-http.com/docs/instance"
  - label: "Axios: Config Defaults"
    url: "https://axios-http.com/docs/config_defaults"
quiz:
  - question: "Nếu instance api có baseURL: 'https://jsonplaceholder.typicode.com' và bạn gọi api.get('/users'), URL thực tế là gì?"
    options: ["/users", "https://jsonplaceholder.typicode.com/users", "https://jsonplaceholder.typicode.com/api/users", "Báo lỗi vì thiếu https://"]
    answer: 1
    explanation: "Axios tự động ghép baseURL với đường dẫn tương đối '/users' ở mỗi lần gọi request."
  - question: "Lợi ích lớn nhất của việc dùng axios.create() thay vì sửa thẳng axios.defaults toàn cục là gì?"
    options: ["Chạy nhanh gấp đôi", "Tách biệt cấu hình cho từng API khác nhau (ví dụ authApi, mainApi) mà không ảnh hưởng lẫn nhau", "Tự động kiểm tra dữ liệu bằng Zod", "Không cần dùng try/catch nữa"]
    answer: 1
    explanation: "Sửa axios.defaults sẽ ảnh hưởng mọi nơi trong app; axios.create() tạo instance độc lập để dễ cấu hình baseURL, timeout và interceptor riêng."
  - question: "Khi gọi api.get('/users', { timeout: 20000 }) trên một instance vốn có timeout: 10000, giá trị nào sẽ được dùng?"
    options: ["10000 (của instance)", "20000 (config của từng request ghi đè config của instance)", "30000 (cộng dồn)", "Báo lỗi xung đột config"]
    answer: 1
    explanation: "Theo thứ tự ưu tiên của Axios: config riêng của request sẽ ghi đè config mặc định của instance."
---

## 1. Mục tiêu bài học

- **Hiểu** vì sao không nên lặp lại `baseURL`, `timeout`, `headers` ở mọi file gọi API hay sửa `axios.defaults` toàn cục.
- **Biết** tạo và xuất (export) một instance dùng chung bằng `axios.create()` trong file `src/api/client.ts`.
- **Biết** ghi đè cấu hình mặc định cho từng request riêng lẻ và quản lý nhiều API khác nhau trong cùng một dự án.

## 2. Giải thích

### Vì sao cần `axios.create()`?

Ở 3 bài đầu, lần nào gọi API chúng ta cũng viết nguyên cả chuỗi dài `https://jsonplaceholder.typicode.com/users`, kèm `{ timeout: 10000 }`. Trong một dự án có 40 endpoint, nếu ngày mai backend đổi địa chỉ từ `https://api-dev.example.com` sang `https://api.example.com`, bạn sẽ phải đi tìm và sửa 40 chỗ. Còn nếu bạn sửa thẳng `axios.defaults.baseURL`, mọi thư viện khác hoặc lời gọi tới API thứ hai (ví dụ dịch vụ upload ảnh) cũng bị dính cấu hình đó theo.

Hãy tưởng tượng một **đầu số điện thoại nội bộ trong công ty**. Gọi `axios.get('https://...')` mỗi lần giống như bạn phải **bấm đủ mã quốc gia + mã vùng + số công ty + số máy lẻ** cho từng cuộc gọi. **`axios.create()`** giống như **cài sẵn phím gọi nhanh tới đúng tổng đài công ty (`baseURL`)**, đặt sẵn thời gian chờ chuông (`timeout`) và câu chào mặc định (`headers`). Từ đó trở đi, bất kỳ file nào muốn liên hệ chỉ cần bấm đúng số máy lẻ `/users`, `/posts`, `/todos`.

### So sánh nhanh: `axios` toàn cục vs `axios.create()`

| Tiêu chí | `axios` toàn cục | `api = axios.create(...)` |
| --- | --- | --- |
| Độ lặp code | Cao (lặp `baseURL`, `timeout`, `headers`) | Thấp (khai báo **1 lần** duy nhất) |
| Gọi nhiều backend khác nhau | Dễ xung đột nếu sửa `axios.defaults` | Mỗi backend một instance sạch sẽ |
| Gắn interceptor (bài 06–07) | Gắn chung cho mọi request toàn app | Gắn riêng đúng API cần token |
| Dễ đổi URL theo môi trường (`.env`) | Khó kiểm soát | Chỉ đổi `import.meta.env.VITE_API_BASE_URL` ở 1 file |

## 3. Cú pháp

### 3.1. Tạo instance bằng `axios.create()`

**Lớp 1. Cú pháp tổng quát**

```ts
import axios from 'axios'

export const <instanceName> = axios.create({
  baseURL: '<baseUrl>',
  timeout: <timeoutMs>,
  headers: {
    '<headerName>': '<headerValue>',
  },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<instanceName>` | Tên bạn đặt cho instance (thường là `api` hoặc `httpClient`) | Có | `AxiosInstance` |
| `axios.create(...)` | Hàm tạo một instance Axios độc lập với cấu hình riêng | Có | hàm |
| `baseURL` | Phần đầu chung của mọi URL; request sau chỉ cần viết `/users` | Nên có | `string` |
| `timeout` | Quá thời gian này (ms) thì huỷ request và reject lỗi | Nên có | `number` |
| `headers` | Các header mặc định gửi kèm mọi request qua instance này | Tuỳ chọn | `Record<string, string>` |

**Đọc từ trái sang phải**

```
export const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com', timeout: 10000 })
│            │     │     │        │                                                └─ mặc định chờ 10s
│            │     │     │        └─ tiền tố URL chung cho mọi request
│            │     │     └─ phương thức tạo instance độc lập
│            │     └─ thư viện Axios
│            └─ tên instance export ra cho các file service dùng chung
└─ cho phép import ở file khác
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
// src/api/client.ts
import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})
```

**Lớp 3b. Ví dụ thực tế** (dùng biến môi trường Vite với giá trị dự phòng)

```ts
// src/api/client.ts
import axios from 'axios'

export const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  timeout: 10000, // 10 giây
  headers: {
    Accept: 'application/json',
  },
})
```

### 3.2. Sử dụng và ghi đè config của instance

**Lớp 1. Cú pháp tổng quát**

```ts
import { <instanceName> } from '@/api/client'

// Dùng cấu hình mặc định
const <resA> = await <instanceName>.get<<DataType>>('<relativePath>')

// Ghi đè cấu hình riêng cho 1 request cụ thể
const <resB> = await <instanceName>.get<<DataType>>('<relativePath>', {
  timeout: <customTimeoutMs>,
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<relativePath>` | Đường dẫn ngắn không cần lặp lại `baseURL` (ví dụ `'/users'`) | Có | `string` |
| `<customTimeoutMs>` | Giá trị riêng cho request chậm (ví dụ xuất báo cáo `30000` ms) | Tuỳ chọn | `number` |

**Lớp 3. Ví dụ cụ thể** (gọi API qua `api` và có thể ghi đè `timeout` khi cần)

```ts
// src/api/userApi.ts
import { api } from '@/api/client'

interface User { id: number; name: string; email: string }

export async function getUsers(): Promise<User[]> {
  // Thực chất gọi GET https://jsonplaceholder.typicode.com/users
  const res = await api.get<User[]>('/users')
  return res.data
}

export async function getUserById(id: number): Promise<User> {
  // Ghi đè timeout riêng lên 20 giây cho request này
  const res = await api.get<User>(`/users/${id}`, { timeout: 20000 })
  return res.data
}
```

> Ghi chú: Với dự án kết nối hai hệ thống hoàn toàn khác nhau (ví dụ `https://api.myapp.com` và `https://cdn.myapp.com`), bạn chỉ cần export hai instance riêng từ `src/api/client.ts`.

### 3.3. Ví dụ mở rộng: Tách nhiều instance trong cùng một dự án

```ts
// src/api/client.ts
import axios from 'axios'

export const usersApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

export const productsApi = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 15000,
  headers: { Accept: 'application/json' },
})
```

Mỗi instance giữ riêng `baseURL`, `timeout`, `headers` và bộ interceptor của nó — thêm hoặc sửa cấu hình một bên sẽ không bao giờ ảnh hưởng bên còn lại.

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `axios.create()` nhưng vẫn quên import `api` ở service

```ts
// ❌ Sai: tạo file client.ts rồi nhưng lại gọi axios.get('/users') toàn cục
import axios from 'axios'
await axios.get('/users') // Gọi nhầm vào origin của web (localhost:5173/users)!

// ✅ Đúng: import và gọi qua instance `api`
import { api } from '@/api/client'
await api.get('/users')
```

**Vì sao:** `axios.create()` chỉ cấu hình cho instance mới (`api`), không hề tác động tới object `axios` mặc định.

### Lỗi 2. Gắn sẵn token tĩnh lúc gọi `axios.create()`

```ts
// ❌ Sai: localStorage chỉ được đọc ĐÚNG 1 LẦN lúc ứng dụng vừa mở
export const api = axios.create({
  baseURL: 'https://api.example.com',
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`, // Cũ khi user đăng nhập lại!
  },
})

// ✅ Đúng: gắn token động ở request interceptor (sẽ học ở bài 06)
export const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
})
```

**Vì sao:** Khi người dùng đăng nhập hoặc đăng xuất sau khi trang đã tải, giá trị trong `headers` của `axios.create()` sẽ không tự cập nhật theo.

### Lỗi 3. Sửa nhầm `axios.defaults` thay vì tạo instance riêng

```ts
// ❌ Không nên: ảnh hưởng toàn bộ mọi lời gọi axios khác trong dự án
axios.defaults.baseURL = 'https://jsonplaceholder.typicode.com'

// ✅ Nên làm: tạo instance cô lập bằng axios.create()
export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
})
```

**Vì sao:** Instance riêng giúp dự án dễ mở rộng khi cần gọi thêm một backend khác hoặc gắn interceptor khác nhau.

### Lỗi 4. Nối sai dấu `/` giữa `baseURL` và `url`

```ts
// Dễ rối: baseURL đã có dấu `/` cuối nhưng lại nối đường dẫn hoặc ngược lại
const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com/api/' })
await api.get('https://other-api.com/users') // URL tuyệt đối sẽ BỎ QUA baseURL

// ✅ Nhất quán: bỏ `/` cuối baseURL và luôn bắt đầu path bằng `/`
const cleanApi = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' })
await cleanApi.get('/users')
```

**Vì sao:** Theo tài liệu Axios, nếu `url` là một URL tuyệt đối (có `https://`), `baseURL` sẽ bị bỏ qua. Giữ quy ước nhất quán tránh được lỗi đường dẫn khó tìm.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`axios.create()`** tạo một instance Axios độc lập với cấu hình mặc định riêng (`baseURL`, `timeout`, `headers`).
- Gom cấu hình vào một file chung (ví dụ `src/api/client.ts`) giúp đổi URL qua biến môi trường chỉ tại một nơi.
- Mọi service phải import **đúng instance `api`**, không gọi nhầm `axios` toàn cục.
- Config truyền ở từng request luôn **ghi đè** config mặc định của instance.
- **Không** đọc token động (từ `localStorage` / Pinia) trực tiếp bên trong `axios.create()` — hãy dùng Request Interceptor (bài 06).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: The Axios Instance](https://axios-http.com/docs/instance): đối chiếu cú pháp `axios.create(config)` và danh sách phương thức trên instance ở mục 3.
- [Axios: Config Defaults](https://axios-http.com/docs/config_defaults): đối chiếu thứ tự ưu tiên config (thư viện → instance → request) và lý do không nên lạm dụng `axios.defaults` ở mục 2 và mục 4.

Bài tiếp theo: **05. Typing response với Generic (`axios.get<T>()`)**.
