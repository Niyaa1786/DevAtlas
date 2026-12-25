---
title: "Cấu trúc thư mục dự án hoàn chỉnh cho Axios + Zod + Vue 3"
navTitle: "Project structure"
level: core
course: axios-zod
part: "Part C: Kết hợp Axios + Zod"
order: 28
goals:
  - "Hiểu nguyên tắc phân lớp (schemas → api/client → api/request → services → composables → views)."
  - "Biết cách tổ chức thư mục và đặt tên file nhất quán để team dễ đọc, dễ thêm domain mới."
  - "Biết quy tắc phụ thuộc một chiều tránh circular import."
docs:
  - label: "Axios: The Axios Instance"
    url: "https://axios-http.com/docs/instance"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
  - label: "Vue.js: Composables"
    url: "https://vuejs.org/guide/reusability/composables.html"
quiz:
  - question: "Theo kiến trúc phân lớp sạch, thư mục nào được phép import cả axios lẫn zod để thực thi lời gọi mạng?"
    options: ["src/components/", "src/api/ (client.ts, errors.ts, request.ts)", "src/views/", "src/styles/"]
    answer: 1
    explanation: "Mọi logic HTTP và chuẩn hoá lỗi nằm gọn trong src/api/, còn component UI chỉ dùng service/composable và import type."
  - question: "Vì sao các file trong src/schemas/ chỉ nên import zod (không import vue hay axios)?"
    options: ["Để file schema nhẹ, tái sử dụng được ở service, form, unit test và thậm chí cả backend Node.js", "Vì Vite không cho import vue trong schemas/", "Vì Zod xung đột với Axios", "Không có lý do nào"]
    answer: 0
    explanation: "Giữ schema độc lập (pure) giúp không bao giờ bị circular dependency và dùng lại tối đa."
  - question: "Khi bạn cần thêm tài nguyên mới là 'comments', theo đúng cấu trúc chuẩn bạn cần tạo thêm những file nào?"
    options: ["Sửa lại toàn bộ client.ts và request.ts", "Thêm src/schemas/comment.ts và src/api/services/commentService.ts", "Gộp chung vào userService.ts", "Tạo file ở thư mục public/"]
    answer: 1
    explanation: "Hạ tầng chung (client, errors, request, useAsync) viết 1 lần; thêm domain mới chỉ cần thêm đúng 1 schema + 1 service."
---

## 1. Mục tiêu bài học

- **Hiểu** bức tranh tổng thể về cách xếp file trong dự án Vue 3 + TypeScript + Axios + Zod.
- **Biết** áp dụng **quy tắc phụ thuộc một chiều** để code không bị vòng lặp import (*circular dependency*).
- **Biết** quy ước đặt tên file và quy trình thêm một domain mới (`posts`, `todos`, `comments`) chỉ trong vài phút.

## 2. Giải thích

### Vì sao kiến trúc thư mục quan trọng?

Khi dự án chỉ có 3 file thì đặt ở đâu cũng chạy được. Nhưng khi lớn lên 30–50 file, nếu không có quy ước rõ ràng, bạn sẽ gặp `api.ts` nằm lẫn trong `components/`, `UserSchema` chép làm 3 bản khác nhau, và `axios.create()` xuất hiện rải rác ở 4 nơi. Kiến trúc phân lớp rõ ràng giúp bất kỳ thành viên nào mở dự án ra cũng biết ngay: *"Sửa URL ở đâu? Thêm trường email ở đâu? Đổi thông báo lỗi mạng ở đâu?"*.

Hãy tưởng tượng một **toà nhà văn phòng phân tầng**. Tầng hầm kỹ thuật (**`src/schemas/`**) chỉ chứa bản vẽ tiêu chuẩn dữ liệu (không phụ thuộc ai). Tầng lễ tân/vận chuyển (**`src/api/`**) dùng bản vẽ đó để lấy hàng từ bên ngoài và kiểm tra lỗi. Tầng điều phối (**`src/composables/`**) quản lý `loading`, `error`, `abort`. Tầng trưng bày (**`src/views/` & `src/components/`**) chỉ lo trình bày đẹp mắt cho khách hàng (người dùng cuối).

### Bảng phân vai các thư mục

| Thư mục / File | Chứa gì? | Được import từ | KHÔNG import |
| --- | --- | --- | --- |
| `src/schemas/*.ts` | Zod schema + `z.infer` types | `zod` | `vue`, `axios`, `views` |
| `src/api/client.ts` | `axios.create()`, interceptors | `axios` | `vue`, `schemas`, `views` |
| `src/api/errors.ts` | `AppError`, `ApiError`, `ValidationError`, `normalizeError` | `axios`, `zod` | `vue`, `views` |
| `src/api/request.ts` | Helper `request()`, `requestVoid()` | `client`, `errors`, `zod` | `vue`, `views` |
| `src/api/services/*.ts` | `userService`, `postService`, `todoService` | `request`, `schemas` | `vue`, `views` |
| `src/composables/*.ts` | `useAsync()`, `useDebounce()`... | `vue`, `errors` | `views` |
| `src/views/*.vue` | Trang màn hình chính | `services`, `composables`, `import type` | `axios`, `client` |

## 3. Cú pháp

### 3.1. Cây thư mục chuẩn cho dự án Vue 3 + Axios + Zod

**Lớp 1. Cú pháp tổng quát (khung thư mục)**

```text
src/
├─ api/
│  ├─ client.ts               # axios.create(), baseURL, timeout, interceptors
│  ├─ errors.ts               # AppError, ApiError, ValidationError, normalizeError
│  ├─ request.ts              # request(config, schema), requestVoid(config)
│  └─ services/
│     ├─ <resource>Service.ts # list, getById, create, update, remove
│     └─ index.ts             # barrel export gọn (tuỳ chọn)
├─ schemas/
│  └─ <resource>.ts           # <Model>Schema, Create/UpdateSchema, type <Model>
├─ composables/
│  └─ useAsync.ts             # data, isLoading, errorMessage, execute, cancel
├─ components/
│  └─ <Resource>Form.vue      # form + safeParse + z.flattenError
└─ views/
   └─ <Resource>sView.vue     # ghép useAsync + service + 4 UI states
```

**Lớp 2. Giải phẫu (vai trò từng tệp lõi)**

| Tệp | Vai trò | Số lần viết |
| --- | --- | --- |
| `client.ts` | Cấu hình HTTP duy nhất cho mỗi backend | 1 lần |
| `errors.ts` | Chuẩn hoá mọi lỗi về `AppError` | 1 lần |
| `request.ts` | Cổng duy nhất chạy Axios + Zod + `normalizeError` | 1 lần |
| `useAsync.ts` | Quản lý vòng đời tải dữ liệu + `AbortController` | 1 lần |
| `schemas/<r>.ts` & `services/<r>Service.ts` | Mô tả và gọi API cho từng domain | 1 cặp / tài nguyên |

**Đọc từ trái sang phải (chiều phụ thuộc an toàn)**

```
schemas ──► api/services ──► views / components
   ▲             ▲                  │
   └─── types ───┴── composables ◄──┘ (không bao giờ quay ngược lại import views)
```

**Lớp 3. Ví dụ cụ thể** (file `src/api/services/postService.ts` khi thêm domain mới `Post`)

```ts
// 1) src/schemas/post.ts
import * as z from 'zod'

export const PostSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string().trim().min(3),
  body: z.string().trim().min(5),
})
export const PostsListSchema = z.array(PostSchema)
export type Post = z.infer<typeof PostSchema>
```

```ts
// 2) src/api/services/postService.ts
import { request } from '@/api/request'
import { PostSchema, PostsListSchema, type Post } from '@/schemas/post'

export const postService = {
  list: (userId?: number, signal?: AbortSignal): Promise<Post[]> =>
    request({ url: '/posts', params: { userId }, signal }, PostsListSchema),
  getById: (id: number, signal?: AbortSignal): Promise<Post> =>
    request({ url: `/posts/${id}`, signal }, PostSchema),
}
```

### 3.2. File `src/api/env.ts` kiểm tra biến môi trường bằng Zod

Thay vì dùng `import.meta.env.VITE_API_BASE_URL ?? '...'` rải rác, bạn có thể gom vào một file duy nhất và validate ngay lúc ứng dụng khởi động:

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const EnvSchema = z.object({
  VITE_API_BASE_URL: z.url().default('<fallbackBaseUrl>'),
})

export const env = EnvSchema.parse(import.meta.env)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `EnvSchema` | Quy định định dạng và mặc định của biến môi trường `VITE_*` | Nên có | `ZodObject` |
| `EnvSchema.parse(import.meta.env)` | Chạy kiểm tra ngay khi khởi động app (fail fast) | Có | `{ VITE_API_BASE_URL: string }` |

**Lớp 3. Ví dụ cụ thể** (`src/api/env.ts`)

```ts
// src/api/env.ts
import * as z from 'zod'

const EnvSchema = z.object({
  VITE_API_BASE_URL: z.url().default('https://jsonplaceholder.typicode.com'),
})

export const env = EnvSchema.parse(import.meta.env)
```

### 3.3. Quy ước đặt tên nhất quán cho cả team

- **Schema file**: danh từ số ít (`user.ts`, `post.ts`, `todo.ts`), export `<Model>Schema` + `type <Model>`.
- **Service file**: `<resource>Service.ts` (`userService.ts`), export object `userService` chứa `list`, `getById`, `create`, `update`, `remove`.
- **Composable**: bắt đầu bằng `use` (`useAsync.ts`).

## 4. Lỗi thường gặp

### Lỗi 1. Tạo vòng lặp import (*circular import*) giữa `client.ts` và `userService.ts`

```ts
// ❌ Sai: client.ts import userService, còn userService lại import api từ client.ts!
// ✅ Đúng: giữ chiều phụ thuộc 1 chiều: client.ts KHÔNG import bất kỳ file service nào
```

**Vì sao:** Circular import dễ gây lỗi `Cannot access 'api' before initialization` lúc runtime rất khó debug.

### Lỗi 2. Viết lẫn `UserSchema` và `PostSchema` chung vào một file `schemas.ts` khổng lồ

```text
// ❌ Khó bảo trì khi dự án có 15 model (file dài >1000 dòng):
src/schemas.ts

// ✅ Dễ tìm và dễ chia việc: mỗi domain một file riêng
src/schemas/user.ts
src/schemas/post.ts
src/schemas/todo.ts
```

**Vì sao:** Tách nhỏ theo domain giúp git diff gọn gàng và các thành viên ít bị conflict khi làm việc song song.

### Lỗi 3. Dùng `import` trực tiếp `client.ts` trong component `.vue`

```ts
// ❌ Phá vỡ ranh giới kiến trúc:
import { api } from '@/api/client'
const res = await api.get('/posts')

// ✅ Đúng: luôn đi qua service
import { postService } from '@/api/services/postService'
const posts = await postService.list()
```

**Vì sao:** Đi thẳng qua `api` bỏ qua bước validate Zod và khiến URL API nằm rải rác khắp tầng giao diện.

### Lỗi 4. Đặt nhầm biến môi trường không có tiền tố `VITE_`

```env
# ❌ Sai: Vite sẽ KHÔNG đưa biến này ra trình duyệt (luôn là undefined)
API_BASE_URL=https://api.example.com

# ✅ Đúng: mọi biến dùng ở frontend Vite bắt buộc bắt đầu bằng VITE_
VITE_API_BASE_URL=https://api.example.com
```

**Vì sao:** Vì lý do bảo mật, Vite chỉ expose các biến có tiền tố `VITE_` vào `import.meta.env`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Phân tách rõ 4 lớp: **`schemas/`** (pure Zod) → **`api/`** (`client`, `errors`, `request`, `services`) → **`composables/`** (`useAsync`) → **`views/` & `components/`**.
- Giữ **chiều phụ thuộc một chiều**, tuyệt đối tránh circular import.
- Dùng **Zod kiểm tra cả `import.meta.env`** tại `src/api/env.ts` (nhớ tiền tố `VITE_`).
- Khi thêm domain mới (như `post`, `comment`), chỉ cần thêm đúng 1 cặp file `schemas/<r>.ts` + `services/<r>Service.ts`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, tổng hợp thực hành chuẩn dựa trên tài liệu gốc:

- [Axios: The Axios Instance](https://axios-http.com/docs/instance): đối chiếu việc gom `api` vào một file `src/api/client.ts` duy nhất.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách tách schema và `z.infer` vào `src/schemas/`.
- [Vue.js: Composables](https://vuejs.org/guide/reusability/composables.html): đối chiếu tầng `src/composables/useAsync.ts`.

Bài tiếp theo: **29. Checklist hoàn chỉnh trước khi đưa Axios + Zod lên production**.
