---
title: "Từ khoá infer trong Conditional Types (trích xuất kiểu thông minh)"
navTitle: "The infer keyword"
level: advanced
course: typescript
part: "Part B: Nâng cao"
order: 17
goals:
  - "Hiểu vai trò của từ khoá infer để 'đặt biến tạm' và rút trích một phần kiểu bên trong Conditional Type."
  - "Tự viết lại được các utility type kinh điển như ReturnType, Parameters và UnwrapPromise."
  - "Biết kết hợp infer với Template Literal Types để bóc tách chuỗi literal có cấu trúc."
docs:
  - label: "TypeScript Handbook: Conditional Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html"
  - label: "TypeScript Handbook: Utility Types"
    url: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
  - label: "TypeScript Handbook: Template Literal Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html"
quiz:
  - question: "Từ khoá infer chỉ được phép xuất hiện ở vị trí nào trong TypeScript?"
    options: ["Bên trong thân hàm JavaScript", "Bên trong mệnh đề extends của một Conditional Type", "Bên trong khai báo interface bất kỳ", "Ở đầu câu lệnh import type"]
    answer: 1
    explanation: "infer là cú pháp đặc biệt chỉ hợp lệ trong điều kiện extends của conditional type: T extends Pattern<infer R> ? R : never."
  - question: "Trong type UnwrapArray<T> = T extends (infer Item)[] ? Item : T, kết quả của UnwrapArray<User[]> là gì?"
    options: ["User[]", "User", "never", "unknown"]
    answer: 1
    explanation: "TypeScript khớp User[] với mẫu (infer Item)[] nên suy ra Item chính là User và trả về User."
  - question: "Utility type có sẵn nào của TypeScript được viết bằng infer để lấy kiểu dữ liệu nằm trong Promise?"
    options: ["Awaited<T>", "Partial<T>", "Extract<T, U>", "Record<K, T>"]
    answer: 0
    explanation: "Awaited<T> sử dụng conditional type kết hợp infer (và đệ quy) để bóc tách kiểu thật bên trong Promise<...>."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** cách dùng từ khoá `infer` để nhờ TypeScript tự "đoán và ghi nhớ" một mảnh kiểu nằm bên trong cấu trúc phức tạp.
- **Tự viết lại** được các utility type quen thuộc như `ReturnType`, `Parameters`, `ElementOf` và `UnwrapPromise`.
- **Áp dụng** `infer` cùng *Template Literal Types* để tách phần dữ liệu từ chuỗi literal (ví dụ tên route hoặc event).

## 2. Giải thích

### Vì sao cần `infer`?

Ở bài 14 (`14-adv-conditional-types`), bạn đã dùng `T extends U ? X : Y` để trả lời câu hỏi *"Kiểu `T` có khớp khuôn `U` không?"*. Nhưng trong nhiều tình huống, bạn không chỉ muốn trả lời có/không — bạn còn muốn **móc lấy một phần nằm bên trong** khuôn đó.

Ví dụ: bạn có một hàm `fetchUsers(): Promise<User[]>`, và bạn muốn biết **chính xác kiểu dữ liệu trả về** hoặc **kiểu phần tử nằm trong mảng**. Nếu không có `infer`, bạn phải khai báo lại `User[]` thủ công.

Hãy tưởng tượng một **máy chụp X-quang có gắn nhãn**. Khi đưa gói hàng `Promise<User[]>` vào máy kiểm tra (`T extends Promise<infer Data>`), bạn chỉ vào phần ruột gói hàng và nói: *"Nếu đúng là `Promise`, hãy đặt tên phần ruột bên trong là `Data` rồi trả `Data` ra cho tôi."* Từ khoá `infer` chính là nhãn dán tạm thời đó.

### Bảng so sánh: Utility Type có sẵn dựa trên `infer`

| Utility Type có sẵn | Đầu vào | Đầu ra | Dùng để |
| --- | --- | --- | --- |
| `ReturnType<F>` | `() => Post[]` | `Post[]` | Lấy kiểu trả về của hàm |
| `Parameters<F>` | `(id: number, q: string) => void` | `[id: number, q: string]` | Lấy tuple kiểu các tham số |
| `Awaited<P>` | `Promise<Promise<User>>` | `User` | Bóc vỏ `Promise` (đệ quy) |

### Lưu ý khi dùng `infer` trong dự án thật

Trong code hằng ngày, hãy **ưu tiên** các utility type có sẵn của TypeScript (`ReturnType`, `Parameters`, `Awaited`) trước khi tự viết kiểu `infer` mới. Chỉ tự viết khi bạn thực sự có cấu trúc riêng của dự án — ví dụ `ExtractApiData<Response>`, `ExtractRouteParams<Path>`, hoặc helper bóc kiểu cho composable/store.

## 3. Cú pháp

### 3.1. Trích xuất kiểu từ mảng, `Promise` và hàm bằng `infer`

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName><<InputType>> = <InputType> extends <Wrapper><infer <CapturedType>>
  ? <CapturedType>
  : <FallbackType>
```

> `<CapturedType>` (thường đặt là `R`, `Item`, `Data`, `Args`) là **biến kiểu tạm** do `infer` khai báo. Bạn chỉ dùng được nó ở nhánh **đúng** (sau dấu `?`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<InputType>` | Kiểu cần phân tích (hàm, mảng, `Promise`, object...) | Có | generic parameter |
| `extends <Wrapper><...>` | Khuôn mẫu để khớp cấu trúc đầu vào | Có | conditional pattern |
| `infer <CapturedType>` | Đánh dấu vị trí cần rút trích và đặt tên tạm | Có | inferred type var |
| `? <CapturedType>` | Trả về kiểu vừa rút trích (hoặc biến đổi tiếp) | Có | true branch |
| `: <FallbackType>` | Kiểu dự phòng khi không khớp khuôn (`never` hoặc `T`) | Có | false branch |

**Đọc từ trái sang phải**

```
type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never
│    │            │    │ │       │                     │   │   │ └─ không phải hàm -> never
│    │            │    │ │       │                     │   │   └─ nhánh đúng: trả về R
│    │            │    │ │       │                     │   └─ đặt tên kiểu trả về là R
│    │            │    │ │       │                     └─ vị trí kiểu trả về của hàm
│    │            │    │ │       └─ khớp mọi hàm nhận tham số bất kỳ
│    │            │    │ └─ điều kiện kiểm tra
│    │            │    └─ tham số generic đầu vào
│    │            └─ khai báo generic T
│    └─ tên utility type tự viết
└─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (bóc phần tử mảng và bóc `Promise`)

```ts
type ElementOf<T> = T extends readonly (infer Item)[] ? Item : T
type UnwrapPromise<T> = T extends Promise<infer Value> ? Value : T

interface Todo {
  readonly id: number
  title: string
}

type SingleTodo = ElementOf<Todo[]>          // Todo
type PlainNumber = ElementOf<number>         // number (không phải mảng)
type ResolvedTodo = UnwrapPromise<Promise<Todo>> // Todo

const item: SingleTodo = { id: 1, title: 'Practice infer' }
const num: PlainNumber = 42
const resolved: ResolvedTodo = item
console.log(item, num, resolved)
```

**Lớp 3b. Ví dụ thực tế** (tự trích kiểu dữ liệu từ hàm service API)

```ts
interface User {
  readonly id: number
  name: string
  email: string
}

interface ApiResponse<T> {
  data: T
  status: number
}

type UnwrapApiData<T> = T extends ApiResponse<infer Data> ? Data : never

async function fetchUsers(): Promise<ApiResponse<User[]>> {
  return { data: [{ id: 1, name: 'An', email: 'an@example.com' }], status: 200 }
}

type FetchUsersReturn = Awaited<ReturnType<typeof fetchUsers>>
type UsersPayload = UnwrapApiData<FetchUsersReturn> // User[]

const users: UsersPayload = [{ id: 2, name: 'Binh', email: 'binh@example.com' }]
console.log(users)
```

### 3.2. Kết hợp `infer` với Template Literal Types

**Lớp 1. Cú pháp tổng quát**

```ts
type <TypeName><<StrType>> = <StrType> extends `<prefix>${infer <Part>}<suffix>`
  ? <Part>
  : never
```

> **Ký hiệu lạ lần đầu gặp:** đặt `${infer Part}` bên trong backtick cho phép TypeScript "cắt chuỗi" ở tầng kiểu, tương tự như regex capture group nhưng hoàn toàn lúc biên dịch.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<StrType>` | Kiểu chuỗi literal đầu vào cần bóc tách | Có | string literal type |
| `` `<prefix>...<suffix>` `` | Mẫu chữ cố định bao quanh phần cần lấy | Có | template literal |
| `${infer <Part>}` | Rút trích đoạn chuỗi nằm ở vị trí tương ứng | Có | inferred string |
| `? <Part> : never` | Trả về đoạn chuỗi lấy được, hoặc `never` nếu sai mẫu | Có | conditional branch |

**Đọc từ trái sang phải**

```
type ExtractResource<S> = S extends `/${infer Name}/${string}` ? Name : never
│    │               │    │ │       │ │ │     │     │          │ └─ không khớp -> never
│    │               │    │ │       │ │ │     │     │          └─ trả về tên tài nguyên
│    │               │    │ │       │ │ │     │     └─ phần đuôi bất kỳ sau dấu /
│    │               │    │ │       │ │ │     └─ lấy chuỗi giữa 2 dấu / đặt tên là Name
│    │               │    │ │       │ │ └─ mở mẫu template literal
│    │               │    │ │       │ └─ dấu / mở đầu
│    │               │    │ │       └─ điều kiện khớp mẫu chuỗi
│    │               │    │ └─ đầu vào là kiểu chuỗi S
│    │               │    └─ tham số generic S
│    │               └─ tên kiểu bóc tách route
│    └─ khai báo type alias
```

**Lớp 3a. Ví dụ tối thiểu** (bỏ tiền tố `on` để lấy tên sự kiện gốc)

```ts
type StripOnPrefix<S extends string> = S extends `on${infer EventName}`
  ? Uncapitalize<EventName>
  : never

type E1 = StripOnPrefix<'onSubmit'> // 'submit'
type E2 = StripOnPrefix<'onChange'> // 'change'
type E3 = StripOnPrefix<'click'>    // never

const evt: E1 = 'submit'
console.log(evt)
```

**Lớp 3b. Ví dụ thực tế** (lấy tên tài nguyên từ đường dẫn API)

```ts
type ExtractResource<Path extends string> =
  Path extends `/${infer Resource}/${string}`
    ? Resource
    : Path extends `/${infer Resource}`
      ? Resource
      : never

type R1 = ExtractResource<'/users/1'>  // 'users'
type R2 = ExtractResource<'/posts'>    // 'posts'
type R3 = ExtractResource<'invalid'>   // never

const resource: R1 = 'users'
const listResource: R2 = 'posts'
console.log(resource, listResource)
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng biến `infer` ở nhánh sai (sau dấu `:`)

```ts
// ❌ Sai: biến R chỉ tồn tại ở nhánh đúng (sau dấu ?), không tồn tại ở nhánh sai
// type Bad<T> = T extends Promise<infer R> ? never : R

// ✅ Đúng: trả về R ở nhánh đúng và dùng kiểu dự phòng hợp lệ (never hoặc T) ở nhánh sai
type Good<T> = T extends Promise<infer R> ? R : T
const value: Good<string> = 'hello'
console.log(value)
```

**Vì sao:** Nếu điều kiện `extends` không khớp thì TypeScript không có gì để gán vào `R`.

### Lỗi 2. Đặt `infer` bên ngoài Conditional Type

```ts
// ❌ Sai: không thể dùng infer trong type alias bình thường
// type BadArr<T> = (infer Item)[]

// ✅ Đúng: infer luôn phải đi kèm mệnh đề extends ... ? ... : ...
type GoodArrItem<T> = T extends (infer Item)[] ? Item : never
const title: GoodArrItem<string[]> = 'TypeScript'
console.log(title)
```

**Vì sao:** Từ khoá `infer` chỉ có nghĩa khi TypeScript đang đối chiếu hai mẫu kiểu trong conditional type.

### Lỗi 3. Dùng `(...args: unknown[])` thay vì `(...args: never[])` khi viết `ReturnType`

```ts
// ⚠️ Lưu ý: hàm nhận (id: number) => string KHÔNG gán được vào (...args: unknown[]) => any
// vì tham số hàm kiểm tra theo chiều nghịch (contravariant)!
type BrokenReturn<T> = T extends (...args: unknown[]) => infer R ? R : never
type FixedReturn<T> = T extends (...args: never[]) => infer R ? R : never

type Fn = (id: number) => string
type R1 = BrokenReturn<Fn> // never (sai kỳ vọng!)
type R2 = FixedReturn<Fn>  // string (đúng kỳ vọng!)
const out: R2 = 'ok'
console.log(out)
```

**Vì sao:** `never` là kiểu con của mọi kiểu nên hàm nhận bất kỳ tham số nào cũng khớp với `(...args: never[])`.

### Lỗi 4. Tự viết `UnwrapPromise` 1 tầng cho `Promise` lồng nhau

```ts
type ShallowUnwrap<T> = T extends Promise<infer U> ? U : T

// ⚠️ Nếu gặp Promise<Promise<number>>, ShallowUnwrap chỉ bóc 1 lớp ngoài
type Nested = ShallowUnwrap<Promise<Promise<number>>> // vẫn là Promise<number>

// ✅ Đúng: dùng utility có sẵn Awaited<T> (hoặc tự viết đệ quy)
type Deep = Awaited<Promise<Promise<number>>> // number
const n: Deep = 99
console.log(n)
```

**Vì sao:** `Awaited<T>` của TypeScript đã xử lý sẵn cả `Promise` lồng nhau và các đối tượng *thenable*.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **`infer`** chỉ dùng được bên trong điều kiện `extends` của Conditional Type để rút trích một mảnh kiểu.
- Biến kiểu do `infer` tạo ra **chỉ hợp lệ ở nhánh đúng** (sau dấu `?`).
- Với kiểu hàm tổng quát, dùng `(...args: never[]) => infer R` để khớp được mọi chữ ký tham số.
- `infer` kết hợp *Template Literal Types* giúp bóc tách tiền tố, hậu tố và tên route ngay ở tầng kiểu.
- Trong dự án thật, ưu tiên các utility có sẵn (`ReturnType`, `Parameters`, `Awaited`) trước khi tự viết kiểu mới.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với các trang chính thức trong TypeScript Handbook:

- [TypeScript Handbook: Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html): đối chiếu mục *Inferring Within Conditional Types*.
- [TypeScript Handbook: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): đối chiếu `ReturnType`, `Parameters` và `Awaited`.
- [TypeScript Handbook: Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html): đối chiếu cách ghép `${infer ...}` trong chuỗi literal.

Bài tiếp theo: **18. Declaration Files (`.d.ts`) và bổ sung kiểu cho thư viện JS**.
