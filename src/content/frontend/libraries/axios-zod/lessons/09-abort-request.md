---
title: "Huỷ request đang chạy với AbortController và signal"
navTitle: "Cancelling requests"
level: core
course: axios-zod
part: "Part A: Axios"
order: 9
goals:
  - "Hiểu vì sao cần huỷ request cũ (tránh race condition ở ô tìm kiếm và rò rỉ khi rời trang)."
  - "Biết tạo AbortController, truyền signal vào config Axios và gọi controller.abort()."
  - "Biết phân biệt lỗi huỷ chủ động bằng axios.isCancel(error) để không hiện thông báo lỗi đỏ giả."
docs:
  - label: "Axios: Cancellation"
    url: "https://axios-http.com/docs/cancellation"
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
quiz:
  - question: "Cơ chế chuẩn hiện đại nào được Axios khuyên dùng để huỷ HTTP request (thay cho CancelToken cũ đã deprecated)?"
    options: ["Promise.stop()", "AbortController kết hợp với { signal: controller.signal }", "axios.kill()", "clearTimeout()"]
    answer: 1
    explanation: "Từ Axios v0.22.0+, AbortController là chuẩn Web API chính thức để huỷ request; CancelToken đã deprecated."
  - question: "Trong khối catch, hàm nào giúp nhận biết lỗi là do bạn chủ động gọi controller.abort() để bỏ qua không hiện cảnh báo đỏ?"
    options: ["axios.isAbort(error)", "axios.isCancel(error)", "error.status === 0", "error.code === 'ECONNABORTED'"]
    answer: 1
    explanation: "axios.isCancel(error) trả về true khi request bị huỷ chủ động bằng AbortController, giúp UI bỏ qua thông báo lỗi giả."
  - question: "Nếu bạn dùng chung MỘT AbortController đã bị gọi .abort() cho request tiếp theo, điều gì sẽ xảy ra?"
    options: ["Request mới chạy bình thường", "Request mới bị huỷ NGAY LẬP TỨC vì signal vẫn ở trạng thái aborted", "Axios tự tạo controller mới", "Bỏ qua signal cũ"]
    answer: 1
    explanation: "Mỗi AbortController chỉ dùng được một lần để abort. Trước khi gửi request mới, bạn phải tạo new AbortController() mới."
---

## 1. Mục tiêu bài học

- **Hiểu** hai bài toán thực tế bắt buộc cần huỷ request: gõ tìm kiếm liên tục (*race condition*) và người dùng rời component (`onUnmounted`) khi API chưa tải xong.
- **Biết** tạo `AbortController`, truyền `{ signal: controller.signal }` vào Axios và gọi `controller.abort()`.
- **Biết** kiểm tra `axios.isCancel(error)` để bỏ qua lỗi huỷ chủ động, không báo lỗi đỏ giả cho người dùng.

## 2. Giải thích

### Vì sao cần huỷ request?

Hãy tưởng tượng một ô tìm kiếm User: người dùng gõ `"a"` (gửi request #1), rồi gõ tiếp `"an"` (gửi request #2). Vì mạng không ổn định, request #2 (`"an"`) trả về trước sau 100ms và hiển thị đúng kết quả `"an"`. Nhưng 500ms sau, request #1 (`"a"`) chậm chạp mới về tới nơi và **ghi đè kết quả cũ lên màn hình**! Lỗi khó chịu này gọi là **race condition**. Tương tự, khi người dùng bấm chuyển trang trong Vue Router mà request cũ vẫn đang chạy, việc huỷ request cũ giúp tiết kiệm băng thông và tránh cập nhật state của component đã đóng.

Hãy tưởng tượng bạn **gọi đồ ăn giao hàng nhưng đổi ý**. `controller = new AbortController()` giống như **tấm vé đơn hàng có gắn nút Huỷ**. Bạn đưa dây liên lạc (`controller.signal`) cho shipper (Axios). Nếu bạn đổi ý (gõ từ khoá mới hoặc rời màn hình), bạn bấm nút **`controller.abort()`** — shipper lập tức quay về. Và khi shipper báo *"Đơn này đã bị huỷ theo yêu cầu của chính bạn"*, **`axios.isCancel(error)`** nhắc bạn rằng đây **không phải sự cố**, nên đừng hiện thông báo lỗi đỏ làm người dùng giật mình!

### So sánh nhanh: Huỷ request vs Timeout

| Tiêu chí | `timeout: 10000` | `AbortController` (`signal`) |
| --- | --- | --- |
| Ai quyết định huỷ? | Bộ đếm thời gian tự động | **Code của bạn** (khi gõ phím mới / rời trang) |
| Mã lỗi / nhận diện | `error.code === 'ECONNABORTED'` | `axios.isCancel(error) === true` |
| Có hiện lỗi cho người dùng? | **Có** ("Kết nối quá thời gian chờ") | **Không** (vì do chính ta chủ động huỷ) |
| Có thể dùng cùng lúc? | **Có** (nên kết hợp cả hai!) | **Có** |

> Ghi chú: Trong các tài liệu cũ trên mạng bạn có thể gặp `CancelToken`, nhưng tài liệu chính chủ Axios đã đánh dấu **`CancelToken` là deprecated** — hãy luôn dùng **`AbortController`**.

## 3. Cú pháp

### 3.1. Tạo `AbortController` và truyền `signal` vào Axios

**Lớp 1. Cú pháp tổng quát**

```ts
const <controllerVar> = new AbortController()

const <resName> = await api.get<<DataType>>('<urlOrPath>', {
  signal: <controllerVar>.signal,
})

// Khi muốn huỷ request đang chạy:
<controllerVar>.abort()
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `new AbortController()` | Đối tượng chuẩn Web API tạo bộ điều khiển huỷ (có sẵn trên trình duyệt & Node) | Có | `AbortController` |
| `signal: <controllerVar>.signal` | Tín hiệu truyền vào config Axios để lắng nghe lệnh huỷ | Có | `AbortSignal` |
| `<controllerVar>.abort()` | Phát lệnh huỷ request ngay lập tức (reject với `CanceledError`) | Khi cần huỷ | hàm `void` |

**Đọc từ trái sang phải**

```
await api.get<User[]>('/users', { signal: controller.signal })
│     │   │   │       │           └─ tín hiệu gắn từ new AbortController()
│     │   │   │       └─ đường dẫn API
│     │   │   └─ kiểu dữ liệu response.data
│     │   └─ phương thức GET
│     └─ instance Axios riêng
└─ chờ kết quả (sẽ ném CanceledError nếu controller.abort() được gọi)
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import axios from 'axios'
import { api } from '@/api/client'

const controller = new AbortController()

api.get('/users', { signal: controller.signal }).catch((error: unknown) => {
  if (axios.isCancel(error)) {
    console.log('Request canceled intentionally')
  }
})

controller.abort() // Huỷ ngay request trên
```

**Lớp 3b. Ví dụ thực tế** (tìm kiếm User chống race condition + dọn dẹp ở `onUnmounted`)

```ts
import { onUnmounted, ref } from 'vue'
import axios from 'axios'
import { api } from '@/api/client'

interface User { id: number; name: string }

const users = ref<User[]>([])
const errorMessage = ref('')
let currentController: AbortController | null = null
async function searchUsers(keyword: string) {
  currentController?.abort() // Huỷ request cũ nếu vẫn đang chạy
  currentController = new AbortController()
  try {
    const res = await api.get<User[]>('/users', {
      params: { q: keyword },
      signal: currentController.signal,
    })
    users.value = res.data
  } catch (error: unknown) {
    if (axios.isCancel(error)) return // Bỏ qua lỗi huỷ chủ động
    errorMessage.value = 'Không tải được danh sách người dùng.'
  }
}

onUnmounted(() => currentController?.abort())
```

### 3.2. Gắn `signal` tuỳ chọn vào hàm Service

Khi viết hàm service dùng lại (ở `src/api/userApi.ts`), bạn chỉ cần nhận thêm tham số tuỳ chọn `signal?: AbortSignal`:

**Lớp 1. Cú pháp tổng quát**

```ts
export async function <serviceFn>(
  <param>: <ParamType>,
  signal?: AbortSignal,
): Promise<<ReturnType>> {
  const res = await api.get<<ReturnType>>('<urlOrPath>', { signal })
  return res.data
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `signal?: AbortSignal` | Tham số tuỳ chọn để nơi gọi (component/store) có thể huỷ khi cần | Tuỳ chọn | `AbortSignal \| undefined` |
| `{ signal }` | Viết tắt ES6 của `{ signal: signal }` truyền thẳng vào Axios | Có | `AxiosRequestConfig` |

**Lớp 3. Ví dụ cụ thể** (`src/api/userApi.ts`)

```ts
// src/api/userApi.ts
import { api } from '@/api/client'

interface User { id: number; name: string; email: string }

export async function getUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await api.get<User[]>('/users', { signal })
  return res.data
}
```

### 3.3. Biết thêm: Kết hợp `AbortController` với `timeout`

`AbortController` và `timeout` không thay thế nhau mà bổ trợ nhau rất tốt: `timeout` bảo vệ khi mạng treo im lặng, còn `AbortController` bảo vệ khi người dùng đổi ý giữa chừng.

```ts
const controller = new AbortController()

// Dùng cả hai: tự huỷ sau 8 giây nếu server treo, hoặc huỷ sớm bằng controller.abort()
const res = await api.get('/users', {
  timeout: 8000,
  signal: controller.signal,
})
```

## 4. Lỗi thường gặp

### Lỗi 1. Hiện thông báo lỗi đỏ cho người dùng khi `axios.isCancel(error)` là `true`

```ts
// ❌ Sai: mỗi lần người dùng gõ nhanh ô tìm kiếm lại hiện banner "Lỗi tải dữ liệu!"
catch (error: unknown) {
  errorMessage.value = 'Không thể tải dữ liệu'
}

// ✅ Đúng: kiểm tra axios.isCancel(error) đầu tiên và return sớm
catch (error: unknown) {
  if (axios.isCancel(error)) return
  errorMessage.value = 'Không thể tải dữ liệu'
}
```

**Vì sao:** Huỷ request cũ là hành vi bình thường có chủ đích, không phải lỗi mạng hay lỗi server.

### Lỗi 2. Tái sử dụng một `AbortController` đã bị `.abort()`

```ts
// ❌ Sai: controller đã abort thì mọi request sau dùng chung signal đó đều bị huỷ ngay!
const controller = new AbortController()
controller.abort()
await api.get('/users', { signal: controller.signal }) // Lỗi CanceledError ngay lập tức!

// ✅ Đúng: luôn tạo `new AbortController()` mới cho mỗi request mới
currentController?.abort()
currentController = new AbortController()
await api.get('/users', { signal: currentController.signal })
```

**Vì sao:** Trạng thái `signal.aborted` là một chiều — khi đã chuyển thành `true` thì không quay lại `false` được.

### Lỗi 3. Dùng `CancelToken` cũ thay cho `AbortController`

```ts
// ❌ Cũ (deprecated): không nên dùng cho dự án mới
const source = axios.CancelToken.source()

// ✅ Hiện đại: dùng AbortController chuẩn Web API
const controller = new AbortController()
```

**Vì sao:** `CancelToken` đã bị Axios đánh dấu ngừng khuyến nghị; `AbortController` dùng chung được cho cả `fetch` lẫn Axios.

### Lỗi 4. Quên gọi `controller.abort()` trong `onUnmounted()`

```ts
// ❌ Thiếu: rời trang khi request chậm vẫn đang chạy và vẫn gán state ở cuối
onMounted(() => loadUsers())

// ✅ Đúng: dọn dẹp khi component bị gỡ bỏ
onUnmounted(() => currentController?.abort())
```

**Vì sao:** Huỷ request khi unmount giúp tránh lãng phí mạng và tránh dữ liệu về muộn ghi đè sai màn hình.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Huỷ request giúp giải quyết **race condition** ở ô tìm kiếm và dọn dẹp sạch khi rời màn hình (`onUnmounted`).
- Luôn dùng **`new AbortController()`** và truyền **`{ signal: controller.signal }`** (không dùng `CancelToken` cũ).
- Mỗi request mới cần một **`new AbortController()` mới** — không tái sử dụng controller đã bị `.abort()`.
- Trong `catch`, luôn kiểm tra **`if (axios.isCancel(error)) return`** đầu tiên để không báo lỗi giả.
- Thêm tham số tuỳ chọn **`signal?: AbortSignal`** vào các hàm service để component có thể chủ động huỷ khi cần.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Cancellation](https://axios-http.com/docs/cancellation): đối chiếu cách dùng `AbortController` + `signal`, lưu ý `CancelToken` deprecated và `axios.isCancel()` ở mục 2–4.
- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu cách phân biệt lỗi huỷ với lỗi mạng/server ở mục 4.

Bài tiếp theo: **10. Tổ chức cấu trúc thư mục API chuyên nghiệp (`client.ts`, `services/`)**.
