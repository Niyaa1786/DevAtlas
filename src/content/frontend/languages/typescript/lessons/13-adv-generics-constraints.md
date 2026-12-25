---
title: "Generic Constraints nâng cao (extends, keyof, T[K])"
navTitle: "Generic constraints"
level: advanced
course: typescript
part: "Part B: Nâng cao"
order: 13
goals:
  - "Hiểu cách dùng extends để giới hạn kiểu đầu vào cho Generic thay vì chấp nhận mọi kiểu bất kỳ."
  - "Biết kết hợp keyof và indexed access type (T[K]) để viết helper đọc/cập nhật thuộc tính object an toàn kiểu."
  - "Áp dụng được generic constraint khi xây dựng hàm tìm kiếm, gom nhóm hoặc xử lý danh sách User/Post/Todo."
docs:
  - label: "TypeScript Handbook: Generics"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
  - label: "TypeScript Handbook: Keyof Type Operator"
    url: "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html"
  - label: "TypeScript Handbook: Indexed Access Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html"
quiz:
  - question: "Khi viết function getLength<T extends { length: number }>(item: T), từ khoá extends có tác dụng gì?"
    options: ["Tạo class con kế thừa từ một object", "Bắt buộc T phải có ít nhất thuộc tính length kiểu number", "Khoá T không cho thêm thuộc tính khác", "Ép kiểu item thành string lúc chạy"]
    answer: 1
    explanation: "Generic constraint với extends yêu cầu mọi kiểu truyền vào T phải thoả cấu trúc tối thiểu đã nêu (ở đây là có length: number)."
  - question: "Trong hàm function pickField<T, K extends keyof T>(obj: T, key: K): T[K], kiểu trả về T[K] có nghĩa là gì?"
    options: ["Luôn trả về string", "Trả về chính kiểu dữ liệu của thuộc tính K trên object T", "Trả về toàn bộ các key của T", "Trả về mảng chứa tất cả giá trị của T"]
    answer: 1
    explanation: "T[K] là indexed access type: nếu T là User và K là 'id', T[K] tự động suy ra number."
  - question: "Điều gì xảy ra nếu bạn gọi pickField(user, 'age') khi interface User chỉ có id, name, email?"
    options: ["Trả về undefined và không báo lỗi", "TypeScript báo lỗi ngay lúc biên dịch vì 'age' không nằm trong keyof User", "Tự thêm thuộc tính age vào User", "Báo lỗi cú pháp JavaScript"]
    answer: 1
    explanation: "Nhờ ràng buộc K extends keyof T, TypeScript chỉ chấp nhận đúng các tên thuộc tính có thật trên object được truyền vào."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách dùng `extends` để đặt ràng buộc (*constraint*) cho Generic thay vì để `T` quá chung chung.
- **Biết** kết hợp `keyof` và indexed access type (`T[K]`) để truy xuất, lọc hoặc cập nhật thuộc tính object một cách an toàn.
- **Tự viết được** các hàm tiện ích dùng lại trên nhiều entity như `User`, `Post`, `Todo` mà vẫn giữ nguyên autocomplete chính xác.

## 2. Giải thích

### Vì sao Generic không có ràng buộc vẫn chưa đủ?

Ở bài 07 (`07-generics-basic`), bạn đã dùng Generic `T` như một chiếc "hộp rỗng" có thể chứa bất kỳ kiểu nào. Nhưng khi bạn viết logic bên trong hàm — ví dụ đọc `item.id` hoặc `item.length` — TypeScript sẽ lập tức báo lỗi. Lý do rất đơn giản: `T` có thể là `number` hoặc `boolean`, những kiểu không hề có `.id` hay `.length`.

Hãy tưởng tượng bạn làm **lễ tân kho hàng**. Nếu khách chỉ đưa cho bạn một chiếc hộp kín ghi nhãn *"Thứ gì đó (`T`)"*, bạn không dám chắc nó có tay cầm hay không. Ràng buộc `T extends { id: number }` giống như quy định *"Mọi hộp gửi vào quầy này bắt buộc phải dán mã số `id` ở ngoài"* — nhờ vậy nhân viên kho tự tin quét mã mà không cần đoán mò.

### Bộ ba công cụ làm việc chung

| Công cụ | Vai trò | Ví dụ nhanh |
| --- | --- | --- |
| `T extends Shape` | Giới hạn `T` phải có cấu trúc tối thiểu `Shape` | `T extends { id: number }` |
| `K extends keyof T` | Giới hạn `K` phải là tên một key có thật của `T` | `'id' \| 'name' \| 'email'` |
| `T[K]` | Lấy đúng kiểu dữ liệu của thuộc tính `K` trong `T` | `User['email']` → `string` |

### Khi nào nên dùng Generic Constraints trong dự án thật?

Bạn sẽ gặp pattern này thường xuyên khi viết **helper tái sử dụng**: hàm tìm phần tử theo `id`, hàm sắp xếp bảng dữ liệu theo tên cột, hàm trích xuất danh sách giá trị của một field (`pluck`), hoặc hook/composable đọc field từ form state. Nếu không có constraint, bạn thường bị cám dỗ dùng `as` hoặc mở rộng kiểu quá lỏng lẻo làm mất đi lợi ích chính của TypeScript.

### Mối liên hệ giữa `keyof` và kiểm tra theo cấu trúc

Trong TypeScript, `T extends { id: number }` **không** bắt buộc `T` phải là một `interface` tên cụ thể. Bất kỳ object nào có `id: number` (dù là `User`, `Post` hay `Todo`) đều thoả điều kiện. Nhờ vậy hàm generic của bạn vẫn cực kỳ linh hoạt nhưng vẫn an toàn 100% lúc biên dịch.

## 3. Cú pháp

### 3.1. Ràng buộc cấu trúc bằng `extends`

**Lớp 1. Cú pháp tổng quát**

```ts
function <fnName><<TypeParam> extends <ConstraintShape>>(
  <paramName>: <TypeParam>
): <ReturnType> {
  // an toàn khi truy cập thuộc tính có trong <ConstraintShape>
}
```

> `<TypeParam>` là chỗ trống cho tên tham số kiểu (thường là `T`). `<ConstraintShape>` là hình dạng tối thiểu mà kiểu truyền vào bắt buộc phải có.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<fnName>` | Tên hàm generic có ràng buộc | Có | tên hàm |
| `<TypeParam>` | Tên tham số kiểu (quy ước `T`, `Item`...) | Có | generic parameter |
| `extends <ConstraintShape>` | Điều kiện cấu trúc tối thiểu mà `T` phải đáp ứng | Có | constraint |
| `<paramName>: <TypeParam>` | Tham số hàm mang chính kiểu cụ thể được truyền vào | Có | `T` |
| `<ReturnType>` | Kiểu trả về, có thể dùng lại `<TypeParam>` để giữ thông tin gốc | Nên có | kiểu TS |

**Đọc từ trái sang phải**

```
function findById<T extends HasId>(items: T[], id: number): T | undefined
│        │        │ │       │      │           │            └─ trả đúng kiểu T hoặc undefined
│        │        │ │       │      │           └─ mã cần tìm
│        │        │ │       │      └─ mảng các phần tử cùng kiểu T
│        │        │ │       └─ giao diện tối thiểu: { id: number }
│        │        │ └─ từ khoá đặt ràng buộc cho T
│        │        └─ tham số kiểu đại diện cho entity (User, Post, Todo)
│        └─ tên hàm tìm kiếm tái sử dụng
└─ khai báo hàm
```

**Lớp 3a. Ví dụ tối thiểu** (ràng buộc object có `id: number`)

```ts
interface HasId {
  readonly id: number
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id)
}

const users = [
  { id: 1, name: 'An', email: 'an@example.com' },
  { id: 2, name: 'Binh', email: 'binh@example.com' },
]

const found = findById(users, 2)
// TypeScript suy ra found có kiểu { id: number; name: string; email: string } | undefined
console.log(found?.email)
```

**Lớp 3b. Ví dụ thực tế** (dùng chung cho cả `Post` và `Todo`)

```ts
interface Identifiable {
  readonly id: number
}

interface Post extends Identifiable {
  title: string
  userId: number
}

interface Todo extends Identifiable {
  title: string
  completed: boolean
}

function indexById<T extends Identifiable>(items: T[]): Map<number, T> {
  const map = new Map<number, T>()
  for (const item of items) {
    map.set(item.id, item)
  }
  return map
}

const posts: Post[] = [{ id: 10, title: 'TS Generics', userId: 1 }]
const postMap = indexById(posts)
console.log(postMap.get(10)?.title)
```

### 3.2. Kết hợp `K extends keyof T` và `T[K]`

**Lớp 1. Cú pháp tổng quát**

```ts
function <fnName><<ObjectType>, <KeyType> extends keyof <ObjectType>>(
  <objParam>: <ObjectType>,
  <keyParam>: <KeyType>
): <ObjectType>[<KeyType>] {
  return <objParam>[<keyParam>]
}
```

> **Ký hiệu lạ lần đầu gặp:** `keyof T` tạo ra union tất cả tên thuộc tính của `T`, còn `T[K]` (indexed access type) đọc ra kiểu của đúng thuộc tính `K` đó.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<ObjectType>` | Kiểu object gốc (ví dụ `User`, `Post`) | Có | generic parameter |
| `<KeyType> extends keyof <ObjectType>` | Ràng buộc key chỉ được nằm trong các key có thật của object | Có | key constraint |
| `<objParam>: <ObjectType>` | Object cần đọc hoặc trích xuất dữ liệu | Có | `T` |
| `<keyParam>: <KeyType>` | Tên thuộc tính hợp lệ, có autocomplete | Có | `K` |
| `<ObjectType>[<KeyType>]` | Kiểu dữ liệu tương ứng của riêng thuộc tính đó | Nên có | indexed access type |

**Đọc từ trái sang phải**

```
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][]
│        │     │  │ │       │        │           │        └─ mảng giá trị đúng kiểu của cột K
│        │     │  │ │       │        │           └─ tên cột hợp lệ trên T
│        │     │  │ │       │        └─ danh sách object
│        │     │  │ │       └─ union các tên key của T
│        │     │  │ └─ K phải là một trong các key của T
│        │     │  └─ tham số kiểu thứ hai đại diện tên thuộc tính
│        │     └─ tham số kiểu thứ nhất đại diện object
│        └─ tên hàm trích xuất một cột dữ liệu
└─ khai báo hàm
```

**Lớp 3a. Ví dụ tối thiểu** (đọc một thuộc tính an toàn)

```ts
interface User {
  id: number
  name: string
  isAdmin: boolean
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user: User = { id: 1, name: 'Chi', isAdmin: false }
const userName = getProperty(user, 'name') // kiểu: string
const adminFlag = getProperty(user, 'isAdmin') // kiểu: boolean
console.log(userName, adminFlag)
```

**Lớp 3b. Ví dụ thực tế** (trích xuất cột và cập nhật một trường bất biến)

```ts
interface TodoItem {
  readonly id: number
  title: string
  completed: boolean
}

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key])
}

function updateField<T, K extends keyof T>(
  item: T,
  key: K,
  value: T[K]
): T {
  return { ...item, [key]: value }
}

const todos: TodoItem[] = [
  { id: 1, title: 'Read docs', completed: false },
  { id: 2, title: 'Write code', completed: true },
]
const titles = pluck(todos, 'title') // string[]
const done = updateField(todos[0], 'completed', true)
console.log(titles, done)
```

## 4. Lỗi thường gặp

### Lỗi 1. Truy cập thuộc tính trên `T` khi chưa có `extends`

```ts
// ❌ Sai: TypeScript báo lỗi "Property 'id' does not exist on type 'T'"
// function printId<T>(item: T) {
//   console.log(item.id)
// }

// ✅ Đúng: ràng buộc T phải có ít nhất { id: number }
function printId<T extends { id: number }>(item: T): void {
  console.log(item.id)
}
```

**Vì sao:** Không có constraint thì `T` có thể là `string` hoặc `null`, nên compiler không cho phép truy cập `.id`.

### Lỗi 2. Dùng kiểu constraint làm kiểu trả về thay vì `T`

```ts
interface HasId { id: number }

// ❌ Chưa tốt: trả về HasId làm mất toàn bộ thuộc tính khác như name, email
function cloneBad(item: HasId): HasId {
  return { ...item }
}

// ✅ Đúng: giữ lại T để bảo toàn toàn bộ thuộc tính của object gốc
function cloneGood<T extends HasId>(item: T): T {
  return { ...item }
}
```

**Vì sao:** Khi dùng generic `<T extends HasId>`, TypeScript ghi nhớ kiểu đầy đủ của `user` thay vì thu gọn nó về mỗi `{ id: number }`.

### Lỗi 3. Dùng `key: string` thay vì `K extends keyof T`

```ts
// ❌ Sai: không kiểm tra tên key có tồn tại và mất gợi ý kiểu trả về
// function readBad<T>(obj: T, key: string) {
//   return obj[key]
// }

// ✅ Đúng: ràng buộc key bằng keyof T để có autocomplete và đúng kiểu trả về
function readGood<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
```

**Vì sao:** Một `string` bất kỳ không đảm bảo là thuộc tính hợp lệ của `T`, dễ gây lỗi `undefined` ngầm khi đổi tên field.

### Lỗi 4. Gán giá trị sai kiểu cho thuộc tính `K` khi cập nhật

```ts
interface Post { id: number; title: string }

function setField<T, K extends keyof T>(obj: T, key: K, val: T[K]): T {
  return { ...obj, [key]: val }
}

const post: Post = { id: 1, title: 'Draft' }
// ❌ Sai: key là 'id' (number) nên value không thể là chuỗi 'abc'
// setField(post, 'id', 'abc')

// ✅ Đúng: value khớp đúng kiểu Post['id'] là number
const updated = setField(post, 'id', 2)
console.log(updated)
```

**Vì sao:** Khi `val` có kiểu `T[K]`, TypeScript tự đồng bộ kiểu của giá trị mới với đúng tên field bạn chọn.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `T extends Shape` đặt ràng buộc cấu trúc tối thiểu cho Generic, giúp truy cập an toàn thuộc tính bên trong hàm.
- Giữ kiểu trả về là `T` (thay vì `Shape`) giúp bảo toàn toàn bộ thuộc tính gốc của `User`, `Post`, `Todo`.
- `keyof T` lấy ra union tất cả tên thuộc tính của object type `T`.
- `T[K]` (*indexed access type*) lấy đúng kiểu dữ liệu của thuộc tính `K` trên `T`.
- Bộ đôi `K extends keyof T` và `T[K]` là nền tảng cho hàng loạt helper tiện ích và cả **Mapped Types** ở bài 15.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với các trang chính thức trong TypeScript Handbook:

- [TypeScript Handbook: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): đối chiếu mục *Generic Constraints* và *Using Type Parameters in Generic Constraints*.
- [TypeScript Handbook: Keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html): đối chiếu cách `keyof` sinh union literal key.
- [TypeScript Handbook: Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html): đối chiếu cú pháp `T[K]` để tra cứu kiểu thuộc tính.

Bài tiếp theo: **14. Conditional Types (`T extends U ? X : Y`)**.
