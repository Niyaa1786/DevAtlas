---
title: "Response Interceptor: Xử lý lỗi chung và chuẩn hoá phản hồi"
navTitle: "Response interceptors"
level: core
course: axios-zod
part: "Part A: Axios"
order: 7
goals:
  - "Hiểu response interceptor chạy SAU khi server phản hồi, trước khi kết quả đi tới then/catch."
  - "Biết viết api.interceptors.response.use() để bắt lỗi chung như 401 Unauthorized, 403, 500."
  - "Biết khi nào nên giữ nguyên return response và tránh nuốt lỗi làm hỏng khối try/catch."
docs:
  - label: "Axios: Interceptors"
    url: "https://axios-http.com/docs/interceptors"
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
quiz:
  - question: "Callback thứ nhất của api.interceptors.response.use(onFulfilled, onRejected) chạy khi nào?"
    options: ["Trước khi gửi request lên server", "Khi server trả về mã trạng thái trong khoảng 2xx", "Khi server trả về lỗi 404 hoặc 500", "Chỉ khi request bị timeout"]
    answer: 1
    explanation: "Mặc định Axios coi mọi mã HTTP nằm trong khoảng 2xx là thành công và đưa vào callback thứ nhất; mã ngoài 2xx và lỗi mạng đi vào callback thứ hai."
  - question: "Nếu trong callback xử lý lỗi của response interceptor bạn chỉ gọi console.error(error) mà KHÔNG return Promise.reject(error), điều gì xảy ra ở hàm gọi api.get()?"
    options: ["Nơi gọi vẫn nhảy vào catch như bình thường", "Nơi gọi tưởng request thành công và nhận về undefined thay vì vào catch", "Axios tự gửi lại request", "Ứng dụng dừng ngay lập tức"]
    answer: 1
    explanation: "Không return Promise.reject(error) sẽ 'nuốt' lỗi, khiến Promise coi như đã được xử lý xong và resolve với giá trị undefined."
  - question: "Cách xử lý nào an toàn hơn trong dự án TypeScript khi dùng response interceptor?"
    options: ["Luôn return response.data ở interceptor để đỡ gõ .data", "Giữ nguyên return response để khớp kiểu AxiosResponse<T> mặc định của TypeScript và bóc .data ở tầng service", "Xoá bỏ try/catch ở mọi nơi gọi API", "Gắn token mới trong response interceptor"]
    answer: 1
    explanation: "Trả thẳng response.data trong interceptor làm lệch kiểu mặc định AxiosResponse<T> của Axios trong TS và mất thông tin status/headers khi cần."
---

## 1. Mục tiêu bài học

- **Hiểu** *response interceptor* chạy sau khi server trả kết quả về, giúp gom xử lý lỗi chung về đúng một nơi.
- **Biết** đăng ký `api.interceptors.response.use()` để xử lý lỗi toàn cục (ví dụ `401 Unauthorized`, lỗi mạng, `500`).
- **Biết** giữ nguyên `return response`, luôn `return Promise.reject(error)` và phân biệt thứ tự chạy với request interceptor.

## 2. Giải thích

### Response Interceptor là gì?

Ở bài 06, bạn đã dùng Request Interceptor như cổng an ninh kiểm tra *trước khi* gửi request đi. Chiều ngược lại cũng quan trọng không kém: khi server trả kết quả về, ứng dụng thường có những phản ứng giống nhau cho MỌI API. Ví dụ: nếu bất kỳ API nào trả về **`401 Unauthorized`** (phiên đăng nhập hết hạn), bạn muốn tự động xoá token cũ và đưa người dùng về trang `/login`; nếu trả về **`500 Internal Server Error`**, bạn muốn ghi log hoặc hiện thông báo chung. **Response Interceptor** là trạm tiếp nhận giúp bạn làm việc đó tại một nơi duy nhất.

Hãy tưởng tượng một **quầy tiếp tân nhận thư cho cả toà nhà**. Mọi thư trả lời từ bên ngoài (`response`) đều đi qua quầy này trước khi giao lên từng phòng ban (các component và service). Nếu thư có dấu xác nhận bình thường (`2xx`), tiếp tân đóng dấu đã nhận rồi chuyển lên (**`return response`**). Nếu thư bị hoàn trả vì thiếu giấy phép (`401`), tiếp tân báo ngay cho bảo vệ xử lý chung, rồi vẫn chuyển biên bản lỗi lên đúng phòng ban để họ tắt biểu tượng loading (**`return Promise.reject(error)`**).

### Vì sao không xử lý lỗi 401 trong từng hàm `getUsers()` / `getTodos()`?

Nếu dự án có 50 hàm service, việc lặp lại `if (status === 401) redirectToLogin()` ở cả 50 hàm vừa rối vừa chắc chắn sẽ có lúc bạn quên. Gom logic chung vào Response Interceptor giúp tầng service chỉ lo đúng việc lấy dữ liệu.

### So sánh nhanh: Request Interceptor vs Response Interceptor

| Tiêu chí | Request Interceptor | Response Interceptor |
| --- | --- | --- |
| Thời điểm chạy | **Trước khi** gửi request | **Sau khi** nhận phản hồi (hoặc lỗi mạng) |
| Callback thành công nhận | `config` (`InternalAxiosRequestConfig`) | `response` (`AxiosResponse`) |
| Bắt buộc trả về | `return config` | `return response` |
| Việc hay làm | Gắn token `Authorization`, gắn log request | Bắt `401`/`403`/`500`, log lỗi chung |
| Thứ tự chạy khi có nhiều bộ | LIFO (đăng ký sau chạy trước) | FIFO (đăng ký trước chạy trước) |

## 3. Cú pháp

### 3.1. Đăng ký Response Interceptor với `interceptors.response.use()`

**Lớp 1. Cú pháp tổng quát**

```ts
<instanceName>.interceptors.response.use(
  (<responseVar>) => {
    // Mọi mã HTTP 2xx đi vào đây
    return <responseVar>
  },
  (<errorVar>) => {
    // Mọi mã ngoài 2xx hoặc lỗi mạng đi vào đây
    return Promise.reject(<errorVar>)
  },
)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `interceptors.response.use` | Đăng ký bộ chặn chạy sau khi nhận response | Có | hàm |
| `(<responseVar>) => { ... return <responseVar> }` | Callback xử lý mã **2xx**, bắt buộc trả lại `response` | Có | hàm |
| `(<errorVar>) => Promise.reject(<errorVar>)` | Callback xử lý lỗi (**non-2xx**, timeout, mất mạng) | Nên có | hàm |

**Đọc từ trái sang phải**

```
api.interceptors.response.use((res) => res, (err) => Promise.reject(err))
│   │            │        │   │             └─ bắt lỗi 4xx/5xx/mạng và đẩy tiếp ra catch
│   │            │        │   └─ giữ nguyên response 2xx cho service đọc res.data
│   │            │        └─ đăng ký interceptor
│   │            └─ nhóm interceptor chạy SAU khi server trả lời
│   └─ danh sách các bộ chặn trên instance
└─ instance Axios riêng (src/api/client.ts)
```

**Lớp 3a. Ví dụ tối thiểu** (log status mỗi response và đẩy lỗi đi tiếp)

```ts
import { api } from '@/api/client'

api.interceptors.response.use(
  (response) => {
    console.log(`[API ${response.status}] ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('[API ERROR]', error.message)
    return Promise.reject(error)
  },
)
```

**Lớp 3b. Ví dụ thực tế** (dùng `axios.isAxiosError()` bắt `401` và `500` an toàn kiểu TypeScript)

```ts
// src/api/client.ts
import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      if (status === 401) {
        console.warn('Session expired — redirect to login')
      } else if (status !== undefined && status >= 500) {
        console.error('Server error, please try again later')
      }
    }
    return Promise.reject(error)
  },
)
```

### 3.2. Gỡ bỏ Response Interceptor bằng `.eject()`

Giống như Request Interceptor, `.use()` trả về một số ID để gỡ bỏ khi không còn cần nữa:

**Lớp 1. Cú pháp tổng quát**

```ts
const <interceptorId> = <instanceName>.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err),
)
<instanceName>.interceptors.response.eject(<interceptorId>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<interceptorId>` | ID trả về khi đăng ký | Có (khi gỡ) | `number` |
| `.eject(<interceptorId>)` | Huỷ đăng ký đúng bộ chặn đó | Tuỳ nhu cầu | hàm |

**Lớp 3. Ví dụ cụ thể**

```ts
const debugId = api.interceptors.response.use(
  (res) => { console.log('DEBUG:', res.status); return res },
  (err) => Promise.reject(err),
)
api.interceptors.response.eject(debugId)
```

### 3.3. Biết thêm: Có nên bóc sẵn `return response.data`?

Một số tutorial hay viết `(response) => response.data` để gọi `await api.get('/users')` ngắn hơn. Cách này **không sai với JavaScript**, nhưng trong **TypeScript strict**, Axios vẫn mặc định kiểu trả về là `AxiosResponse<T>` — bạn sẽ phải ép kiểu hoặc viết wrapper rất phức tạp, đồng thời mất quyền đọc `response.status` hay `response.headers`. Khuyến nghị của khoá học này là **giữ nguyên `return response`** trong interceptor và bóc `.data` ở tầng service (đã học ở bài 05).

## 4. Lỗi thường gặp

### Lỗi 1. Quên `return response` trong callback thành công

```ts
// ❌ Sai: hàm không return gì → res ở nơi gọi api.get('/users') bị undefined!
api.interceptors.response.use((response) => {
  console.log('Loaded:', response.config.url)
})

// ✅ Đúng: luôn return response ở cuối callback
api.interceptors.response.use((response) => {
  console.log('Loaded:', response.config.url)
  return response
})
```

**Vì sao:** Interceptor là mắt xích trung gian; dữ liệu không được trả ra thì nơi gọi API sẽ nhận `undefined`.

### Lỗi 2. Nuốt lỗi ở callback thứ 2 thay vì `Promise.reject(error)`

```ts
// ❌ Sai: không reject lại → khối try/catch của service tưởng API thành công!
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Failed:', error.message)
  },
)

// ✅ Đúng: luôn trả lại Promise.reject(error)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Failed:', error.message)
    return Promise.reject(error)
  },
)
```

**Vì sao:** Nếu nuốt lỗi, code ở component vẫn chạy tiếp nhánh thành công và rất khó phát hiện vì sao màn hình trống.

### Lỗi 3. Truy cập thẳng `error.response.status` mà không kiểm tra `undefined`

```ts
// ❌ Sai: khi mất mạng hoặc timeout, error.response là undefined → gây crash TypeError!
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response.status === 401) console.warn('Unauthorized')
    return Promise.reject(error)
  },
)

// ✅ Đúng: kiểm tra axios.isAxiosError(error) và dùng optional chaining `?.`
api.interceptors.response.use(
  (res) => res,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      console.warn('Unauthorized')
    }
    return Promise.reject(error)
  },
)
```

**Vì sao:** Lỗi mạng (mất Wi-Fi, CORS, timeout) không có HTTP response từ server, nên `error.response` luôn là `undefined`.

### Lỗi 4. Gọi `return api.request(error.config)` vô điều kiện gây vòng lặp vô tận

```ts
// ❌ Nguy hiểm: nếu endpoint luôn trả 401, retry không có điều kiện sẽ gọi lặp mãi mãi
if (error.response?.status === 401) {
  return api.request(error.config)
}

// ✅ An toàn: chỉ redirect hoặc gắn cờ `_retry` rõ ràng nếu có logic refresh token
```

**Vì sao:** Mỗi lần retry thất bại lại chui vào chính response interceptor này; nếu không có điều kiện dừng, trình duyệt sẽ bị treo bởi hàng nghìn request.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Response Interceptor** chạy sau khi server trả về: mã `2xx` vào callback 1, mã ngoài `2xx` và lỗi mạng vào callback 2.
- **Luôn `return response`** ở callback thành công và **`return Promise.reject(error)`** ở callback lỗi.
- Dùng **`axios.isAxiosError(error)`** kết hợp **`error.response?.status`** để không bị crash khi mất mạng hoặc timeout.
- Giữ nguyên `return response` trong TypeScript strict và bóc `.data` ở tầng service cho rõ kiểu dữ liệu.
- Tránh retry mù quáng trong interceptor để không tạo vòng lặp request vô tận.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Interceptors](https://axios-http.com/docs/interceptors): đối chiếu `interceptors.response.use()`, thứ tự chạy và `.eject()` ở mục 2–3.
- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu trường hợp `error.response` có thể `undefined` khi lỗi mạng ở mục 4.

Bài tiếp theo: **08. Xử lý lỗi chi tiết trong Axios (`isAxiosError`, 4xx, 5xx, lỗi mạng)**.
