---
title: "Tuỳ biến Axios nâng cao: transformRequest, transformResponse và adapter"
navTitle: "Transforms and adapters"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 30
goals:
  - "Hiểu thứ tự chạy giữa interceptor, transformRequest và transformResponse trong Axios."
  - "Biết mở rộng transformRequest / transformResponse mà không làm mất chức năng JSON mặc định."
  - "Biết tạo custom adapter đơn giản để mock API khi chạy unit test hoặc thử nghiệm."
docs:
  - label: "Axios: Request Config"
    url: "https://axios-http.com/docs/req_config"
  - label: "Axios: Interceptors"
    url: "https://axios-http.com/docs/interceptors"
quiz:
  - question: "Theo luồng xử lý của Axios, transformRequest chạy trước hay sau Request Interceptor?"
    options: ["Chạy trước Request Interceptor", "Chạy SAU Request Interceptor", "Chạy song song", "Chỉ chạy khi có lỗi 500"]
    answer: 1
    explanation: "Thứ tự chuẩn của Axios là: Request Interceptor → transformRequest → gửi mạng → transformResponse → Response Interceptor."
  - question: "Nếu bạn gán transformResponse: [(data) => JSON.parse(data)] thay vì giữ lại axios.defaults.transformResponse, rủi ro là gì?"
    options: ["Không có rủi ro", "Mất bộ xử lý an toàn mặc định của Axios (ví dụ response rỗng hoặc không phải JSON sẽ văng lỗi SyntaxError)", "Chậm hơn gấp đôi", "Bỏ qua interceptor"]
    answer: 1
    explanation: "Luôn nối mảng hoặc kiểm tra typeof data === 'string' an toàn khi tuỳ biến transformResponse."
  - question: "Mục đích thực tế phổ biến nhất của tuỳ chọn adapter trong axios.create() là gì?"
    options: ["Gắn Bearer token", "Thay thế lớp gửi mạng thật (XHR/fetch/http) để mock response khi viết unit test hoặc offline demo", "Kiểm tra kiểu Zod", "Tạo query params"]
    answer: 1
    explanation: "Adapter nhận config và trả Promise<AxiosResponse>, cực tiện để giả lập dữ liệu mà không cần bật server thật."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** vị trí chạy của `transformRequest`, `transformResponse` và `adapter` bên trong đường ống Axios.
- **Biết** mở rộng mảng `transformRequest` / `transformResponse` mà **không** phá hỏng cơ chế parse/serialize JSON mặc định.
- **Biết** viết một **custom adapter** đơn giản để giả lập dữ liệu khi test hoặc làm demo không cần backend.

## 2. Giải thích

### Vì sao cần biết tới `transform*` và `adapter`?

Ở phần Cơ bản, 95% dự án chỉ cần **interceptor** để gắn token và bắt lỗi `401`/`500`. Tuy nhiên đôi lúc bạn gặp những tình huống đặc biệt: backend trả về định dạng JSON kèm tiền tố chống tấn công (`)]}',\n{...}`), bạn muốn tự động loại bỏ khoảng trắng trong mọi payload gửi đi trước khi `JSON.stringify`, hoặc bạn muốn **chạy unit test** giả lập toàn bộ HTTP mà không phải gọi mạng thật. Đó chính là lúc `transformRequest`, `transformResponse` và `adapter` phát huy tác dụng.

Hãy tưởng tượng một **dây chuyền gửi hàng quốc tế**. **Request Interceptor** là nhân viên dán tem nhãn hải quan (`Authorization` header). **`transformRequest`** là **máy đóng hộp** (chuyển object sang chuỗi JSON trước khi chất lên xe). **`adapter`** là **phương tiện vận chuyển** (xe tải XHR, tàu biển Fetch, hoặc xe mô hình giả lập khi tập dượt test). Khi hàng về tới nơi, **`transformResponse`** là **người bóc hộp** (`JSON.parse`), rồi mới tới **Response Interceptor** kiểm tra hoá đơn.

### Bảng phân biệt vị trí chạy

| Thành phần | Thời điểm chạy | Áp dụng cho | Ghi chú quan trọng |
| --- | --- | --- | --- |
| `transformRequest` | Sau Request Interceptor | `PUT`, `POST`, `PATCH`, `DELETE` | Là **mảng hàm**; mặc định tự `JSON.stringify` |
| `transformResponse` | Trước Response Interceptor | Mọi response | Là **mảng hàm**; mặc định tự `JSON.parse` |
| `adapter` | Bước gửi mạng thật | Mọi request | Nhận `config`, trả `Promise<AxiosResponse>` |

## 3. Cú pháp

### 3.1. Tuỳ biến `transformRequest` và `transformResponse`

**Lớp 1. Cú pháp tổng quát**

```ts
import axios, { type AxiosTransformer } from 'axios'

const customApi = axios.create({
  baseURL: '<baseUrl>',
  transformResponse: [
    ...(Array.isArray(axios.defaults.transformResponse)
      ? axios.defaults.transformResponse
      : []),
    (data: unknown) => <transformFn>(data),
  ] as AxiosTransformer[],
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `axios.defaults.transformResponse` | Giữ lại bước `JSON.parse` an toàn mặc định của Axios | Rất nên có | `AxiosTransformer \| AxiosTransformer[]` |
| `(data: unknown) => ...` | Hàm nhận dữ liệu từ bước trước và trả về dữ liệu mới | Có | `AxiosTransformer` |

**Đọc từ trái sang phải**

```
transformResponse: [...defaultTransformers, (data) => unwrapData(data)]
│                  │                        └─ bước biến đổi bổ sung chạy SAU khi JSON.parse xong
│                  └─ giữ nguyên bộ parse JSON mặc định của Axios
└─ mảng các hàm chạy tuần tự trước khi đi tới Response Interceptor
```

**Lớp 3a. Ví dụ tối thiểu** (`transformResponse` cắt bỏ tiền tố bảo mật XSSI nếu backend có gửi)

```ts
import axios from 'axios'

const rawApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  transformResponse: [
    (raw: unknown) => {
      if (typeof raw !== 'string') return raw
      const clean = raw.replace(/^\)\]\}'\n/, '')
      return JSON.parse(clean) as unknown
    },
  ],
})
```

**Lớp 3b. Ví dụ thực tế** (loại bỏ các key có giá trị `undefined` trước khi `JSON.stringify` ở `transformRequest`)

```ts
import axios, { type AxiosTransformer } from 'axios'

const defaultReq = axios.defaults.transformRequest
const baseTransforms: AxiosTransformer[] = Array.isArray(defaultReq)
  ? defaultReq
  : defaultReq
    ? [defaultReq]
    : []

export const cleanApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  transformRequest: [
    (data: unknown) => {
      if (data && typeof data === 'object' && !(data instanceof FormData)) {
        return Object.fromEntries(
          Object.entries(data as Record<string, unknown>).filter(([, v]) => v !== undefined),
        )
      }
      return data
    },
    ...baseTransforms, // Đặt default sau để Axios tự JSON.stringify object đã lọc
  ],
})
```

### 3.2. Viết custom `adapter` để mock response khi test

**Lớp 1. Cú pháp tổng quát**

```ts
import axios, { type AxiosAdapter, type AxiosResponse } from 'axios'

const <mockAdapter>: AxiosAdapter = async (config) => {
  const response: AxiosResponse = {
    data: <mockPayload>,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  }
  return response
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `AxiosAdapter` | Kiểu hàm `(config: InternalAxiosRequestConfig) => Promise<AxiosResponse>` | Có | type Axios |
| `data` / `status` / `config` | Các trường tối thiểu của object `AxiosResponse` giả lập | Có | `AxiosResponse` |

**Lớp 3. Ví dụ cụ thể** (giả lập endpoint `/users` chạy hoàn toàn offline trong test)

```ts
import axios, { type AxiosAdapter } from 'axios'

const mockAdapter: AxiosAdapter = async (config) => ({
  data: config.url === '/users' ? [{ id: 1, name: 'Mock User' }] : null,
  status: config.url === '/users' ? 200 : 404,
  statusText: config.url === '/users' ? 'OK' : 'Not Found',
  headers: {},
  config,
})

const testApi = axios.create({ adapter: mockAdapter })
const res = await testApi.get('/users')
console.log(res.data) // [{ id: 1, name: 'Mock User' }]
```

### 3.3. Biết thêm: Khi nào nên dùng `adapter` vs `Response Interceptor`?

- Dùng **Response Interceptor** khi vẫn gọi mạng thật và muốn xử lý chung `401`/`500` cho mọi request.
- Dùng **`transformResponse`** khi chỉ cần tiền xử lý chuỗi raw JSON (như cắt tiền tố XSSI hoặc `JSON.parse` đặc biệt).
- Dùng **`adapter`** khi muốn **thay hẳn lớp vận chuyển mạng** (viết unit test không phụ thuộc server, hoặc bọc cache/mock offline).

### 3.4. Lưu ý với Axios v1+: hỗ trợ `fetch` adapter

Từ các bản Axios v1.x gần đây, ngoài `xhr` (browser) và `http` (Node.js), Axios còn hỗ trợ `adapter: 'fetch'` trên môi trường Web/Edge runtime hiện đại. Trước khi dùng ở dự án cụ thể, hãy kiểm tra phiên bản Axios đang cài trong `package.json`.

## 4. Lỗi thường gặp

### Lỗi 1. Ghi đè `transformRequest` làm mất `JSON.stringify` mặc định

```ts
// ❌ Sai: quên nối lại axios.defaults.transformRequest → object không được chuyển thành JSON string!
const bad = axios.create({
  transformRequest: [(data) => data],
})

// ✅ Đúng: luôn spread lại mảng transformRequest mặc định phía SAU bước của bạn
```

**Vì sao:** Khi bạn truyền mảng `transformRequest` mới, Axios sẽ thay thế hoàn toàn mảng mặc định thay vì tự nối thêm.

### Lỗi 2. Gọi `JSON.parse(raw)` mù quáng với response rỗng (`204 No Content`)

```ts
// ❌ Sai: nếu server trả '' (rỗng), JSON.parse('') văng SyntaxError!
transformResponse: [(raw) => JSON.parse(raw)]

// ✅ Đúng: kiểm tra chuỗi khác rỗng và bọc try/catch
transformResponse: [(raw: unknown) => {
  if (typeof raw !== 'string' || !raw.trim()) return raw
  try { return JSON.parse(raw) as unknown } catch { return raw }
}]
```

**Vì sao:** Nhiều API `DELETE` hoặc lỗi proxy trả về HTML / chuỗi rỗng thay vì JSON.

### Lỗi 3. Dùng `transformRequest` để gắn header `Authorization`

```ts
// ❌ Không phù hợp: transformRequest sinh ra để biến đổi body dữ liệu
// ✅ Đúng: gắn token động bằng Request Interceptor (bài 06)
```

**Vì sao:** `transformRequest` không chạy cho request `GET`!

### Lỗi 4. Trả thiếu trường `config` / `headers` / `statusText` trong custom `adapter`

```ts
// ❌ Lỗi TS strict: không khớp đầy đủ interface AxiosResponse
const badAdapter: AxiosAdapter = async () => ({ data: [], status: 200 })

// ✅ Đúng: trả đủ data, status, statusText, headers, config
```

**Vì sao:** Các interceptor và code downstream đọc `response.config.url` và `response.headers`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Thứ tự chuẩn: **Request Interceptor** → **`transformRequest`** → **`adapter` (mạng)** → **`transformResponse`** → **Response Interceptor**.
- Khi tuỳ biến `transformRequest` / `transformResponse`, luôn **giữ lại default transformer** của Axios (hoặc kiểm tra chuỗi rỗng an toàn).
- **`transformRequest`** không chạy cho `GET` — gắn token luôn dùng Request Interceptor.
- **`adapter`** cực hữu ích để mock toàn bộ HTTP client khi viết unit test hoặc offline demo.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios:

- [Axios: Request Config](https://axios-http.com/docs/req_config): đối chiếu `transformRequest`, `transformResponse` và `adapter` ở mục 2–4.
- [Axios: Interceptors](https://axios-http.com/docs/interceptors): đối chiếu ranh giới giữa interceptor và transform.

Bài tiếp theo (tuỳ chọn): **31. Theo dõi tiến độ Upload / Download (`onUploadProgress`, `onDownloadProgress`)**.
