---
title: "Template Literal Types (${T}, Uppercase, Capitalize)"
navTitle: "Template literal types"
level: advanced
course: typescript
part: "Part B: Nâng cao"
order: 16
goals:
  - "Hiểu cách dùng dấu backtick và ${T} ở tầng kiểu để ghép chuỗi literal thành kiểu mới."
  - "Nắm được cơ chế tổ hợp tự động (cross-product) khi đưa union type vào bên trong Template Literal Type."
  - "Biết sử dụng 4 intrinsic string manipulation types: Uppercase, Lowercase, Capitalize, Uncapitalize cùng Mapped Types."
docs:
  - label: "TypeScript Handbook: Template Literal Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html"
  - label: "TypeScript Handbook: Mapped Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html"
quiz:
  - question: "Kiểu type Endpoint = `/api/${'users' | 'posts'}` tương đương với kiểu nào?"
    options: ["string", "'/api/users' | '/api/posts'", "'/api/users/posts'", "Báo lỗi cú pháp"]
    answer: 1
    explanation: "Khi nhúng một union vào template literal type, TypeScript tự phân phối và tạo thành union của từng chuỗi ghép tương ứng."
  - question: "Nếu có type Size = 'sm' | 'lg' và type Side = 'left' | 'right', kiểu `${Side}-${Size}` có bao nhiêu giá trị hợp lệ?"
    options: ["2 giá trị", "3 giá trị", "4 giá trị", "Không giới hạn"]
    answer: 2
    explanation: "Hai union kết hợp theo tích Descartes (2 × 2 = 4): 'left-sm' | 'left-lg' | 'right-sm' | 'right-lg'."
  - question: "Intrinsic type nào của TypeScript chỉ viết hoa chữ cái ĐẦU TIÊN của chuỗi literal?"
    options: ["Uppercase<S>", "Lowercase<S>", "Capitalize<S>", "Uncapitalize<S>"]
    answer: 2
    explanation: "Capitalize<'title'> tạo thành 'Title', còn Uppercase<'title'> viết hoa toàn bộ thành 'TITLE'."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách dùng *Template Literal Types* để tạo chuỗi literal có cấu trúc (đường dẫn API, tên sự kiện, mã màu, class CSS).
- **Biết** cách union type tự nhân tổ hợp bên trong `` `${A}-${B}` `` để giảm lặp lại thủ công.
- **Ứng dụng** được 4 kiểu biến đổi chuỗi tích hợp sẵn (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`) trong thực tế cùng Mapped Types.

## 2. Giải thích

### Vì sao cần Template Literal Types?

Trong JavaScript, bạn dùng template literal `` `/users/${id}` `` để ghép biến thành **chuỗi giá trị**. Trong TypeScript, cùng cú pháp backtick đó lại dùng để ghép các **chuỗi kiểu (string literal types)** với nhau.

Hãy tưởng tượng bạn in **biển chỉ dẫn cho toà nhà**. Bạn có 2 tầng (`floor1`, `floor2`) và 2 hướng (`left`, `right`). Thay vì gõ tay cả 4 biển, bạn nhập công thức `` `${floor}-${side}` `` — máy in tự sinh đúng 4 nhãn hợp lệ và từ chối mọi nhãn viết sai chính tả. Đó chính là sức mạnh của Template Literal Types ở thời điểm biên dịch.

### 4 kiểu biến đổi chuỗi có sẵn (*Intrinsic String Manipulation Types*)

| Kiểu có sẵn | Đầu vào | Kết quả | Thường dùng khi |
| --- | --- | --- | --- |
| `Uppercase<S>` | `'get'` | `'GET'` | Chuẩn hoá HTTP method, hằng số action |
| `Lowercase<S>` | `'USER'` | `'user'` | Chuẩn hoá slug, route path |
| `Capitalize<S>` | `'email'` | `'Email'` | Sinh tên hàm `onEmailChanged`, `setEmail` |
| `Uncapitalize<S>` | `'Title'` | `'title'` | Chuyển ngược tên event/class về camelCase |

### Khi nào nên dùng (và khi nào nên cẩn thận)?

Template Literal Types cực kỳ hữu ích cho **đường dẫn API**, **tên sự kiện** (`onUserCreated`, `titleChanged`), **design tokens / class biến thể**, hoặc **kiểu `on<Key>Change`** khi kết hợp với Mapped Types (bài 15). Tuy nhiên, đừng ghép 3-4 union lớn với nhau — ví dụ 50 × 50 × 50 = 125.000 tổ hợp — vì TypeScript có giới hạn số lượng thành viên union và IDE sẽ bị chậm.

## 3. Cú pháp

### 3.1. Ghép chuỗi kiểu và tổ hợp union (`` `${A}${B}` ``)

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName> = `<prefix>${<UnionTypeA>}<separator>${<UnionTypeB>}`
```

> `<UnionTypeA>` và `<UnionTypeB>` là các union chứa string literal (hoặc `number`, `boolean`, `bigint`). TypeScript tự ghép mọi cặp có thể có.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<TypeName>` | Tên kiểu chuỗi mới | Có | type alias |
| `` `...` `` | Dấu backtick bao quanh mẫu chuỗi kiểu | Có | template literal |
| `<prefix>` / `<separator>` | Phần chữ cố định (ví dụ `'/api/'`, `'-'`, `'_'`) | Tuỳ chọn | text literal |
| `${<UnionTypeA>}` | Kiểu được nội suy vào chuỗi (union sẽ tự nhân tổ hợp) | Có | string/number literal |

**Đọc từ trái sang phải**

```
type ApiRoute = `/${'users' | 'posts' | 'todos'}/${number}`
│    │          │ │ │                            │ └─ khớp với bất kỳ số nào (vd: 1, 42)
│    │          │ │ │                            └─ dấu gạch chéo cố định
│    │          │ │ └─ union tên tài nguyên tự phân phối thành 3 nhánh
│    │          │ └─ dấu gạch chéo đầu đường dẫn
│    │          └─ mở mẫu template literal type
│    └─ tên kiểu đường dẫn API
└─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (ghép tên tài nguyên và hành động)

```ts
type Resource = 'user' | 'post' | 'todo'
type Action = 'created' | 'updated' | 'deleted'

type DomainEvent = `${Resource}:${Action}`
// 9 tổ hợp: 'user:created' | 'user:updated' | ... | 'todo:deleted'

function emitEvent(event: DomainEvent): void {
  console.log('Emitted:', event)
}

emitEvent('post:created')
// emitEvent('post:removed') // ❌ lỗi biên dịch: không nằm trong DomainEvent
```

**Lớp 3b. Ví dụ thực tế** (kiểm soát route API của JSONPlaceholder)

```ts
type EntityName = 'users' | 'posts' | 'todos'
type CollectionRoute = `/${EntityName}`
type DetailRoute = `/${EntityName}/${number}`
type ApiRoute = CollectionRoute | DetailRoute

function buildUrl(route: ApiRoute): string {
  return `https://jsonplaceholder.typicode.com${route}`
}

console.log(buildUrl('/users'))
console.log(buildUrl('/posts/12'))
// buildUrl('/posts/abc') // ❌ lỗi biên dịch: 'abc' không khớp ${number}
```

### 3.2. Biến đổi chuỗi kết hợp với Mapped Types (`Capitalize`, `Uppercase`)

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName><<SourceType>> = {
  [<KeyVar> in keyof <SourceType> as `on${Capitalize<string & <KeyVar>>}Change`]: (
    value: <SourceType>[<KeyVar>]
  ) => void
}
```

> **Ký hiệu lạ lần đầu gặp:** `Capitalize<string & K>` đảm bảo `K` là chuỗi rồi mới viết hoa chữ cái đầu; kết hợp `as` bên trong Mapped Type để tự sinh bộ callback lắng nghe thay đổi cho từng field.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<KeyVar> in keyof <SourceType>` | Lặp qua từng thuộc tính của model gốc | Có | mapped key |
| `string & <KeyVar>` | Loại trừ `number \| symbol` để truyền vào `Capitalize` | Có | intersection |
| `` `on${Capitalize<...>}Change` `` | Tạo tên hàm sự kiện theo chuẩn camelCase | Có | template literal |
| `(value: <SourceType>[<KeyVar>]) => void` | Kiểu callback nhận đúng giá trị của thuộc tính đó | Có | function type |

**Đọc từ trái sang phải**

```
type ChangeHandlers<T> = { [K in keyof T as `on${Capitalize<string & K>}Change`]: (v: T[K]) => void }
│    │              │      │                 │   │           └─ chỉ giữ key dạng string
│    │              │      │                 │   └─ viết hoa chữ cái đầu (name -> Name)
│    │              │      │                 └─ ghép thành 'onNameChange'
│    │              │      └─ lặp qua mọi thuộc tính K của T
│    │              └─ kiểu model gốc (User, Post, Todo)
│    └─ tên kiểu bộ hàm lắng nghe sự kiện
└─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (chuẩn hoá HTTP method bằng `Uppercase`)

```ts
type RawMethod = 'get' | 'post' | 'put' | 'delete'
type HttpMethod = Uppercase<RawMethod> // 'GET' | 'POST' | 'PUT' | 'DELETE'

interface RequestMeta {
  method: HttpMethod
  path: string
}

const req: RequestMeta = { method: 'GET', path: '/users' }
console.log(req)
```

**Lớp 3b. Ví dụ thực tế** (tự sinh kiểu event listener cho đối tượng `Todo`)

```ts
interface Todo {
  id: number
  title: string
  completed: boolean
}

type FieldWatchers<T> = {
  [K in keyof T as `on${Capitalize<string & K>}Change`]?: (next: T[K]) => void
}

const watchers: FieldWatchers<Todo> = {
  onTitleChange: (nextTitle) => {
    // nextTitle tự động suy ra kiểu string
    console.log('Title updated:', nextTitle)
  },
  onCompletedChange: (isDone) => {
    // isDone tự động suy ra kiểu boolean
    console.log('Completed:', isDone)
  },
}

watchers.onTitleChange?.('Finish TypeScript Part B')
```

## 4. Lỗi thường gặp

### Lỗi 1. Bỏ sót `string & K` khi dùng với `Capitalize` / `Uppercase`

```ts
// ❌ Sai: TypeScript báo lỗi vì keyof T có thể chứa number hoặc symbol
// type BadSetters<T> = { [K in keyof T as `set${Capitalize<K>}`]: (v: T[K]) => void }

// ✅ Đúng: thu hẹp K bằng string & K
type GoodSetters<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: (v: T[K]) => void
}
```

**Vì sao:** Các intrinsic string types (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`) chỉ chấp nhận tham số con của `string`.

### Lỗi 2. Tưởng Template Literal Type tự xác thực dữ liệu runtime

```ts
type HexColor = `#${string}`

// ❌ Cảnh báo: TypeScript chỉ kiểm tra lúc viết code, không kiểm tra chuỗi nhập từ input người dùng
function setThemeColor(color: HexColor): void {
  console.log('Theme:', color)
}

setThemeColor('#4f46e5') // hợp lệ
// setThemeColor('red')  // bị chặn lúc biên dịch, nhưng nếu dữ liệu từ API ép kiểu 'as HexColor' thì vẫn lọt!
```

**Vì sao:** Mọi template literal type đều bị xoá khi biên dịch sang JavaScript — dữ liệu từ API/form vẫn cần validate runtime bằng regex hoặc Zod.

### Lỗi 3. Bùng nổ tổ hợp khi ghép nhiều union lớn

```ts
type Axis = 'x' | 'y'
type Side = 't' | 'r' | 'b' | 'l'
type Step = '0' | '1' | '2' | '4' | '8'

// ⚠️ Nhỏ gọn (20 tổ hợp) thì rất tốt, nhưng nếu ghép 3 union mỗi cái 50 mục sẽ quá giới hạn của TS
type SpacingToken = `p${Axis | Side}-${Step}`

const pad: SpacingToken = 'px-4'
console.log(pad)
```

**Vì sao:** TypeScript giới hạn độ lớn của union type; tổ hợp quá lớn gây lỗi *"Expression produces a union type that is too complex to represent"*.

### Lỗi 4. Nhầm giữa `${string}` và chuỗi literal cụ thể

```ts
type LooseId = `user_${string}`

// ⚠️ Cẩn thận: 'user_' (rỗng sau dấu gạch dưới) vẫn khớp với `user_${string}`!
const id1: LooseId = 'user_123'
const id2: LooseId = 'user_' // vẫn hợp lệ về mặt kiểu
console.log(id1, id2)
```

**Vì sao:** Kiểu `string` bao gồm cả chuỗi rỗng `""`, nên `` `user_${string}` `` không bắt buộc phải có ít nhất 1 ký tự phía sau.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Template Literal Types** dùng dấu backtick và `${...}` để xây dựng kiểu chuỗi có cấu trúc ngay lúc biên dịch.
- Khi nhúng union vào template literal, TypeScript tự **nhân tổ hợp** (tích Descartes) ra mọi chuỗi hợp lệ.
- 4 intrinsic string types tích hợp sẵn: `Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`.
- Kết hợp với Mapped Types (`as`) giúp tự sinh kiểu `onXxxChange`, `getXxx`, `setXxx` cực kỳ chính xác.
- Tránh ghép quá nhiều union lớn gây chậm IDE, và luôn nhớ rằng template literal type không thay thế validate runtime.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với các trang chính thức trong TypeScript Handbook:

- [TypeScript Handbook: Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html): đối chiếu cú pháp template literal, nhân tổ hợp union và 4 *Intrinsic String Manipulation Types*.
- [TypeScript Handbook: Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html): đối chiếu cách kết hợp template literal với key remapping `as`.

Bài tiếp theo: **17. Từ khoá `infer` trong Conditional Types**.
