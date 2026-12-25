---
title: "Theo dõi tiến độ Upload / Download với Axios Progress Events"
navTitle: "Progress events"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 31
goals:
  - "Biết gắn callback onUploadProgress và onDownloadProgress khi tải lên hoặc tải xuống file lớn."
  - "Biết tính phần trăm tiến độ an toàn khi server có thể không gửi header Content-Length."
  - "Biết kết hợp FormData upload file với AbortController để người dùng huỷ upload giữa chừng."
docs:
  - label: "Axios: Request Config"
    url: "https://axios-http.com/docs/req_config"
  - label: "Axios: Cancellation"
    url: "https://axios-http.com/docs/cancellation"
quiz:
  - question: "Khi tính phần trăm trong onUploadProgress(event), vì sao PHẢI kiểm tra `if (event.total)` trước khi chia?"
    options: ["Để làm tròn đẹp hơn", "Vì nếu không có tổng dung lượng (total là undefined hoặc 0), phép chia sẽ trả về NaN hoặc Infinity", "Vì Axios không trả event.loaded", "Để tăng tốc độ upload"]
    answer: 1
    explanation: "Đặc biệt ở onDownloadProgress, nếu server không gửi header Content-Length (hoặc nén gzip), event.total có thể là undefined."
  - question: "Khi upload file bằng FormData trong Axios, bạn có nên tự set cứng header Content-Type: 'multipart/form-data' (không kèm boundary) không?"
    options: ["Có, luôn set cứng", "Không, để trình duyệt/Axios tự sinh Content-Type kèm mã boundary chính xác", "Phải dùng GET", "Phải chuyển file sang JSON"]
    answer: 1
    explanation: "Multipart upload cần chuỗi boundary duy nhất; tự ghi đè 'multipart/form-data' thiếu boundary sẽ làm backend không đọc được file."
  - question: "Thuộc tính nào của AxiosProgressEvent cho biết số byte đã truyền xong tính tới thời điểm hiện tại?"
    options: ["event.percent", "event.loaded", "event.done", "event.size"]
    answer: 1
    explanation: "AxiosProgressEvent luôn có loaded (số byte đã tải) và tuỳ chọn total (tổng số byte nếu biết)."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Biết** theo dõi tiến trình gửi/nhận file bằng **`onUploadProgress`** và **`onDownloadProgress`**.
- **Biết** tính phần trăm tiến độ an toàn khi `progressEvent.total` là `undefined`.
- **Biết** kết hợp `FormData`, thanh phần trăm reactive và nút **Huỷ tải lên** (`AbortController`).

## 2. Giải thích

### Vì sao cần theo dõi tiến độ Upload / Download?

Với các request JSON nhỏ vài KB (như `/users`, `/todos`), phản hồi về trong vài chục mili-giây nên chỉ cần một vòng xoay loading là đủ. Nhưng khi người dùng **tải lên ảnh đại diện/video 20 MB** hoặc **tải xuống báo cáo PDF lớn**, nếu màn hình chỉ xoay mãi không rõ *"đã xong 10% hay 90%?"*, người dùng rất dễ tưởng treo máy rồi tắt tab.

Hãy tưởng tượng bạn **đang sao chép dữ liệu sang USB**. Một biểu tượng đồng hồ cát quay tròn không nói cho bạn biết khi nào xong — dễ gây sốt ruột. Còn **thanh tiến độ 0% → 100%** (kèm nút *Huỷ*) giống như `onUploadProgress`: cứ mỗi gói dữ liệu gửi đi thành công, Axios báo lại số byte đã truyền (`loaded`) trên tổng dung lượng (`total`) để bạn vẽ thanh tiến trình mượt mà.

### So sánh nhanh: `onUploadProgress` vs `onDownloadProgress`

| Thuộc tính | Chiều dữ liệu | Dùng khi | Lưu ý `event.total` |
| --- | --- | --- | --- |
| `onUploadProgress` | Client → Server | Upload file qua `FormData` (`POST`/`PUT`) | Thường luôn có sẵn từ kích thước file |
| `onDownloadProgress` | Server → Client | Tải file `blob` / dữ liệu lớn (`GET`) | **Chỉ có** nếu server trả header `Content-Length` |

## 3. Cú pháp

### 3.1. Theo dõi upload file bằng `onUploadProgress`

**Lớp 1. Cú pháp tổng quát**

```ts
import type { AxiosProgressEvent } from 'axios'

const formData = new FormData()
formData.append('<fieldName>', <fileObject>)

await api.post('<uploadEndpoint>', formData, {
  signal: <controller>.signal,
  onUploadProgress: (event: AxiosProgressEvent) => {
    if (!event.total) return
    const percent = Math.round((event.loaded * 100) / event.total)
    // Cập nhật ref phần trăm lên giao diện
  },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `FormData` | Đối tượng chuẩn Web API đóng gói file nhị phân để gửi multipart | Có (khi gửi file) | `FormData` |
| `event.loaded` | Số byte đã tải lên thành công | Có | `number` |
| `event.total` | Tổng số byte cần tải (có thể `undefined` nên phải kiểm tra) | Có (kiểm tra trước khi chia) | `number \| undefined` |
| `signal` | Cho phép người dùng bấm nút Huỷ upload giữa chừng | Rất nên có | `AbortSignal` |

**Đọc từ trái sang phải**

```
const percent = event.total ? Math.round((event.loaded * 100) / event.total) : 0
│     │         │             │                                                └─ fallback nếu thiếu total
│     │         │             └─ công thức quy đổi sang số nguyên 0..100
│     │         └─ kiểm tra total tồn tại và > 0 để tránh NaN / Infinity
│     └─ giá trị hiển thị ra thanh tiến trình progress bar
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (tải file xuống kèm `onDownloadProgress`)

```ts
import { api } from '@/api/client'

const res = await api.get<Blob>('/files/report.pdf', {
  responseType: 'blob',
  onDownloadProgress: (event) => {
    if (event.total) {
      const pct = Math.round((event.loaded * 100) / event.total)
      console.log(`Download: ${pct}%`)
    } else {
      console.log(`Downloaded ${event.loaded} bytes`)
    }
  },
})
```

**Lớp 3b. Ví dụ thực tế** (composable gọn upload file kèm tiến độ % và nút huỷ)

```ts
// src/composables/useFileUpload.ts
import { ref } from 'vue'
import axios, { type AxiosProgressEvent } from 'axios'
import { api } from '@/api/client'

export function useFileUpload() {
  const progress = ref(0); const isUploading = ref(false); const errorMessage = ref('')
  let controller: AbortController | null = null
  async function upload(endpoint: string, file: File) {
    controller?.abort(); controller = new AbortController()
    progress.value = 0; isUploading.value = true; errorMessage.value = ''
    const formData = new FormData(); formData.append('file', file)
    try {
      await api.post(endpoint, formData, {
        signal: controller.signal,
        onUploadProgress: (e: AxiosProgressEvent) => {
          if (e.total) progress.value = Math.round((e.loaded * 100) / e.total)
        },
      })
    } catch (err: unknown) {
      if (!axios.isCancel(err)) errorMessage.value = 'Tải tệp lên thất bại.'
    } finally { isUploading.value = false }
  }
  return { progress, isUploading, errorMessage, upload, cancel: () => controller?.abort() }
}
```

### 3.2. Hiển thị thanh tiến độ đơn giản trong template Vue

```vue
<template>
  <div v-if="isUploading">
    <progress :value="progress" max="100" />
    <span>{{ progress }}%</span>
    <button @click="cancel">Huỷ tải lên</button>
  </div>
  <p v-if="errorMessage">{{ errorMessage }}</p>
</template>
```

### 3.3. Biết thêm: `progress` property có sẵn trong `AxiosProgressEvent`

Từ Axios v1+, ngoài `loaded` và `total`, object `AxiosProgressEvent` còn cung cấp sẵn **`event.progress`** (giá trị từ `0` đến `1` nếu biết `total`). Bạn có thể viết gọn `Math.round((event.progress ?? 0) * 100)` để code ngắn hơn nữa!

### 3.4. Quy trình tải xuống file `Blob` và kích hoạt lưu trên trình duyệt

Khi `onDownloadProgress` đạt 100% với `responseType: 'blob'`, bạn tạo URL tạm rồi click thẻ `<a>` ảo và nhớ gọi `URL.revokeObjectURL()` để giải phóng bộ nhớ:

```ts
function saveBlob(blob: Blob, filename: string) {
  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = objectUrl
  link.download = filename
  link.click()
  URL.revokeObjectURL(objectUrl)
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Chia `event.loaded / event.total` không kiểm tra `undefined` hoặc `0`

```ts
// ❌ Sai: nếu server không gửi Content-Length, kết quả là NaN% trên giao diện!
const pct = Math.round((event.loaded * 100) / event.total!)

// ✅ Đúng: luôn kiểm tra `if (event.total)` trước khi chia
const pct = event.total ? Math.round((event.loaded * 100) / event.total) : 0
```

**Vì sao:** `event.total` là tuỳ chọn (`number | undefined`).

### Lỗi 2. Tự ghi đè cứng `headers: { 'Content-Type': 'multipart/form-data' }`

```ts
// ❌ Sai: thiếu chuỗi `boundary=...` làm server không tách được file!
await api.post('/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
})

// ✅ Đúng: không tự set Content-Type khi gửi FormData
await api.post('/upload', formData)
```

**Vì sao:** Trình duyệt và Axios tự tạo header đúng định dạng kèm boundary ngẫu nhiên.

### Lỗi 3. Đặt `timeout` quá ngắn (ví dụ 5 giây) cho request upload file lớn

```ts
// ❌ File 50 MB trên mạng 4G chắc chắn vượt quá 5 giây và bị lỗi ECONNABORTED
await api.post('/upload', formData, { timeout: 5000 })

// ✅ Đúng: ghi đè timeout lớn hơn riêng cho request upload (ví dụ 60000 ms)
await api.post('/upload', formData, { timeout: 60000 })
```

**Vì sao:** Config riêng của request ghi đè `timeout` mặc định của `client.ts` (đã học ở bài 04).

### Lỗi 4. Quên reset `progress.value = 0` khi người dùng upload file thứ hai

```ts
// ❌ Lỗi UX: vừa bấm tải file mới đã hiện 100% của lần trước
async function upload(file: File) { /* thiếu progress.value = 0 */ }

// ✅ Đúng: luôn reset về 0 ngay khi bắt đầu upload mới
progress.value = 0
```

**Vì sao:** State tiến độ cũ vẫn lưu giá trị `100` nếu không chủ động đặt lại.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **`onUploadProgress`** (upload `FormData`) và **`onDownloadProgress`** (tải `blob`/file lớn) để vẽ thanh tiến trình mượt mà.
- Luôn kiểm tra **`if (event.total)`** trước khi tính phần trăm (tránh `NaN%`).
- **Không** tự set cứng `'Content-Type': 'multipart/form-data'` khi gửi `FormData`.
- Kết hợp **`AbortController`** để cho phép người dùng huỷ upload giữa chừng, và nhớ reset `progress.value = 0` trước mỗi lần tải mới.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios:

- [Axios: Request Config](https://axios-http.com/docs/req_config): đối chiếu `onUploadProgress`, `onDownloadProgress`, `responseType: 'blob'` và `timeout`.
- [Axios: Cancellation](https://axios-http.com/docs/cancellation): đối chiếu cách kết hợp `AbortController` để huỷ upload đang chạy.

Bài tiếp theo (tuỳ chọn): **32. Cơ chế Retry và Cache request với Axios**.
