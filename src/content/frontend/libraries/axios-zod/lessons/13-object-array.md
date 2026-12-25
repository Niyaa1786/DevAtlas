---
title: "Schema Object và Array: z.object(), z.array() và dữ liệu lồng nhau"
navTitle: "Objects and arrays"
level: core
course: axios-zod
part: "Part B: Zod"
order: 13
goals:
  - "Biết mô tả cấu trúc JSON API phức tạp bằng z.object(), object lồng nhau và z.array()."
  - "Hiểu hành vi mặc định của z.object() khi gặp trường dư (strip) và phân biệt với z.strictObject() / z.looseObject()."
  - "Biết tái sử dụng schema con (AddressSchema → UserSchema) và dùng .pick() / .omit() / .partial()."
docs:
  - label: "Zod: Defining Schemas (API)"
    url: "https://zod.dev/api"
  - label: "Zod: Basic Usage"
    url: "https://zod.dev/basics"
quiz:
  - question: "Mặc định trong Zod, nếu dữ liệu đầu vào có THÊM trường thừa không khai báo trong z.object({ id: z.number() }), điều gì xảy ra?"
    options: ["Ném lỗi ZodError ngay lập tức", "Tự động loại bỏ (strip) trường thừa khỏi kết quả trả về", "Giữ nguyên trường thừa", "Chuyển trường thừa thành null"]
    answer: 1
    explanation: "Mặc định z.object() ở chế độ strip: loại bỏ các key lạ để kết quả đầu ra sạch đúng schema. Muốn báo lỗi khi có key lạ, dùng z.strictObject()."
  - question: "Cách đúng để khai báo schema cho một mảng User trả về từ API /users là gì?"
    options: ["z.object(UserSchema)[]", "z.array(UserSchema)", "UserSchema.list()", "z.items(UserSchema)"]
    answer: 1
    explanation: "z.array(SchemaCon) tạo schema kiểm tra từng phần tử trong mảng theo SchemaCon."
  - question: "Khi bạn đã có UserSchema và muốn tạo schema tạo mới User KHÔNG có trường id, phương thức nào gọn nhất?"
    options: ["UserSchema.remove('id')", "UserSchema.omit({ id: true })", "UserSchema.exclude(['id'])", "UserSchema.drop('id')"]
    answer: 1
    explanation: "Tương tự Utility Types Omit<T, K> trong TypeScript, Zod hỗ trợ .omit({ id: true }), .pick({ ... }) và .partial()."
---

## 1. Mục tiêu bài học

- **Biết** ghép các schema nguyên thuỷ thành `z.object()`, object lồng nhau và `z.array()` khớp với JSON từ API.
- **Hiểu** cách `z.object()` xử lý key dư thừa mặc định (*strip*) và biết khi nào cần `z.strictObject()` hoặc `z.looseObject()`.
- **Biết** tái sử dụng schema bằng `.pick()`, `.omit()` và `.partial()` để không phải viết lặp lại.

## 2. Giải thích

### Vì sao Object và Array là xương sống của Zod?

Trong thực tế, API hiếm khi chỉ trả một con số hay một chuỗi lẻ loi. JSONPlaceholder `/users` trả về một **mảng các object `User`**, và bên trong mỗi `User` lại có object con **`address`** (`street`, `city`). Zod cho phép bạn định nghĩa từng mảnh nhỏ (`AddressSchema`, `UserSchema`) rồi lắp ghép lại thành mảng (`z.array(UserSchema)`) y hệt cách bạn lắp ghép `interface` trong TypeScript.

Hãy tưởng tượng một **dây chuyền đóng gói hộp quà**. **`AddressSchema`** là chiếc khay nhỏ đựng đúng phụ kiện địa chỉ. **`UserSchema`** là chiếc hộp lớn chứa tên, email và đặt cả khay `AddressSchema` vào đúng ngăn. **`z.array(UserSchema)`** là thùng carton lớn xếp nhiều hộp `User` giống hệt nhau. Nếu bất kỳ hộp nào bị thiếu món hoặc hỏng, Zod báo chính xác đường dẫn lỗi kiểu `users[2].address.city`.

### Hành vi mặc định khi dữ liệu có key thừa

| Hàm tạo object (Zod v4) | Khi gặp trường không khai báo | Khi nào dùng? |
| --- | --- | --- |
| `z.object({ ... })` | **Loại bỏ (strip)** khỏi kết quả | Mặc định cho hầu hết API & form |
| `z.strictObject({ ... })` | **Ném lỗi** `ZodError` | Khi muốn cấm tuyệt đối key lạ (ví dụ config nội bộ) |
| `z.looseObject({ ... })` | **Giữ nguyên** key lạ (passthrough) | Khi backend gửi thêm trường metadata không cố định |

> Lưu ý: Tương tự Utility Types của TypeScript (`Pick`, `Omit`, `Partial`), Zod cung cấp sẵn **`.pick()`**, **`.omit()`** và **`.partial()`** ngay trên mọi `ZodObject`.

## 3. Cú pháp

### 3.1. Khai báo `z.object()` và Object lồng nhau

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

const <ChildSchema> = z.object({
  <childKey>: z.string(),
})

const <ParentSchema> = z.object({
  <fieldA>: z.number(),
  <nestedField>: <ChildSchema>,
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.object({ ... })` | Tạo schema cho một object có các thuộc tính đã khai báo | Có | `ZodObject` |
| `<nestedField>: <ChildSchema>` | Lồng một schema khác làm thuộc tính con (có thể tách biến để tái sử dụng) | Tuỳ dữ liệu | `ZodType` |

**Đọc từ trái sang phải**

```
const UserListSchema = z.array(UserSchema)
│     │                │       └─ schema kiểm tra từng phần tử User trong mảng
│     │                └─ tạo schema mảng (suy ra kiểu User[])
│     └─ tên biến schema đại diện cho response của GET /users
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (`z.object` đơn giản)

```ts
import * as z from 'zod'

const PostSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  body: z.string(),
})

const post = PostSchema.parse({ id: 1, userId: 1, title: 'Hello', body: 'World' })
console.log(post.title)
```

**Lớp 3b. Ví dụ thực tế** (User có `address` lồng nhau và parse mảng từ `/users`)

```ts
import * as z from 'zod'

const AddressSchema = z.object({
  street: z.string(),
  city: z.string(),
})

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.email(),
  address: AddressSchema,
})

const UsersResponseSchema = z.array(UserSchema)
type User = z.infer<typeof UserSchema>
```

### 3.2. Tái sử dụng schema bằng `.pick()`, `.omit()`, `.partial()`

**Lớp 1. Cú pháp tổng quát**

```ts
// Chỉ giữ lại các trường được chọn
const <PickedSchema> = <BaseSchema>.pick({ <fieldA>: true })

// Bỏ qua các trường không cần (ví dụ bỏ id khi POST tạo mới)
const <OmittedSchema> = <BaseSchema>.omit({ <fieldB>: true })

// Biến tất cả trường thành optional (phù hợp payload PATCH)
const <PartialSchema> = <BaseSchema>.partial()
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `.pick({ key: true })` | Chỉ lấy ra những key đánh dấu `true` | Khi cần rút gọn | `ZodObject` mới |
| `.omit({ key: true })` | Loại bỏ những key đánh dấu `true` | Khi tạo form/POST | `ZodObject` mới |
| `.partial()` | Đổi mọi thuộc tính cấp 1 thành tuỳ chọn (`?`) | Khi làm PATCH | `ZodObject` mới |

**Lớp 3. Ví dụ cụ thể** (sinh đủ 3 schema CRUD từ một `TodoSchema` duy nhất)

```ts
import * as z from 'zod'

const TodoSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string().min(1),
  completed: z.boolean(),
})

// Schema cho POST /todos (không cần id)
const CreateTodoSchema = TodoSchema.omit({ id: true })

// Schema cho PATCH /todos/:id (có thể gửi 1 vài trường, không cho sửa id)
const UpdateTodoSchema = CreateTodoSchema.partial()

// Schema rút gọn chỉ dùng cho danh sách hiển thị nhanh
const TodoSummarySchema = TodoSchema.pick({ id: true, title: true })
```

### 3.3. Ràng buộc độ dài cho `z.array()`

Bạn có thể gắn thêm `.min()`, `.max()` hoặc `.nonempty()` trực tiếp lên `z.array(...)`:

```ts
import * as z from 'zod'

const TagsSchema = z.array(z.string()).min(1, { error: 'Cần ít nhất 1 thẻ.' }).max(5)
TagsSchema.parse(['vue', 'zod']) // ✓
```

### 3.4. Ví dụ thực tế: Validate mảng lồng nhau từ `/users`

Khi kết hợp `AddressSchema`, `UserSchema` và `z.array(UserSchema)` với dữ liệu thật từ JSONPlaceholder, bạn sẽ thấy Zod báo đúng vị trí phần tử sai thông qua `issue.path`:

```ts
import * as z from 'zod'

const AddressSchema = z.object({ street: z.string(), city: z.string() })
const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.email(),
  address: AddressSchema,
})
const UsersResponseSchema = z.array(UserSchema)

const result = UsersResponseSchema.safeParse([
  { id: 1, name: 'Leanne', email: 'leanne@example.com', address: { street: 'Kulas', city: 123 } },
])
if (!result.success) {
  // path: [0, 'address', 'city']
  console.log(result.error.issues[0]?.path, result.error.issues[0]?.message)
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Nghĩ `z.object()` sẽ báo lỗi khi có trường thừa

```ts
// ❌ Hiểu nhầm: tưởng extraField sẽ làm ZodError
const Schema = z.object({ id: z.number() })
const result = Schema.parse({ id: 1, extraField: 'hello' })
console.log(result) // { id: 1 } — extraField bị cắt bỏ âm thầm!

// ✅ Đúng: nếu muốn báo lỗi khi có trường lạ, dùng z.strictObject()
const StrictSchema = z.strictObject({ id: z.number() })
StrictSchema.safeParse({ id: 1, extraField: 'hello' }) // success: false
```

**Vì sao:** Chế độ mặc định của `z.object()` là `strip` (lọc sạch field thừa để dữ liệu trả về an toàn).

### Lỗi 2. Truyền nhầm `z.array([UserSchema])` thay vì `z.array(UserSchema)`

```ts
// ❌ Sai: z.array() nhận schema phần tử trực tiếp, KHÔNG bọc trong ngoặc vuông
const UsersSchema = z.array([UserSchema])

// ✅ Đúng
const UsersSchema = z.array(UserSchema)
```

**Vì sao:** Trong Zod, `z.tuple([SchemaA, SchemaB])` mới dùng ngoặc vuông cho mảng có độ dài và kiểu cố định theo từng vị trí.

### Lỗi 3. Quên `.partial()` không áp dụng đệ quy vào object con lồng nhau

```ts
// Lưu ý: address bên trong vẫn yêu cầu đủ street và city nếu bạn chỉ gọi .partial()
const UserPatchSchema = UserSchema.partial()
// OK: {} hoặc { name: 'New' }
// Lỗi: { address: { city: 'Hanoi' } } (vì thiếu street!)
```

**Vì sao:** `.partial()` chỉ chuyển các trường cấp 1 thành optional; nếu muốn cả object con optional trường bên trong, hãy gọi `AddressSchema.partial()`.

### Lỗi 4. Viết lặp lại `CreateTodoSchema` bằng tay thay vì dùng `.omit()`

```ts
// Dễ bị lệch khi TodoSchema thêm trường mới:
const CreateTodoSchema = z.object({ userId: z.number(), title: z.string(), completed: z.boolean() })

// ✅ Gọn và đồng bộ tự động với TodoSchema
const CreateTodoSchema2 = TodoSchema.omit({ id: true })
```

**Vì sao:** Khi dẫn xuất từ schema gốc bằng `.omit()`, `.pick()`, `.partial()`, mọi thay đổi quy tắc ở `TodoSchema` đều tự cập nhật theo.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **`z.object({ ... })`** cho object, tách nhỏ schema con (`AddressSchema`) để lồng vào schema cha (`UserSchema`).
- Dùng **`z.array(ItemSchema)`** cho mảng (không bọc ngoặc vuông `[ItemSchema]`).
- Mặc định `z.object()` tự **strip** key thừa; dùng **`z.strictObject()`** nếu muốn báo lỗi khi gặp key lạ, **`z.looseObject()`** nếu muốn giữ lại.
- Tái sử dụng schema CRUD sạch sẽ bằng **`.pick()`**, **`.omit()`** và **`.partial()`**.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Defining Schemas (API)](https://zod.dev/api): đối chiếu `z.object()`, `z.strictObject()`, `z.looseObject()`, `z.array()`, `.pick()`, `.omit()`, `.partial()` ở mục 2–4.
- [Zod: Basic Usage](https://zod.dev/basics): đối chiếu cách kết hợp object schema với `.parse()` và `z.infer`.

Bài tiếp theo: **14. Tuỳ chọn, null và giá trị mặc định (`optional`, `nullable`, `nullish`, `default`)**.
