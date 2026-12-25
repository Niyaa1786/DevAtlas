---
title: "Branded Types trong Zod v4 (.brand()): Chống truyền nhầm ID cùng kiểu"
navTitle: "Branded types"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 34
goals:
  - "Hiểu vấn đề 'nhầm lẫn kiểu cùng nguyên thuỷ' (ví dụ truyền nhầm postId vào hàm cần userId)."
  - "Biết dùng .brand('TagName') trong Zod v4 để tạo nominal type chặt chẽ."
  - "Hiểu branded type chỉ tồn tại ở tầng TypeScript và không tốn chi phí runtime."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Nếu cả userId lẫn postId đều có kiểu number, branded type (.brand('UserId') và .brand('PostId')) giúp ích gì?"
    options: ["Tự đổi số thành chuỗi UUID", "Ngăn TypeScript cho phép truyền nhầm postId vào hàm mong đợi UserId dù cả hai đều là number", "Tăng tốc độ parse gấp đôi", "Kiểm tra số âm tự động"]
    answer: 1
    explanation: "TypeScript mặc định dùng structural typing nên coi mọi number giống nhau; .brand() gắn nhãn phân biệt chỉ ở mức type."
  - question: "Chi phí hiệu năng lúc chạy (runtime) của .brand('UserId') trong Zod v4 là gì?"
    options: ["Gấp đôi bộ nhớ vì bọc thêm object", "Gần như bằng 0 — giá trị trả về vẫn là đúng number/string gốc", "Tạo thêm một Symbol ở runtime cho từng phần tử", "Phải gọi JSON.stringify"]
    answer: 1
    explanation: "Trong Zod v4, .brand() hoàn toàn không bọc thêm object lúc chạy; nó chỉ gắn kiểu ở compile-time TypeScript."
  - question: "Trong code sau, cách nào tạo ra một giá trị hợp lệ có kiểu UserId?"
    options: ["const id: UserId = 1", "const id = UserIdSchema.parse(1)", "const id = 'UserId_1'", "const id = Number(1)"]
    answer: 1
    explanation: "Để có kiểu branded UserId an toàn, dữ liệu phải đi qua UserIdSchema.parse() (xác nhận đã qua kiểm định)."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** hạn chế của *structural typing* trong TypeScript khi nhiều ID cùng mang kiểu `number` hoặc `string`.
- **Biết** dùng **`.brand<'Tag'>()`** / **`.brand('Tag')`** trong Zod v4 để tạo **nominal type** an toàn tuyệt đối.
- **Biết** áp dụng branded type cho `UserId`, `PostId`, `TodoId`, `Email` ngay trong các file `src/schemas/`.

## 2. Giải thích

### Vì sao cần Branded Types?

Hãy nhìn hàm sau: `function assignTodo(todoId: number, userId: number)`. Nếu ở nơi gọi, bạn lỡ viết ngược thứ tự **`assignTodo(user.id, todo.id)`**, TypeScript **hoàn toàn im lặng** vì cả hai đều là `number`! Bug âm thầm này xảy ra cực kỳ thường xuyên trong các dự án lớn có hàng chục loại ID (`UserId`, `PostId`, `TodoId`) hoặc các chuỗi đặc biệt (`Email`, `PositiveAmount`).

Hãy tưởng tượng **hai chiếc chìa khoá bằng đồng giống hệt kích cỡ**. Không có brand, TypeScript chỉ nhìn chất liệu (*"đều là đồng/number cả"*), nên bạn nhét chìa khoá tủ hồ sơ (`PostId`) vào ổ khoá phòng họp (`UserId`) vẫn không bị cảnh báo trước. **`.brand('UserId')`** giống như **gắn một thẻ nhựa màu ghi rõ `UserId` lên chìa khoá** ngay lúc qua cổng kiểm định (`.parse()`). Nhờ vậy, khi bạn cầm nhầm thẻ `PostId` đưa vào ổ `UserId`, TypeScript báo đỏ ngay lập tức — mà chiếc chìa khoá thật ở runtime vẫn nhẹ nhàng nguyên bản!

### Bảng so sánh: Kiểu thường vs Branded Type

| Tiêu chí | `id: number` thường | `UserId = z.number().int().positive().brand('UserId')` |
| --- | --- | --- |
| Truyền `postId` vào hàm cần `userId` | TS **không báo lỗi** | TS **báo đỏ ngay** |
| Truyền `1` thô chưa kiểm tra | TS cho phép | TS chặn — buộc đi qua `UserIdSchema.parse(1)` |
| Chi phí bộ nhớ lúc chạy (runtime) | `number` | Vẫn đúng là **`number`** (0 overhead) |
| Nên dùng khi nào? | Biến đơn giản cục bộ | ID nhiều domain chồng chéo, tiền tệ, dữ liệu nhạy cảm |

## 3. Cú pháp

### 3.1. Tạo Branded Type bằng `.brand()`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

export const <BrandName>Schema = z.<baseType>().brand('<BrandName>')
export type <BrandName> = z.infer<typeof <BrandName>Schema>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.<baseType>()` | Schema gốc kèm các ràng buộc (ví dụ `z.number().int().positive()`) | Có | `ZodType` |
| `.brand('<BrandName>')` | Gắn nhãn định danh duy nhất ở tầng kiểu TypeScript | Có | branded schema |
| `z.infer<typeof ...>` | Trả về kiểu giao `number & { readonly __brand: 'UserId' }` (hoặc tương đương nội bộ Zod v4) | Có | nominal type |

**Đọc từ trái sang phải**

```
export const UserIdSchema = z.number().int().positive().brand('UserId')
│            │              │        │     │            └─ gắn nhãn kiểu 'UserId' (chỉ ở compile-time)
│            │              │        │     └─ phải lớn hơn 0
│            │              │        └─ phải là số nguyên
│            │              └─ kiểu gốc lúc chạy vẫn là number
│            └─ schema dùng để validate và "cấp chứng chỉ" UserId
└─ export dùng chung cho schemas/ và services/
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import * as z from 'zod'

const UserIdSchema = z.number().int().positive().brand('UserId')
const PostIdSchema = z.number().int().positive().brand('PostId')

type UserId = z.infer<typeof UserIdSchema>
type PostId = z.infer<typeof PostIdSchema>

function getUserPosts(userId: UserId) {
  return `Fetching posts for user #${userId}`
}

const uid = UserIdSchema.parse(1)
const pid = PostIdSchema.parse(10)

getUserPosts(uid) // ✓ Hợp lệ
// getUserPosts(pid) // ❌ Lỗi TypeScript ngay lập tức!
```

**Lớp 3b. Ví dụ thực tế** (gắn `UserId` và `TodoId` vào schema domain)

```ts
// src/schemas/ids.ts
import * as z from 'zod'

export const UserIdSchema = z.number().int().positive().brand('UserId')
export const TodoIdSchema = z.number().int().positive().brand('TodoId')

export type UserId = z.infer<typeof UserIdSchema>
export type TodoId = z.infer<typeof TodoIdSchema>

// Dùng trong service: không thể truyền nhầm thứ tự (userId, todoId)!
export async function assignTodo(todoId: TodoId, userId: UserId) {
  console.log({ todoId, userId })
}
```

### 3.2. Dùng Branded Type với `Email` đã qua kiểm tra

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

export const <BrandString>Schema = z.email().brand('<BrandString>')
export type <BrandString> = z.infer<typeof <BrandString>Schema>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.email()` | Đảm bảo chuỗi đã qua kiểm tra định dạng email | Có | `ZodEmail` |
| `.brand('<BrandString>')` | Gắn nhãn kiểu riêng để hàm gửi mail không nhận `string` thường | Có | branded type |

**Lớp 3. Ví dụ cụ thể** (hàm gửi mail chỉ nhận email đã validate)

```ts
import * as z from 'zod'

export const VerifiedEmailSchema = z.email().brand('VerifiedEmail')
export type VerifiedEmail = z.infer<typeof VerifiedEmailSchema>

function sendWelcomeEmail(to: VerifiedEmail) {
  console.log(`Sending email to ${to}`)
}

const email = VerifiedEmailSchema.parse('leanne@example.com')
sendWelcomeEmail(email) // ✓
```

### 3.3. Dùng Branded Type bên trong `UserSchema` và `PostSchema`

Khi lồng thẳng `UserIdSchema` và `PostIdSchema` vào `z.object()`, mọi kết quả từ `userService` và `postService` sẽ **tự động** mang brand chính xác mà nơi gọi không cần gọi `.parse()` thêm lần nào nữa:

```ts
import * as z from 'zod'
import { UserIdSchema, PostIdSchema } from '@/schemas/ids'

export const PostSchema = z.object({
  id: PostIdSchema,       // PostId (branded number)
  userId: UserIdSchema,   // UserId (branded number)
  title: z.string(),
})

type Post = z.infer<typeof PostSchema>
// Post['id'] là PostId, Post['userId'] là UserId — không bao giờ nhầm nhau!
```

### 3.4. Lưu ý với `z.output` và `typeof` trong Zod v4

Trong Zod v4, Zod đã loại bỏ lớp bọc nội bộ `ZodBranded` cũ của v3 để nhẹ bundle hơn; kết quả `.brand()` vẫn giữ nguyên API thân thiện và cho ra đúng kiểu branded ở compile-time.

> Lưu ý: Nếu bạn dùng branded type ở API response, nhớ luôn validate bằng `request(config, PostSchema)` (bài 23) để nhận `PostId` / `UserId` sạch tự động mà không cần ép kiểu `as UserId`.

## 4. Lỗi thường gặp

### Lỗi 1. Cố gắng gán trực tiếp số/chuỗi thô cho biến branded type

```ts
// ❌ Sai: TypeScript chặn vì số 1 chưa đi qua UserIdSchema.parse()
const userId: UserId = 1

// ✅ Đúng: parse qua schema để vừa kiểm tra > 0, số nguyên, vừa nhận brand
const userId: UserId = UserIdSchema.parse(1)
```

**Vì sao:** Đây chính là mục đích của branded type — buộc dữ liệu phải đi qua cổng kiểm định trước khi được tin tưởng.

### Lỗi 2. Đặt trùng tên nhãn `.brand('Id')` cho hai loại ID khác nhau

```ts
// ❌ Sai: cả hai cùng mang brand 'Id' → TypeScript coi giống hệt nhau!
const UserIdSchema = z.number().brand('Id')
const PostIdSchema = z.number().brand('Id')

// ✅ Đúng: mỗi loại ID phải có tên brand duy nhất
const UserIdSchema2 = z.number().brand('UserId')
const PostIdSchema2 = z.number().brand('PostId')
```

**Vì sao:** TypeScript phân biệt hai branded type dựa chính vào chuỗi tag truyền vào `.brand(...)`.

### Lỗi 3. Kiểm tra `typeof` ở runtime và mong thấy `'UserId'`

```ts
const uid = UserIdSchema.parse(42)
console.log(typeof uid) // 'number' (KHÔNG phải 'UserId'!)
```

**Vì sao:** Brand chỉ tồn tại lúc kiểm tra TypeScript; ở JavaScript runtime, `uid` vẫn là số `42` bình thường.

### Lỗi 4. Lạm dụng `.brand()` cho mọi trường chuỗi thông thường

```ts
// ❌ Không cần thiết: làm code rườm rà khó đọc khi chỉ là hiển thị UI
const TitleSchema = z.string().brand('Title')
const BioSchema = z.string().brand('Bio')

// ✅ Chỉ nên dùng cho ID dễ nhầm lẫn (UserId/PostId/TodoId), Email đã validate, hoặc tiền tệ
```

**Vì sao:** Tính năng nâng cao chỉ hiệu quả khi dùng đúng chỗ có rủi ro truyền nhầm tham số.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`.brand('TagName')`** giúp biến kiểu nguyên thuỷ giống nhau (`number`, `string`) thành các kiểu **phân biệt ở compile-time** (`UserId` ≠ `PostId`).
- Buộc mọi ID phải đi qua **`UserIdSchema.parse(...)`** trước khi truyền vào hàm nghiệp vụ.
- Brand hoàn toàn **không tốn chi phí runtime** — giá trị thật vẫn là `number`/`string` gốc.
- Chỉ dùng ở những chỗ có nguy cơ nhầm lẫn cao (ID nhiều domain, email đã validate, số tiền).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `.brand()` và cách tích hợp với `z.infer`.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách gọi `.parse()` để tạo giá trị an toàn kiểu.

Bài tiếp theo (tuỳ chọn): **35. Schema đệ quy (Recursive Schemas) cho dữ liệu cây**.
