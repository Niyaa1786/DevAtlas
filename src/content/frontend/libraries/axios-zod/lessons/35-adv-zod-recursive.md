---
title: "Recursive Schemas trong Zod v4: Validate dữ liệu cây (comment, menu, thư mục)"
navTitle: "Recursive schemas"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 35
goals:
  - "Hiểu khi nào cần schema đệ quy (dữ liệu tự tham chiếu như bình luận lồng nhau, menu đa cấp, cây thư mục)."
  - "Biết khai báo recursive object schema bằng getter JS chuẩn Zod v4 (get children() { ... })."
  - "Biết dùng z.infer và hiểu khi nào cần annotation rõ kiểu cho cấu trúc đệ quy phức tạp."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Vì sao bạn không thể viết thẳng const NodeSchema = z.object({ children: z.array(NodeSchema) }) trong JavaScript?"
    options: ["Vì Zod không hỗ trợ mảng", "Vì lúc NodeSchema đang khởi tạo thì chính biến NodeSchema chưa tồn tại (ReferenceError / Temporal Dead Zone)", "Vì JSON không chứa được dữ liệu cây", "Vì TypeScript cấm dùng z.array"]
    answer: 1
    explanation: "Tự tham chiếu trực tiếp ngay khi khai báo sẽ gặp lỗi chưa khởi tạo biến; phải trì hoãn bằng getter get children() { ... }."
  - question: "Trong Zod v4, cú pháp hiện đại và gọn nhất để khai báo thuộc tính đệ quy trên z.object() là gì?"
    options: ["get children() { return z.array(NodeSchema) }", "z.self()", "z.repeat()", "NodeSchema.loop()"]
    answer: 0
    explanation: "Zod v4 hỗ trợ ECMAScript getter trực tiếp trong z.object(), giúp TypeScript suy luận kiểu sạch sẽ mà không cần viết interface thủ công dài dòng như z.lazy() ở v3."
  - question: "Khi xử lý dữ liệu JSON cây từ API bên ngoài không đáng tin cậy, rủi ro thực tế nào cần chú ý với recursive schema?"
    options: ["Độ sâu lồng nhau quá lớn (rất sâu hoặc vòng lặp) có thể tốn CPU/bộ nhớ", "Không chạy được với Axios", "Bỏ qua kiểu string", "Tự xoá phần tử gốc"]
    answer: 0
    explanation: "Nên kiểm soát độ sâu hoặc đảm bảo dữ liệu API là cây hợp lệ (không có chu trình vòng tròn vô hạn)."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** bài toán **dữ liệu đệ quy** (cấu trúc tự chứa chính nó: bình luận trả lời bình luận, menu con trong menu cha, cây thư mục).
- **Biết** khai báo **recursive object schema** gọn sạch bằng **getter** chuẩn **Zod v4** (`get replies() { ... }`).
- **Biết** kết hợp schema đệ quy với Axios `request()` và nhận diện giới hạn suy luận kiểu TypeScript với cấu trúc vòng.

## 2. Giải thích

### Dữ liệu đệ quy (Recursive Data) là gì?

Ở Part B, mọi `UserSchema`, `PostSchema`, `TodoSchema` đều có độ sâu cố định (ví dụ `User` → `Address` → hết). Nhưng nhiều cấu trúc thực tế lại **không biết trước lồng mấy tầng**:
- **Bình luận bài viết**: một `Comment` có thể chứa mảng `replies: Comment[]`, và mỗi reply lại có `replies` riêng!
- **Menu sidebar**: một mục menu có thể chứa các mục menu con (`children`).
- **Cây thư mục**: một `Folder` chứa nhiều `Folder` hoặc `File` bên trong.

Hãy tưởng tượng một **chiếc gương đối diện chiếc gương** (hoặc **búp bê Nga mở mãi**). Nếu bạn cố định nghĩa *"hộp A phải hoàn thành ngay lập tức bằng cách nhét luôn chính hộp A vào trong"*, JavaScript sẽ báo lỗi ngay vì **hộp A chưa kịp ra đời**. Trong Zod v4, **getter (`get replies() { ... }`)** giống như một **tờ giấy hẹn**: *"Lúc nào thật sự cần kiểm tra tới trường `replies`, hãy quay lại lấy khuôn `CommentSchema` lúc đó (khi nó đã tạo xong)!"*.

### Bảng so sánh: Zod v3 (`z.lazy`) vs Zod v4 (getter)

| Tiêu chí | Zod v3 (`z.lazy()`) | Zod v4 (`get prop()`) |
| --- | --- | --- |
| Độ ngắn gọn | Dài, thường phải viết tay `interface` + `z.ZodType<T>` | **Rất gọn**, viết thẳng trong `z.object()` |
| Trải nghiệm TypeScript | Dễ mất type inference nếu thiếu annotation | Tự suy luận tốt với hầu hết object đệ quy |
| Tương thích runtime | Tốt | Rất tốt (tối ưu bundle ở Zod v4) |

## 3. Cú pháp

### 3.1. Khai báo recursive object schema bằng getter (Zod v4)

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

export const <NodeName>Schema = z.object({
  <field>: z.string(),
  get <childrenField>() {
    return z.array(<NodeName>Schema)
  },
})

export type <NodeName> = z.infer<typeof <NodeName>Schema>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `get <childrenField>()` | Getter JS trì hoãn việc đọc `<NodeName>Schema` cho tới khi thật sự parse | Có | getter |
| `return z.array(<NodeName>Schema)` | Trả về schema mảng các node con cùng kiểu | Có | `ZodArray` |
| `z.infer<typeof <NodeName>Schema>` | Tự rút kiểu TS đệ quy (`replies: Comment[]`) | Nên có | recursive type |

**Đọc từ trái sang phải**

```
get replies() { return z.array(CommentSchema) }
│   │                  │       └─ chỉ được đọc SAU khi CommentSchema đã khởi tạo xong
│   │                  └─ mỗi phần tử trong replies phải khớp lại chính CommentSchema
│   └─ tên thuộc tính chứa danh sách bình luận con
└─ ECMAScript getter giúp tránh lỗi Temporal Dead Zone
```

**Lớp 3a. Ví dụ tối thiểu** (bình luận lồng nhau cho `Post`)

```ts
import * as z from 'zod'

export const CommentSchema = z.object({
  id: z.number(),
  author: z.string(),
  body: z.string(),
  get replies() {
    return z.array(CommentSchema)
  },
})

export type Comment = z.infer<typeof CommentSchema>
```

**Lớp 3b. Ví dụ thực tế** (cây menu điều hướng có `children` tuỳ chọn)

```ts
import * as z from 'zod'

export const MenuItemSchema = z.object({
  label: z.string().trim().min(1),
  to: z.string(),
  get children() {
    return z.array(MenuItemSchema).optional()
  },
})

export type MenuItem = z.infer<typeof MenuItemSchema>

const sampleMenu: unknown = {
  label: 'Frontend',
  to: '/frontend',
  children: [
    { label: 'Vue', to: '/frontend/frameworks/vue' },
    { label: 'Axios + Zod', to: '/frontend/libraries/axios-zod' },
  ],
}

console.log(MenuItemSchema.parse(sampleMenu).children?.length) // 2
```

### 3.2. Kết hợp recursive schema với `z.lazy()` (khi cần tự tham chiếu ngoài `z.object`)

Đôi lúc bạn có kiểu đệ quy không bắt đầu bằng `z.object()`, ví dụ JSON value bất kỳ (`string | number | boolean | null | Json[] | { [k: string]: Json }`). Khi đó bạn vẫn dùng được `z.lazy(() => ...)` kèm kiểu rõ ràng:

```ts
import * as z from 'zod'

const CategoryNodeSchema = z.object({
  id: z.number(),
  name: z.string(),
  get parent() {
    return CategoryNodeSchema.nullable()
  },
})

const valid = CategoryNodeSchema.parse({
  id: 2,
  name: 'Frameworks',
  parent: { id: 1, name: 'Frontend', parent: null },
})
console.log(valid.parent?.name) // 'Frontend'
```

### 3.3. Khi nào cần chú thích kiểu rõ cho getter?

Với getter đơn giản trả về `z.array(SelfSchema)` hoặc `SelfSchema.nullable()`, TypeScript tự suy luận ổn định. Riêng khi bạn bọc `z.discriminatedUnion([NodeA, NodeB])` bên trong getter, bạn nên gắn thêm kiểu trả về tường minh (ví dụ `get next(): z.ZodDiscriminatedUnion<...>`) để tránh giới hạn đệ quy của TypeScript.

### 3.4. Ví dụ thực tế: Tải cây bình luận qua `request()`

```ts
import { request } from '@/api/request'
import { CommentSchema, type Comment } from '@/schemas/comment'
import * as z from 'zod'

const CommentsTreeSchema = z.array(CommentSchema)

export function getPostComments(postId: number, signal?: AbortSignal): Promise<Comment[]> {
  return request({ url: `/posts/${postId}/comments`, signal }, CommentsTreeSchema)
}
```

Nhờ tích hợp trực tiếp vào `request()`, toàn bộ cây bình luận ở mọi cấp độ sâu đều được kiểm chứng tự động trước khi render đệ quy trên UI Vue.

## 4. Lỗi thường gặp

### Lỗi 1. Tham chiếu thẳng `CommentSchema` không qua getter

```ts
// ❌ Sai: ReferenceError: Cannot access 'CommentSchema' before initialization
const CommentSchema = z.object({
  id: z.number(),
  replies: z.array(CommentSchema),
})

// ✅ Đúng: bọc trong getter
const CommentSchema = z.object({
  id: z.number(),
  get replies() { return z.array(CommentSchema) },
})
```

**Vì sao:** JavaScript đánh giá tham số `z.array(CommentSchema)` ngay lập tức khi biến `const CommentSchema` chưa gán xong.

### Lỗi 2. Quên `optional()` / `default([])` khiến node lá bị lỗi validation

```ts
// ❌ Node lá `{ id: 2, author: 'An', body: 'Hi' }` không có key `replies` → ZodError!
get replies() { return z.array(CommentSchema) }

// ✅ Đúng: cho phép node lá bỏ qua `replies` (hoặc gán default rỗng)
get replies() { return z.array(CommentSchema).default(() => []) }
```

**Vì sao:** Trong dữ liệu cây thực tế, phần tử cuối cùng (node lá) thường không có hoặc rỗng trường `children`/`replies`.

### Lỗi 3. Dùng dữ liệu JavaScript có vòng lặp tham chiếu (circular reference)

```ts
// ❌ Nguy hiểm: object trỏ ngược lại chính nó làm parser lặp đệ quy vô tận (RangeError)!
const a: Record<string, unknown> = { id: 1, name: 'Loop' }
a.parent = a
```

**Vì sao:** JSON thật từ API không bao giờ chứa vòng lặp tham chiếu, nhưng dữ liệu tự tạo trong memory có thể dính.

### Lỗi 4. Đặt `console.log(error)` thay vì `z.treeifyError()` khi debug cây lỗi

```ts
// Nếu lỗi nằm sâu ở replies[0].replies[2].body, z.flattenError() làm mất index.
// ✅ Đúng: dùng z.treeifyError(err) hoặc z.prettifyError(err) (bài 19)
```

**Vì sao:** `z.prettifyError()` in rõ đường dẫn đầy đủ `→ at replies[0].replies[2].body`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **recursive schema** cho dữ liệu cây không biết trước độ sâu (`Comment`, `MenuItem`, `Category`).
- Trong **Zod v4**, dùng ECMAScript **getter** (`get replies() { return z.array(CommentSchema) }`) ngay trong `z.object()`.
- Nhớ thêm **`.optional()`**, **`.nullable()`**, hoặc **`.default(() => [])`** cho node lá.
- Khi debug lỗi ở sâu trong cây, dùng **`z.prettifyError()`** hoặc **`z.treeifyError()`**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu recursive objects với getter trong Zod v4 ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu `z.infer` và cách gọi `.parse()` trên schema.

Bài tiếp theo (tuỳ chọn): **36. Discriminated Unions (`z.discriminatedUnion()`)**.
