---
title: "Utility Types dùng hằng ngày: Partial, Pick, Omit và Record"
navTitle: "Utility types"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 10
goals:
  - "Hiểu Utility Types giúp biến đổi các kiểu có sẵn để không phải copy/paste interface lặp lại."
  - "Sử dụng thành thạo Partial<T>, Pick<T, K>, Omit<T, K> và Record<K, V> trong dự án web thực tế."
  - "Kết hợp được các utility type (như Partial<Omit<User, 'id'>>) để tạo DTO tạo/cập nhật dữ liệu API."
docs:
  - label: "TypeScript Handbook: Utility Types"
    url: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
  - label: "TypeScript Handbook: Object Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
quiz:
  - question: "Bạn cần tạo kiểu UpdateUserDto cho phép gửi một phần bất kỳ các thuộc tính của User để cập nhật (PATCH). Utility type nào phù hợp nhất?"
    options: ["Pick<User, 'id'>", "Partial<User>", "Record<string, User>", "Readonly<User>"]
    answer: 1
    explanation: "Partial<T> biến tất cả thuộc tính của T thành tuỳ chọn (optional), rất phù hợp cho payload cập nhật từng phần."
  - question: "Khi muốn tạo CreatePostDto bằng cách lấy toàn bộ thuộc tính của Post nhưng BỎ đi 'id' và 'createdAt', ta viết thế nào?"
    options: ["Pick<Post, 'id' | 'createdAt'>", "Omit<Post, 'id' | 'createdAt'>", "Partial<Post>", "Exclude<Post, 'id'>"]
    answer: 1
    explanation: "Omit<Type, Keys> giữ lại mọi thuộc tính trừ các key đã liệt kê. Pick thì làm ngược lại (chỉ giữ các key liệt kê)."
  - question: "Cú pháp nào dùng để mô tả một bảng tra cứu ánh xạ từng trạng thái 'idle' | 'loading' | 'error' sang một chuỗi nhãn tiếng Việt?"
    options: ["Pick<Status, string>", "Record<Status, string>", "Partial<Status>", "Omit<Status, string>"]
    answer: 1
    explanation: "Record<Keys, ValueType> tạo một object type với key là Status và value là string, đồng thời báo lỗi nếu bạn quên khai báo bất kỳ trạng thái nào."
---

## 1. Mục tiêu bài học

- **Hiểu** vai trò của Utility Types trong việc tạo kiểu mới từ kiểu gốc (*single source of truth*).
- **Áp dụng** đúng 4 utility type dùng hằng ngày nhất: `Partial`, `Pick`, `Omit`, `Record`.
- **Kết hợp** nhiều utility type để xây dựng các kiểu dữ liệu form và API (Create/Update DTO) gọn gàng.

## 2. Giải thích

### Vì sao cần Utility Types?

Hãy tưởng tượng bạn có một **khuôn bánh gốc** (`User` gồm `id`, `name`, `email`, `role`, `createdAt`). Trong ứng dụng thực tế, bạn luôn cần các biến thể từ khuôn đó:
- Form **tạo user mới**: bỏ `id` và `createdAt` (server tự sinh).
- Form **cập nhật user**: mọi trường đều không bắt buộc (sửa trường nào gửi trường đó).
- Card **xem trước user**: chỉ lấy `id` và `name`.

Nếu bạn tự gõ lại 4 `interface` rời rạc, chỉ cần sau này `User` thêm trường `phone`, bạn sẽ phải đi sửa cả 4 nơi và rất dễ sót. **Utility Types** là các kiểu biến đổi có sẵn của TypeScript giúp **sinh tự động** các kiểu phụ đó từ một `interface` gốc duy nhất.

### 4 Utility Types dùng hằng ngày nhất

| Utility Type | Tác dụng | Ví dụ dùng thực tế |
| --- | --- | --- |
| `Partial<T>` | Biến **mọi** thuộc tính của `T` thành optional (`?`) | Payload cập nhật `PATCH /users/:id` |
| `Pick<T, K>` | Chỉ **giữ lại** các thuộc tính `K` từ `T` | Dữ liệu rút gọn cho thẻ Card / bảng |
| `Omit<T, K>` | **Loại bỏ** các thuộc tính `K` khỏi `T` | Payload tạo mới `POST /posts` (bỏ `id`) |
| `Record<K, V>` | Tạo object ánh xạ từ tập khoá `K` sang kiểu giá trị `V` | Map nhãn/màu sắc cho từng trạng thái |

### Quy tắc nhớ nhanh: `Pick` vs `Omit`

- Nếu số thuộc tính bạn **muốn lấy** ít hơn số cần bỏ → dùng **`Pick`**.
- Nếu chỉ cần **bỏ đi** 1–2 thuộc tính (như `id`, `createdAt`) → dùng **`Omit`**.

### Không nhầm `Exclude` với `Omit`

Một nhầm lẫn rất hay gặp của người mới: `Omit<T, K>` dùng để bỏ **thuộc tính của object**, còn `Exclude<Union, K>` (tra thêm ở docs) dùng để bỏ **nhánh của một union type**. Trong bài cơ bản, bạn tập trung vững `Partial`, `Pick`, `Omit`, `Record` là đã giải quyết được phần lớn bài toán hằng ngày.

## 3. Cú pháp

### 3.1. `Partial<T>`, `Pick<T, K>` và `Omit<T, K>`

**Lớp 1. Cú pháp tổng quát**

```ts
type <UpdateDto> = Partial<<EntityType>>
type <PreviewDto> = Pick<<EntityType>, '<key1>' | '<key2>'>
type <CreateDto> = Omit<<EntityType>, '<excludedKey1>' | '<excludedKey2>'>
```

> **Ký hiệu lạ lần đầu gặp:** trong `Pick<T, 'a' | 'b'>`, tham số thứ hai là **union các tên thuộc tính** (string literal) tồn tại bên trong `T`. Nếu gõ sai tên thuộc tính, TypeScript sẽ báo đỏ ngay.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<EntityType>` | Kiểu object gốc (nguồn sự thật duy nhất) | Có | object / interface |
| `'<key1>' \| '<key2>'` | Tập tên thuộc tính muốn giữ (`Pick`) hoặc bỏ (`Omit`) | Có với `Pick`/`Omit` | literal union |
| `Partial<...>` | Thêm dấu `?` cho toàn bộ thuộc tính cấp 1 | Tuỳ nhu cầu | utility type |

**Đọc từ trái sang phải**

```
type UpdateUserPayload = Partial<Omit<User, 'id' | 'createdAt'>>
│    │                   │       │    │     └─ bỏ id và createdAt (không cho sửa)
│    │                   │       │    └─ bắt đầu từ interface gốc User
│    │                   │       └─ loại bỏ các trường đã nêu
│    │                   └─ biến mọi trường còn lại thành optional (?)
│    └─ tên DTO dùng cho hàm PATCH /users/:id
└─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (`Partial`, `Pick`, `Omit` trên `Todo`)

```ts
interface Todo {
  id: number
  title: string
  completed: boolean
}

type TodoPreview = Pick<Todo, 'id' | 'title'>
type NewTodo = Omit<Todo, 'id'>
type TodoPatch = Partial<NewTodo>

const preview: TodoPreview = { id: 1, title: 'Learn Utility Types' }
const patch: TodoPatch = { completed: true }
console.log(preview, patch)
```

**Lớp 3b. Ví dụ thực tế** (hàm cập nhật `User` bất biến)

```ts
interface User {
  id: number
  name: string
  email: string
  role: 'member' | 'admin'
}

type UpdateUserDto = Partial<Omit<User, 'id'>>

function updateUser(user: User, changes: UpdateUserDto): User {
  return { ...user, ...changes }
}

const initial: User = { id: 1, name: 'An', email: 'an@example.com', role: 'member' }
const updated = updateUser(initial, { name: 'An Nguyen' })
console.log(updated)
```

### 3.2. `Record<K, V>` để tạo bảng ánh xạ an toàn

**Lớp 1. Cú pháp tổng quát**

```ts
const <mapName>: Record<<KeyUnion>, <ValueType>> = {
  <key1>: <value1>,
  <key2>: <value2>,
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<KeyUnion>` | Kiểu của tất cả key (thường là literal union hoặc `string`) | Có | `PropertyKey` |
| `<ValueType>` | Kiểu giá trị chung cho mọi key trong object | Có | bất kỳ kiểu TS |
| `<mapName>` | Object tra cứu phải khai báo đủ mọi key trong union | Có | object map |

**Đọc từ trái sang phải**

```
const STATUS_LABELS: Record<PostStatus, string> = { ... }
│     │              │      │           └─ mỗi trạng thái ánh xạ tới một chuỗi nhãn
│     │              │      └─ union: 'draft' | 'published' | 'archived'
│     │              └─ utility tạo object từ cặp Key -> Value
│     └─ tên hằng bảng tra cứu nhãn hiển thị
└─ khai báo hằng số
```

**Lớp 3a. Ví dụ tối thiểu** (`Record` với union trạng thái)

```ts
type PostStatus = 'draft' | 'published' | 'archived'

const STATUS_LABEL: Record<PostStatus, string> = {
  draft: 'Bản nháp',
  published: 'Đã đăng',
  archived: 'Đã lưu trữ',
}

console.log(STATUS_LABEL.published)
```

**Lớp 3b. Ví dụ thực tế** (bảng màu badge và dữ liệu theo ID)

```ts
type BadgeVariant = 'info' | 'warning' | 'danger'

interface BadgeConfig {
  label: string
  className: string
}

const BADGE_MAP: Record<BadgeVariant, BadgeConfig> = {
  info: { label: 'Thông tin', className: 'bg-blue-100 text-blue-800' },
  warning: { label: 'Cảnh báo', className: 'bg-amber-100 text-amber-800' },
  danger: { label: 'Lỗi', className: 'bg-red-100 text-red-800' },
}

const usersById: Record<string, { name: string }> = {
  u1: { name: 'An' },
  u2: { name: 'Binh' },
}
console.log(BADGE_MAP.warning.label, usersById.u1.name)
```

## 4. Lỗi thường gặp

### Lỗi 1. Nghĩ `Partial<T>` áp dụng đệ quy cho cả object lồng nhau

```ts
interface Account {
  id: number
  profile: {
    name: string
    avatar: string
  }
}

// ❌ Sai: thuộc tính 'profile' là tuỳ chọn, nhưng NẾU truyền profile thì vẫn phải đủ cả name & avatar
// const update: Partial<Account> = { profile: { name: 'Minh' } }

// ✅ Đúng: truyền đủ object profile khi dùng Partial<T>
const update: Partial<Account> = {
  profile: { name: 'Minh', avatar: '/a.png' },
}
console.log(update)
```

**Vì sao:** Cũng giống `Readonly<T>`, `Partial<T>` chỉ biến đổi **cấp đầu tiên** (shallow).

### Lỗi 2. Quên một key trong `Record<UnionType, Value>`

```ts
type Role = 'member' | 'editor' | 'admin'

// ❌ Sai: Property 'admin' is missing in type '{ member: string; editor: string; }'
// const ROLE_TEXT: Record<Role, string> = {
//   member: 'Thành viên',
//   editor: 'Biên tập viên',
// }

// ✅ Đúng: khai báo đầy đủ mọi thành viên của union Role
const ROLE_TEXT: Record<Role, string> = {
  member: 'Thành viên',
  editor: 'Biên tập viên',
  admin: 'Quản trị viên',
}
console.log(ROLE_TEXT.admin)
```

**Vì sao:** `Record<Role, string>` kiểm tra vét cạn mọi key thuộc `Role`, giúp bạn không bao giờ quên nhãn hiển thị khi thêm vai trò mới.

### Lỗi 3. Nhầm thứ tự giữa `Pick` và `Omit` hoặc gõ sai tên key

```ts
interface Post { id: number; title: string; body: string }

// ❌ Sai: 'content' không tồn tại trong Post (TypeScript báo lỗi ngay ở Pick)
// type BadPick = Pick<Post, 'title' | 'content'>

// ✅ Đúng: tên key phải khớp chính xác với interface gốc
type PostSummary = Pick<Post, 'id' | 'title'>
const summary: PostSummary = { id: 1, title: 'Hello' }
console.log(summary)
```

**Vì sao:** `Pick` kiểm tra `K extends keyof T`. Trong khi đó `Omit` chấp nhận cả chuỗi không tồn tại ở một số phiên bản TS cũ hơn, nên hãy cẩn thận khi gõ key cho `Omit`.

### Lỗi 4. Sao chép toàn bộ interface thay vì dùng `Omit`/`Pick`

```ts
interface Product { id: number; name: string; price: number }

// ❌ Dễ lệch dữ liệu về sau khi Product thêm trường 'currency'
interface CreateProductCopy {
  name: string
  price: number
}

// ✅ Đúng: CreateProduct tự động cập nhật khi Product thay đổi
type CreateProduct = Omit<Product, 'id'>
```

**Vì sao:** Tạo kiểu bằng Utility Type đảm bảo toàn bộ dự án bám theo một định nghĩa gốc duy nhất.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Utility Types** tạo kiểu mới tự động từ kiểu gốc, tránh lặp code `interface`.
- **`Partial<T>`**: biến mọi thuộc tính cấp 1 thành optional (hợp với form sửa/PATCH).
- **`Pick<T, K>`**: chỉ giữ lại các thuộc tính cần thiết; **`Omit<T, K>`**: bỏ đi các thuộc tính không muốn nhận.
- **`Record<K, V>`**: tạo bảng tra cứu/map ánh xạ key sang value và bắt lỗi ngay khi thiếu key của union.
- Có thể **lồng ghép** chúng lại với nhau, ví dụ `Partial<Omit<User, 'id'>>`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): đối chiếu định nghĩa và ví dụ của `Partial<Type>`, `Pick<Type, Keys>`, `Omit<Type, Keys>` và `Record<Keys, Type>`.
- [TypeScript Handbook: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html): đối chiếu lại cấu trúc thuộc tính object và tính chất shallow của `Readonly`.

*(Các utility type nâng cao hơn như `ReturnType`, `Parameters`, `Exclude`, `Extract` có thể tra trực tiếp ở trang Utility Types khi cần.)*

Bài tiếp theo: **11. Modules (`import type` / `export type`) và cấu hình `tsconfig.json` cơ bản**.
