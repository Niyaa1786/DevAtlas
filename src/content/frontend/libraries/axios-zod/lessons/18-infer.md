---
title: "Suy luận kiểu TypeScript tự động: z.infer, z.input và z.output"
navTitle: "Type inference"
level: core
course: axios-zod
part: "Part B: Zod"
order: 18
goals:
  - "Hiểu nguyên tắc 'Single Source of Truth': viết Zod schema 1 lần, tự rút kiểu TS bằng z.infer."
  - "Biết export cả Schema lẫn type từ file src/schemas/ để dùng chung cho service, Pinia store và component Vue."
  - "Phân biệt rõ z.input (trước khi parse) với z.output / z.infer (sau khi parse) khi có .default() hoặc .transform()."
docs:
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
quiz:
  - question: "Cú pháp nào đúng để lấy kiểu TypeScript tự động từ một schema tên UserSchema?"
    options: ["type User = z.infer<UserSchema>", "type User = z.infer<typeof UserSchema>", "type User = UserSchema.type", "interface User extends UserSchema {}"]
    answer: 1
    explanation: "z.infer là generic type cần truyền KIỂU của biến schema, nên bắt buộc có từ khoá typeof trước tên schema."
  - question: "Khi một schema có .default(1) hoặc .transform((s) => Number(s)), z.infer<typeof Schema> trả về kiểu đầu vào (input) hay đầu ra (output)?"
    options: ["Kiểu đầu vào (z.input)", "Kiểu đầu ra sau khi parse (z.output)", "Union của cả hai", "unknown"]
    answer: 1
    explanation: "z.infer<typeof S> thực chất là bí danh (alias) của z.output<typeof S>."
  - question: "Vì sao khi dùng z.coerce.number() trong Zod v4, z.input<typeof Schema> có kiểu là unknown?"
    options: ["Do lỗi TypeScript", "Vì z.coerce chấp nhận mọi dữ liệu đầu vào chưa tin cậy rồi mới ép kiểu sang number", "Vì z.coerce đã bị xoá", "Vì chỉ dùng được với JS thuần"]
    answer: 1
    explanation: "Ở Zod v4, input của schema coerce là unknown để phản ánh đúng thực tế dữ liệu trước khi ép kiểu có thể là bất kỳ thứ gì."
---

## 1. Mục tiêu bài học

- **Hiểu** và áp dụng triệt để nguyên tắc *Single Source of Truth* bằng **`z.infer<typeof Schema>`**.
- **Biết** cách tổ chức và export cặp `Schema` + `type` trong thư mục `src/schemas/`.
- **Phân biệt** được **`z.input`** (kiểu dữ liệu thô truyền vào) với **`z.output`** (kiểu dữ liệu sạch trả ra) khi schema dùng `.default()` / `.transform()` / `z.coerce`.

## 2. Giải thích

### Vì sao `z.infer` là "vũ khí bí mật" của Zod?

Ở các dự án không dùng Zod, lập trình viên phải viết cùng một cấu trúc dữ liệu hai lần: một `interface User` cho TypeScript và một loạt `if (...)` kiểm tra lúc chạy. Chỉ sau vài tuần, khi backend thêm trường `avatarUrl` hoặc đổi `role` từ `string` sang `'admin' | 'member'`, rất dễ xảy ra cảnh **interface một đằng, validator một nẻo**.

Hãy tưởng tượng một **khuôn đúc bánh bằng kim loại**. **`UserSchema`** là chiếc khuôn kim loại thật dùng để đúc và kiểm định từng chiếc bánh khi ra lò (runtime). Còn **`type User = z.infer<typeof UserSchema>`** giống như **bản vẽ kỹ thuật tự động quét 3D từ chính chiếc khuôn đó** — bất cứ khi nào bạn sửa chiếc khuôn (`UserSchema`), bản vẽ `User` tự cập nhật theo ngay lập tức, không bao giờ bị lệch!

### Bảng so sánh: `z.infer` vs `z.input` vs `z.output`

| Utility type | Ý nghĩa | Giống hệt với | Ví dụ với `z.string().transform((s) => s.length)` |
| --- | --- | --- | --- |
| `z.infer<typeof S>` | Kiểu **sau khi parse** xong | `z.output<typeof S>` | `number` |
| `z.output<typeof S>` | Kiểu **sau khi parse** xong (tường minh) | `z.infer<typeof S>` | `number` |
| `z.input<typeof S>` | Kiểu **đầu vào** chấp nhận trước khi parse | — | `string` |

## 3. Cú pháp

### 3.1. Rút kiểu bằng `z.infer<typeof Schema>`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

export const <ModelName>Schema = z.object({
  <fieldName>: <zodRule>,
})

export type <ModelName> = z.infer<typeof <ModelName>Schema>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `export const <ModelName>Schema` | Export giá trị runtime schema để gọi `.parse()` / `.safeParse()` | Có | `ZodObject` |
| `export type <ModelName>` | Export kiểu TypeScript cho component/store dùng bằng `import type` | Nên có | type TS |
| `typeof <ModelName>Schema` | Toán tử kiểu TS lấy kiểu của biến schema | **Bắt buộc** | type query |
| `z.infer<...>` | Trích xuất kiểu dữ liệu đầu ra sạch từ schema | Có | generic type |

**Đọc từ trái sang phải**

```
export type User = z.infer<typeof UserSchema>
│      │    │      │       │      └─ biến giá trị UserSchema khai báo bằng z.object(...)
│      │    │      │       └─ lấy kiểu TS của biến giá trị ở mức type
│      │    │      └─ helper của Zod rút ra kiểu dữ liệu sau khi parse
│      │    └─ tên kiểu trùng domain (dùng ở props, ref, service)
│      └─ khai báo type (bị xoá sạch khi build JS)
└─ cho phép file khác import bằng `import type { User }`
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

export const TodoSchema = z.object({
  id: z.number(),
  title: z.string(),
  completed: z.boolean(),
})

export type Todo = z.infer<typeof TodoSchema>
// Tương đương: { id: number; title: string; completed: boolean }
```

**Lớp 3b. Ví dụ thực tế** (đặt trong `src/schemas/user.ts`, export cả schema lẫn kiểu con)

```ts
// src/schemas/user.ts
import * as z from 'zod'

export const AddressSchema = z.object({
  street: z.string(),
  city: z.string(),
})

export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.email(),
  address: AddressSchema,
})

export const UsersListSchema = z.array(UserSchema)

export type Address = z.infer<typeof AddressSchema>
export type User = z.infer<typeof UserSchema>
```

### 3.2. Phân biệt `z.input` và `z.output` khi dùng `.default()` / `.transform()`

**Lớp 1. Cú pháp tổng quát**

```ts
export type <Name>Input = z.input<typeof <Name>Schema>
export type <Name>Output = z.output<typeof <Name>Schema>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.input<typeof S>` | Kiểu dữ liệu truyền vào trước khi Zod chạy default/transform | Khi cần typing input | type TS |
| `z.output<typeof S>` | Kiểu dữ liệu sạch nhận được sau khi parse xong | Tương đương `z.infer` | type TS |

**Lớp 3. Ví dụ cụ thể** (form lọc bài viết có `page` mặc định và chuyển chuỗi ngày sang `Date`)

```ts
import * as z from 'zod'

const PostFilterSchema = z.object({
  page: z.number().default(1),
  search: z.string().trim().optional(),
  fromDate: z.iso.datetime().transform((iso) => new Date(iso)).optional(),
})

type PostFilterInput = z.input<typeof PostFilterSchema>
// { page?: number; search?: string; fromDate?: string }

type PostFilterOutput = z.output<typeof PostFilterSchema>
// { page: number; search?: string; fromDate?: Date }
```

### 3.3. Quy ước đặt tên và dùng trong component Vue

Trong dự án Vue + TypeScript strict, hãy tách schema vào `src/schemas/` và import đúng `type` ở component:

```ts
// Trong src/components/UserCard.vue (<script setup lang="ts">)
import type { User } from '@/schemas/user'

defineProps<{ user: User }>()
```

Nhờ `import type`, trình đóng gói Vite **không hề kéo thư viện Zod** vào các component chỉ dùng kiểu hiển thị!

### 3.4. Ví dụ thực tế: Dùng chung kiểu giữa Service, Store và View

```ts
// 1) src/api/services/userService.ts — kiểm tra runtime
import { api } from '@/api/client'
import { UsersListSchema, type User } from '@/schemas/user'

export async function getUsers(): Promise<User[]> {
  const res = await api.get<unknown>('/users')
  return UsersListSchema.parse(res.data)
}

// 2) src/views/UsersView.vue — chỉ import type (không tải Zod vào view)
import type { User } from '@/schemas/user'
const users = ref<User[]>([])
```

Khi `UserSchema` thay đổi, cả service, store lẫn view đều nhận được cảnh báo kiểu ngay trong VS Code.

## 4. Lỗi thường gặp

### Lỗi 1. Quên từ khoá `typeof` trong `z.infer<UserSchema>`

```ts
// ❌ Sai: TS báo lỗi 'UserSchema' refers to a value, but is being used as a type
type User = z.infer<UserSchema>

// ✅ Đúng: thêm từ khoá typeof
type User = z.infer<typeof UserSchema>
```

**Vì sao:** `UserSchema` là một biến JS lúc chạy; `typeof` giúp lấy kiểu TS của nó để truyền vào generic.

### Lỗi 2. Viết `import { User }` thay vì `import type { User }` trong TS strict

```ts
// Có thể gây lỗi với verbatimModuleSyntax trong tsconfig strict:
import { User } from '@/schemas/user'

// ✅ Đúng: luôn dùng import type cho các kiểu rút từ z.infer
import type { User } from '@/schemas/user'
```

**Vì sao:** Tách rõ value import và type import giúp bundle sạch và tránh lỗi khi biên dịch.

### Lỗi 3. Dùng nhầm `z.infer` cho state của form khi schema có `.transform()`

```ts
// Giả sử form nhập tuổi dạng chuỗi, schema dùng transform sang number:
const AgeSchema = z.object({ age: z.string().transform((v) => Number(v)) })

// ❌ Nhầm: tưởng input form cũng có age: number
// ✅ Đúng: kiểu form trước khi gửi là z.input (age: string), sau khi parse là z.output (age: number)
type FormState = z.input<typeof AgeSchema>
type Payload = z.output<typeof AgeSchema>
```

**Vì sao:** Nếu trộn hai kiểu, ô `<input>` sẽ lệch kiểu với giá trị đầu ra đã chuyển đổi.

### Lỗi 4. Đặt trùng tên `const User` và `type User` một cách khó đọc (dễ nhầm lẫn)

```ts
// Dễ gây nhầm cho người mới khi đọc code:
const User = z.object({ id: z.number() })
type User = z.infer<typeof User>

// ✅ Rõ ràng hơn: luôn gắn hậu tố `Schema` cho giá trị runtime
export const UserSchema = z.object({ id: z.number() })
export type User = z.infer<typeof UserSchema>
```

**Vì sao:** Hậu tố `Schema` giúp phân biệt ngay đâu là validator runtime (`UserSchema.parse`) và đâu là kiểu TypeScript (`user: User`).

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`z.infer<typeof Schema>`** là cách chuẩn để lấy kiểu TypeScript tự động từ Zod schema (*Single Source of Truth*).
- Luôn nhớ từ khoá **`typeof`** và quy ước đặt tên **`UserSchema` (runtime)** ↔ **`User` (type)**.
- Dùng **`z.input`** cho dữ liệu trước khi parse và **`z.output`** (bằng `z.infer`) cho dữ liệu sau khi parse.
- Trong component Vue chỉ cần kiểu hiển thị, dùng **`import type { User } from '@/schemas/user'`** để không kéo Zod vào bundle của component.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu mục Type Inference (`z.infer<typeof Schema>`) ở mục 2–3.
- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.input` và `z.output` ở mục 3.2.

Bài tiếp theo: **19. Đọc lỗi chi tiết theo từng field (`z.flattenError`, `z.treeifyError`)**.
