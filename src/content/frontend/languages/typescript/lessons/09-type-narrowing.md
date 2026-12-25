---
title: "Type Narrowing: thu hẹp kiểu với typeof, in, instanceof và Discriminated Union"
navTitle: "Type narrowing"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 9
goals:
  - "Hiểu cơ chế Type Narrowing khi TypeScript phân tích câu lệnh if/switch để thu hẹp union type."
  - "Sử dụng thành thạo typeof, toán tử in, instanceof và custom type predicate (x is Type)."
  - "Thiết kế được Discriminated Union kèm kiểm tra vét cạn (never) cho trạng thái API và hành động."
docs:
  - label: "TypeScript Handbook: Narrowing"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
  - label: "TypeScript Handbook: Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
quiz:
  - question: "Vì sao câu lệnh if (typeof value === 'object') lại chưa đủ để khẳng định value là một mảng string[] trong biến value: string | string[] | null?"
    options: ["Vì typeof mảng trả về 'array'", "Vì trong JavaScript, typeof null cũng trả về 'object' nên value vẫn có thể là null", "Vì TypeScript không hỗ trợ typeof với mảng", "Vì null là kiểu string"]
    answer: 1
    explanation: "Một đặc điểm lịch sử của JavaScript là typeof null === 'object'. Bạn cần kiểm tra thêm value !== null hoặc Array.isArray(value)."
  - question: "Trong Discriminated Union, thuộc tính phân biệt (discriminant) nên có kiểu gì?"
    options: ["string chung chung", "Kiểu literal duy nhất ở từng nhánh (như status: 'loading' | 'success' | 'error')", "boolean ngẫu nhiên", "unknown"]
    answer: 1
    explanation: "Nhờ thuộc tính chung mang literal khác nhau (ví dụ status: 'success' vs status: 'error'), switch (state.status) tự động thu hẹp chính xác toàn bộ object tương ứng."
  - question: "Kiểu trả về pet is User trong hàm function isUser(val: unknown): val is User gọi là gì?"
    options: ["Generic constraint", "Type predicate (vị từ kiểu) cho phép dùng hàm tự viết để thu hẹp kiểu trong if", "Enum guard", "Tuple assertion"]
    answer: 1
    explanation: "Type predicate nói với TypeScript rằng nếu hàm trả về true, tham số đó chắc chắn mang kiểu đã khai báo trong phần thân nhánh if."
---

## 1. Mục tiêu bài học

- **Hiểu** cách TypeScript phân tích luồng điều khiển (*control flow analysis*) để tự thu hẹp union type.
- **Sử dụng** đúng `typeof`, `in`, `instanceof`, và custom type predicate (`param is Type`).
- **Áp dụng** mô hình Discriminated Union với `switch` và kiểm tra vét cạn (`never`) cho các trạng thái phức tạp.

## 2. Giải thích

### Type Narrowing là gì?

Hãy tưởng tượng bạn nhận một kiện hàng ghi chung chung bên ngoài là "Đồ điện tử hoặc Sách". Bạn chưa thể cắm điện thử ngay vì nhỡ bên trong là sách thì không có ổ cắm. Nhưng sau khi **mở thùng kiểm tra** (hoặc xem tem nhãn), bạn biết chắc chắn đó là "Đồ điện tử" rồi mới thao tác tiếp.

Trong TypeScript, hành động viết câu lệnh kiểm tra (`if`, `switch`, `typeof`, `in`, `instanceof`) để biến một kiểu rộng (như `string | number` hoặc `unknown`) thành một kiểu cụ thể hơn (`string`) gọi là **Type Narrowing** (thu hẹp kiểu).

### 5 công cụ thu hẹp kiểu dùng hằng ngày

| Công cụ | Dùng cho loại dữ liệu nào | Ví dụ kiểm tra |
| --- | --- | --- |
| `typeof` | Kiểu nguyên thủy (`string`, `number`, `boolean`, `undefined`) | `if (typeof x === 'string')` |
| `in` | Phân biệt object qua tên thuộc tính | `if ('email' in item)` |
| `instanceof` | Phân biệt đối tượng tạo từ `class` (`Error`, `Date`) | `if (err instanceof Error)` |
| Type predicate (`is`) | Tách logic kiểm tra thành hàm dùng lại | `function isUser(x: unknown): x is User` |
| Discriminated Union | Union các object có chung một trường nhãn literal | `switch (state.status)` |

### Sức mạnh của Discriminated Union

Đây là một trong những mẫu thiết kế đáng giá nhất của TypeScript khi làm Frontend (đặc biệt khi gọi API): thay vì dùng ba cờ boolean rời rạc `isLoading`, `isError`, `data` dễ rơi vào trạng thái mâu thuẫn (vừa loading vừa error), bạn mô tả trạng thái bằng **một union có chung thuộc tính `status` literal**:
- `{ status: 'loading' }`
- `{ status: 'success'; data: User[] }`
- `{ status: 'error'; message: string }`

Khi vào nhánh `if (state.status === 'success')`, TypeScript biết chắc `state.data` tồn tại và không thể `undefined`.

### Khi nào nên chọn công cụ nào?

- Nhận lỗi từ `catch (err)` hoặc đối tượng lớp như `Date`: dùng **`instanceof`** kết hợp `typeof`.
- Phân biệt union các object không có trường nhãn chung: dùng toán tử **`in`** hoặc tách hàm **`param is Type`**.
- Tự thiết kế state trong app Frontend (loading / success / error): luôn ưu tiên **Discriminated Union**.

## 3. Cú pháp

### 3.1. Thu hẹp kiểu bằng `typeof`, `in`, `instanceof` và `is`

**Lớp 1. Cú pháp tổng quát**

```ts
function <guardName>(<paramName>: unknown): <paramName> is <TargetType> {
  return typeof <paramName> === 'object' && <paramName> !== null && '<requiredKey>' in <paramName>
}
```

> **Ký hiệu lạ lần đầu gặp:** `<paramName> is <TargetType>` là **type predicate** (vị từ kiểu). Nó bảo với TypeScript: "nếu hàm này trả về `true`, thì trong nhánh `if`, `<paramName>` có kiểu `<TargetType>`".

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<paramName>: unknown` | Tham số cần kiểm tra (hoặc union type) | Có | tham số hàm |
| `<paramName> is <TargetType>` | Khai báo vị từ kiểu cho nhánh `true` | Có (với guard tự viết) | type predicate |
| `'<requiredKey>' in <paramName>` | Kiểm tra object có tồn tại thuộc tính hay không | Tuỳ logic | toán tử `in` |

**Đọc từ trái sang phải**

```
function isApiUser(value: unknown): value is User
│        │         │      │         └─ nếu return true, TS coi value là User
│        │         │      └─ dữ liệu thô chưa rõ hình dạng
│        │         └─ tên tham số được kiểm tra
│        └─ tên hàm type guard
└─ khai báo hàm
```

**Lớp 3a. Ví dụ tối thiểu** (`typeof`, `instanceof` và `in`)

```ts
function formatInput(input: string | number | Date): string {
  if (typeof input === 'string') return input.trim()
  if (typeof input === 'number') return input.toFixed(2)
  return input.toISOString() // TS biết chắc nhánh cuối chỉ còn Date
}

console.log(formatInput('  hi  '), formatInput(3.1415))
```

**Lớp 3b. Ví dụ thực tế** (dùng `in` và type predicate cho `User` / `Post`)

```ts
interface User { id: number; name: string }
interface Post { id: number; title: string }

function isUserRecord(item: User | Post): item is User {
  return 'name' in item
}

function getDisplayLabel(item: User | Post): string {
  if (isUserRecord(item)) {
    return `User: ${item.name}`
  }
  return `Post: ${item.title}`
}

console.log(getDisplayLabel({ id: 1, name: 'An' }))
console.log(getDisplayLabel({ id: 2, title: 'Narrowing' }))
```

### 3.2. Discriminated Union và kiểm tra vét cạn (`never`)

**Lớp 1. Cú pháp tổng quát**

```ts
type <StateUnion> =
  | { <tagName>: '<variantA>'; <payloadA>: <TypeA> }
  | { <tagName>: '<variantB>'; <payloadB>: <TypeB> }

function <handlerName>(state: <StateUnion>): <ReturnType> {
  switch (state.<tagName>) {
    case '<variantA>': return /* state đã thu hẹp về variantA */
    case '<variantB>': return /* state đã thu hẹp về variantB */
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<tagName>` | Tên thuộc tính chung làm nhãn phân biệt (vd: `status`, `kind`, `type`) | Có | discriminant |
| `'<variantA>'` / `'<variantB>'` | Giá trị literal khác nhau cho từng nhánh | Có | literal type |
| `switch (state.<tagName>)` | Cấu trúc rẽ nhánh để TS tự thu hẹp từng trường hợp | Rất khuyên dùng | control flow |

**Đọc từ trái sang phải**

```
const _exhaustiveCheck: never = state
│     │                 │       └─ phải còn 0 nhánh chưa xử lý
│     │                 └─ kiểu rỗng: báo lỗi compile nếu sót case
│     └─ tên biến kiểm tra vét cạn trong nhánh default
└─ khai báo hằng kiểm tra
```

**Lớp 3a. Ví dụ tối thiểu** (trạng thái request API)

```ts
type RequestState =
  | { status: 'loading' }
  | { status: 'success'; data: string }
  | { status: 'error'; message: string }

function renderState(state: RequestState): string {
  switch (state.status) {
    case 'loading':
      return 'Đang tải...'
    case 'success':
      return `Kết quả: ${state.data}`
    case 'error':
      return `Lỗi: ${state.message}`
  }
}
```

**Lớp 3b. Ví dụ thực tế** (kiểm tra vét cạn với `never`)

```ts
type TodoAction =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: number }
  | { type: 'remove'; id: number }

function assertNever(value: never): never {
  throw new Error(`Unhandled action: ${JSON.stringify(value)}`)
}

function describeAction(action: TodoAction): string {
  switch (action.type) {
    case 'add': return `Thêm: ${action.title}`
    case 'toggle': return `Đổi trạng thái #${action.id}`
    case 'remove': return `Xoá #${action.id}`
    default: return assertNever(action)
  }
}

console.log(describeAction({ type: 'add', title: 'Learn narrowing' }))
```

## 4. Lỗi thường gặp

### Lỗi 1. Bẫy `typeof null === 'object'` trong JavaScript

```ts
function printNames(input: string | string[] | null): void {
  // ❌ Sai: bên trong if này, input vẫn có thể là null!
  // if (typeof input === 'object') {
  //   console.log(input.join(', '))
  // }

  // ✅ Đúng: kiểm tra thêm input !== null (hoặc dùng Array.isArray)
  if (Array.isArray(input)) {
    console.log(input.join(', '))
  } else if (typeof input === 'string') {
    console.log(input)
  }
}
```

**Vì sao:** Trong JavaScript, `typeof null` trả về `'object'`. TypeScript hiểu đúng quy tắc kỳ quặc này của JS nên sẽ không cho phép đọc thuộc tính nếu bạn chưa loại trừ `null`.

### Lỗi 2. Khai báo sai logic bên trong hàm type predicate (`x is User`)

```ts
interface User { id: number; name: string }

// ❌ Nguy hiểm: TypeScript TIN tưởng hoàn toàn lời hứa 'x is User' của bạn
function isUserBroken(x: unknown): x is User {
  return x !== null // KHÔNG hề kiểm tra id hay name!
}

// ✅ Đúng: kiểm tra đủ các thuộc tính quan trọng (hoặc dùng Zod cho API thật)
function isUserSafe(x: unknown): x is User {
  return (
    typeof x === 'object' &&
    x !== null &&
    'id' in x &&
    typeof x.id === 'number' &&
    'name' in x &&
    typeof x.name === 'string'
  )
}
```

**Vì sao:** TypeScript không tự chứng minh logic `return` của type predicate. Nếu bạn kiểm tra ẩu, lỗi vẫn lọt qua runtime.

### Lỗi 3. Dùng `isLoading` + `error` + `data` rời rạc thay cho Discriminated Union

```ts
// ❌ Khó kiểm tra: có thể rơi vào trạng thái vô lý { isLoading: true, error: 'Fail' }
interface LooseState {
  isLoading: boolean
  error?: string
  data?: string[]
}

// ✅ Đúng: mỗi trạng thái chỉ mang đúng dữ liệu của trạng thái đó
type CleanState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: string[] }
```

**Vì sao:** Discriminated Union loại bỏ hoàn toàn các trạng thái mâu thuẫn ngay từ khâu thiết kế kiểu.

### Lỗi 4. Quên nhánh `default: assertNever(...)` khi thêm `case` mới

```ts
type Filter = 'all' | 'active'

function getLabel(f: Filter): string {
  switch (f) {
    case 'all': return 'Tất cả'
    case 'active': return 'Đang mở'
    // Nếu sau này thêm 'done' vào Filter, dòng dưới sẽ báo lỗi TS ngay!
    default: {
      const _check: never = f
      return _check
    }
  }
}
```

**Vì sao:** Khi union mở rộng thêm giá trị mới, việc gán biến còn sót vào kiểu `never` giúp TypeScript chỉ thẳng tất cả những hàm `switch` bạn chưa cập nhật.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Type Narrowing** dùng câu lệnh điều kiện để thu hẹp union hoặc `unknown` về kiểu cụ thể trước khi thao tác.
- Dùng **`typeof`** cho nguyên thủy (nhớ bẫy `typeof null === 'object'`), **`in`** cho thuộc tính object, và **`instanceof`** cho instance của class.
- Tự tách logic kiểm tra phức tạp thành hàm type guard dùng cú pháp **`param is Type`**.
- **Discriminated Union** (chung thuộc tính nhãn literal như `status`/`type`) giúp mô hình hoá trạng thái API sạch, không mâu thuẫn.
- Kết hợp nhánh `default` với **`never`** để TypeScript cảnh báo ngay mỗi khi thêm trạng thái mới mà quên xử lý.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html): đối chiếu mục *`typeof` type guards*, *The `in` operator narrowing*, *`instanceof` narrowing*, *Using type predicates*, *Discriminated unions* và *Exhaustiveness checking*.
- [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): đối chiếu lại *Union Types* và *Literal Types*.

Bài tiếp theo: **10. Utility Types dùng hằng ngày (`Partial`, `Pick`, `Omit`, `Record`)**.
