---
title: "interface và type alias: so sánh và khi nào dùng cái nào"
navTitle: "Interfaces and types"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 3
goals:
  - "Biết cách khai báo và tái sử dụng cấu trúc dữ liệu bằng interface và type alias."
  - "Phân biệt được sự khác nhau giữa interface (extends, declaration merging) và type (&, union, primitive)."
  - "Chọn đúng interface hoặc type alias cho từng tình huống trong dự án TypeScript thực tế."
docs:
  - label: "TypeScript Handbook: Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
  - label: "TypeScript Handbook: Object Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
quiz:
  - question: "Điểm nào sau đây CHỈ type alias làm được còn interface thì không?"
    options: ["Mô tả một object có nhiều thuộc tính", "Đặt tên cho một union type như type Status = 'idle' | 'done' hoặc primitive", "Mở rộng thêm thuộc tính từ một kiểu khác", "Dùng làm kiểu tham số cho hàm"]
    answer: 1
    explanation: "interface chỉ dùng để mô tả cấu trúc object/class. Muốn đặt tên cho union (|), primitive (string | number) hoặc tuple, bạn bắt buộc phải dùng type."
  - question: "Điều gì xảy ra nếu bạn viết hai interface cùng tên User trong cùng một file?"
    options: ["TypeScript báo lỗi trùng tên ngay lập tức", "Interface thứ hai ghi đè và xoá sạch thuộc tính của interface thứ nhất", "TypeScript tự động gộp (declaration merging) thuộc tính của cả hai interface lại", "File không thể biên dịch ra JavaScript"]
    answer: 2
    explanation: "interface có tính chất 'mở' (open): khai báo trùng tên sẽ được TypeScript gộp chung lại nếu các thuộc tính không xung đột kiểu. Trong khi đó, type trùng tên sẽ báo lỗi."
  - question: "Theo khuyến nghị trong tài liệu chính thức của TypeScript, khi mô tả hình dạng object thông thường ta nên ưu tiên gì?"
    options: ["Luôn viết kiểu inline { id: number; name: string } ở mọi hàm", "Ưu tiên interface, chỉ chuyển sang type khi cần union, tuple hoặc phép toán kiểu phức tạp", "Chỉ dùng type, tuyệt đối không dùng interface", "Dùng class cho mọi dữ liệu JSON"]
    answer: 1
    explanation: "Tài liệu TypeScript gợi ý dùng interface theo mặc định cho cấu trúc object (cho thông báo lỗi gọn rõ hơn), và dùng type khi cần những tính năng mà interface không có."
---

## 1. Mục tiêu bài học

- **Biết** cách khai báo, đặt tên và tái sử dụng kiểu dữ liệu bằng `interface` và `type` alias.
- **Phân biệt** rõ sự khác nhau giữa `interface` và `type` về phạm vi biểu diễn, cách mở rộng (`extends` vs `&`) và quy tắc trùng tên.
- **Chọn đúng** `interface` hoặc `type` phù hợp cho từng phần trong dự án web thực tế.

## 2. Giải thích

### Vì sao cần đặt tên kiểu với `interface` và `type`?

Hãy tưởng tượng một công ty cần dùng cùng một mẫu đơn thông tin nhân viên ở 5 phòng ban khác nhau. Nếu mỗi phòng tự ghi tay lại toàn bộ các dòng "Họ tên, Email, Mã nhân viên, Trạng thái" vào văn bản riêng, chỉ cần công ty thêm một mục mới là bạn phải đi sửa cả 5 nơi và rất dễ sót.

Trong TypeScript, nếu viết kiểu object trực tiếp ngay tại tham số hàm (inline object type) như `{ id: number; name: string; email: string }` ở nhiều nơi, code sẽ dài dòng và khó bảo trì. **`interface`** và **`type`** sinh ra để đặt một cái tên ngắn gọn (ví dụ `User`) cho hình dạng dữ liệu đó, dùng lại nhất quán ở mọi file.

### `interface` là gì và `type` alias là gì?

Cả hai đều biến mất hoàn toàn khi biên dịch sang JavaScript, nhưng mục đích thiết kế ban đầu hơi khác nhau:

- **`interface`** (giao diện): chuyên dùng để **mô tả hình dạng của một object** (những thuộc tính và phương thức mà object đó phải có).
- **`type`** (kiểu bí danh — *type alias*): đúng như tên gọi "bí danh", nó cho phép bạn **đặt tên lại cho bất kỳ kiểu nào**, từ object, kiểu nguyên thủy (`string`), cho tới kiểu hợp (`string | number`) hay mảng cố định vị trí (tuple).

### So sánh nhanh `interface` và `type`

| Tiêu chí | `interface` | `type` (Type Alias) |
| --- | --- | --- |
| Mô tả cấu trúc object | Có | Có |
| Đặt tên cho primitive / union (`\|`) | **Không** | **Có** |
| Cách mở rộng từ kiểu khác | Dùng từ khoá `extends` | Dùng toán tử giao `&` (intersection) |
| Khai báo lại cùng tên trong một scope | Tự động gộp (*declaration merging*) | Báo lỗi trùng tên (*Duplicate identifier*) |
| Xung đột kiểu thuộc tính khi mở rộng | Báo lỗi ngay khi `extends` | Gộp thành giao hai kiểu (có thể thành `never`) |
| Thông báo lỗi của TypeScript | Gọn, chỉ thẳng tên interface | Đôi khi mở rộng toàn bộ cấu trúc bên trong |

### Nguyên tắc chọn nhanh trong dự án thực tế

Với 90% trường hợp mô tả dữ liệu object (`User`, `Post`, `Todo`, props component), cả `interface` và `type` đều hoạt động tốt như nhau. Tài liệu chính chủ của TypeScript khuyến nghị: **mặc định dùng `interface`** cho object, và **chuyển sang `type`** khi bạn cần union (`'active' | 'banned'`), tuple, hoặc kết hợp nhiều kiểu linh hoạt. Quan trọng nhất là cả team thống nhất một quy ước chung.

## 3. Cú pháp

### 3.1. Định nghĩa và mở rộng bằng `interface`

**Lớp 1. Cú pháp tổng quát**

```ts
interface <InterfaceName> {
  <propertyName>: <PropertyType>
}

interface <ChildInterfaceName> extends <InterfaceName> {
  <extraProperty>: <ExtraType>
}
```

> **Ký hiệu lạ lần đầu gặp:** từ khoá `extends` có nghĩa là "kế thừa / mở rộng từ", giúp `<ChildInterfaceName>` sở hữu sẵn toàn bộ thuộc tính của `<InterfaceName>` mà không cần chép lại.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `interface` | Từ khoá khai báo cấu trúc object | Có | từ khoá |
| `<InterfaceName>` | Tên kiểu dữ liệu, viết hoa chữ cái đầu (PascalCase) | Có | tên kiểu |
| `<propertyName>: <PropertyType>` | Tên thuộc tính và kiểu giá trị tương ứng | Có (ít nhất trong khối `{}`) | cặp thuộc tính |
| `extends <InterfaceName>` | Kế thừa toàn bộ thuộc tính từ interface cha | Không | kế thừa kiểu |

**Đọc từ trái sang phải**

```
interface AdminUser extends BaseUser
│         │         │       └─ interface gốc đã có id, name, email
│         │         └─ kế thừa toàn bộ thuộc tính từ interface gốc
│         └─ tên interface mới có thêm quyền admin
└─ từ khoá khai báo interface
```

**Lớp 3a. Ví dụ tối thiểu** (khai báo và sử dụng một `interface`)

```ts
interface User {
  id: number
  name: string
}

function greetUser(user: User): string {
  return `Hello, ${user.name} (#${user.id})`
}

const currentUser: User = { id: 1, name: 'An' }
console.log(greetUser(currentUser))
```

**Lớp 3b. Ví dụ thực tế** (kế thừa `BaseEntity` cho bài viết `Post`)

```ts
interface BaseEntity {
  id: number
  createdAt: string
}

interface Post extends BaseEntity {
  title: string
  authorId: number
  published: boolean
}

function formatPostSummary(post: Post): string {
  const badge = post.published ? 'Published' : 'Draft'
  return `[${badge}] #${post.id}: ${post.title}`
}

const firstPost: Post = {
  id: 101,
  createdAt: '2026-12-25',
  title: 'TypeScript Interfaces',
  authorId: 1,
  published: true,
}
console.log(formatPostSummary(firstPost))
```

### 3.2. Định nghĩa và kết hợp bằng `type` alias

Khác với `interface`, `type` luôn cần dấu `=` ở giữa tên kiểu và phần định nghĩa. Khi muốn gộp nhiều kiểu object lại với nhau, bạn dùng dấu `&` (*intersection type*).

**Lớp 1. Cú pháp tổng quát**

```ts
type <AliasName> = <TypeExpression>

type <CombinedName> = <TypeA> & <TypeB>
```

> **Ký hiệu lạ lần đầu gặp:** dấu `&` giữa hai kiểu object nghĩa là **"vừa có của A, vừa có của B"** (kiểu giao — *intersection*). Kiểu mới bắt buộc phải có đủ thuộc tính của cả hai bên.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `type` | Từ khoá khai báo bí danh kiểu | Có | từ khoá |
| `<AliasName>` | Tên kiểu mới đặt theo PascalCase | Có | tên kiểu |
| `=` | Dấu gán định nghĩa cho bí danh (khác `interface`) | Có | toán tử |
| `<TypeExpression>` | Có thể là object `{ ... }`, union `A \| B`, hoặc primitive | Có | biểu thức kiểu |
| `<TypeA> & <TypeB>` | Gộp các thuộc tính của hai kiểu thành một kiểu chung | Khi muốn ghép kiểu | intersection |

**Đọc từ trái sang phải**

```
type TodoWithMeta = TodoItem & Timestamps
│    │              │        │ └─ kiểu chứa createdAt, updatedAt
│    │              │        └─ toán tử giao: gộp cả hai kiểu lại
│    │              └─ kiểu chứa id, title, completed
│    └─ tên bí danh mới sau khi gộp
└─ từ khoá tạo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (`type` cho union và object)

```ts
type EntityId = number | string

type TodoItem = {
  id: EntityId
  title: string
  completed: boolean
}

const task: TodoItem = {
  id: 'todo-1',
  title: 'Learn type alias',
  completed: false,
}
console.log(task.title)
```

**Lớp 3b. Ví dụ thực tế** (kết hợp `type` và `interface` trong cùng module)

```ts
type AccountRole = 'member' | 'editor' | 'admin'

interface UserBase {
  id: number
  email: string
}

type Timestamps = {
  createdAt: string
  updatedAt: string
}

// type có thể dùng & để gộp cả interface lẫn type khác
type StaffAccount = UserBase & Timestamps & {
  role: AccountRole
}

const editor: StaffAccount = {
  id: 7,
  email: 'minh@devatlas.vn',
  createdAt: '2026-12-01',
  updatedAt: '2026-12-25',
  role: 'editor',
}
console.log(editor.role)
```

## 4. Lỗi thường gặp

### Lỗi 1. Viết `type User { ... }` mà quên dấu `=`

```ts
// ❌ Sai: cú pháp type alias bắt buộc phải có dấu '='
// type User {
//   id: number
//   name: string
// }

// ✅ Đúng: thêm dấu '=' sau tên type, hoặc dùng interface nếu không muốn viết '='
type User = {
  id: number
  name: string
}
```

**Vì sao:** `interface` dùng khối ngoặc nhọn `{ ... }` trực tiếp vì nó chỉ mô tả object. Còn `type` là phép đặt bí danh cho mọi loại biểu thức kiểu, nên cú pháp luôn có dạng `type Name = ...`.

### Lỗi 2. Khai báo trùng tên `type` hai lần trong cùng phạm vi

```ts
type FilterState = {
  keyword: string
}

// ❌ Sai: Duplicate identifier 'FilterState'
// type FilterState = {
//   page: number
// }

// ✅ Đúng: tạo kiểu mới bằng '&' hoặc dùng interface nếu chủ đích muốn gộp (ít dùng)
type PaginatedFilter = FilterState & {
  page: number
}
```

**Vì sao:** `type` có tính chất "đóng" (closed), không thể mở rộng lại bằng cách khai báo trùng tên. Chỉ `interface` mới hỗ trợ gộp khai báo (*declaration merging*), chủ yếu hữu ích khi bổ sung kiểu cho thư viện bên thứ ba.

### Lỗi 3. Cố dùng `interface` để định nghĩa union type hoặc primitive

```ts
// ❌ Sai: interface không nhận dấu '|' ở mức gốc
// interface RequestStatus = 'idle' | 'loading' | 'success'

// ✅ Đúng: dùng type alias cho union và kiểu đơn lẻ
type RequestStatus = 'idle' | 'loading' | 'success'
type UserId = number
```

**Vì sao:** `interface` chỉ được thiết kế để mô tả cấu trúc các cặp khoá-giá trị của object hoặc class. Một chuỗi đơn lẻ hay tập hợp các chuỗi lựa chọn không phải là object nên phải dùng `type`.

### Lỗi 4. Gộp hai kiểu có thuộc tính trùng tên nhưng khác kiểu bằng `&`

```ts
type HasNumericId = { id: number }
type HasStringId = { id: string }

// ⚠️ Cạm bẫy: id trở thành (number & string) tức là 'never' -> không giá trị nào thoả mãn!
type BrokenRecord = HasNumericId & HasStringId

// ✅ Đúng: nếu cần đổi kiểu hoặc tách rõ, tránh gộp thuộc tính mâu thuẫn;
// hoặc dùng interface extends để TS báo lỗi xung đột ngay tại dòng khai báo.
```

**Vì sao:** Khi dùng `&`, TypeScript giao từng thuộc tính trùng tên lại với nhau. Không có giá trị nào vừa là `number` vừa là `string`, nên thuộc tính `id` bị ép thành `never`. Trong khi đó, `interface B extends A` sẽ báo lỗi ngay lập tức nếu bạn vô tình đổi kiểu `id` không tương thích.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`interface`** và **`type`** giúp đặt tên cho cấu trúc dữ liệu để tái sử dụng, kiểm tra đồng bộ và làm code sạch hơn.
- **`interface`** chuyên mô tả object, mở rộng bằng **`extends`**, hỗ trợ gộp khi trùng tên (*declaration merging*) và cho thông báo lỗi ngắn gọn.
- **`type`** đặt bí danh được cho mọi kiểu (primitive, union `|`, tuple, object) và kết hợp object bằng toán tử **`&`**.
- Gợi ý thực tế: ưu tiên **`interface`** cho model/object/props, và dùng **`type`** cho union, alias đơn lẻ hoặc phép ghép kiểu.
- Cẩn thận khi gộp hai kiểu trùng thuộc tính khác kiểu bằng `&` vì thuộc tính đó có thể biến thành `never`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): đối chiếu mục *Type Aliases*, *Interfaces* và bảng *Differences Between Type Aliases and Interfaces*.
- [TypeScript Handbook: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html): đối chiếu mục *Extending Types* (`extends`) và *Intersection Types* (`&`) cùng cách xử lý xung đột thuộc tính.

*(Phần nâng cao về Declaration Merging cho thư viện ngoài sẽ được nhắc thêm ở Bài 18 — File khai báo `.d.ts` trong Part B.)*

Bài tiếp theo: **04. Định kiểu cho hàm (tham số, giá trị trả về, optional, callback)**.
