---
title: "Cơ chế Retry và Cache request đơn giản với Axios"
navTitle: "Retry and caching"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 32
goals:
  - "Hiểu khi nào nên tự động retry request (chỉ lỗi mạng/5xx tạm thời với method an toàn như GET)."
  - "Biết viết helper withRetry() kèm độ trễ tăng dần (exponential backoff) mà không gây vòng lặp vô tận."
  - "Biết tạo lớp cache bộ nhớ (TTL) đơn giản bằng Map để giảm số lần gọi lại dữ liệu ít thay đổi."
docs:
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
  - label: "Axios: Interceptors"
    url: "https://axios-http.com/docs/interceptors"
quiz:
  - question: "Loại lỗi HTTP nào sau đây phù hợp để tự động retry?"
    options: ["400 Bad Request", "404 Not Found", "503 Service Unavailable hoặc lỗi mạng tạm thời", "401 Unauthorized sai mật khẩu"]
    answer: 2
    explanation: "Chỉ nên retry lỗi tạm thời (mất mạng thoáng qua, 502/503/504, 429). Retry 400/404 sẽ vô ích vì gửi lại vẫn sai y như cũ."
  - question: "Vì sao KHÔNG nên tự động retry mù quáng cho request POST tạo đơn hàng?"
    options: ["Vì POST không dùng được với Axios", "Vì có thể tạo ra 2 đơn hàng trùng lặp nếu server thực ra đã xử lý xong request đầu nhưng mạng rớt lúc trả về", "Vì POST luôn trả 200", "Vì trình duyệt chặn retry POST"]
    answer: 1
    explanation: "GET/HEAD có tính idempotent (gọi lại nhiều lần không sinh tác dụng phụ), còn POST tạo mới có rủi ro nhân đôi dữ liệu."
  - question: "Chiến lược exponential backoff (chờ 500ms → 1000ms → 2000ms giữa các lần thử lại) giải quyết vấn đề gì?"
    options: ["Giúp code ngắn hơn", "Giảm tải cho server đang yếu để nó kịp hồi phục thay vì bị dồn dập request cùng lúc", "Thay thế timeout", "Tự động cache response"]
    answer: 1
    explanation: "Tăng dần thời gian chờ tránh hiện tượng 'thundering herd' làm sập thêm backend đang quá tải."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** nguyên tắc an toàn khi retry: chỉ thử lại với lỗi tạm thời (`5xx` / mạng) và request có tính *idempotent* (`GET`).
- **Biết** tự viết helper **`withRetry()`** có giới hạn số lần thử và *exponential backoff* (không cần cài thêm thư viện).
- **Biết** tạo một bộ **cache bộ nhớ có thời hạn (TTL)** bằng `Map` cho các danh sách ít đổi (ví dụ danh mục tỉnh thành, cấu hình).

## 2. Giải thích

### Vì sao cần Retry và Cache?

Trên mạng di động 4G chập chờn, đôi lúc một request `GET /users` thất bại chỉ vì mất sóng trong tích tắc 0.5 giây. Nếu bắt người dùng tự bấm nút "Thử lại" ngay lần đầu thì trải nghiệm hơi giật cục — **retry tự động** 1–2 lần sẽ xử lý êm đẹp. Mặt khác, có những dữ liệu ít thay đổi (như danh sách `users` hoặc danh mục sản phẩm): nếu người dùng chuyển qua lại giữa 2 tab trong vòng 30 giây, **cache bộ nhớ (in-memory TTL)** giúp hiển thị tức thì mà không phải gọi server lặp lại.

Hãy tưởng tượng việc **gọi điện hỏi giờ mở cửa thư viện**. **Retry với exponential backoff** giống như nếu lần đầu không ai nghe máy, bạn chờ **1 giây** rồi gọi lại, lần hai vẫn bận thì chờ **2 giây** rồi thôi — chứ không bấm gọi dồn dập 50 lần liên tục làm cháy đường dây. Còn **cache TTL** giống như **ghi nhanh câu trả lời ra tờ giấy nhớ dán bàn**: trong 30 giây tiếp theo nếu ai hỏi lại, bạn đọc ngay tờ giấy nhớ; hết 30 giây mới nhấc máy hỏi lại để lấy thông tin mới.

### Bảng so sánh: Khi nào nên Retry / Không nên Retry

| Tình huống | Nên retry? | Lý do |
| --- | --- | --- |
| Mất mạng thoáng qua, `502`, `503`, `504` (với `GET`) | **Có** | Lỗi tạm thời, thử lại thường thành công |
| `400`, `401`, `403`, `404`, `ZodError` | **Không** | Gửi lại cũng vẫn sai y nguyên |
| `POST /orders` (tạo giao dịch/bản ghi mới) | **Không** (trừ khi có Idempotency-Key) | Dễ tạo bản ghi trùng lặp |
| Request đã bị `AbortController` huỷ | **Không** | Người dùng chủ động huỷ |

## 3. Cú pháp

### 3.1. Helper `withRetry()` kèm exponential backoff

**Lớp 1. Cú pháp tổng quát**

```ts
export async function withRetry<<ResultType>>(
  fn: () => Promise<<ResultType>>,
  maxRetries = <retryCount>,
  baseDelayMs = <delayMs>,
): Promise<<ResultType>> {
  // Lặp tối đa maxRetries lần, chờ baseDelayMs * 2^attempt giữa các lần
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `fn` | Hàm bọc lời gọi API cần thử lại | Có | `() => Promise<T>` |
| `maxRetries` | Số lần thử lại tối đa sau lần đầu (thường `2` hoặc `3`) | Nên đặt mặc định | `number` |
| `baseDelayMs` | Độ trễ cơ sở (ms) nhân đôi sau mỗi lần thất bại | Nên đặt mặc định | `number` |

**Đọc từ trái sang phải**

```
const users = await withRetry(() => userService.list(), 2, 500)
│     │             │         │                         │  └─ chờ 500ms, rồi 1000ms
│     │             │         │                         └─ thử lại tối đa 2 lần (tổng 3 lượt gọi)
│     │             │         └─ hàm factory để gọi lại request mới mỗi lượt
│     │             └─ helper retry an toàn ở src/api/retry.ts
│     └─ chờ kết quả cuối cùng
└─ vẫn giữ nguyên kiểu User[] suy luận từ userService.list()
```

**Lớp 3a. Ví dụ tối thiểu** (hàm xác định lỗi tạm thời)

```ts
import axios from 'axios'

function isRetryableError(error: unknown): boolean {
  if (axios.isCancel(error)) return false
  if (!axios.isAxiosError(error)) return false
  if (!error.response) return true // Lỗi mạng tạm thời
  return [502, 503, 504].includes(error.response.status)
}
```

**Lớp 3b. Ví dụ thực tế** (`src/api/retry.ts` đầy đủ)

```ts
// src/api/retry.ts
import axios from 'axios'

function sleep(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms))
}

function shouldRetry(error: unknown): boolean {
  if (axios.isCancel(error) || !axios.isAxiosError(error)) return false
  if (!error.response) return true
  return error.response.status >= 502 && error.response.status <= 504
}

export async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2, baseDelayMs = 500): Promise<T> {
  let attempt = 0
  while (true) {
    try { return await fn() }
    catch (error: unknown) {
      if (attempt >= maxRetries || !shouldRetry(error)) throw error
      await sleep(baseDelayMs * 2 ** attempt)
      attempt += 1
    }
  }
}
```

### 3.2. Cache bộ nhớ đơn giản có thời hạn (TTL)

**Lớp 1. Cú pháp tổng quát**

```ts
interface CacheEntry<<DataType>> {
  data: <DataType>
  expiresAt: number
}

const cache = new Map<string, CacheEntry<unknown>>()
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `key` | Khoá định danh duy nhất cho request (ví dụ `'GET:/users'`) | Có | `string` |
| `expiresAt` | Mốc thời gian hết hạn (`Date.now() + ttlMs`) | Có | `number` |
| `ttlMs` | Thời gian sống của cache (ví dụ `30_000` = 30 giây) | Có | `number` |

**Lớp 3. Ví dụ cụ thể** (`src/api/cache.ts` gọn nhẹ, có hàm xoá cache khi cần)

```ts
// src/api/cache.ts
interface CacheEntry<T> { data: T; expiresAt: number }

const memoryCache = new Map<string, CacheEntry<unknown>>()

export async function withCache<T>(key: string, ttlMs: number, fetcher: () => Promise<T>): Promise<T> {
  const hit = memoryCache.get(key)
  if (hit && hit.expiresAt > Date.now()) {
    return hit.data as T
  }
  const freshData = await fetcher()
  memoryCache.set(key, { data: freshData, expiresAt: Date.now() + ttlMs })
  return freshData
}

export function clearApiCache(key?: string) {
  if (key) memoryCache.delete(key)
  else memoryCache.clear()
}
```

### 3.3. Biết thêm: Kết hợp `withCache` và `withRetry`

```ts
import { withCache } from '@/api/cache'
import { withRetry } from '@/api/retry'
import { userService } from '@/api/services/userService'

const users = await withCache('users:list', 30_000, () =>
  withRetry(() => userService.list(), 2, 500),
)
```

> Lưu ý thực tế: Với ứng dụng lớn cần cache tự động theo tag, refetch khi quay lại tab hoặc đồng bộ nền chuyên sâu, các team thường cân nhắc thư viện chuyên dụng như TanStack Query; còn helper `withCache` / `withRetry` tự viết ở trên đủ gọn và dễ kiểm soát cho dự án vừa và nhỏ.

## 4. Lỗi thường gặp

### Lỗi 1. Retry cả khi lỗi là `404`, `401` hoặc `ZodError`

```ts
// ❌ Sai: thử lại 3 lần cho một URL sai chỉ làm tốn mạng và chậm hiển thị lỗi 3–4 giây
catch (err) {
  if (attempt < 3) return retry()
}

// ✅ Đúng: chỉ retry lỗi mạng tạm thời hoặc 502/503/504
if (attempt >= maxRetries || !shouldRetry(error)) throw error
```

**Vì sao:** Lỗi client (`4xx`) và lệch schema (`ZodError`) không tự biến mất khi gửi lại cùng request.

### Lỗi 2. Retry `POST` tạo mới mà không có khoá chống trùng (*idempotency*)

```ts
// ❌ Nguy hiểm: có thể tạo ra 2 bản ghi giống hệt nhau
await withRetry(() => todoService.create({ title: 'Pay bill', userId: 1, completed: false }))

// ✅ An toàn: chỉ bọc withRetry cho thao tác GET đọc dữ liệu
await withRetry(() => todoService.list())
```

**Vì sao:** Nếu server đã tạo bản ghi thành công nhưng mạng ngắt trước khi response về tới client, retry sẽ gửi lại một lần `POST` thứ hai.

### Lỗi 3. Quên xoá cache sau khi `POST` / `PATCH` / `DELETE` thành công

```ts
// ❌ Lỗi UX: vừa thêm Todo mới xong nhưng danh sách vẫn đọc cache cũ 30 giây!
await todoService.create(input)

// ✅ Đúng: xoá cache liên quan ngay sau khi ghi dữ liệu thành công
await todoService.create(input)
clearApiCache('todos:list')
```

**Vì sao:** Cache chỉ giữ ảnh chụp cũ; thao tác ghi dữ liệu phải làm mới (*invalidate*) cache tương ứng.

### Lỗi 4. Đặt `withRetry` thiếu giới hạn hoặc không có độ trễ (`sleep`)

```ts
// ❌ Nguy hiểm: lặp vô hạn 0ms/lần gây treo tab trình duyệt và tấn công chính server của mình!
while (true) { try { return await fn() } catch { /* thử lại ngay */ } }
```

**Vì sao:** Luôn bắt buộc có `maxRetries` (2–3 lần) và `sleep(baseDelayMs * 2 ** attempt)`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Chỉ **retry** cho lỗi tạm thời (mất mạng, `502`/`503`/`504`) và ưu tiên request **`GET`** (*idempotent*).
- Luôn có **`maxRetries`** và **`exponential backoff`** (`baseDelayMs * 2 ** attempt`); không retry lỗi `CANCELED`, `4xx` hay `ZodError`.
- **Cache TTL** bằng `Map` giúp giảm tải server cho dữ liệu ít đổi — nhớ gọi **`clearApiCache(key)`** sau khi `POST`/`PATCH`/`DELETE`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, dựa trên cơ chế xử lý lỗi và interceptor của Axios:

- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu `isAxiosError`, `isCancel` và `error.response?.status` dùng trong `shouldRetry()` ở mục 3.1.
- [Axios: Interceptors](https://axios-http.com/docs/interceptors): đối chiếu cách đặt logic retry ngoài hoặc bên trong pipeline request ở mục 2–4.

Bài tiếp theo (tuỳ chọn): **33. Tiền xử lý và nối chuỗi schema trong Zod (`z.preprocess`, `.pipe`)**.
