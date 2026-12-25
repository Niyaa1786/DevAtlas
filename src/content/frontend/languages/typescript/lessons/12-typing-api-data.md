---
title: "Định kiểu dữ liệu API thực tế: tổng hợp Part A với fetch và JSONPlaceholder"
navTitle: "Typing API data"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 12
goals:
  - "Thiết kế trọn bộ kiểu dữ liệu (entity, DTO, response wrapper, trạng thái UI) cho một API thực tế."
  - "Viết hàm gọi API trả về Promise<T> an toàn với unknown, type guard và xử lý lỗi đầy đủ."
  - "Phân biệt rõ ranh giới giữa kiểu tĩnh TypeScript (compile-time) và kiểm tra dữ liệu thật (runtime)."
docs:
  - label: "TypeScript Handbook: Narrowing"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
  - label: "TypeScript Handbook: Generics"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
  - label: "TypeScript Handbook: Utility Types"
    url: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
quiz:
  - question: "Kết quả của await res.json() trong TypeScript nên được coi ban đầu là kiểu gì trước khi kiểm tra?"
    options: ["Chắc chắn là User[]", "unknown (dữ liệu từ mạng chưa rõ hình dạng, cần kiểm tra trước khi dùng)", "never", "void"]
    answer: 1
    explanation: "API bên ngoài có thể đổi cấu trúc hoặc trả về lỗi bất ngờ. Xem dữ liệu thô là unknown và kiểm tra bằng type guard (hoặc Zod) giúp ứng dụng không sập ngầm."
  - question: "Cặp kiểu nào giúp mô tả gọn gàng trạng thái loading / success / error / empty khi gọi API ở Frontend?"
    options: ["Ba biến boolean rời rạc", "Discriminated Union dựa trên thuộc tính status literal", "Một mảng string[]", "Một numeric enum"]
    answer: 1
    explanation: "Discriminated Union đảm bảo mỗi trạng thái chỉ mang đúng dữ liệu của trạng thái đó (data chỉ tồn tại ở nhánh 'success', message chỉ ở nhánh 'error')."
  - question: "Khi cần tạo payload POST /posts (server tự sinh id), bạn nên tái sử dụng interface Post bằng cách nào?"
    options: ["Copy toàn bộ interface Post và xoá dòng id", "Dùng Omit<Post, 'id'>", "Dùng Record<Post, string>", "Dùng Readonly<Post>"]
    answer: 1
    explanation: "Omit<Post, 'id'> giữ nguyên nguồn sự thật là interface Post; nếu sau này Post thêm trường mới, kiểu payload cũng tự đồng bộ."
---

## 1. Mục tiêu bài học

- **Thiết kế** trọn bộ kiểu dữ liệu cho API (`User`, `Post`, DTO tạo/sửa, `ApiState<T>`) bằng kiến thức của cả Part A.
- **Xây dựng** helper gọi `fetch` an toàn với `Promise<T>`, `unknown` và type guard trước khi trả dữ liệu.
- **Nhận thức rõ** ranh giới của TypeScript: kiểm tra tĩnh không thay thế xác thực dữ liệu runtime (nền tảng để sang course **Axios + Zod**).

## 2. Giải thích

### Vì sao định kiểu dữ liệu API là bài toán tổng hợp quan trọng nhất?

Hãy tưởng tượng ứng dụng web của bạn là một **nhà hàng**, còn server API là **nhà cung cấp thực phẩm**. Bạn đã viết sẵn thực đơn và công thức nấu (logic UI bằng TypeScript). Nhưng mỗi sáng xe giao hàng tới, bạn vẫn cần **kiểm tra thùng hàng ở cửa bếp** xem có đúng loại rau, có bị thiếu món hay không trước khi đưa cho đầu bếp.

Trong Part A, bạn đã học đủ các mảnh ghép cốt lõi: `interface`/`type`, `union`/`literal`, `generics`, `readonly`/`?`, `narrowing`, `utility types`, và `import type`. Bài này ghép tất cả lại thành một quy trình chuẩn để làm việc với dữ liệu từ `https://jsonplaceholder.typicode.com`.

### 4 lớp kiểu cho một tính năng gọi API sạch sẽ

| Lớp kiểu | Mục đích | Ví dụ cụ thể |
| --- | --- | --- |
| 1. Entity model | Hình dạng dữ liệu chính xác từ API | `interface Post { readonly id: number; ... }` |
| 2. DTO (tạo / sửa) | Payload gửi lên server | `type CreatePostDto = Omit<Post, 'id'>` |
| 3. UI State (Discriminated Union) | Trạng thái loading / empty / success / error | `type AsyncState<T> = ...` |
| 4. Runtime guard | Kiểm tra dữ liệu JSON thô trước khi tin dùng | `function isPost(v: unknown): v is Post` |

### Tại sao tách `types/` khỏi nơi gọi API và component?

Giữ định nghĩa model (`User`, `Post`, `Todo`) ở file riêng như `src/types/post.ts` và import bằng `import type` giúp cả service API, Pinia store lẫn Vue component dùng chung **một hợp đồng dữ liệu duy nhất**, không tạo vòng lặp phụ thuộc giữa các file.

### Ranh giới giữa TypeScript và kiểm tra runtime (Zod)

TypeScript kiểm tra lỗi kiểu **trước khi code chạy**, sau đó toàn bộ `interface` và `type` bị xoá sạch khỏi file JavaScript. Nếu server bên ngoài đột ngột đổi tên trường hoặc trả về `null`, TypeScript không thể chặn được lúc chạy trên trình duyệt. Trong ứng dụng nhỏ bạn có thể viết type guard thủ công (`isUser`); trong dự án thật có nhiều endpoint, nên dùng **Zod** để vừa validate dữ liệu thật vừa tự sinh kiểu (học ở course **Axios + Zod**).

## 3. Cú pháp

### 3.1. Mô hình `AsyncState<T>` và DTO cho tài nguyên API

**Lớp 1. Cú pháp tổng quát**

```ts
type <StateName><<DataType>> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: <DataType> }
  | { status: 'error'; message: string }
```

> **Ký hiệu lạ lần đầu gặp:** kết hợp **Generic `<T>`** với **Discriminated Union** cho phép bạn tái sử dụng cùng một khung trạng thái `AsyncState<User[]>`, `AsyncState<Post>`, `AsyncState<Todo[]>` cho toàn bộ ứng dụng.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<StateName><<DataType>>` | Tên khung trạng thái có tham số kiểu dữ liệu | Có | generic union |
| `status: 'idle' \| 'loading' ...` | Nhãn phân biệt (discriminant) cho từng nhánh | Có | literal type |
| `data: <DataType>` | Chỉ tồn tại ở nhánh `'success'` | Chỉ ở `success` | kiểu `T` |
| `message: string` | Chỉ tồn tại ở nhánh `'error'` | Chỉ ở `error` | `string` |

**Đọc từ trái sang phải**

```
const postsState: AsyncState<Post[]> = { status: 'success', data: [] }
│     │           │          │          └─ data chắc chắn có kiểu Post[]
│     │           │          └─ thay T bằng mảng bài viết Post[]
│     │           └─ khung trạng thái generic 4 nhánh
│     └─ tên biến lưu state của màn hình danh sách bài viết
└─ khai báo hằng số
```

**Lớp 3a. Ví dụ tối thiểu** (model `Post` và DTO tạo/cập nhật)

```ts
export interface Post {
  readonly id: number
  userId: number
  title: string
  body: string
}

export type CreatePostDto = Omit<Post, 'id'>
export type UpdatePostDto = Partial<CreatePostDto>

const draft: CreatePostDto = {
  userId: 1,
  title: 'Hello TypeScript',
  body: 'Combining Part A concepts',
}
console.log(draft.title)
```

**Lớp 3b. Ví dụ thực tế** (render an toàn 4 trạng thái UI với `AsyncState<Post[]>`)

```ts
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string }

interface PostItem { readonly id: number; title: string }

function renderPostsView(state: AsyncState<PostItem[]>): string {
  switch (state.status) {
    case 'idle': return 'Chưa tải dữ liệu'
    case 'loading': return 'Đang tải danh sách bài viết...'
    case 'error': return `Không thể tải: ${state.message}`
    case 'success':
      if (state.data.length === 0) return 'Chưa có bài viết nào'
      return state.data.map((p) => `#${p.id} ${p.title}`).join('\n')
  }
}

console.log(renderPostsView({ status: 'success', data: [] }))
```

### 3.2. Kiểm tra dữ liệu JSON thô (`unknown`) và helper `fetchJson`

**Lớp 1. Cú pháp tổng quát**

```ts
type <ValidatorFn><<DataType>> = (raw: unknown) => raw is <DataType>

async function <helperName><<DataType>>(
  url: string,
  isValid: <ValidatorFn><<DataType>>
): Promise<<DataType>> {
  // fetch -> kiểm tra res.ok -> đọc unknown -> gọi isValid(raw)
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `raw: unknown` | Dữ liệu JSON thô nhận về từ `res.json()` | Có | `unknown` |
| `isValid: (raw: unknown) => raw is T` | Hàm kiểm tra hình dạng dữ liệu ở runtime | Nên có | type predicate |
| `Promise<T>` | Chỉ trả về `T` khi đã vượt qua kiểm tra `res.ok` và `isValid` | Có | async return type |

**Đọc từ trái sang phải**

```
async function fetchTyped<T>(url: string, check: (v: unknown) => v is T): Promise<T>
│              │          │  │            │      └─ hàm runtime xác nhận dữ liệu
│              │          │  │            └─ callback type predicate
│              │          │  └─ đường dẫn endpoint API
│              │          └─ kiểu đích kỳ vọng trả về
│              └─ tên helper gọi API an toàn
└─ hàm bất đồng bộ trả về Promise
```

**Lớp 3a. Ví dụ tối thiểu** (type guard kiểm tra object `User`)

```ts
interface User { readonly id: number; name: string }

function isUser(raw: unknown): raw is User {
  return (
    typeof raw === 'object' &&
    raw !== null &&
    'id' in raw &&
    typeof raw.id === 'number' &&
    'name' in raw &&
    typeof raw.name === 'string'
  )
}

console.log(isUser({ id: 1, name: 'An' }), isUser({ bad: true }))
```

**Lớp 3b. Ví dụ thực tế** (gọi JSONPlaceholder với `unknown` + xử lý lỗi đầy đủ)

```ts
type Guard<T> = (raw: unknown) => raw is T

async function fetchJson<T>(url: string, guard: Guard<T>): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`)
  }
  const raw: unknown = await res.json()
  if (!guard(raw)) {
    throw new Error('Response data does not match expected shape')
  }
  return raw
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Unexpected error'
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Ép kiểu thẳng `await res.json() as User` cho dữ liệu ngoài

```ts
interface User { id: number; name: string }

// ❌ Nguy hiểm: nếu server đổi 'name' thành 'fullName', app vẫn chạy và undefined lọt vào UI
async function loadUserUnsafe(id: number): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
  return (await res.json()) as User
}

// ✅ Đúng: nhận unknown rồi kiểm tra bằng type guard (hoặc validate bằng Zod)
```

**Vì sao:** `as User` chỉ bảo TypeScript "hãy im lặng và tin tôi", nó không tạo ra bất kỳ dòng kiểm tra nào lúc chạy trên trình duyệt.

### Lỗi 2. Quên kiểm tra `res.ok` trước khi parse JSON

```ts
async function fetchSafe(url: string): Promise<unknown> {
  const res = await fetch(url)
  // ❌ Thiếu kiểm tra res.ok: nếu server trả 404/500 (body HTML), res.json() sẽ văng lỗi khó hiểu
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return res.json()
}
```

**Vì sao:** Khác với Axios, `fetch` **không** tự reject Promise khi nhận mã HTTP 404 hoặc 500.

### Lỗi 3. Bỏ sót trạng thái rỗng (`empty state`) khi hiển thị mảng

```ts
// ❌ Chỉ xử lý loading / error / success mà quên kiểm tra data.length === 0
function summarize(posts: string[]): string {
  if (posts.length === 0) return 'Chưa có bài viết nào'
  return `Có ${posts.length} bài viết`
}
console.log(summarize([]))
```

**Vì sao:** Mảng rỗng `[]` vẫn là một response thành công (HTTP 200), nên cần nhánh giao diện riêng rõ ràng cho người dùng.

### Lỗi 4. Đặt `catch (error: Error)` trong TypeScript strict

```ts
// ❌ Sai: biến error trong catch không được gán trực tiếp kiểu Error
// try { ... } catch (error: Error) { console.log(error.message) }

// ✅ Đúng: error trong catch luôn phải là unknown rồi kiểm tra instanceof Error
try {
  throw new Error('Timeout')
} catch (error: unknown) {
  const msg = error instanceof Error ? error.message : 'Unknown error'
  console.error(msg)
}
```

**Vì sao:** Trong JavaScript, bất kỳ giá trị nào cũng có thể bị `throw` (chuỗi, số, object), không nhất thiết phải là instance của `Error`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Một tính năng API chuẩn gồm 4 lớp kiểu: **Entity**, **DTO** (`Omit`/`Partial`), **AsyncState** (Generic Discriminated Union), và **Runtime Guard**.
- Luôn coi dữ liệu trả về từ `res.json()` là **`unknown`** trước khi kiểm tra hình dạng.
- Đừng dùng ép kiểu `as User` bừa bãi để bỏ qua kiểm tra dữ liệu mạng.
- Luôn xử lý đủ 4 trạng thái UI: **loading**, **error**, **empty**, và **success**.
- Khi dự án có nhiều API phức tạp, hãy dùng **Zod** để tự động hoá bước runtime guard và suy ra kiểu (xem course **Axios + Zod**).

## 7. Đối chiếu tài liệu chính chủ

Bài này tổng hợp các mẫu từ Part A, đối chiếu với các trang tài liệu chính thức của TypeScript:

- [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html): đối chiếu `typeof`, `in`, `instanceof`, type predicate và Discriminated Union.
- [TypeScript Handbook: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): đối chiếu cách thiết kế `AsyncState<T>` và helper `fetchJson<T>`.
- [TypeScript Handbook: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): đối chiếu `Omit<Post, 'id'>` và `Partial<...>` cho DTO.

*Chúc mừng bạn đã hoàn thành trọn bộ **Part A: Cơ bản (12/12 bài)** của course TypeScript!*

Bài tiếp theo (tuỳ chọn nâng cao): **13. Generic Constraints nâng cao (`extends`, `keyof`, `T[K]`)** — Part B: Nâng cao.
