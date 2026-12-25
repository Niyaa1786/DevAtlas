---
title: "Mapped Types ([K in keyof T], modifiers và key remapping)"
navTitle: "Mapped types"
level: advanced
course: typescript
part: "Part B: Nâng cao"
order: 15
goals:
  - "Hiểu cú pháp [K in keyof T] như một vòng lặp for ở tầng kiểu để tạo object type mới từ kiểu cũ."
  - "Biết thêm/xoá modifier readonly và ? bằng tiền tố + hoặc - để tự viết Partial, Required, Readonly, Mutable."
  - "Sử dụng được mệnh đề as trong Mapped Types để đổi tên hoặc lọc bớt key của object."
docs:
  - label: "TypeScript Handbook: Mapped Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html"
  - label: "TypeScript Handbook: Utility Types"
    url: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
quiz:
  - question: "Cú pháp [K in keyof T]: boolean có nghĩa là gì?"
    options: ["Tạo một mảng chứa các giá trị boolean", "Tạo object type mới có cùng danh sách key với T, nhưng giá trị mọi key đều là boolean", "Chuyển mọi thuộc tính của T thành tuỳ chọn", "Xoá toàn bộ key khỏi T"]
    answer: 1
    explanation: "Mapped type duyệt qua từng key K trong keyof T và gán kiểu giá trị mới ở sau dấu hai chấm (ở đây là boolean)."
  - question: "Trong Mapped Type, ký hiệu -? và -readonly dùng để làm gì?"
    options: ["Thêm tính chất optional và readonly", "Gỡ bỏ tính chất optional (biến thành bắt buộc) và gỡ bỏ readonly (cho phép gán lại)", "Báo lỗi khi key không tồn tại", "Chuyển kiểu số sang số âm"]
    answer: 1
    explanation: "Dấu trừ (-) trước modifier sẽ xoá modifier đó khỏi từng thuộc tính. Ví dụ Required<T> dùng -?."
  - question: "Trong key remapping [K in keyof T as NewKey], điều gì xảy ra nếu NewKey tính ra kiểu never?"
    options: ["Thuộc tính có kiểu never", "TypeScript báo lỗi biên dịch", "Key đó bị loại bỏ hoàn toàn khỏi object type kết quả", "Key được đổi tên thành chuỗi 'never'"]
    answer: 2
    explanation: "Khi mệnh đề as trả về never, Mapped Type tự động bỏ qua key đó — đây chính là cách hoạt động của kỹ thuật lọc key trong kiểu."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách dùng *Mapped Types* (`[K in keyof T]`) để biến đổi hàng loạt thuộc tính từ một object type có sẵn.
- **Biết** cách thêm hoặc gỡ bỏ modifier `readonly` / `?` bằng dấu `+` / `-` để tự xây dựng các utility type như `Required<T>`, `Mutable<T>`.
- **Biết** dùng key remapping (`as`) để đổi tên key hoặc lọc bỏ các key không mong muốn.

## 2. Giải thích

### Vì sao cần Mapped Types?

Ở bài 10 (`10-utility-types`), bạn đã dùng `Partial<User>`, `Readonly<User>`, `Pick<User, ...>`, `Omit<User, ...>` mỗi ngày. Nhưng khi gặp bài toán đặc thù hơn — ví dụ tạo kiểu `FormErrors<User>` (mọi field của `User` đều có giá trị `string | undefined`), hoặc `FieldFlags<Post>` (mọi field đều là `boolean`) — việc copy-paste lại từng thuộc tính sẽ làm code nhanh chóng lệch nhau mỗi khi API thêm field mới.

Hãy tưởng tượng bạn là **người thợ in tem theo khuôn**. Thay vì tự viết tay từng cái nhãn cho `id`, `name`, `email`, bạn đặt khuôn `User` lên máy (`keyof User`), chạy qua từng dòng (`K in keyof User`), và tự động đóng dấu kiểu mới cho mỗi thuộc tính. Khi `User` thêm `avatarUrl`, kiểu `FormErrors<User>` tự cập nhật ngay lập tức mà không cần sửa thêm một dòng nào.

### Bảng so sánh: Tự viết thủ công vs Mapped Type

| Tiêu chí | Copy-paste interface mới | Mapped Type |
| --- | --- | --- |
| Khi `User` thêm/xoá field | Phải sửa tay ở mọi kiểu liên quan | Tự động đồng bộ 100% |
| Biến đổi giá trị (`boolean`, `string \| null`) | Lặp lại cho từng dòng | Viết 1 dòng công thức |
| Gỡ `readonly` hoặc `?` | Dễ sót thuộc tính | Dùng `-readonly` / `-?` một lượt |

### Mối liên hệ với Utility Types có sẵn

Thực tế, hầu hết utility type trong TypeScript chỉ là những Mapped Type cực ngắn: `Partial<T>` thêm `?`, `Required<T>` gỡ `-?`, `Readonly<T>` thêm `readonly`, và `Record<K, V>` ánh xạ từ union key `K` sang kiểu giá trị `V`.

## 3. Cú pháp

### 3.1. Mapped Type cơ bản và Mapping Modifiers (`+` / `-`)

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName><<SourceType>> = {
  readonly [<KeyVar> in keyof <SourceType>]?: <ValueType>
}
```

> `<KeyVar>` (thường viết là `K` hoặc `P`) là biến lặp đại diện từng tên key của `<SourceType>`. Bạn có thể thêm `readonly`/`?`, hoặc dùng `-readonly`/`-?` để **gỡ** chúng.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<TypeName>` | Tên của Mapped Type mới | Có | type alias |
| `<SourceType>` | Object type gốc làm khuôn duyệt | Có | generic parameter |
| `readonly` / `-readonly` | Thêm hoặc gỡ tính chất chỉ đọc cho mọi key | Tuỳ chọn | modifier |
| `[<KeyVar> in keyof <SourceType>]` | Duyệt lần lượt từng key có trong `SourceType` | Có | mapped key |
| `?` / `-?` | Thêm hoặc gỡ tính chất optional cho mọi key | Tuỳ chọn | modifier |
| `<ValueType>` | Kiểu giá trị mới (thường dùng `T[K]` hoặc kiểu khác) | Có | kiểu TS |

**Đọc từ trái sang phải**

```
type FormErrors<T> = { [K in keyof T]?: string }
│    │          │      │    │  │     │  └─ mọi giá trị đều là string
│    │          │      │    │  │     └─ mỗi key trở thành tuỳ chọn (?)
│    │          │      │    │  └─ duyệt qua toàn bộ tên key của T
│    │          │      │    └─ từ khoá lặp trong union key
│    │          │      └─ biến đại diện cho từng tên thuộc tính
│    │          └─ object type đầu vào (User, Post, Todo)
│    └─ tên kiểu lưu lỗi form
└─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (tự tạo `MyPartial` và `MyRequired`)

```ts
type MyPartial<T> = {
  [K in keyof T]?: T[K]
}

type MyRequired<T> = {
  [K in keyof T]-?: T[K]
}

type Mutable<T> = {
  -readonly [K in keyof T]: T[K]
}

interface UserDraft {
  readonly id: number
  name?: string
  email?: string
}

const strictUser: MyRequired<Mutable<UserDraft>> = {
  id: 1,
  name: 'An',
  email: 'an@example.com',
}
strictUser.id = 2 // hợp lệ vì đã gỡ readonly
console.log(strictUser)
```

**Lớp 3b. Ví dụ thực tế** (kiểu lưu lỗi validation và cờ thay đổi cho form `Post`)

```ts
interface Post {
  readonly id: number
  title: string
  body: string
  published: boolean
}

type FormErrors<T> = {
  [K in keyof T]?: string
}

type DirtyFlags<T> = {
  [K in keyof T]: boolean
}

const postErrors: FormErrors<Omit<Post, 'id'>> = {
  title: 'Tiêu đề không được để trống',
}

const postDirty: DirtyFlags<Omit<Post, 'id'>> = {
  title: true,
  body: false,
  published: false,
}
console.log(postErrors, postDirty)
```

### 3.2. Key Remapping với mệnh đề `as`

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName><<SourceType>> = {
  [<KeyVar> in keyof <SourceType> as <NewKeyExpression>]: <ValueType>
}
```

> **Ký hiệu lạ lần đầu gặp:** từ khoá `as` bên trong ngoặc vuông `[K in keyof T as ...]` cho phép đổi tên key (thường kết hợp Template Literal Types ở bài 16) hoặc loại bỏ key khi `<NewKeyExpression>` trả về `never`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<KeyVar> in keyof <SourceType>` | Lặp qua từng key gốc của `<SourceType>` | Có | mapped key |
| `as <NewKeyExpression>` | Biến đổi tên key sang tên mới, hoặc `never` để bỏ qua | Có | key remapping |
| `<ValueType>` | Kiểu giá trị ứng với key mới (vẫn tham chiếu được `T[K]`) | Có | kiểu TS |

**Đọc từ trái sang phải**

```
type OnlyStrings<T> = { [K in keyof T as T[K] extends string ? K : never]: T[K] }
│    │           │      │    │  │     │  │                                 └─ giữ nguyên kiểu giá trị
│    │           │      │    │  │     │  └─ nếu value là string thì giữ K, ngược lại bỏ (never)
│    │           │      │    │  │     └─ remapping key có điều kiện
│    │           │      │    │  └─ toàn bộ key của T
│    │           │      │    └─ lặp từng key
│    │           │      └─ biến key hiện tại
│    │           └─ object type gốc
│    └─ tên kiểu chỉ giữ lại các field kiểu string
└─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (lọc riêng các thuộc tính có kiểu `string`)

```ts
type StringPropsOnly<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K]
}

interface User {
  id: number
  name: string
  email: string
  active: boolean
}

type UserTextFields = StringPropsOnly<User>
// { name: string; email: string }

const searchFilter: UserTextFields = {
  name: 'An',
  email: 'an@example.com',
}
console.log(searchFilter)
```

**Lớp 3b. Ví dụ thực tế** (tự sinh kiểu getter và lọc bỏ trường `id`)

```ts
interface Todo {
  readonly id: number
  title: string
  completed: boolean
}

type WithoutId<T> = {
  [K in keyof T as Exclude<K, 'id'>]: T[K]
}

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}

const createTodo: WithoutId<Todo> = { title: 'Learn TS', completed: false }
const todoGetters: Getters<Pick<Todo, 'title' | 'completed'>> = {
  getTitle: () => createTodo.title,
  getCompleted: () => createTodo.completed,
}
console.log(todoGetters.getTitle())
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `interface` để khai báo Mapped Type

```ts
// ❌ Sai: cú pháp mapped type CHỈ dùng được với type alias, không dùng được với interface
// interface Flags<T> {
//   [K in keyof T]: boolean
// }

// ✅ Đúng: dùng type
type Flags<T> = {
  [K in keyof T]: boolean
}
```

**Vì sao:** Trong ngữ pháp TypeScript, `interface` không hỗ trợ vòng lặp `[K in ...]` ở tầng kiểu.

### Lỗi 2. Quên `string & K` khi đưa key vào Template Literal

```ts
// ❌ Sai nếu T có thể chứa key kiểu number hoặc symbol:
// type BadGetters<T> = { [K in keyof T as `get${Capitalize<K>}`]: () => T[K] }

// ✅ Đúng: giao với string (string & K) để đảm bảo K tương thích với Capitalize
type GoodGetters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}
```

**Vì sao:** `keyof T` có kiểu `string | number | symbol`, trong khi `Capitalize<...>` chỉ chấp nhận chuỗi (`string`).

### Lỗi 3. Nhầm giữa `keyof T` (duyệt tên key) và `T` (không thể duyệt trực tiếp)

```ts
// ❌ Sai: không thể viết [K in T] vì T là object type chứ không phải union của các key
// type BadMap<T> = { [K in T]: string }

// ✅ Đúng: luôn phải dùng keyof T
type GoodMap<T> = {
  [K in keyof T]: string
}
```

**Vì sao:** Toán tử `in` trong Mapped Type chỉ duyệt được trên một **union các key** (`string | number | symbol`).

### Lỗi 4. Nghĩ rằng `Mapped Type` tự xử lý đệ quy object lồng nhau

```ts
interface UserProfile {
  name: string
  address: { city: string; zip: string }
}

// ⚠️ Readonly<T> chỉ khoá cấp 1 (shallow), không khoá sâu bên trong address
const profile: Readonly<UserProfile> = {
  name: 'An',
  address: { city: 'Hanoi', zip: '100000' },
}
profile.address.city = 'Danang' // vẫn hợp lệ!
console.log(profile.address.city)
```

**Vì sao:** Mapped Type mặc định chỉ đi qua các key cấp ngoài cùng; muốn khoá sâu cần viết kiểu đệ quy (*DeepReadonly*).

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Mapped Types** dùng cú pháp `{ [K in keyof T]: ... }` và **chỉ** khai báo bằng `type`, không phải `interface`.
- Modifier `readonly` / `?` thêm tính chất; `-readonly` / `-?` **gỡ bỏ** tính chất trên toàn bộ thuộc tính.
- Key remapping `as` giúp đổi tên key hàng loạt hoặc lọc bỏ key khi trả về `never`.
- Khi ghép key với `Capitalize` hoặc template literal, dùng `string & K` để tránh lỗi với key `symbol`.
- Mapped Type mặc định chỉ biến đổi cấp 1 (*shallow*), không tự đệ quy vào object con.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với các trang chính thức trong TypeScript Handbook:

- [TypeScript Handbook: Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html): đối chiếu cú pháp cơ bản, *Mapping Modifiers* (`+`/`-`) và *Key Remapping via `as`*.
- [TypeScript Handbook: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): đối chiếu `Partial`, `Required`, `Readonly` và `Record`.

Bài tiếp theo: **16. Template Literal Types (`${T}`, `Uppercase`, `Capitalize`)**.
