---
title: "Chuẩn hoá lỗi bằng các class: AppError, ApiError, ValidationError"
navTitle: "Error classes"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 24
goals:
  - "Hiểu lợi ích của việc chuẩn hoá lỗi từ Axios và Zod về một họ class lỗi thống nhất (AppError)."
  - "Biết tạo AppError, ApiError (lỗi HTTP/mạng) và ValidationError (lỗi Zod) kèm hàm normalizeError()."
  - "Biết gắn normalizeError() vào helper request() để component UI chỉ cần xử lý đúng một kiểu lỗi."
docs:
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
  - label: "Zod: Error Formatting"
    url: "https://zod.dev/error-formatting"
quiz:
  - question: "Lợi ích chính khi gom AxiosError và ZodError về chung các class kế thừa AppError là gì?"
    options: ["Giảm kích thước file CSS", "Component UI không cần import axios hay zod chỉ để đọc thông báo lỗi — chỉ cần bắt AppError", "Không cần dùng try/catch nữa", "Tự động sửa lỗi 500 trên server"]
    answer: 1
    explanation: "AppError tạo một hợp đồng lỗi thống nhất toàn ứng dụng: mọi lỗi đều có .message thân thiện cho người dùng và .code dễ phân loại."
  - question: "Khi request bị huỷ chủ động bởi AbortController (axios.isCancel(error) === true), normalizeError() nên xử lý thế nào?"
    options: ["Đổi thành lỗi 500", "Trả về hoặc đánh dấu riêng mã CANCELED để UI bỏ qua không hiện cảnh báo đỏ", "Hiển thị alert đỏ", "Tự gửi lại request"]
    answer: 1
    explanation: "Lỗi huỷ chủ động cần phân biệt rõ (hoặc ném lại nguyên gốc / mã CANCELED) để UI không báo lỗi giả."
  - question: "Vì sao ApiError và ValidationError nên kế thừa (extends) từ AppError (vốn kế thừa Error gốc của JS)?"
    options: ["Để giữ được stack trace gốc của JavaScript và dùng instanceof AppError / instanceof Error", "Vì TypeScript bắt buộc", "Để chạy được trên Node.js", "Để dùng được với v-model"]
    answer: 0
    explanation: "Kế thừa Error giữ nguyên tính năng debug chuẩn của trình duyệt, đồng thời cho phép phân nhánh bằng instanceof."
---

## 1. Mục tiêu bài học

- **Hiểu** vì sao nên tạo các lớp lỗi chuẩn hoá (`AppError`, `ApiError`, `ValidationError`) thay vì để `AxiosError` / `ZodError` rò rỉ ra tận giao diện Vue.
- **Biết** viết hàm **`normalizeError(error: unknown)`** chuyển đổi mọi lỗi thô sang `AppError`.
- **Biết** tích hợp `normalizeError()` vào ngay helper **`request()`** (bài 23) để toàn bộ UI sạch sẽ.

## 2. Giải thích

### Vì sao cần chuẩn hoá lỗi (Error Normalization)?

Ở bài 22 và 23, nếu để nguyên lỗi gốc bay lên tới component Vue, mọi màn hình đều phải import cả `axios` (để gọi `axios.isAxiosError`) lẫn `zod` (để kiểm tra `instanceof z.ZodError`), rồi lại tự viết chuỗi `if/else` đổi lỗi thành tiếng Việt. Khi ứng dụng có 20 màn hình, logic xử lý lỗi bị phân tán khắp nơi và rất dễ không đồng nhất.

Hãy tưởng tượng một **phòng cấp cứu bệnh viện**. Bệnh nhân có thể đến từ nhiều nguyên nhân khác nhau: tai nạn giao thông (`NetworkError`), dị ứng thức ăn (`ValidationError`), hết hạn thẻ bảo hiểm (`401 ApiError`). Nhưng mọi hồ sơ khi bước vào phòng điều trị (component UI) đều được lễ tân đưa vào **cùng một mẫu bệnh án chuẩn (`AppError`)** có 3 dòng rõ ràng: *Mã loại (`code`)*, *Thông báo dễ hiểu cho người nhà (`message`)*, và *Ghi chú chi tiết cho bác sĩ (`status` / `issues`)*.

### Bảng phân vai 3 class lỗi

| Class | Kế thừa | Sinh ra từ đâu? | Thuộc tính chính |
| --- | --- | --- | --- |
| `AppError` | `Error` | Lớp cha dùng chung cho cả app | `code`, `message` (thân thiện) |
| `ApiError` | `AppError` | Lỗi HTTP `4xx`/`5xx`, timeout, mất mạng | `status?: number` |
| `ValidationError` | `AppError` | `z.ZodError` khi dữ liệu sai schema | `issues: z.core.$ZodIssue[]` *(hoặc `error.issues`)* |

## 3. Cú pháp

### 3.1. Định nghĩa `AppError`, `ApiError`, `ValidationError`

**Lớp 1. Cú pháp tổng quát**

```ts
export class AppError extends Error {
  constructor(
    public readonly code: <ErrorCodeUnion>,
    message: string,
  ) {
    super(message)
    this.name = '<ClassName>'
  }
}

export class ApiError extends AppError {
  constructor(message: string, public readonly status?: number) {
    super('API_ERROR', message)
    this.name = 'ApiError'
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `extends Error` | Kế thừa lớp lỗi gốc của JS để giữ `stack` và `instanceof Error` | Có | class |
| `public readonly code` | Mã lỗi phân nhánh rõ (`NETWORK`, `TIMEOUT`, `HTTP`, `VALIDATION`, `CANCELED`, `UNKNOWN`) | Có | union string |
| `super(message)` | Gắn thông báo lỗi thân thiện vào thuộc tính `error.message` | Có | constructor |
| `this.name = '...'` | Tên class hiển thị rõ ràng trong DevTools console | Nên có | `string` |

**Đọc từ trái sang phải**

```
export class ApiError extends AppError { constructor(msg: string, public readonly status?: number) {} }
│            │        │       │                                                   └─ mã HTTP (404, 500...) nếu có
│            │        │       └─ kế thừa cấu trúc code + message từ AppError
│            │        └─ từ khoá kế thừa class trong TS/JS
│            └─ class đại diện mọi lỗi HTTP/mạng/timeout từ Axios
└─ cho phép import tại request.ts và component UI
```

**Lớp 3a. Ví dụ tối thiểu** (`src/api/errors.ts`)

```ts
// src/api/errors.ts
export type AppErrorCode =
  | 'CANCELED'
  | 'TIMEOUT'
  | 'NETWORK'
  | 'HTTP'
  | 'VALIDATION'
  | 'UNKNOWN'

export class AppError extends Error {
  constructor(
    public readonly code: AppErrorCode,
    message: string,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export class ApiError extends AppError {
  constructor(code: 'TIMEOUT' | 'NETWORK' | 'HTTP', message: string, public readonly status?: number) {
    super(code, message)
    this.name = 'ApiError'
  }
}
```

**Lớp 3b. Ví dụ thực tế** (thêm `ValidationError` và hàm `normalizeError`)

```ts
// Tiếp trong src/api/errors.ts
import axios from 'axios'
import * as z from 'zod'

export class ValidationError extends AppError {
  constructor(message: string, public readonly details: string) {
    super('VALIDATION', message)
    this.name = 'ValidationError'
  }
}

export function normalizeError(error: unknown): AppError {
  if (error instanceof AppError) return error
  if (axios.isCancel(error)) return new AppError('CANCELED', 'Yêu cầu đã được huỷ.')
  if (error instanceof z.ZodError) {
    return new ValidationError('Dữ liệu máy chủ trả về không hợp lệ.', z.prettifyError(error))
  }
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') return new ApiError('TIMEOUT', 'Kết nối quá thời gian chờ.')
    if (!error.response) return new ApiError('NETWORK', 'Không thể kết nối tới máy chủ.')
    return new ApiError('HTTP', `Lỗi máy chủ (${error.response.status}).`, error.response.status)
  }
  return new AppError('UNKNOWN', 'Đã xảy ra lỗi không xác định.')
}
```

### 3.2. Gắn `normalizeError()` vào helper `request()`

**Lớp 1. Cú pháp tổng quát**

```ts
try {
  // Gọi Axios + Zod parse
} catch (error: unknown) {
  throw normalizeError(error)
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `try { ... } catch` | Bọc cả lời gọi Axios lẫn bước `.parse()` của Zod | Có | control flow |
| `throw normalizeError(error)` | Ném ra đúng `AppError` đã chuẩn hoá | Có | `AppError` |

**Lớp 3. Ví dụ cụ thể** (cập nhật gọn `src/api/request.ts`)

```ts
// src/api/request.ts
import type { AxiosRequestConfig } from 'axios'
import * as z from 'zod'
import { api } from '@/api/client'
import { normalizeError } from '@/api/errors'

export async function request<TSchema extends z.ZodType>(
  config: AxiosRequestConfig,
  schema: TSchema,
): Promise<z.output<TSchema>> {
  try {
    const res = await api.request<unknown>(config)
    return schema.parse(res.data)
  } catch (error: unknown) {
    const normalized = normalizeError(error)
    if (import.meta.env.DEV && normalized.code === 'VALIDATION') {
      console.error(`[API Validation] ${config.url}`, normalized)
    }
    throw normalized
  }
}
```

### 3.3. Cách component Vue xử lý lỗi siêu gọn

Khi `request()` đã luôn ném `AppError`, component Vue **không cần import `axios` hay `zod` nữa**:

```ts
import { AppError } from '@/api/errors'

try {
  users.value = await userService.list(controller.signal)
} catch (err: unknown) {
  if (err instanceof AppError && err.code === 'CANCELED') return
  errorMessage.value = err instanceof AppError ? err.message : 'Lỗi không xác định.'
}
```

### 3.4. Ghi chú: Dùng `details` thay vì phụ thuộc vào kiểu nội bộ của Zod

Ở ví dụ trên, `ValidationError` lưu `details: string` (tạo từ `z.prettifyError(error)`). Nhờ đó nếu sau này bạn nâng cấp thư viện validate hoặc đổi công cụ log (như Sentry), giao diện `ValidationError` vẫn ổn định 100%.

## 4. Lỗi thường gặp

### Lỗi 1. Quên gọi `super(message)` trong constructor của class lỗi con

```ts
// ❌ Sai: TypeScript/JavaScript ném ReferenceError khi truy cập `this` trước super()
export class ApiError extends AppError {
  constructor(message: string) {
    this.name = 'ApiError' // Lỗi runtime!
  }
}

// ✅ Đúng: luôn gọi super(...) ở dòng đầu tiên
export class ApiError extends AppError {
  constructor(message: string, public readonly status?: number) {
    super('HTTP', message)
    this.name = 'ApiError'
  }
}
```

**Vì sao:** Quy tắc bắt buộc của ES6 class là phải khởi tạo lớp cha bằng `super()` trước khi dùng `this`.

### Lỗi 2. Không kiểm tra `if (error instanceof AppError) return error` đầu tiên

```ts
// ❌ Sai: normalizeError bị gọi 2 lần sẽ biến ValidationError thành UNKNOWN!
export function normalizeError(error: unknown): AppError {
  // Thiếu dòng kiểm tra error instanceof AppError
  return new AppError('UNKNOWN', 'Lỗi không xác định.')
}

// ✅ Đúng: nếu đã là AppError rồi thì trả nguyên vẹn
if (error instanceof AppError) return error
```

**Vì sao:** Đảm bảo hàm `normalizeError` có tính *idempotent* (gọi bao nhiêu lần cũng giữ nguyên kết quả).

### Lỗi 3. Bọc lỗi `CANCELED` thành `NETWORK` khiến UI hiện thông báo mất mạng giả

```ts
// ❌ Sai: đặt if (axios.isAxiosError) TRƯỚC if (axios.isCancel)
// vì CanceledError cũng là một AxiosError!
if (axios.isAxiosError(error)) {
  if (!error.response) return new ApiError('NETWORK', 'Mất mạng')
}

// ✅ Đúng: luôn kiểm tra axios.isCancel(error) TRƯỚC axios.isAxiosError(error)
if (axios.isCancel(error)) return new AppError('CANCELED', 'Đã huỷ')
```

**Vì sao:** `CanceledError` do `AbortController` tạo ra không có `response` và cũng khớp `isAxiosError`, nên phải tách ra trước.

### Lỗi 4. Đặt `details` kỹ thuật của Zod lên thẳng màn hình người dùng

```ts
// ❌ Khó hiểu: hiện raw stack/prettifyError lên banner UI
errorMessage.value = err.details

// ✅ Đúng: UI hiện err.message tiếng Việt, console dev in err.details
errorMessage.value = err.message
```

**Vì sao:** Người dùng cuối cần câu hướng dẫn ngắn gọn, không cần biết tên field JSON nội bộ.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Tạo họ class lỗi thống nhất **`AppError`** (`ApiError`, `ValidationError`) giúp tách hoàn toàn UI khỏi `axios` và `zod`.
- Viết hàm **`normalizeError(error: unknown)`** tại `src/api/errors.ts` và luôn kiểm tra thứ tự: `instanceof AppError` → **`axios.isCancel`** → **`instanceof z.ZodError`** → **`axios.isAxiosError`** → `UNKNOWN`.
- Gắn `normalizeError()` vào **`src/api/request.ts`** để mọi service tự động trả cùng một chuẩn lỗi.
- Giữ `message` thân thiện cho UI và `details` chi tiết cho dev console.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, kết hợp tài liệu gốc của Axios và Zod v4:

- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu `isAxiosError`, `isCancel`, `error.response` và `error.code` trong `normalizeError()` ở mục 3–4.
- [Zod: Error Formatting](https://zod.dev/error-formatting): đối chiếu `z.prettifyError()` lưu vào `ValidationError.details` ở mục 3.1.

Bài tiếp theo: **25. Xây dựng trọn bộ `userService.ts` chuẩn production**.
