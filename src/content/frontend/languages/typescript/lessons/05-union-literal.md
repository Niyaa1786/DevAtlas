---
title: "Union type và Literal type: mô tả trạng thái hữu hạn an toàn"
navTitle: "Unions and literals"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 5
goals:
  - "Dùng đúng Union type (|) để cho phép một biến hoặc tham số nhận một trong nhiều kiểu cụ thể."
  - "Dùng Literal type để giới hạn giá trị chính xác thay vì string hoặc number quá rộng."
  - "Áp dụng as const để giữ nguyên kiểu literal và tạo union type trực tiếp từ mảng hằng số."
docs:
  - label: "TypeScript Handbook: Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
  - label: "TypeScript Handbook: Narrowing"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
quiz:
  - question: "Khi bạn khai báo type Status = 'idle' | 'loading' | 'success' | 'error', điều gì xảy ra nếu gán const s: Status = 'pending'?"
    options: ["TypeScript tự động thêm 'pending' vào Status", "TypeScript báo lỗi ngay lúc viết code vì 'pending' không thuộc tập hợp đã định nghĩa", "Code vẫn biên dịch sạch không cảnh báo gì", "Biến s tự biến thành null"]
    answer: 1
    explanation: "Union của literal type giới hạn biến chỉ được nhận đúng một trong các giá trị liệt kê. Gõ sai hoặc dùng giá trị lạ sẽ bị chặn ngay trong editor."
  - question: "Vì sao const req = { method: 'GET' } lại KHÔNG truyền trực tiếp được vào hàm fetchData(method: 'GET' | 'POST')?"
    options: ["Vì object const không thể chứa thuộc tính string", "Vì TypeScript mở rộng kiểu (type widening) của req.method thành string chung chung thay vì literal 'GET'", "Vì hàm fetchData chỉ nhận số", "Vì GET phải viết thường"]
    answer: 1
    explanation: "Với object thường, TypeScript giả định bạn có thể sửa req.method = 'DELETE' sau này nên suy luận là string. Thêm 'as const' sẽ khoá chặt thành readonly 'GET'."
  - question: "Cú pháp nào dưới đây trích ra union type 'draft' | 'published' từ mảng const STATUSES = ['draft', 'published'] as const?"
    options: ["type Status = keyof STATUSES", "type Status = typeof STATUSES[number]", "type Status = STATUSES[]", "type Status = as STATUSES"]
    answer: 1
    explanation: "as const biến mảng thành readonly tuple literal, typeof lấy kiểu của nó, và [number] lấy hợp tất cả kiểu phần tử trong tuple đó."
---

## 1. Mục tiêu bài học

- **Sử dụng** Union type (`|`) để mô tả giá trị có thể thuộc một trong nhiều kiểu.
- **Áp dụng** Literal type để khoá chặt các trạng thái hữu hạn (thay cho `string` dễ gõ sai).
- **Kết hợp** `as const` với `typeof ...[number]` để dùng chung một nguồn sự thật cho cả mảng runtime lẫn kiểu TS.

## 2. Giải thích

### Union type (`|`) là gì?

Hãy tưởng tượng một máy bán nước nhận thanh toán bằng **tiền mặt hoặc thẻ ngân hàng**. Hai cách trả này khác nhau hoàn toàn về bản chất, nhưng máy đều chấp nhận một trong hai. Nếu chỉ cho phép `string`, bạn có thể vô tình truyền cả `'con mèo'` vào; còn nếu mô tả rõ "chỉ nhận tiền mặt `|` thẻ", mọi thứ rõ ràng ngay từ đầu.

Trong TypeScript, **Union type** kết hợp hai hoặc nhiều kiểu bằng dấu gạch đứng **`|`**, đọc là "hoặc". Một biến có kiểu `string | number` được phép chứa chuỗi hoặc số, nhưng không được chứa `boolean`.

### Literal type là gì?

Thay vì nói "biến này là một `string` bất kỳ", **Literal type** nói chính xác giá trị đó là `'GET'`, `'POST'`, `200`, `404` hay `true`. Bản thân một literal đơn lẻ hiếm khi hữu ích, nhưng khi kết hợp với **Union type** (`'left' | 'center' | 'right'`), nó trở thành công cụ cực mạnh để mô tả:
- Trạng thái request API (`'idle' | 'loading' | 'success' | 'error'`).
- Phương thức HTTP (`'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'`).
- Quyền người dùng (`'member' | 'editor' | 'admin'`).

### Hiện tượng mở rộng kiểu (*Type Widening*) và `as const`

Khi bạn viết `const role = 'admin'`, vì `const` không thể gán lại, TypeScript suy luận kiểu là `'admin'` (literal). Nhưng khi bạn viết `const req = { url: '/users', method: 'GET' }`, TypeScript hiểu rằng thuộc tính bên trong object **vẫn có thể bị sửa sau này**, nên nó mở rộng kiểu của `req.method` thành `string` chung chung.

Thêm **`as const`** ở cuối object hoặc mảng sẽ bảo TypeScript: "giữ nguyên giá trị cụ thể nhất (literal) và đánh dấu tất cả là chỉ đọc (`readonly`)".

### So sánh nhanh `string` vs Literal Union vs `as const`

| Cách khai báo | Kiểu TypeScript suy luận | An toàn gõ sai? | Dùng khi nào |
| --- | --- | --- | --- |
| `method: string` | `string` | Không | Dữ liệu tự do (tên, mô tả, ghi chú) |
| `method: 'GET' \| 'POST'` | `'GET' \| 'POST'` | Có | Tham số có tập lựa chọn cố định |
| `const req = { method: 'GET' }` | `{ method: string }` | Không | Object có thể sửa thuộc tính sau |
| `const req = { method: 'GET' } as const` | `{ readonly method: 'GET' }` | Có | Config cố định, danh sách hằng số |

## 3. Cú pháp

### 3.1. Khai báo Union type và Literal Union

**Lớp 1. Cú pháp tổng quát**

```ts
type <UnionName> = <LiteralOrType1> | <LiteralOrType2> | <LiteralOrType3>

function <fnName>(<paramName>: <UnionName>): <ReturnType> {
  // Kiểm tra kiểu trước khi thao tác riêng của từng nhánh
}
```

> **Ký hiệu lạ lần đầu gặp:** dấu `|` đứng giữa các kiểu là toán tử **hợp** (*union*). Bạn có thể đặt một dấu `|` ở đầu dòng khi viết nhiều dòng cho dễ đọc.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<UnionName>` | Tên bí danh đại diện cho tập hợp kiểu/giá trị | Nên đặt khi dùng lại | tên `type` |
| `\|` | Dấu phân cách có nghĩa là "hoặc" | Có | toán tử kiểu |
| `<LiteralOrType>` | Có thể là kiểu (`string`, `number`) hoặc giá trị cố định (`'loading'`) | Có (ít nhất 2) | kiểu TS / literal |

**Đọc từ trái sang phải**

```
type HttpMethod = 'GET' | 'POST' | 'DELETE'
│    │            │       │        └─ hoặc chuỗi chính xác 'DELETE'
│    │            │       └─ hoặc chuỗi chính xác 'POST'
│    │            └─ chuỗi chính xác 'GET'
│    └─ tên kiểu hợp dùng lại cho nhiều hàm gọi API
└─ từ khoá khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (union cơ bản và kiểm tra trước khi dùng)

```ts
type EntityId = number | string

function formatId(id: EntityId): string {
  if (typeof id === 'string') {
    return id.toUpperCase()
  }
  return `ID-${id}`
}

console.log(formatId(42))      // ID-42
console.log(formatId('u_09'))  // U_09
```

**Lớp 3b. Ví dụ thực tế** (mô tả trạng thái bài viết `PostStatus` và request API)

```ts
type PostStatus = 'draft' | 'published' | 'archived'
type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE'

interface ApiRequest {
  url: string
  method: HttpMethod
}

function getStatusLabel(status: PostStatus): string {
  if (status === 'draft') return 'Bản nháp'
  if (status === 'published') return 'Đã đăng'
  return 'Đã lưu trữ'
}

const req: ApiRequest = { url: '/posts', method: 'POST' }
console.log(req.method, getStatusLabel('published'))
```

### 3.2. Dùng `as const` để suy ra Literal Union từ mảng hằng số

Trong dự án thật, bạn thường vừa cần một **mảng** để render `<select>` hoặc vòng lặp `for`, vừa cần một **union type** để kiểm tra kiểu. Thay vì gõ lặp lại 2 lần, bạn dùng `as const`.

**Lớp 1. Cú pháp tổng quát**

```ts
const <ARRAY_NAME> = ['<value1>', '<value2>', '<value3>'] as const
type <DerivedTypeName> = (typeof <ARRAY_NAME>)[number]
```

> **Ký hiệu lạ lần đầu gặp:** `typeof <ARRAY_NAME>` (ở vị trí kiểu) lấy kiểu chính xác của biến runtime đó; `[number]` lấy hợp tất cả kiểu phần tử tại các vị trí số `0, 1, 2...` trong tuple.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `as const` | Khoá kiểu thành literal và chỉ đọc (`readonly`) | Có | const assertion |
| `typeof <ARRAY_NAME>` | Lấy kiểu của hằng số mảng đã khai báo | Có | toán tử `typeof` |
| `[number]` | Trích toàn bộ kiểu phần tử thành một union type | Có | indexed access type |

**Đọc từ trái sang phải**

```
type UserRole = (typeof USER_ROLES)[number]
│    │           │      │           └─ lấy union mọi phần tử trong tuple
│    │           │      └─ hằng số mảng đã có `as const`
│    │           └─ lấy kiểu TS từ giá trị JS
│    └─ kết quả: 'member' | 'editor' | 'admin'
└─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (mảng và union luôn đồng bộ)

```ts
const USER_ROLES = ['member', 'editor', 'admin'] as const
type UserRole = (typeof USER_ROLES)[number]

function isAllowedRole(role: string): role is UserRole {
  return USER_ROLES.some((item) => item === role)
}

console.log(isAllowedRole('admin')) // true
```

**Lớp 3b. Ví dụ thực tế** (dùng `as const` cho cấu hình request)

```ts
const DEFAULT_REQUEST = {
  baseUrl: 'https://jsonplaceholder.typicode.com',
  method: 'GET',
} as const

function send(url: string, method: 'GET' | 'POST'): void {
  console.log(`${method} ${url}`)
}

// Nhờ `as const`, DEFAULT_REQUEST.method có kiểu 'GET' thay vì string
send(`${DEFAULT_REQUEST.baseUrl}/users`, DEFAULT_REQUEST.method)
```

## 4. Lỗi thường gặp

### Lỗi 1. Gọi phương thức chỉ có ở một nhánh của Union mà chưa kiểm tra

```ts
function printLength(value: string | number): void {
  // ❌ Sai: Property 'toUpperCase' does not exist on type 'string | number'
  // console.log(value.toUpperCase())

  // ✅ Đúng: kiểm tra kiểu trước khi gọi phương thức riêng của string
  if (typeof value === 'string') {
    console.log(value.toUpperCase())
  } else {
    console.log(value.toFixed(2))
  }
}
```

**Vì sao:** Với kiểu `string | number`, TypeScript chỉ cho phép bạn dùng những thao tác **tồn tại ở cả hai kiểu** (như `.toString()`). Muốn dùng `.toUpperCase()`, bạn phải chứng minh trước rằng `value` là `string`.

### Lỗi 2. Quên `as const` khiến thuộc tính bị mở rộng thành `string`

```ts
function request(url: string, method: 'GET' | 'POST'): void {
  console.log(method, url)
}

const config = { url: '/todos', method: 'GET' }
// ❌ Sai: Argument of type 'string' is not assignable to parameter of type '"GET" | "POST"'
// request(config.url, config.method)

// ✅ Đúng: thêm 'as const' vào object hoặc ghi rõ kiểu config
const safeConfig = { url: '/todos', method: 'GET' } as const
request(safeConfig.url, safeConfig.method)
```

**Vì sao:** Không có `as const`, TypeScript suy luận `config.method` là `string` vì bạn hoàn toàn có thể gán lại `config.method = 'ANYTHING'` ở dòng kế tiếp.

### Lỗi 3. Cố dùng `interface` thay cho `type` khi tạo Union

```ts
// ❌ Sai: interface không hỗ trợ cú pháp union '|'
// interface ThemeMode = 'light' | 'dark'

// ✅ Đúng: dùng type alias cho literal union
type ThemeMode = 'light' | 'dark'
```

**Vì sao:** `interface` chỉ dùng để mô tả cấu trúc object. Các tập lựa chọn chuỗi hoặc số luôn phải khai báo bằng `type`.

### Lỗi 4. Gõ lặp lại danh sách hằng số ở cả mảng lẫn `type`

```ts
// ❌ Khó bảo trì: khi thêm 'paused', dễ quên cập nhật một trong hai nơi
const STATES = ['idle', 'running']
type AppState = 'idle' | 'running'

// ✅ Đúng: chỉ khai báo một nguồn sự thật bằng 'as const'
const SAFE_STATES = ['idle', 'running', 'paused'] as const
type SafeAppState = (typeof SAFE_STATES)[number]
```

**Vì sao:** Khi danh sách trạng thái lớn dần, việc sửa tay 2 nơi rất dễ lệch nhau giữa logic runtime và kiểu TypeScript.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Union type (`|`)** cho phép một biến hoặc tham số mang một trong nhiều kiểu cụ thể.
- **Literal type** thu hẹp kiểu thành giá trị chính xác (ví dụ `'GET' | 'POST'`), giúp bắt lỗi gõ sai ngay trong editor.
- Chỉ được thao tác các phương thức chung của cả union; muốn gọi phương thức riêng phải kiểm tra kiểu trước.
- Object và mảng thường bị **type widening** thành `string`/`number`; dùng **`as const`** để khoá chặt kiểu literal và chỉ đọc.
- Mẫu `(typeof ARRAY_CONST)[number]` giúp tạo union type tự động từ mảng hằng số, giữ một nguồn sự thật duy nhất.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): đối chiếu mục *Union Types*, *Literal Types* và *Literal Inference* (`as const`).
- [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html): xem trước cách thu hẹp union type bằng câu lệnh điều kiện (học sâu ở Bài 09).

Bài tiếp theo: **06. Arrays, Tuples và Enums (mảng có kiểu, tuple cố định, khi nào dùng enum vs as const)**.
