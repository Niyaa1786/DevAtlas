---
title: "Generics cơ bản: viết hàm và interface tái sử dụng cho nhiều kiểu"
navTitle: "Generics"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 7
goals:
  - "Hiểu Generic (<T>) là gì và vì sao nó giúp tái sử dụng code mà không đánh mất an toàn kiểu."
  - "Viết được hàm generic cơ bản với tham số kiểu và để TypeScript tự suy luận kiểu."
  - "Xây dựng được generic interface (như ApiResponse<T>) để bọc dữ liệu dùng chung trong dự án."
docs:
  - label: "TypeScript Handbook: Generics"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
  - label: "TypeScript Handbook: Object Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
quiz:
  - question: "Mục đích chính của tham số kiểu <T> trong hàm function firstItem<T>(items: T[]): T | undefined là gì?"
    options: ["Ép mảng phải luôn chứa kiểu string", "Giữ mối liên kết kiểu giữa đầu vào (T[]) và đầu ra (T | undefined) cho mọi kiểu dữ liệu", "Biến mảng thành object", "Kiểm tra dữ liệu thật lúc chạy trên trình duyệt"]
    answer: 1
    explanation: "Nếu bạn truyền User[] vào, T trở thành User nên giá trị trả về tự động có kiểu User | undefined. Nếu truyền number[], đầu ra là number | undefined."
  - question: "Khi gọi hàm wrapValue('hello') (với function wrapValue<T>(value: T): { data: T }), bạn có bắt buộc phải viết wrapValue<string>('hello') không?"
    options: ["Bắt buộc phải ghi <string> mọi lúc", "Không bắt buộc, TypeScript tự suy luận T là string từ đối số truyền vào", "Không được phép ghi <string>", "Chỉ dùng được khi T là number"]
    answer: 1
    explanation: "TypeScript có cơ chế suy luận đối số kiểu (type argument inference). Bạn chỉ cần ghi rõ <T> khi TS không tự suy luận được (như khi mảng rỗng hoặc gọi axios.get<User>)."
  - question: "Biểu thức ApiResponse<Post[]> có nghĩa là gì?"
    options: ["Một mảng chứa nhiều ApiResponse", "Một object ApiResponse với thuộc tính data có kiểu là mảng Post[]", "Một hàm trả về Post", "Một lỗi cú pháp vì không lồng được [] vào <>"]
    answer: 1
    explanation: "Generic interface nhận <Post[]> làm kiểu thế vào T, giúp tái sử dụng khung response (data, status, message) cho cả User, Post lẫn Todo."
---

## 1. Mục tiêu bài học

- **Hiểu** bản chất của Generic (`<T>`) như một "tham số dành cho kiểu dữ liệu".
- **Viết** được hàm generic và biết khi nào để TypeScript tự suy luận kiểu, khi nào cần truyền tường minh.
- **Tạo** được generic interface/type (như `ApiResponse<T>`) để bọc dữ liệu API hoặc state dùng chung.

## 2. Giải thích

### Generics (`<T>`) là gì?

Hãy tưởng tượng một **hộp nhựa trong suốt** dùng để đóng gói hàng hoá. Hình dạng hộp luôn giống nhau (có nắp, có nhãn ngày gửi, có mã vận đơn), nhưng **món đồ bên trong** thì linh hoạt: lúc thì đựng sách, lúc thì đựng quần áo, lúc thì đựng cốc thuỷ tinh. Khi nhìn xuyên qua hộp, bạn biết chính xác bên trong đang là gì.

Trong TypeScript, **Generic** chính là chiếc hộp trong suốt đó. Thay vì phải viết riêng `getFirstUser(users: User[])`, `getFirstPost(posts: Post[])`, `getFirstNumber(nums: number[])` — ba hàm có logic giống hệt nhau — bạn chỉ viết **một hàm duy nhất** `getFirst<T>(items: T[])`.

### Vì sao không dùng `unknown` cho nhanh?

Nếu bạn dùng `unknown`, hàm vẫn nhận được mọi kiểu mảng, nhưng khi trả kết quả ra ngoài, kiểu lại bị mất đi thành `unknown` và bạn phải kiểm tra lại kiểu ở khắp mọi nơi gọi hàm. Ngược lại, **Generic `<T>` ghi nhớ chính xác kiểu bạn đưa vào** và trả ra đúng kiểu đó (đầu vào `User[]` → đầu ra `User | undefined`).

### Tên tham số kiểu `<T>` nghĩa là gì?

Chữ `T` là viết tắt của *Type*, chỉ là quy ước đặt tên giống biến `i` trong vòng lặp `for`. Trong dự án thực tế bạn có thể gặp:
- `<T>`: kiểu chung duy nhất (ví dụ `box: Box<T>`).
- `<TData>` hoặc `<TItem>`: tên rõ nghĩa hơn khi kiểu phức tạp.
- `<T, U>` hoặc `<K, V>`: khi có hai tham số kiểu (ví dụ key và value).

### So sánh nhanh không dùng Generic vs dùng Generic

| Cách viết | Tái sử dụng logic? | Giữ được kiểu đầu ra? | Trải nghiệm gọi hàm |
| --- | --- | --- | --- |
| Viết riêng từng hàm (`firstUser`, `firstPost`) | Kém (lặp code) | Có | Gọn |
| Dùng `unknown` | Tốt | **Mất kiểu** | Phải tự narrow lại mọi lần |
| Dùng Generic `<T>` | **Tốt nhất** | **Giữ nguyên kiểu** | Tự suy luận, editor gợi ý chuẩn |

## 3. Cú pháp

### 3.1. Hàm Generic (Generic Function)

**Lớp 1. Cú pháp tổng quát**

```ts
function <fnName><<TypeParam>>(<paramName>: <TypeParam>[]): <TypeParam> | undefined {
  return <paramName>[0]
}
```

> **Ký hiệu lạ lần đầu gặp:** `<TypeParam>` đặt ngay sau tên hàm (ví dụ `firstItem<T>`) là **khai báo tham số kiểu**. Ở trong ngoặc tròn và sau dấu `:`, bạn dùng lại chính tên `<TypeParam>` đó như một kiểu bình thường.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<TypeParam>` | Tên biến đại diện cho kiểu dữ liệu (thường là `T`) | Có | type parameter |
| `<paramName>: <TypeParam>[]` | Đầu vào dùng chung biến kiểu `T` | Có | tham số hàm |
| `: <TypeParam> \| undefined` | Đầu ra liên kết trực tiếp với kiểu `T` của đầu vào | Nên ghi rõ | kiểu trả về |

**Đọc từ trái sang phải**

```
function firstItem<T>(items: T[]): T | undefined
│        │         │  │      │     └─ trả về đúng kiểu phần tử T (hoặc undefined nếu mảng rỗng)
│        │         │  │      └─ đầu vào là mảng chứa các phần tử kiểu T
│        │         │  └─ tên tham số mảng
│        │         └─ khai báo tham số kiểu tạm tên là T
│        └─ tên hàm lấy phần tử đầu tiên
└─ khai báo hàm
```

**Lớp 3a. Ví dụ tối thiểu** (TS tự suy luận kiểu `T`)

```ts
function firstItem<T>(items: T[]): T | undefined {
  return items[0]
}

const firstNumber = firstItem([10, 20, 30])     // T = number -> number | undefined
const firstName = firstItem(['An', 'Binh'])     // T = string -> string | undefined
console.log(firstNumber, firstName)
```

**Lớp 3b. Ví dụ thực tế** (ghép với arrow function và cặp dữ liệu `T`, `U`)

```ts
function makePair<TKey, TValue>(key: TKey, value: TValue): [TKey, TValue] {
  return [key, value]
}

const statusEntry = makePair('httpStatus', 200) // [string, number]

// Trong arrow function (an toàn cả trong file .tsx nếu có dấu phẩy hoặc extends)
const wrapInArray = <T>(item: T): T[] => [item]

console.log(statusEntry, wrapInArray({ id: 1, title: 'Read TS docs' }))
```

### 3.2. Generic Interface và Generic Type

Khi gọi API, server thường bọc dữ liệu trong cùng một cấu trúc (ví dụ `{ data, message, ok }`). Dùng Generic Interface giúp bạn viết vỏ bọc này **một lần duy nhất**.

**Lớp 1. Cú pháp tổng quát**

```ts
interface <InterfaceName><<DataType>> {
  data: <DataType>
  message: string
}

const <varName>: <InterfaceName><<ConcreteType>> = {
  data: <valueOfConcreteType>,
  message: '<text>',
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<InterfaceName><<DataType>>` | Tên interface kèm tham số kiểu (có thể gán mặc định `<T = string>`) | Có | generic interface |
| `data: <DataType>` | Thuộc tính thay đổi kiểu tuỳ theo nơi sử dụng | Có | thuộc tính |
| `<InterfaceName><<ConcreteType>>` | Truyền kiểu thật (như `User`, `Post[]`) khi sử dụng | Có | kiểu cụ thể |

**Đọc từ trái sang phải**

```
interface ApiResponse<T = unknown>
│         │           │ └─ kiểu mặc định nếu người dùng không truyền <>
│         │           └─ tham số kiểu đại diện cho payload trong response
│         └─ tên interface khung dùng chung
└─ khai báo interface
```

**Lớp 3a. Ví dụ tối thiểu** (`Box<T>`)

```ts
interface Box<T> {
  value: T
}

const numberBox: Box<number> = { value: 42 }
const textBox: Box<string> = { value: 'hello' }
console.log(numberBox.value, textBox.value)
```

**Lớp 3b. Ví dụ thực tế** (`ApiResponse<T>` cho `User` và `Post[]`)

```ts
interface User { id: number; name: string }
interface Post { id: number; title: string }

interface ApiResponse<T> {
  ok: boolean
  data: T
  message: string
}

const userRes: ApiResponse<User> = {
  ok: true,
  data: { id: 1, name: 'An' },
  message: 'OK',
}

const postsRes: ApiResponse<Post[]> = {
  ok: true,
  data: [{ id: 10, title: 'Learn Generics' }],
  message: 'OK',
}
console.log(userRes.data.name, postsRes.data.length)
```

## 4. Lỗi thường gặp

### Lỗi 1. Truy cập thuộc tính `.length` trên `<T>` khi chưa ràng buộc

```ts
function logLength<T>(item: T): void {
  // ❌ Sai: Property 'length' does not exist on type 'T'
  // console.log(item.length)

  // ✅ Đúng (cách cơ bản): nhận T[] nếu chắc chắn là mảng
  void item
}

function logArrayLength<T>(items: T[]): void {
  console.log(items.length)
}
```

**Vì sao:** `T` có thể là bất kỳ kiểu nào (ví dụ `number` hoặc `boolean`, không có `.length`). Muốn giới hạn `T` phải có thuộc tính nhất định, bạn dùng ràng buộc `extends` (sẽ học kỹ ở Bài 13 — `13-adv-generics-constraints` trong Part B).

### Lỗi 2. Truyền kiểu `<string>` không khớp với đối số thực tế

```ts
function identity<T>(value: T): T {
  return value
}

// ❌ Sai: Argument of type 'number' is not assignable to parameter of type 'string'
// const wrong = identity<string>(123)

// ✅ Đúng: để TypeScript tự suy luận hoặc truyền đúng kiểu
const inferred = identity(123) // kiểu: number
const explicit = identity<string>('hello') // kiểu: string
console.log(inferred, explicit)
```

**Vì sao:** Khi bạn tự tay ghi `<string>`, bạn ép `T` phải là `string` nên truyền `123` sẽ bị chặn ngay.

### Lỗi 3. Dùng hai tham số kiểu `<T, U>` khi thực chất chúng phải cùng một kiểu

```ts
// ❌ Quá lỏng: cho phép truyền mảng số nhưng fallback là chuỗi ngoài ý muốn
function pickFirstBad<T, U>(items: T[], fallback: U): T | U {
  return items[0] ?? fallback
}

// ✅ Đúng khi cả hai phải cùng kiểu T
function pickFirst<T>(items: T[], fallback: T): T {
  return items[0] ?? fallback
}

console.log(pickFirst([1, 2], 0))
```

**Vì sao:** Tham số kiểu chỉ có ý nghĩa khi nó **xuất hiện ở ít nhất 2 chỗ** để tạo mối ràng buộc. Nếu dùng `<T, U>` tuỳ tiện, bạn mất đi khả năng bắt lỗi lệch kiểu.

### Lỗi 4. Nghĩ Generic kiểm tra được dữ liệu JSON lúc chạy

```ts
interface ApiResponse<T> {
  data: T
}

// ❌ Hiểu nhầm: fetchData<User>() KHÔNG đảm bảo server trả về đúng User
async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url)
  return (await res.json()) as ApiResponse<T>
}
// ✅ Thực tế: Generic biến mất sau khi biên dịch. Muốn kiểm tra runtime, dùng Zod.
```

**Vì sao:** Giống mọi kiểu khác trong TypeScript, `<T>` chỉ phục vụ kiểm tra tĩnh và gợi ý code trong editor.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Generic (`<T>`)** giúp viết hàm và interface dùng chung cho nhiều kiểu dữ liệu mà vẫn giữ nguyên an toàn kiểu.
- TypeScript tự **suy luận** đối số kiểu khi gọi hàm generic; bạn chỉ cần ghi rõ `<User>` khi TS không đoán được.
- **Generic Interface** (như `ApiResponse<T>`) là mẫu cực kỳ phổ biến để bọc dữ liệu trả về từ API.
- Bên trong hàm generic, không được giả định `T` có thuộc tính riêng (như `.length`) trừ khi có khai báo rõ (xem thêm: Bài 13 Part B — *Generic Constraints*).
- Luôn nhớ generic biến mất khi biên dịch, không tự xác thực dữ liệu runtime.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html): đối chiếu mục *Hello World of Generics*, *Working with Generic Type Variables* và *Generic Parameter Defaults*.
- [TypeScript Handbook: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html): đối chiếu mục *Generic Object Types* (`Box<Type>` và tái sử dụng cấu trúc dữ liệu).

*(Phần nâng cao về ràng buộc `T extends ...` và `keyof` sẽ học riêng ở Bài 13 trong Part B.)*

Bài tiếp theo: **08. Thuộc tính optional (`?`), `readonly` và kiểm tra an toàn với `?.` / `??`**.
