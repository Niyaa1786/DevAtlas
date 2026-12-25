---
title: "Định kiểu cho hàm: tham số, giá trị trả về, optional và callback"
navTitle: "Typing functions"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 4
goals:
  - "Biết chú thích kiểu tham số, kiểu trả về (kể cả Promise<T> cho async) và khi nào nên ghi rõ kiểu trả về."
  - "Sử dụng đúng tham số tuỳ chọn (?) và tham số có giá trị mặc định."
  - "Định kiểu chính xác cho callback bằng cú pháp Function Type Expression."
docs:
  - label: "TypeScript Handbook: More on Functions"
    url: "https://www.typescriptlang.org/docs/handbook/2/functions.html"
  - label: "TypeScript Handbook: Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
quiz:
  - question: "Khi bạn viết tham số tuỳ chọn function greet(name?: string), kiểu thực tế của name bên trong thân hàm là gì (khi bật strict)?"
    options: ["string", "string | undefined", "string | null", "unknown"]
    answer: 1
    explanation: "Nếu người gọi không truyền đối số, JavaScript gán giá trị undefined cho tham số đó. Vì vậy TypeScript tự hiểu name bên trong hàm có kiểu string | undefined."
  - question: "Một hàm async function loadUser() trả về một đối tượng User. Kiểu trả về đúng phải khai báo là gì?"
    options: ["User", "Promise<User>", "async User", "void"]
    answer: 1
    explanation: "Mọi hàm async luôn bọc kết quả trả về trong một Promise. Vì vậy kiểu trả về luôn có dạng Promise<KiểuDữLiệu>."
  - question: "Khi định nghĩa kiểu cho callback (item: number, index: number) => void, vì sao không nên viết index?: number nếu hàm cha luôn truyền cả item lẫn index?"
    options: ["Vì JavaScript không cho phép callback có tham số thứ hai", "Vì viết index?: number báo hiệu hàm cha có thể gọi callback mà KHÔNG truyền index, ép callback phải tự kiểm tra undefined", "Vì callback không được phép nhận nhiều hơn 1 tham số", "Vì TypeScript cấm dùng dấu ? trong type alias"]
    answer: 1
    explanation: "Trong JavaScript, callback có thể nhận ít tham số hơn (bỏ qua index). Nếu bạn giữ index: number là bắt buộc trong kiểu callback, người dùng vẫn truyền được (item) => ... bình thường mà không bị ép xử lý index là undefined."
---

## 1. Mục tiêu bài học

- **Biết** cách khai báo kiểu cho tham số hàm, giá trị trả về đồng bộ và bất đồng bộ (`Promise<T>`).
- **Sử dụng** đúng tham số tuỳ chọn (`?`) và tham số có giá trị mặc định (`=`).
- **Định kiểu** an toàn cho hàm callback bằng Function Type Expression và `type` alias.

## 2. Giải thích

### Vì sao phải định kiểu cho hàm trước tiên?

Hãy tưởng tượng một hàm giống như **một quầy pha chế tự động**: phía trên có khe nhận nguyên liệu (tham số đầu vào), phía dưới có khay trả thành phẩm (giá trị trả về). Nếu khe nhận nguyên liệu không ghi nhãn, người dùng có thể nhét nhầm chai nước mắm vào khe sữa tươi và máy chỉ hỏng khi đang chạy.

Trong TypeScript, biến đơn giản thường tự suy luận kiểu được, nhưng **tham số hàm thì hầu như luôn phải tự ghi kiểu**. Lý do rất thực tế: khi bạn viết một hàm, TypeScript không thể đoán trước mọi nơi trên toàn dự án sẽ truyền gì vào hàm đó, nên nó yêu cầu bạn chốt rõ "hợp đồng đầu vào" ngay tại khai báo hàm.

### Tham số bắt buộc, tuỳ chọn (`?`) và giá trị mặc định

Khi thiết kế hàm, không phải lúc nào người gọi cũng cần truyền đủ mọi đối số:
- **Tham số tuỳ chọn (`param?: Type`)**: có thể bỏ qua khi gọi hàm. Bên trong thân hàm, biến đó mang kiểu `Type | undefined`, nên bạn cần kiểm tra trước khi dùng.
- **Tham số mặc định (`param = defaultValue`)**: nếu người gọi không truyền (hoặc truyền `undefined`), JS tự gán giá trị mặc định. Nhờ vậy bên trong hàm, `param` có kiểu `Type` chắc chắn chứ không bị dính `undefined`, và TypeScript cũng tự suy luận kiểu từ `defaultValue`.

Về **kiểu trả về**: TypeScript có thể tự suy luận từ câu lệnh `return`, nhưng với các hàm được `export` ra ngoài dùng chung hoặc hàm nhiều nhánh `if/else`, bạn nên ghi rõ `: ReturnType` để nếu vô tình `return` nhầm kiểu ở một nhánh nào đó, trình biên dịch báo lỗi ngay tại chỗ.

### Định kiểu cho hàm callback (Function Type Expression)

Trong JavaScript và TypeScript, ta thường truyền một hàm khác vào làm đối số (gọi là **callback**), ví dụ trong `.map()`, `.filter()`, hay xử lý sự kiện. Để mô tả kiểu của một hàm như vậy, TypeScript dùng cú pháp mũi tên gọi là **Function Type Expression**: `(thamSố: Kiểu) => KiểuTrảVề`.

Đừng nhầm mũi tên `=>` này với arrow function thật: ở đây nó chỉ đóng vai trò **bản mô tả kiểu**, không chứa thân hàm `{ ... }` thực thi.

### Tóm tắt nhanh các dạng định kiểu hàm

| Dạng hàm | Cú pháp kiểu | Ghi chú dùng hằng ngày |
| --- | --- | --- |
| Hàm thường | `(a: number, b: number): number` | Ghi kiểu từng tham số và sau dấu `:` cuối |
| Tham số tuỳ chọn | `(name: string, note?: string)` | Tham số `?` phải đứng **sau** tham số bắt buộc |
| Tham số mặc định | `(limit = 10)` | Không cần ghi `: number` và không dùng kèm `?` |
| Hàm `async` | `async (id: number): Promise<User>` | Luôn bọc kiểu trả về trong `Promise<...>` |
| Kiểu callback | `(item: User) => boolean` | Dùng `=>` thay vì `:` cho kiểu trả về |

## 3. Cú pháp

### 3.1. Tham số, kiểu trả về, tham số tuỳ chọn và mặc định

**Lớp 1. Cú pháp tổng quát**

```ts
function <fnName>(
  <requiredParam>: <ParamType>,
  <optionalParam>?: <OptionalType>,
  <defaultParam>: <DefaultType> = <defaultValue>
): <ReturnType> {
  // Thân hàm xử lý và return giá trị đúng <ReturnType>
}
```

> **Ký hiệu lạ lần đầu gặp:** dấu `?` đứng ngay sau tên tham số (`note?: string`) đánh dấu tham số đó là **tuỳ chọn** (*optional*), tương đương với việc người gọi có thể bỏ trống nó.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<requiredParam>: <ParamType>` | Tham số bắt buộc phải truyền khi gọi hàm | Tuỳ hàm | chú thích kiểu |
| `<optionalParam>?: <OptionalType>` | Tham số có thể bỏ qua; bên trong mang thêm `\| undefined` | Không | tham số tuỳ chọn |
| `<defaultParam> = <defaultValue>` | Tham số tự nhận giá trị mặc định nếu không truyền | Không | tham số mặc định |
| `: <ReturnType>` | Cam kết kiểu dữ liệu hàm sẽ trả về | Nên có cho hàm dùng chung | kiểu trả về |

**Đọc từ trái sang phải**

```
function fetchUserPosts(userId: number, limit = 10): Promise<Post[]>
│        │              │               │            └─ hàm async nên trả về Promise chứa mảng Post
│        │              │               └─ tham số mặc định là 10 (TS tự hiểu là number)
│        │              └─ tham số bắt buộc kiểu number
│        └─ tên hàm mô tả hành động
└─ khai báo hàm
```

**Lớp 3a. Ví dụ tối thiểu** (tham số tuỳ chọn và mặc định)

```ts
function formatGreeting(name: string, title?: string, suffix = '!'): string {
  const prefix = title ? `${title} ` : ''
  return `Xin chào ${prefix}${name}${suffix}`
}

console.log(formatGreeting('An'))               // Xin chào An!
console.log(formatGreeting('An', 'Anh', '.'))   // Xin chào Anh An.
```

**Lớp 3b. Ví dụ thực tế** (domain User/Post với hàm đồng bộ và `async`)

```ts
interface User {
  id: number
  name: string
  email: string
}

function buildUserBadge(user: User, includeEmail = false): string {
  if (includeEmail) {
    return `${user.name} <${user.email}>`
  }
  return user.name
}

async function fetchUserName(userId: number): Promise<string> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`)
  }
  const user = (await res.json()) as User
  return buildUserBadge(user, true)
}
```

### 3.2. Định kiểu cho callback bằng Function Type Expression

Khi một hàm nhận callback làm tham số, bạn có thể viết kiểu callback trực tiếp hoặc tách thành `type` alias để tái sử dụng gọn gàng.

**Lớp 1. Cú pháp tổng quát**

```ts
type <CallbackTypeName> = (<argName>: <ArgType>) => <ReturnType>

function <fnName>(<callbackName>: <CallbackTypeName>): void {
  // Gọi <callbackName>(...) bên trong
}
```

> **Ký hiệu lạ lần đầu gặp:** trong `(<argName>: <ArgType>) => <ReturnType>`, tên `<argName>` là bắt buộc phải viết (dù chỉ là tên minh hoạ kiểu), giúp người đọc hiểu ý nghĩa đối số truyền vào callback.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<CallbackTypeName>` | Tên bí danh cho chữ ký của callback | Nên đặt nếu dùng lại | tên `type` |
| `(<argName>: <ArgType>)` | Danh sách tham số mà callback sẽ nhận | Có (rỗng thì viết `()`) | danh sách tham số |
| `=> <ReturnType>` | Kiểu dữ liệu mà callback cần trả về (`void` nếu không cần) | Có | kiểu trả về |

**Đọc từ trái sang phải**

```
function filterUsers(users: User[], check: (user: User) => boolean): User[]
│        │           │              │      │               │         └─ kết quả cuối cùng
│        │           │              │      │               └─ callback phải trả về true/false
│        │           │              │      └─ callback nhận từng phần tử User
│        │           │              └─ tên tham số chứa hàm callback
│        │           └─ mảng User đầu vào
│        └─ tên hàm lọc danh sách
└─ khai báo hàm
```

**Lớp 3a. Ví dụ tối thiểu** (truyền callback thông báo hoàn tất)

```ts
function runTask(taskName: string, onDone: (summary: string) => void): void {
  const result = `Task "${taskName}" finished`
  onDone(result)
}

runTask('Sync users', (msg) => {
  console.log(msg)
})
```

**Lớp 3b. Ví dụ thực tế** (tách `type UserPredicate` để lọc danh sách user)

```ts
interface Account {
  id: number
  name: string
  isActive: boolean
}

type AccountPredicate = (account: Account) => boolean

function filterAccounts(items: Account[], predicate: AccountPredicate): Account[] {
  return items.filter(predicate)
}

const accounts: Account[] = [
  { id: 1, name: 'An', isActive: true },
  { id: 2, name: 'Binh', isActive: false },
]

const activeOnly = filterAccounts(accounts, (acc) => acc.isActive)
console.log(activeOnly)
```

## 4. Lỗi thường gặp

### Lỗi 1. Đặt tham số tuỳ chọn (`?`) đứng trước tham số bắt buộc

```ts
// ❌ Sai: A required parameter cannot follow an optional parameter
// function createPost(summary?: string, title: string): void {}

// ✅ Đúng: tham số bắt buộc đứng trước, tham số tuỳ chọn đứng sau
function createPost(title: string, summary?: string): void {
  console.log(title, summary ?? 'No summary')
}
```

**Vì sao:** Khi gọi hàm theo thứ tự vị trí `createPost('My title')`, JavaScript gán đối số đầu tiên cho tham số thứ nhất. Nếu tham số tuỳ chọn đứng trước, trình biên dịch không thể phân biệt đối số duy nhất đó thuộc về tham số nào.

### Lỗi 2. Dùng dấu `?` một cách thừa thãi trong tham số của callback

```ts
// ❌ Bẫy phổ biến: viết index?: number khiến callback bị ép kiểm tra undefined vô ích
function mapItems(items: string[], fn: (item: string, index?: number) => string): string[] {
  return items.map((item, i) => fn(item, i))
}

// ✅ Đúng (quy tắc vàng trong TypeScript Handbook):
// Giữ index: number bắt buộc vì mapItems luôn truyền đủ i;
// người gọi vẫn được phép truyền callback chỉ nhận 1 tham số (item) => ...
function mapItemsSafe(items: string[], fn: (item: string, index: number) => string): string[] {
  return items.map((item, i) => fn(item, i))
}

mapItemsSafe(['a', 'b'], (item) => item.toUpperCase())
```

**Vì sao:** Trong kiểu của callback, dấu `?` mang nghĩa "hàm cha có thể sẽ **không** truyền đối số này". Nếu hàm cha luôn truyền đủ, hãy bỏ `?` đi để callback không bị phiền bởi kiểu `number | undefined`, trong khi JavaScript vẫn tự nhiên cho phép callback nhận ít tham số hơn.

### Lỗi 3. Hàm `async` nhưng khai báo kiểu trả về không có `Promise<...>`

```ts
interface Todo {
  id: number
  title: string
}

// ❌ Sai: The return type of an async function must be the global Promise<T> type
// async function getTodo(id: number): Todo {
//   return { id, title: 'Learn TS' }
// }

// ✅ Đúng: bọc kiểu kết quả trong Promise<Todo>
async function getTodo(id: number): Promise<Todo> {
  return { id, title: `Todo #${id}` }
}
```

**Vì sao:** Từ khoá `async` luôn khiến hàm trả về một `Promise` ở runtime, kể cả khi bạn `return` giá trị trực tiếp bên trong.

### Lỗi 4. Nhầm giữa dấu `:` và `=>` khi viết kiểu callback

```ts
// ❌ Sai: trong type alias hoặc kiểu tham số callback phải dùng '=>', không dùng ':'
// type ClickHandler = (eventName: string): void

// ✅ Đúng: dùng '=>' cho Function Type Expression
type ClickHandler = (eventName: string) => void

// Còn khi khai báo hàm trực tiếp mới dùng ':' trước kiểu trả về
const handleClick: ClickHandler = (eventName): void => {
  console.log('Clicked:', eventName)
}
```

**Vì sao:** Dấu `:` dùng ngay trên phần đầu khai báo hàm thật (`function f(): void`), còn dấu `=>` dùng bên trong biểu thức mô tả kiểu hàm (`() => void`).

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Tham số hàm hầu như luôn cần **ghi rõ kiểu** (`param: Type`); kiểu trả về nên ghi rõ ở hàm dùng chung và bắt buộc dạng **`Promise<T>`** với hàm `async`.
- Tham số tuỳ chọn dùng **`?`** (mang kiểu `Type | undefined` bên trong) và phải đứng **sau** tham số bắt buộc.
- Tham số mặc định (`param = value`) giúp TS tự suy luận kiểu và loại bỏ `undefined` khỏi thân hàm.
- Kiểu callback dùng cú pháp Function Type Expression **`(arg: Type) => ReturnType`** (nhớ viết `=>`, không viết `:`).
- Quy tắc vàng cho callback: **không đánh dấu `?` cho tham số callback** nếu hàm cha luôn truyền đối số đó.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html): đối chiếu mục *Function Type Expressions*, *Optional Parameters* và quy tắc vàng *Optional Parameters in Callbacks*.
- [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): đối chiếu mục *Functions* (chú thích kiểu tham số, kiểu trả về và `Promise` cho hàm `async`).

*(Các kỹ thuật ít dùng hơn như Function Overloads hay Call Signatures sẽ tra cứu ở trang More on Functions khi cần xây dựng thư viện dùng lại nhiều lần.)*

Bài tiếp theo: **05. Union type và Literal type (`|`, trạng thái hữu hạn, kết hợp interface/type)**.
