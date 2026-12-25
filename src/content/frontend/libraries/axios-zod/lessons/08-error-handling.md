---
title: "Xử lý lỗi trong Axios: isAxiosError, 4xx/5xx, lỗi mạng và timeout"
navTitle: "Error handling"
level: core
course: axios-zod
part: "Part A: Axios"
order: 8
goals:
  - "Hiểu 3 nhóm lỗi thường gặp khi gọi API: server trả mã lỗi (error.response), mất mạng/timeout (error.request) và lỗi thiết lập request."
  - "Biết dùng axios.isAxiosError(error) để thu hẹp kiểu unknown an toàn trong TypeScript strict."
  - "Biết chuyển đổi lỗi kỹ thuật thành thông báo thân thiện cho người dùng cuối."
docs:
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
  - label: "Axios: Request Config"
    url: "https://axios-http.com/docs/req_config"
quiz:
  - question: "Khi mất mạng (offline) hoặc request bị timeout, thuộc tính nào trên AxiosError thường tồn tại và thuộc tính nào là undefined?"
    options: ["error.response tồn tại, error.request là undefined", "error.response là undefined, error.request tồn tại", "Cả hai đều có status 404", "Cả hai đều là null"]
    answer: 1
    explanation: "Request đã gửi đi nhưng không nhận được phản hồi nào từ server, nên error.response là undefined."
  - question: "Trong TypeScript strict, vì sao nên kiểm tra axios.isAxiosError(error) bên trong catch (error: unknown)?"
    options: ["Để tăng tốc độ chạy API", "Để TypeScript thu hẹp kiểu unknown thành AxiosError và truy cập an toàn error.response / error.code", "Vì try/catch không bắt được lỗi Axios nếu thiếu hàm này", "Để tự động gửi lại request"]
    answer: 1
    explanation: "Trong TS strict, biến error ở catch có kiểu unknown; axios.isAxiosError() là type guard giúp bạn đọc an toàn error.response, error.status, error.code."
  - question: "Mã lỗi error.code nào thường xuất hiện khi request vượt quá thời gian timeout đã đặt?"
    options: ["ERR_BAD_REQUEST", "ECONNABORTED", "ERR_NOT_FOUND", "ERR_TIMEOUT_408"]
    answer: 1
    explanation: "Khi timeout trong Axios, error.code thường là 'ECONNABORTED' (một số môi trường có thể kèm thông báo timeout exceeded)."
---

## 1. Mục tiêu bài học

- **Phân biệt** rõ 3 nhóm lỗi khi gọi API với Axios: lỗi HTTP từ server (`error.response`), lỗi không nhận được phản hồi (`error.request` — mất mạng/timeout), và lỗi cấu hình request.
- **Biết** dùng `axios.isAxiosError(error)` trong `catch (error: unknown)` đúng chuẩn TypeScript strict.
- **Biết** viết một helper nhỏ đổi lỗi kỹ thuật sang thông báo tiếng Việt dễ hiểu cho người dùng.

## 2. Giải thích

### Vì sao phải phân loại lỗi Axios?

Mặc định, Axios reject Promise cho **mọi mã trạng thái ngoài 2xx** (400, 401, 403, 404, 500...) lẫn **lỗi mạng** và **timeout**. Nhưng với người dùng cuối, "Mất kết nối Internet", "Phiên đăng nhập hết hạn (401)", "Không tìm thấy bài viết (404)" và "Máy chủ đang bận (500)" cần những thông báo và cách xử lý khác hẳn nhau. Không thể chỉ hiển thị dòng khô khan `Request failed with status code 404` ra màn hình!

Hãy tưởng tượng bạn **gọi điện đặt hàng tại một cửa hàng**. Có 3 kiểu thất bại khác nhau:
1. **Nhân viên nghe máy và báo hết hàng (`error.response`)**: cuộc gọi tới nơi, server trả lời rõ mã `404` hoặc `400`.
2. **Đổ chuông mãi không ai nhấc máy hoặc mất sóng (`error.request`)**: request đã đi nhưng không có phản hồi nào quay về (offline, timeout, lỗi CORS).
3. **Bạn bấm nhầm số máy trước khi cuộc gọi kịp gửi đi (`error.message` khác)**: lỗi code hoặc cấu hình request phía client.

### Bảng phân loại 3 nhánh lỗi trong Axios

| Nhánh lỗi | Điều kiện nhận biết | Ý nghĩa | Ví dụ |
| --- | --- | --- | --- |
| Server trả lỗi | `error.response` tồn tại | Nhận được mã `4xx` / `5xx` | `400`, `401`, `403`, `404`, `500` |
| Không có phản hồi | `error.response` là `undefined`, `error.request` có | Lỗi mạng, CORS, timeout | `ECONNABORTED`, mất Wi-Fi |
| Lỗi thiết lập / code | Không rơi vào 2 trường hợp trên | Lỗi JS/TS hoặc cấu hình sai | `TypeError`, URL không hợp lệ |

## 3. Cú pháp

### 3.1. Thu hẹp kiểu bằng `axios.isAxiosError()`

**Lớp 1. Cú pháp tổng quát**

```ts
import axios from 'axios'

try {
  // Gọi API bằng instance `api`
} catch (<errorVar>: unknown) {
  if (axios.isAxiosError(<errorVar>)) {
    // Trong khối này TS hiểu <errorVar> là AxiosError
    const status = <errorVar>.response?.status
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `catch (<errorVar>: unknown)` | Kiểu an toàn nhất trong TS strict (không dùng `any`) | Có | `unknown` |
| `axios.isAxiosError(<errorVar>)` | Type guard chính chủ xác định lỗi có do Axios sinh ra không | Có | `boolean` |
| `<errorVar>.response?.status` | Mã trạng thái HTTP từ server (nếu có phản hồi) | Tuỳ chọn | `number \| undefined` |
| `<errorVar>.code` | Mã lỗi nội bộ của Axios (ví dụ `'ECONNABORTED'`) | Tuỳ chọn | `string \| undefined` |

**Đọc từ trái sang phải**

```
if (axios.isAxiosError(error) && error.response?.status === 404)
│   │     │            │         │     │         │          └─ mã HTTP Not Found
│   │     │            │         │     │         └─ chỉ đọc status nếu response tồn tại
│   │     │            │         │     └─ undefined nếu lỗi mạng/timeout
│   │     │            │         └─ kiểm tra chỉ chạy sau khi TS đã thu hẹp kiểu
│   │     │            └─ biến unknown từ catch
│   │     └─ type guard của Axios
│   └─ thư viện Axios
└─ điều kiện kiểm tra an toàn kiểu
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import axios from 'axios'
import { api } from '@/api/client'

try {
  await api.get('/users/999999')
} catch (error: unknown) {
  if (axios.isAxiosError(error)) {
    console.log('Status:', error.response?.status) // 404
    console.log('Message:', error.message)
  }
}
```

**Lớp 3b. Ví dụ thực tế** (viết helper `getApiErrorMessage` dùng chung cho toàn bộ UI)

```ts
// src/api/errorMessage.ts
import axios from 'axios'

export function getApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : 'Đã có lỗi không xác định.'
  }
  if (error.code === 'ECONNABORTED') {
    return 'Kết nối quá thời gian chờ. Vui lòng thử lại.'
  }
  if (!error.response) {
    return 'Không thể kết nối tới máy chủ. Hãy kiểm tra mạng.'
  }
  const status = error.response.status
  if (status === 401) return 'Phiên đăng nhập đã hết hạn.'
  if (status === 403) return 'Bạn không có quyền thực hiện thao tác này.'
  if (status === 404) return 'Không tìm thấy dữ liệu yêu cầu.'
  if (status >= 500) return 'Máy chủ đang gặp sự cố. Vui lòng thử lại sau.'
  return 'Yêu cầu không hợp lệ.'
}
```

### 3.2. Sử dụng helper lỗi trong component Vue

**Lớp 1. Cú pháp tổng quát**

```ts
try {
  const data = await <serviceFn>()
} catch (error: unknown) {
  <errorState>.value = getApiErrorMessage(error)
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<serviceFn>()` | Hàm gọi API ở `src/api/...` | Có | `Promise<T>` |
| `<errorState>.value` | Biến `ref<string>('')` để UI hiển thị thông báo lỗi sạch | Có | `string` |

**Lớp 3. Ví dụ cụ thể** (kết hợp `isLoading` / `errorMessage` / dữ liệu User)

```ts
import { ref } from 'vue'
import { api } from '@/api/client'
import { getApiErrorMessage } from '@/api/errorMessage'

interface User { id: number; name: string }

const user = ref<User | null>(null)
const isLoading = ref(false)
const errorMessage = ref('')

async function loadUser(id: number) {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const res = await api.get<User>(`/users/${id}`)
    user.value = res.data
  } catch (error: unknown) {
    errorMessage.value = getApiErrorMessage(error)
  } finally {
    isLoading.value = false
  }
}
```

> Ghi chú: Với việc đọc message chi tiết do backend trả về trong `error.response.data`, bạn không nên truy cập mù quáng `error.response.data.message` — ở **Part C** chúng ta sẽ kiểm tra cả cấu trúc lỗi lẫn dữ liệu response bằng **Zod** để an toàn tuyệt đối.

## 4. Lỗi thường gặp

### Lỗi 1. Bỏ qua type guard `axios.isAxiosError()` khi đọc `error.response.status`

```ts
// ❌ Sai: ép kiểu mù quáng sang object mà không kiểm tra response có tồn tại hay không
catch (error: unknown) {
  const err = error as { response: { status: number } }
  console.log(err.response.status) // Crash TypeError khi mất mạng!
}

// ✅ Đúng: dùng catch (error: unknown) + axios.isAxiosError()
catch (error: unknown) {
  if (axios.isAxiosError(error)) {
    console.log(error.response?.status)
  }
}
```

**Vì sao:** `catch` có thể bắt cả lỗi JS thường (không có `.response`); `axios.isAxiosError` đảm bảo thu hẹp kiểu an toàn thay vì ép kiểu bừa.

### Lỗi 2. Không phân biệt lỗi `404` / `401` với lỗi mất mạng

```ts
// ❌ Kém trải nghiệm: mất mạng nhưng lại báo "Lỗi máy chủ 500"
catch {
  errorMessage.value = 'Lỗi máy chủ 500'
}

// ✅ Đúng: kiểm tra !error.response trước để báo rõ lỗi kết nối
if (!error.response) {
  return 'Không thể kết nối tới máy chủ. Hãy kiểm tra mạng.'
}
```

**Vì sao:** Báo sai nguyên nhân khiến người dùng không biết mình cần bật lại Wi-Fi hay chờ admin sửa server.

### Lỗi 3. Hiển thị nguyên `error.message` tiếng Anh thô của Axios cho người dùng

```ts
// ❌ Khó hiểu với người dùng cuối
errorMessage.value = error.message // "Request failed with status code 404"

// ✅ Dễ hiểu và hành động được
errorMessage.value = getApiErrorMessage(error) // "Không tìm thấy dữ liệu yêu cầu."
```

**Vì sao:** `error.message` kỹ thuật phù hợp để ghi log dev, còn UI cần thông báo thân thiện.

### Lỗi 4. Quên reset `errorMessage.value = ''` trước khi gọi lại API

```ts
// ❌ Sai: người dùng bấm "Thử lại" thành công nhưng thông báo lỗi đỏ vẫn dính trên màn hình
async function loadUsers() {
  isLoading.value = true
  const res = await api.get('/users')
  isLoading.value = false
}

// ✅ Đúng: luôn xoá lỗi cũ ngay khi bắt đầu request mới
errorMessage.value = ''
```

**Vì sao:** State lỗi không tự biến mất nếu bạn không chủ động đặt lại chuỗi rỗng khi thử lại.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Lỗi Axios chia làm 3 nhánh: **`error.response`** (server trả `4xx`/`5xx`), **`error.request`** (mất mạng/CORS/timeout), và lỗi thiết lập request.
- Luôn dùng **`catch (error: unknown)`** kết hợp **`axios.isAxiosError(error)`** trong TypeScript strict.
- Kiểm tra `error.code === 'ECONNABORTED'` để nhận diện lỗi **timeout** và `!error.response` để nhận diện **lỗi mạng**.
- Gom logic chuyển đổi lỗi thành một helper **`getApiErrorMessage(error)`** để UI luôn hiển thị thông báo dễ hiểu.
- Luôn đặt lại `errorMessage.value = ''` khi bắt đầu lần gọi API mới và tắt `isLoading` trong khối `finally`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu 3 nhánh `error.response`, `error.request`, `error.message` ở mục 2–3.
- [Axios: Request Config](https://axios-http.com/docs/req_config): đối chiếu tuỳ chọn `timeout` và `validateStatus` liên quan đến việc phát sinh lỗi ở mục 2–4.

Bài tiếp theo: **09. Huỷ request bằng `AbortController` (`signal`)**.
