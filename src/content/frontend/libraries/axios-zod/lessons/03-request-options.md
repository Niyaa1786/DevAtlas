---
title: "Tuỳ chọn request trong Axios: params, headers, data, timeout"
navTitle: "Request config"
level: core
course: axios-zod
part: "Part A: Axios"
order: 3
goals:
  - "Hiểu và dùng đúng 4 tuỳ chọn request phổ biến nhất: params, headers, data và timeout."
  - "Biết truyền query string an toàn bằng params thay vì tự nối chuỗi URL."
  - "Biết đặt timeout để tránh request treo mãi khi mạng chậm hoặc server không phản hồi."
docs:
  - label: "Axios: Request Config"
    url: "https://axios-http.com/docs/req_config"
  - label: "Axios: Config Defaults"
    url: "https://axios-http.com/docs/config_defaults"
quiz:
  - question: "Khi bạn gọi axios.get('/users', { params: { page: 2, limit: 10 } }), URL thực tế gửi đi sẽ là gì?"
    options: ["/users/2/10", "/users?page=2&limit=10", "/users (tham số nằm trong body)", "/users#page=2&limit=10"]
    answer: 1
    explanation: "params tự chuyển object thành query string ?page=2&limit=10 và tự mã hoá các ký tự đặc biệt (dấu cách, dấu tiếng Việt...)."
  - question: "Giá trị timeout: 5000 trong Axios có nghĩa là gì?"
    options: ["Chờ tối đa 5 giây; quá thời gian này sẽ huỷ request và reject Promise", "Chờ đúng 5 giây rồi mới gửi request", "Thử gửi lại tối đa 5 lần", "Đợi 5000 giây"]
    answer: 0
    explanation: "Đơn vị của timeout là mili-giây (ms). 5000 ms = 5 giây."
  - question: "Thuộc tính nào trong AxiosRequestConfig dùng để đính kèm Authorization Bearer token cho một request?"
    options: ["params", "data", "headers", "authToken"]
    answer: 2
    explanation: "Token xác thực thường được gửi trong headers: { Authorization: `Bearer ${token}` }."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của object `config` (`AxiosRequestConfig`) và 4 thuộc tính dùng hằng ngày: `params`, `headers`, `data`, `timeout`.
- **Biết** dùng `params` để truyền query string an toàn (tự escape ký tự đặc biệt, bỏ qua `undefined`).
- **Biết** đặt `timeout` hợp lý và gắn `headers` đúng chuẩn cho từng request.

## 2. Giải thích

### `AxiosRequestConfig` là gì?

Ở bài 01 và 02, bạn đã thấy tham số tuỳ chọn `config` nằm ở cuối các hàm `axios.get(url, config)` hay `axios.post(url, data, config)`. Object này chứa mọi "chỉ dẫn gửi kèm" cho request: lọc theo trang mấy (`params`), gửi kèm thẻ thông hành hay loại dữ liệu gì (`headers`), nội dung gửi lên (`data`), và chờ tối đa bao lâu trước khi bỏ cuộc (`timeout`).

Hãy tưởng tượng bạn **gửi một bưu kiện qua dịch vụ chuyển phát**. Địa chỉ người nhận là `url`, hành động (giao mới, đổi trả, thu hồi) là `method`. Món đồ đặt bên trong thùng hàng chính là **`data`**. Tờ ghi chú nhỏ dán ngoài thùng (*"Hàng dễ vỡ", "Ghi chú mã đơn #12"*) là **`headers`**. Còn số điện thoại/mã phòng ghi thêm sau dấu `?` giúp shipper lọc đúng khu vực là **`params`**. Dặn *"quá 5 phút không ai nghe máy thì huỷ chuyến quay về"* chính là **`timeout`**.

### Vì sao không tự nối chuỗi query string bằng template literal?

Nhiều bạn mới hay viết ``axios.get(`/users?search=${keyword}&page=${page}`)``. Cách này rất dễ sinh lỗi khi `keyword` có dấu cách, dấu `&` hoặc ký tự tiếng Việt — URL sẽ bị vỡ. Dùng `params: { search: keyword, page }`, Axios tự động mã hoá an toàn (`encodeURIComponent`) và code gọn, dễ đọc hơn hẳn.

### Bảng tóm tắt 4 tuỳ chọn dùng hằng ngày

| Thuộc tính | Nằm ở đâu trong HTTP? | Kiểu thường dùng | Ví dụ thực tế |
| --- | --- | --- | --- |
| `params` | Cuối URL (`?a=1&b=2`) | `Record<string, string \| number \| boolean \| undefined>` | Phân trang, tìm kiếm, bộ lọc |
| `headers` | HTTP Headers | `Record<string, string>` | `Authorization`, `Content-Type`, `Accept` |
| `data` | HTTP Request Body | `object` / `FormData` | Dữ liệu gửi lên với `POST`/`PUT`/`PATCH` |
| `timeout` | Cấu hình phía client | `number` (mili-giây) | `10000` (10 giây), mặc định `0` (không giới hạn) |

> Ghi chú: Trong tài liệu `Request Config` của Axios còn rất nhiều tuỳ chọn ít dùng hơn như `withCredentials`, `responseType`, `maxRedirects`, `validateStatus`. Nhóm cơ bản chỉ tập trung vào 4 thuộc tính dùng hằng ngày ở trên.

## 3. Cú pháp

### 3.1. Truyền query parameters bằng `params`

**Lớp 1. Cú pháp tổng quát**

```ts
const <resName> = await axios.get<<DataType>>('<urlOrPath>', {
  params: {
    <queryKey>: <queryValue>,
  },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `params` | Object chứa các cặp key-value sẽ nối sau dấu `?` trên URL | Tuỳ chọn | `object` |
| `<queryKey>` | Tên tham số backend yêu cầu (ví dụ `page`, `limit`, `userId`) | Có (trong `params`) | `string` |
| `<queryValue>` | Giá trị tham số (nếu `undefined` hoặc `null`, Axios tự bỏ qua) | Có (trong `params`) | `string \| number \| boolean \| undefined` |

**Đọc từ trái sang phải**

```
axios.get<Post[]>('/posts', { params: { userId: 1, _limit: 5 } })
│     │   │       │         └─ config tạo URL: /posts?userId=1&_limit=5
│     │   │       └─ đường dẫn gốc của endpoint
│     │   └─ kiểu mảng Post kỳ vọng trả về
│     └─ phương thức HTTP GET
└─ thư viện Axios
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import axios from 'axios'

const res = await axios.get('https://jsonplaceholder.typicode.com/posts', {
  params: { userId: 1 },
})
console.log(res.data.length) // 10 bài viết của userId = 1
```

**Lớp 3b. Ví dụ thực tế** (hàm lọc bài viết với tham số tuỳ chọn)

```ts
import axios from 'axios'

interface Post { id: number; userId: number; title: string }
interface PostFilter { userId?: number; _limit?: number }

async function fetchPosts(filter: PostFilter): Promise<Post[]> {
  const res = await axios.get<Post[]>(
    'https://jsonplaceholder.typicode.com/posts',
    { params: filter, timeout: 10000 },
  )
  return res.data
}
```

### 3.2. Gắn `headers` và đặt `timeout`

**Lớp 1. Cú pháp tổng quát**

```ts
const <resName> = await axios.get<<DataType>>('<urlOrPath>', {
  headers: {
    '<headerName>': '<headerValue>',
  },
  timeout: <timeoutMs>,
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `headers` | Object chứa các HTTP header gửi kèm request | Tuỳ chọn | `Record<string, string>` |
| `'<headerName>'` | Tên header (ví dụ `'Authorization'`, `'Accept-Language'`) | Có (trong `headers`) | `string` |
| `timeout` | Thời gian chờ tối đa (mili-giây); quá hạn sẽ reject với lỗi timeout | Nên có | `number` |

**Lớp 3. Ví dụ cụ thể** (gửi kèm Bearer token và giới hạn 8 giây)

```ts
import axios from 'axios'

interface User { id: number; name: string }

async function fetchProfile(token: string): Promise<User> {
  const res = await axios.get<User>('https://jsonplaceholder.typicode.com/users/1', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    timeout: 8000, // 8 giây
  })
  return res.data
}
```

### 3.3. Gọi tổng quát bằng `axios({ ... })` (khi cần truyền `method` động)

**Lớp 1. Cú pháp tổng quát**

```ts
const <resName> = await axios<<DataType>>({
  method: '<httpMethod>',
  url: '<urlOrPath>',
  params: <paramsObj>,
  data: <bodyObj>,
  timeout: <timeoutMs>,
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `method` | Phương thức HTTP (`'get'`, `'post'`, `'put'`, `'patch'`, `'delete'`) | Tuỳ chọn (mặc định `'get'`) | `string` |
| `url` | Đường dẫn endpoint | Có | `string` |
| `data` | Body gửi kèm (`POST`/`PUT`/`PATCH`) | Tuỳ chọn | `object` |

**Lớp 3. Ví dụ cụ thể**

```ts
import axios from 'axios'

const res = await axios({
  method: 'post',
  url: 'https://jsonplaceholder.typicode.com/todos',
  data: { userId: 1, title: 'Read request config', completed: false },
  timeout: 10000,
})
console.log(res.status) // 201
```

## 4. Lỗi thường gặp

### Lỗi 1. Ghi nhầm `timeout` theo đơn vị giây thay vì mili-giây

```ts
// ❌ Sai: timeout: 10 nghĩa là 10 mili-giây (0.01 giây) → request nào cũng bị huỷ!
await axios.get('/users', { timeout: 10 })

// ✅ Đúng: 10 giây = 10000 ms
await axios.get('/users', { timeout: 10000 })
```

**Vì sao:** Đơn vị của `timeout` trong Axios luôn là mili-giây (`1000 ms = 1 s`).

### Lỗi 2. Tự nối chuỗi query string khiến URL lỗi với ký tự đặc biệt

```ts
// ❌ Sai: nếu keyword là "a&b" hoặc có dấu cách, URL bị hiểu sai tham số
const keyword = 'hello & world'
await axios.get(`/posts?q=${keyword}`)

// ✅ Đúng: để Axios tự mã hoá bằng `params`
await axios.get('/posts', { params: { q: keyword } })
```

**Vì sao:** `params` tự xử lý URL encoding và tự bỏ qua các key có giá trị `undefined`.

### Lỗi 3. Dùng `data` cho request `GET` thay vì `params`

```ts
// ❌ Sai: nhiều browser và server bỏ qua body của GET
await axios.get('/posts', { data: { userId: 1 } })

// ✅ Đúng: dùng params để truyền lên URL
await axios.get('/posts', { params: { userId: 1 } })
```

**Vì sao:** Theo đặc tả HTTP, dữ liệu lọc/tìm kiếm của `GET` phải nằm ở query string (`params`), không phải trong body.

### Lỗi 4. Gắn header `Authorization` nhưng quên chữ `Bearer ` ở đầu

```ts
// ❌ Sai: thiếu tiền tố "Bearer " nên server trả 401 Unauthorized
await axios.get('/profile', { headers: { Authorization: token } })

// ✅ Đúng: có tiền tố Bearer + một dấu cách
await axios.get('/profile', { headers: { Authorization: `Bearer ${token}` } })
```

**Vì sao:** Hầu hết API dùng JWT tuân theo chuẩn header `Authorization: Bearer <token>`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- 4 tuỳ chọn request dùng hằng ngày nhất là **`params`**, **`headers`**, **`data`**, và **`timeout`**.
- Luôn dùng **`params`** cho query string để Axios tự mã hoá ký tự đặc biệt và bỏ qua giá trị `undefined`.
- **`timeout`** tính bằng **mili-giây** (`10000` = 10 giây); mặc định Axios là `0` (không giới hạn thời gian chờ).
- Gắn token xác thực trong `headers: { Authorization: \`Bearer ${token}\` }`.
- Có thể dùng dạng hàm `axios({ method, url, params, data, timeout })` khi cần truyền `method` động.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Request Config](https://axios-http.com/docs/req_config): đối chiếu danh sách thuộc tính `url`, `method`, `params`, `headers`, `data`, `timeout` và kiểu `axios(config)` ở mục 2–4.
- [Axios: Config Defaults](https://axios-http.com/docs/config_defaults): đối chiếu cách áp dụng giá trị mặc định cho các cấu hình này ở bài tiếp theo.

Bài tiếp theo: **04. Tạo instance riêng với `axios.create()`**.
