---
title: "Conditional Types (T extends U ? X : Y)"
navTitle: "Conditional types"
level: advanced
course: typescript
part: "Part B: Nâng cao"
order: 14
goals:
  - "Hiểu cú pháp T extends U ? X : Y như câu lệnh if/else ở tầng kiểu dữ liệu."
  - "Nắm được cơ chế phân phối (distributive conditional types) khi truyền union type vào tham số generic T."
  - "Biết cách tắt phân phối bằng [T] extends [U] và tự viết lại các utility type quen thuộc như NonNullable, Exclude."
docs:
  - label: "TypeScript Handbook: Conditional Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html"
  - label: "TypeScript Handbook: Utility Types"
    url: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
quiz:
  - question: "Kết quả của type IsString<T> = T extends string ? 'yes' : 'no' khi truyền IsString<'hello' | 123> là gì?"
    options: ["'no'", "'yes'", "'yes' | 'no'", "Báo lỗi biên dịch"]
    answer: 2
    explanation: "Vì T là naked type parameter nên conditional type tự phân phối lên từng phần tử của union: IsString<'hello'> | IsString<123> = 'yes' | 'no'."
  - question: "Làm thế nào để ngăn TypeScript phân phối conditional type qua từng thành viên của union?"
    options: ["Thêm readonly trước T", "Bọc cả hai vế trong dấu ngoặc vuông: [T] extends [U]", "Dùng interface thay cho type", "Thêm từ khoá as const"]
    answer: 1
    explanation: "Khi bọc [T] extends [U], TypeScript kiểm tra cả union như một khối duy nhất thay vì tách từng phần tử."
  - question: "Utility type có sẵn nào của TypeScript được xây dựng bằng conditional type để loại bỏ null và undefined?"
    options: ["Readonly<T>", "Partial<T>", "NonNullable<T>", "Record<K, T>"]
    answer: 2
    explanation: "NonNullable<T> được định nghĩa từ conditional type: loại bỏ null và undefined khỏi kiểu T (T & {} ở các bản TS mới)."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách dùng *Conditional Types* (`T extends U ? X : Y`) để chọn kiểu đầu ra dựa trên điều kiện lúc biên dịch.
- **Nắm được** hiện tượng phân phối (*distributive*) khi `T` là một union type và cách tắt nó bằng `[T] extends [U]`.
- **Biết** cách đọc và tự viết lại các utility type nền tảng như `Exclude`, `Extract`, hoặc kiểu trả về linh hoạt cho hàm API.

## 2. Giải thích

### Vì sao cần `if / else` ở tầng kiểu?

Khi làm việc với JavaScript, bạn dùng toán tử ba ngôi `condition ? valueA : valueB` để quyết định **giá trị** lúc chạy. Trong TypeScript, đôi khi **kiểu dữ liệu đầu ra** cũng phụ thuộc vào kiểu đầu vào: ví dụ nếu truyền `id: number` thì hàm trả về `User`, còn nếu truyền `id: number[]` thì hàm trả về `User[]`.

Hãy tưởng tượng một **quầy phân loại bưu kiện tự động**. Mỗi kiện hàng đi qua máy quét (`T extends U`): nếu là *bưu kiện dễ vỡ* thì dán tem đỏ (`X`), ngược lại dán tem xanh (`Y`). **Conditional Types** làm chính xác việc đó — nhưng diễn ra hoàn toàn ở thời điểm biên dịch, không tốn bất kỳ chi phí nào khi web chạy trên trình duyệt.

### So sánh toán tử ba ngôi ở JS và TypeScript

| Khía cạnh | Toán tử ba ngôi JS | Conditional Type TS |
| --- | --- | --- |
| Cú pháp | `cond ? a : b` | `T extends U ? X : Y` |
| Thời điểm chạy | Runtime (trên trình duyệt/Node) | Compile-time (chỉ khi kiểm tra kiểu) |
| Đầu vào | Giá trị thật (`boolean`, `number`...) | Kiểu dữ liệu (`string`, `User`, union...) |
| Kết quả | Giá trị mới | Kiểu dữ liệu mới |

### Cơ chế phân phối (*Distributive Conditional Types*)

Đây là quy tắc quan trọng nhất cần nhớ: khi `T` là một **tham số generic trần** (*naked type parameter*) và bạn truyền vào một union `A | B`, TypeScript sẽ **tự tách từng phần tử** rồi chạy điều kiện riêng cho từng cái:

`(A | B) extends U ? X : Y` trở thành `(A extends U ? X : Y) | (B extends U ? X : Y)`.

Cơ chế này giải thích vì sao `Exclude<'a' | 'b' | 'c', 'a'>` lại trả về `'b' | 'c'`: nó kiểm tra `'a'`, `'b'`, `'c'` lần lượt và biến `'a'` thành `never` (tự biến mất khỏi union).

## 3. Cú pháp

### 3.1. Conditional Type cơ bản (`T extends U ? X : Y`)

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName><<TypeParam>> = <TypeParam> extends <CheckType>
  ? <TrueBranchType>
  : <FalseBranchType>
```

> `<TypeParam>` là kiểu đầu vào cần kiểm tra. `<CheckType>` là kiểu điều kiện; nếu `<TypeParam>` gán được vào `<CheckType>`, kết quả là `<TrueBranchType>`, ngược lại là `<FalseBranchType>`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<TypeName>` | Tên của conditional type mới | Có | type alias |
| `<TypeParam>` | Tham số kiểu generic đầu vào | Có | generic parameter |
| `extends <CheckType>` | Điều kiện kiểm tra "có tương thích cấu trúc với... không" | Có | check condition |
| `? <TrueBranchType>` | Kiểu kết quả khi điều kiện đúng | Có | branch type |
| `: <FalseBranchType>` | Kiểu kết quả khi điều kiện sai | Có | branch type |

**Đọc từ trái sang phải**

```
type ApiIdResult<T> = T extends number ? User : User[]
│    │           │    │ │       │      │ │    │ └─ nhánh sai: trả mảng User[]
│    │           │    │ │       │      │ │    └─ dấu ngăn cách nhánh sai
│    │           │    │ │       │      │ └─ nhánh đúng: trả 1 User
│    │           │    │ │       │      └─ dấu bắt đầu nhánh đúng
│    │           │    │ │       └─ kiểu cần so sánh
│    │           │    │ └─ kiểm tra T có gán được cho number không
│    │           │    └─ tham số kiểu đầu vào
│    │           └─ khai báo generic T
│    └─ tên kiểu có điều kiện
└─ từ khoá tạo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (kiểu nhãn tuỳ theo `id` đơn hay `id` mảng)

```ts
interface User {
  readonly id: number
  name: string
}

type IdLabel<T extends number | string> = T extends number
  ? { id: number; format: 'numeric' }
  : { id: string; format: 'slug' }

const numericLabel: IdLabel<number> = { id: 1, format: 'numeric' }
const slugLabel: IdLabel<string> = { id: 'an-nguyen', format: 'slug' }
console.log(numericLabel, slugLabel)
```

**Lớp 3b. Ví dụ thực tế** (loại bỏ lỗi khỏi danh sách union giống `Exclude` / `Extract`)

```ts
type MyExclude<T, U> = T extends U ? never : T
type MyExtract<T, U> = T extends U ? T : never

type PostStatus = 'draft' | 'published' | 'archived' | 'deleted'

type VisibleStatus = MyExclude<PostStatus, 'deleted'>
// 'draft' | 'published' | 'archived'

type InactiveStatus = MyExtract<PostStatus, 'archived' | 'deleted'>
// 'archived' | 'deleted'

const tab: VisibleStatus = 'published'
const archiveTab: InactiveStatus = 'archived'
console.log(tab, archiveTab)
```

### 3.2. Tắt phân phối bằng tuple (`[T] extends [U]`)

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName><<TypeParam>> = [<TypeParam>] extends [<CheckType>]
  ? <TrueBranchType>
  : <FalseBranchType>
```

> **Ký hiệu lạ lần đầu gặp:** bọc tham số `T` vào tuple `[T]` khiến `T` không còn là *naked type parameter*, nhờ đó TypeScript so sánh cả union như một khối duy nhất.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `[<TypeParam>]` | Tuple 1 phần tử để tắt cơ chế tự phân phối | Có | tuple wrapper |
| `extends [<CheckType>]` | Bọc cả vế phải trong tuple tương ứng để so sánh đúng | Có | tuple wrapper |
| `? <TrueBranchType>` | Chạy khi **toàn bộ** kiểu `<TypeParam>` thoả điều kiện | Có | branch type |
| `: <FalseBranchType>` | Chạy khi có ít nhất 1 thành viên không thoả điều kiện | Có | branch type |

**Đọc từ trái sang phải**

```
type ToArrayNonDist<T> = [T] extends [unknown] ? T[] : never
│    │              │    │   │       │         │ │   │ └─ nhánh sai (không xảy ra)
│    │              │    │   │       │         │ └─ tạo mảng union: (string | number)[]
│    │              │    │   │       │         └─ bắt đầu nhánh đúng
│    │              │    │   │       └─ vế phải cũng bọc tuple
│    │              │    │   └─ điều kiện
│    │              │    └─ bọc T để không phân phối từng phần tử
│    │              └─ tham số generic
│    └─ tên kiểu trả mảng gộp
└─ từ khoá tạo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (so sánh có phân phối vs không phân phối)

```ts
type ToArrayDist<T> = T extends unknown ? T[] : never
type ToArrayFixed<T> = [T] extends [unknown] ? T[] : never

// Phân phối: tách thành string[] | number[]
type A = ToArrayDist<string | number>
const a1: A = ['hello']
const a2: A = [1, 2]

// Không phân phối: giữ nguyên (string | number)[]
type B = ToArrayFixed<string | number>
const b: B = ['hello', 1, 2]
console.log(a1, a2, b)
```

**Lớp 3b. Ví dụ thực tế** (bắt chính xác kiểu `never` và kiểm tra payload API)

```ts
// ❌ Nếu không bọc tuple, never là union rỗng nên IsNever<never> ra never thay vì true!
type IsNeverBad<T> = T extends never ? true : false
type IsNeverGood<T> = [T] extends [never] ? true : false

type CheckBad = IsNeverBad<never>   // never (sai kỳ vọng)
type CheckGood = IsNeverGood<never> // true  (đúng kỳ vọng)

type IsOnlyString<T> = [T] extends [string] ? true : false
type R1 = IsOnlyString<'draft' | 'published'> // true
type R2 = IsOnlyString<'draft' | number>      // false

const ok: CheckGood = true
const r1: R1 = true
const r2: R2 = false
console.log(ok, r1, r2)
```

## 4. Lỗi thường gặp

### Lỗi 1. Bất ngờ khi conditional type trả về union thay vì 1 nhánh

```ts
type IsNumber<T> = T extends number ? 'yes' : 'no'

// ❌ Tưởng kết quả là 'no' vì (string | number) không phải chỉ riêng number
// Thực tế TypeScript phân phối thành 'yes' | 'no'
type Result = IsNumber<string | number>

// ✅ Đúng nếu muốn kiểm tra cả union như một khối
type IsStrictlyNumber<T> = [T] extends [number] ? 'yes' : 'no'
type StrictResult = IsStrictlyNumber<string | number> // 'no'
const check: StrictResult = 'no'
console.log(check)
```

**Vì sao:** `T` trần trước `extends` luôn phân phối qua từng thành viên của union.

### Lỗi 2. Quên bọc tuple khi kiểm tra `T extends never`

```ts
// ❌ Sai: never bị coi như union có 0 phần tử, nên kết quả là never
type CheckBad<T> = T extends never ? 'empty' : 'has-value'

// ✅ Đúng: bọc [T] extends [never] để nhận đúng 'empty'
type CheckGood<T> = [T] extends [never] ? 'empty' : 'has-value'
const status: CheckGood<never> = 'empty'
console.log(status)
```

**Vì sao:** Phân phối lên một union rỗng (`never`) sẽ chạy nhánh kiểm tra **0 lần**, dẫn tới kết quả luôn là `never`.

### Lỗi 3. Cố dùng conditional type làm kiểu trả về mà không hiểu độ phức tạp trong thân hàm

```ts
interface Todo { id: number; title: string }

// ⚠️ Bên trong hàm generic có conditional return type, TypeScript thường không tự thu hẹp nhánh
function formatTodo<T extends boolean>(
  todo: Todo,
  withId: T
): T extends true ? string : Pick<Todo, 'title'> {
  if (withId) {
    return `${todo.id}: ${todo.title}` as T extends true ? string : Pick<Todo, 'title'>
  }
  return { title: todo.title } as T extends true ? string : Pick<Todo, 'title'>
}

console.log(formatTodo({ id: 1, title: 'Learn TS' }, true))
```

**Vì sao:** Với các hàm đơn giản có ít tổ hợp tham số, **function overloads** thường dễ đọc và ít phải ép kiểu bên trong thân hàm hơn conditional type.

### Lỗi 4. Lồng conditional type quá sâu (3-4 tầng trở lên)

```ts
// ❌ Khó đọc: lồng nhiều nhánh như mê cung
type BadLabel<T> = T extends string
  ? 'str'
  : T extends number
    ? 'num'
    : T extends boolean
      ? 'bool'
      : 'other'

// ✅ Dễ đọc hơn: tách thành các type nhỏ có tên rõ nghĩa
type PrimitiveLabel<T> = T extends string | number | boolean ? 'primitive' : 'complex'
const label: PrimitiveLabel<string> = 'primitive'
console.log(label)
```

**Vì sao:** Kiểu quá dài khiến thông báo lỗi TypeScript khó hiểu và làm chậm quá trình kiểm tra kiểu của IDE.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **Conditional Types** có dạng `T extends U ? X : Y`, hoạt động như `if/else` ở thời điểm biên dịch.
- Khi `T` là generic trần và nhận vào union type, TypeScript tự **phân phối** điều kiện lên từng phần tử.
- Nhánh trả về `never` giúp loại bỏ thành viên khỏi union (cách hoạt động của `Exclude`, `Extract`, `NonNullable`).
- Bọc tuple `[T] extends [U]` khi muốn **tắt phân phối** — đặc biệt bắt buộc khi kiểm tra `never`.
- Chỉ nên dùng conditional type khi thực sự cần suy luận linh hoạt; tránh lồng quá sâu làm khó đọc lỗi.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với các trang chính thức trong TypeScript Handbook:

- [TypeScript Handbook: Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html): đối chiếu cú pháp `T extends U ? X : Y`, ràng buộc conditional type và mục *Distributive Conditional Types*.
- [TypeScript Handbook: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): đối chiếu `Exclude`, `Extract` và `NonNullable` được xây dựng từ conditional type.

Bài tiếp theo: **15. Mapped Types (`[K in keyof T]`, modifiers, key remapping)**.
