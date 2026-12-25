---
title: "Checklist đưa Axios + Zod lên production (Tổng kết Part C)"
navTitle: "Production checklist"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 29
goals:
  - "Rà soát trọn vẹn mọi điểm bảo mật, độ ổn định và trải nghiệm người dùng khi gọi API bằng Axios + Zod."
  - "Biết phát hiện các lỗi phổ biến trước khi deploy (thiếu timeout, quên abort, nuốt ZodError, lộ log kỹ thuật)."
  - "Nắm vững danh sách kiểm tra ngắn gọn để áp dụng cho mọi dự án Vue 3 thực tế."
docs:
  - label: "Axios: Request Config"
    url: "https://axios-http.com/docs/req_config"
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
  - label: "Zod: Error Formatting"
    url: "https://zod.dev/error-formatting"
quiz:
  - question: "Trước khi deploy lên production, việc đặt timeout cho instance Axios quan trọng vì lý do gì?"
    options: ["Để server phản hồi nhanh hơn", "Ngăn request bị treo vô thời hạn khi mạng chậm hoặc backend đứng, vì mặc định timeout của Axios là 0", "Để Zod chạy nhanh hơn", "Để xoá lỗi 404"]
    answer: 1
    explanation: "Mặc định Axios không giới hạn thời gian chờ (timeout: 0). Luôn đặt ví dụ timeout: 10000 (10 giây) cho request thường."
  - question: "Hành động nào sau đây là SAI khi đưa code lên production?"
    options: ["Dùng z.prettifyError(error) để ghi log chi tiết khi import.meta.env.DEV là true", "Hiển thị nguyên chuỗi lỗi ZodError hoặc stack trace thẳng lên màn hình người dùng cuối", "Bọc localStorage bằng try/catch", "Dùng :disabled=\"isSubmitting\" cho nút submit"]
    answer: 1
    explanation: "Người dùng cuối chỉ nên thấy thông báo thân thiện bằng tiếng Việt; chi tiết schema nội bộ chỉ nên ghi vào log dev/monitoring."
  - question: "Mọi màn hình hiển thị danh sách từ API đều nên đảm bảo đủ 4 trạng thái nào?"
    options: ["GET, POST, PUT, DELETE", "loading, error (có nút Thử lại), empty, data", "light, dark, auto, high-contrast", "core, advanced, draft, archived"]
    answer: 1
    explanation: "Xử lý đủ 4 trạng thái đảm bảo người dùng luôn biết chuyện gì đang xảy ra trong mọi tình huống mạng."
---

## 1. Mục tiêu bài học

- **Rà soát** toàn bộ hệ thống Axios + Zod bằng một checklist thực chiến trước khi phát hành ứng dụng.
- **Nhận diện** nhanh các lỗ hổng phổ biến như thiếu `timeout`, nuốt lỗi `ZodError`, double submit hay rò rỉ token.
- **Củng cố** toàn bộ kiến thức **Part A + B + C** trước khi chuyển sang phần tuỳ chọn **Part D: Nâng cao**.

## 2. Giải thích

### Vì sao cần một Production Checklist?

Một tính năng chạy tốt trên máy lập trình viên (Wi-Fi mạnh, dữ liệu mẫu sạch, người dùng chỉ bấm nhẹ một lần) **không có nghĩa** là nó sẽ ổn định trên máy người dùng thật (mạng 3G chập chờn, người dùng bấm liên tục, backend trả `null` bất ngờ, hoặc trình duyệt chặn `localStorage`). Checklist giúp bạn biến kinh nghiệm xương máu thành các bước kiểm tra có hệ thống, không phụ thuộc vào trí nhớ.

Hãy tưởng tượng **danh sách kiểm tra trước khi cất cánh của phi công**. Dù đã lái máy bay hàng nghìn giờ (viết rất nhiều `axios.get` và `z.object`), trước mỗi chuyến bay (mỗi đợt deploy production) phi công vẫn luôn rà lại từng mục cơ bản: nhiên liệu (`env` hợp lệ), đồng hồ đo (`timeout`), chốt cửa (`abort` + `isSubmitting`), liên lạc khẩn cấp (`AppError`). Một dòng bỏ sót có thể biến thành sự cố khó chịu cho hàng trăm người dùng.

### Bảng tổng hợp 4 trụ cột cần kiểm tra

| Trụ cột | Câu hỏi tự kiểm tra nhanh | Bài tham chiếu |
| --- | --- | --- |
| **1. Kết nối & HTTP** | Có `axios.create()`, `baseURL` từ `env`, `timeout > 0`, `signal`? | Bài 03, 04, 09, 28 |
| **2. Dữ liệu & Schema** | Mọi endpoint qua `request()` + Zod v4? Không `any`? Đúng `null`/`optional`? | Bài 12–18, 22, 23 |
| **3. Lỗi & Bảo mật** | Không nuốt lỗi? Không in stack trace lên UI? Bọc `try/catch` với `localStorage`? | Bài 06–08, 24 |
| **4. Trải nghiệm UI** | Đủ 4 trạng thái? Chống double submit? Chữ lỗi tiếng Việt rõ ràng? | Bài 26, 27 |

## 3. Cú pháp (Checklist thực chiến theo nhóm)

### 3.1. Nhóm HTTP Client & Axios (`src/api/client.ts`)

**Lớp 1. Khung kiểm tra tối thiểu (Checklist)**

- [ ] Dùng duy nhất instance tạo từ `axios.create()`, **không** sửa `axios.defaults` toàn cục.
- [ ] `baseURL` đọc từ `env.VITE_API_BASE_URL` (đã validate bằng Zod trong `src/api/env.ts`).
- [ ] Đặt **`timeout`** rõ ràng (ví dụ `10000` ms cho request thường).
- [ ] Token gắn động ở **Request Interceptor** bằng `config.headers.set('Authorization', ...)`.
- [ ] Cả hai interceptor đều **return `config` / `response`** và **return `Promise.reject(error)`**.
- [ ] Dùng **`AbortController`** (`signal`) cho tìm kiếm và dọn dẹp ở `onUnmounted()`.

**Lớp 2. Giải phẫu (ý nghĩa rủi ro nếu bỏ sót)**

| Mục | Nếu bỏ sót sẽ gây lỗi gì? | Mức độ | Cách khắc phục |
| --- | --- | --- | --- |
| `timeout` | Request treo mãi, spinner quay vô tận | Cao | Đặt `timeout: 10000` |
| `return Promise.reject` | Nuốt lỗi, UI tưởng thành công | Rất cao | Luôn trả lại lỗi ở interceptor |
| `AbortController` | Race condition ghi đè kết quả cũ | Trung bình | Truyền `signal` qua `useAsync` |
| `config.headers.set` | Mất `Content-Type` / lỗi TS Axios v1+ | Trung bình | Không gán đè `config.headers = {}` |

**Lớp 3. Ví dụ kiểm tra nhanh cấu hình `client.ts`**

```ts
// Kiểm tra nhanh: client.ts phải gọn và không dính logic UI
import axios from 'axios'
import { env } from '@/api/env'

export const api = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: { Accept: 'application/json' },
})
```

### 3.2. Nhóm Zod Schema & Error Handling (`src/schemas/`, `src/api/errors.ts`)

**Lớp 1. Khung kiểm tra tối thiểu (Checklist)**

- [ ] Dùng cú pháp **Zod v4** (`z.email()`, `z.url()`, `{ error }`, `z.flattenError()`, `z.prettifyError()`).
- [ ] Kiểm tra mẫu JSON thật trước khi viết schema (tránh sót `.nullable()` / `.nullish()`).
- [ ] Gọi `api.request<unknown>()` trước khi đi qua `schema.parse()` — **không** dùng `as User`.
- [ ] **Một nguồn sự thật**: export `type User = z.infer<typeof UserSchema>`, dùng `import type`.
- [ ] Kiểm tra `axios.isCancel(error)` **trước** `axios.isAxiosError(error)` trong `normalizeError()`.
- [ ] Chi tiết `z.prettifyError()` chỉ in khi `import.meta.env.DEV`; UI chỉ hiện thông báo thân thiện.

**Lớp 2. Giải phẫu (ý nghĩa rủi ro nếu bỏ sót)**

| Mục | Nếu bỏ sót sẽ gây lỗi gì? | Mức độ | Cách khắc phục |
| --- | --- | --- | --- |
| `as User` thay Zod | Crash âm thầm khi API đổi JSON | Rất cao | Luôn gọi qua `request(config, schema)` |
| `isCancel` sau `isAxiosError` | Báo lỗi mất mạng giả khi abort | Cao | Đổi thứ tự kiểm tra |
| `z.prettifyError` lên UI | Lộ cấu trúc field nội bộ, khó đọc | Trung bình | Gói trong `if (import.meta.env.DEV)` |

**Lớp 3. Ví dụ kiểm tra nhanh hàm `normalizeError` (tự động test trong console)**

```ts
import axios from 'axios'
import * as z from 'zod'
import { normalizeError } from '@/api/errors'

const schemaErr = z.number().safeParse('bad')
if (!schemaErr.success) {
  const appErr = normalizeError(schemaErr.error)
  console.log(appErr.code, appErr.message) // 'VALIDATION', 'Dữ liệu máy chủ trả về không hợp lệ.'
}
console.log(normalizeError(new axios.CanceledError()).code) // 'CANCELED'
```

### 3.3. Nhóm Giao diện & Form (`src/views/`, `src/components/`)

- [ ] Mọi view tải dữ liệu hiển thị đủ **`loading` / `error` (có nút Thử lại) / `empty` / `data`**.
- [ ] Form có `novalidate`, dùng `safeParse()` + `z.flattenError()`, gửi **`parsed.data`** (không gửi `form` thô).
- [ ] Nút submit khoá bằng **`:disabled="isSubmitting"`** và mở lại trong **`finally`**.
- [ ] Chạy **`npm run build`** (`vue-tsc -b && vite build`) sạch 0 lỗi TypeScript strict trước khi deploy.

## 4. Lỗi thường gặp

### Lỗi 1. Bỏ qua bước chạy `vue-tsc` trước khi deploy

```bash
# ❌ Rủi ro: vite dev vẫn chạy được dù có lỗi kiểu TS ở một file hiếm mở
# ✅ Đúng: luôn chạy kiểm tra type + build production trước khi merge/deploy
npm run build
```

**Vì sao:** `vite dev` chỉ biên dịch nhanh từng file bạn mở, không kiểm tra chéo kiểu TypeScript toàn bộ dự án.

### Lỗi 2. Để lộ `console.log(token)` hoặc header `Authorization` trên production

```ts
// ❌ Nguy hiểm: rò rỉ thông tin nhạy cảm trong DevTools của người dùng
console.log('Sending with header:', config.headers)

// ✅ Đúng: nếu cần debug thì chỉ log method + url khi DEV
if (import.meta.env.DEV) {
  console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`)
}
```

**Vì sao:** Log chứa token hoặc dữ liệu cá nhân dễ gây rủi ro bảo mật và làm rối console.

### Lỗi 3. Kiểm tra bằng `localhost` với Wi-Fi nhanh rồi bỏ quên test *Slow 3G* / *Offline*

```text
// ✅ Cách test nhanh trong Chrome/Edge DevTools:
Network tab → Throttling → chọn "Slow 3G" hoặc "Offline"
→ Xác nhận spinner loading hiện đúng, lỗi mạng báo rõ, nút Thử lại hoạt động!
```

**Vì sao:** 90% bug giao diện gọi API (`double submit`, quên `finally`, thiếu `errorMessage`) chỉ lộ rõ khi mạng chậm.

### Lỗi 4. Nghĩ validate Zod ở Frontend là có thể bỏ validate ở Backend

```text
// ❌ Sai lầm bảo mật nghiêm trọng:
"Đã check bằng CreateUserSchema trên Vue rồi thì backend không cần check nữa!"

// ✅ Đúng:
Frontend Zod giúp UX mượt và bắt lỗi dữ liệu về;
Backend BẮT BUỘC phải validate lại toàn bộ dữ liệu nhận vào.
```

**Vì sao:** Bất kỳ ai cũng có thể gửi request trực tiếp bằng `curl` hoặc Postman bỏ qua hoàn toàn giao diện trình duyệt.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Part C đã hoàn tất trọn vẹn luồng production:** `env.ts` → `client.ts` → `errors.ts` → `request.ts` → `schemas/` → `services/` → `useAsync.ts` → `views/` & `forms/`.
- Luôn kiểm tra đủ 4 trụ cột trước khi deploy: **HTTP (`timeout`, `abort`)**, **Schema (`unknown` + Zod v4)**, **Lỗi & bảo mật (`AppError`, không lộ token/stack)**, và **UI (4 trạng thái, `isSubmitting`)**.
- Luôn chạy **`npm run build`** sạch 0 lỗi TS và test thử ở chế độ **Slow 3G / Offline**.
- Nhớ quy tắc vàng: validate ở Frontend không bao giờ thay thế được validate ở Backend.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, tổng hợp tài liệu chính chủ của Axios và Zod v4:

- [Axios: Request Config](https://axios-http.com/docs/req_config): đối chiếu `timeout`, `signal` và `baseURL`.
- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu phân loại lỗi mạng/HTTP/cancel.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `safeParse()`, `parse()` và `z.infer`.
- [Zod: Error Formatting](https://zod.dev/error-formatting): đối chiếu `z.flattenError()` và `z.prettifyError()`.

Bài tiếp theo (tuỳ chọn): **Part D — 30. Tuỳ biến Axios với `transformRequest`, `transformResponse` và `adapter`**.
