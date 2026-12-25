---
title: "Các kiểu dữ liệu cơ bản: string, number, boolean, unknown, void, never"
navTitle: "Basic types"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 2
goals:
  - "Sử dụng đúng ba kiểu nguyên thủy string, number, boolean cùng null và undefined trong dự án strict."
  - "Hiểu và áp dụng đúng unknown để nhận dữ liệu chưa rõ hình dạng một cách an toàn."
  - "Phân biệt được void (hàm không trả kết quả) và never (hàm không bao giờ kết thúc bình thường)."
docs:
  - label: "TypeScript Handbook: Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
  - label: "TypeScript Handbook: More on Functions"
    url: "https://www.typescriptlang.org/docs/handbook/2/functions.html"
quiz:
  - question: "Khi khai báo biến chuỗi trong TypeScript, bạn nên viết kiểu nào?"
    options: ["String (chữ S viết hoa)", "string (chữ s viết thường)", "str", "text"]
    answer: 1
    explanation: "Trong TypeScript luôn dùng chữ thường string, number, boolean. Các tên viết hoa như String là kiểu đối tượng bọc (wrapper object) của JavaScript và hiếm khi dùng."
  - question: "Điểm khác biệt quan trọng nhất của kiểu unknown khi bạn nhận dữ liệu từ ngoài vào là gì?"
    options: ["unknown tự động chuyển dữ liệu thành string", "TypeScript buộc bạn phải kiểm tra kiểu (narrowing) trước khi gọi phương thức hay đọc thuộc tính", "unknown chỉ dùng được cho biến let, không dùng cho tham số hàm", "unknown giống hệt void"]
    answer: 1
    explanation: "unknown chấp nhận mọi giá trị gán vào, nhưng không cho phép thao tác bừa bãi cho tới khi bạn kiểm tra rõ kiểu thật bằng typeof, instanceof hoặc điều kiện cụ thể."
  - question: "Hàm nào dưới đây phù hợp để khai báo kiểu trả về là never?"
    options: ["Hàm console.log một thông báo rồi kết thúc", "Hàm trả về null khi không tìm thấy user", "Hàm luôn ném ra Error (throw new Error(...)) và không bao giờ return", "Hàm async chưa có từ khoá await"]
    answer: 2
    explanation: "Hàm trả về void vẫn chạy hết thân hàm rồi kết thúc (ngầm trả undefined). Hàm trả về never không bao giờ hoàn thành bình thường, ví dụ luôn throw lỗi hoặc lặp vô tận."
---

## 1. Mục tiêu bài học

- **Sử dụng** chính xác các kiểu nguyên thủy `string`, `number`, `boolean`, cùng hai giá trị rỗng `null` và `undefined`.
- **Áp dụng** kiểu `unknown` để tiếp nhận dữ liệu chưa rõ nguồn gốc mà vẫn giữ được an toàn kiểu.
- **Phân biệt** rõ khi nào dùng `void` và khi nào dùng `never` cho giá trị trả về của hàm.

## 2. Giải thích

### Vì sao phải phân biệt rõ từng kiểu cơ bản?

Hãy tưởng tượng một kho hàng có các thùng dán nhãn rõ ràng: thùng "Tên sản phẩm" chỉ chứa nhãn chữ, thùng "Số lượng" chỉ chứa con số nguyên vẹn, thùng "Đã kiểm duyệt" chỉ chứa thẻ Đúng/Sai. Nhờ phân loại ngay từ đầu vào, nhân viên đóng gói không bao giờ nhầm lẫn lấy chữ đi cộng với số.

Trong TypeScript, **kiểu dữ liệu cơ bản** chính là những nhãn dán đó. Khi một biến hoặc tham số được gắn nhãn đúng, editor biết chính xác bạn được phép làm gì với nó (ví dụ chuỗi có `.trim()`, số có `.toFixed()`, còn `boolean` thì không).

### Nhóm kiểu nguyên thủy: `string`, `number`, `boolean`

JavaScript có ba kiểu nguyên thủy quen thuộc dùng trong hầu hết mọi tính năng:
- **`string`**: dữ liệu văn bản như `'An'`, `"admin@example.com"`, hoặc template literal `` `User #${id}` ``.
- **`number`**: mọi con số trong JS/TS (cả số nguyên `42` lẫn số thực `19.99`). Không tách riêng `int` hay `float`.
- **`boolean`**: chỉ có hai giá trị là `true` hoặc `false`.

Lưu ý quan trọng từ tài liệu chính chủ: luôn viết **chữ thường** (`string`, `number`, `boolean`). Những cái tên viết hoa đầu như `String`, `Number`, `Boolean` là kiểu hàm tạo đối tượng đặc biệt của JavaScript, không dùng để chú thích kiểu dữ liệu thông thường.

### Hai kiểu biểu diễn sự "vắng mặt": `null` và `undefined`

JavaScript có hai giá trị diễn tả việc "chưa có dữ liệu": `undefined` (biến chưa gán giá trị hoặc thuộc tính không tồn tại) và `null` (chủ động đánh dấu là rỗng, ví dụ user chưa có ảnh đại diện).

Khi dự án bật chế độ **`strictNullChecks`** (mặc định trong `strict: true`), `null` và `undefined` là hai kiểu độc lập. Một biến kiểu `string` sẽ **không** tự nhận được `null` hay `undefined` trừ khi bạn cho phép rõ bằng dấu `|` (union type, sẽ học kỹ ở Bài 5). Nhờ vậy, bạn tránh được lỗi kinh điển `Cannot read properties of null` khi chạy thật.

### Bảng tổng hợp các kiểu cơ bản và đặc biệt

| Kiểu | Ý nghĩa ngắn gọn | Ví dụ giá trị hợp lệ | Khi nào dùng hằng ngày |
| --- | --- | --- | --- |
| `string` | Chuỗi ký tự | `'Minh'`, `""` | Tên, email, URL, thông báo |
| `number` | Số nguyên hoặc số thập phân | `10`, `3.14`, `0` | ID, giá tiền, số lượng, bộ đếm |
| `boolean` | Đúng hoặc sai | `true`, `false` | Cờ trạng thái (`isLoading`, `isActive`) |
| `null` | Giá trị rỗng có chủ đích | `null` | Dữ liệu API hoặc state có thể rỗng |
| `undefined` | Chưa có giá trị | `undefined` | Thuộc tính tuỳ chọn, kết quả tìm kiếm |
| `void` | Hàm không trả về giá trị | (không `return` giá trị) | Callback sự kiện, hàm ghi log |
| `unknown` | Chưa biết kiểu, cần kiểm tra trước | Mọi giá trị đầu vào | Khối `catch (err)`, dữ liệu JSON thô |
| `never` | Không bao giờ xảy ra / không return | (hàm luôn `throw`) | Hàm báo lỗi, kiểm tra vét cạn nhánh |

## 3. Cú pháp

### 3.1. Khai báo kiểu nguyên thủy và giá trị có thể rỗng

**Lớp 1. Cú pháp tổng quát**

```ts
const <variableName>: <primitiveType> = <initialValue>
let <nullableName>: <TypeName> | null = null
```

> **Ký hiệu lạ lần đầu gặp:** dấu gạch đứng `|` trong `<TypeName> | null` nghĩa là **"hoặc"** (kiểu hợp — *union type*), cho phép biến chứa `<TypeName>` hoặc chứa `null`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<variableName>` | Tên biến đặt rõ nghĩa bằng tiếng Anh | Có | tên biến |
| `: <primitiveType>` | Chú thích kiểu (`string`, `number`, `boolean`) | Không nếu gán ngay | kiểu TS |
| `<TypeName> \| null` | Cho phép biến vừa nhận kiểu chính vừa nhận `null` | Có nếu biến có thể rỗng | union type |
| `= <initialValue>` | Giá trị ban đầu khớp với kiểu đã khai báo | Có với `const` | biểu thức JS/TS |

**Đọc từ trái sang phải**

```
let selectedUserId: number | null = null
│   │               │      │        └─ khởi tạo ban đầu chưa chọn user nào
│   │               │      └─ hoặc có thể mang giá trị null
│   │               └─ có thể mang giá trị số (ID user)
│   └─ tên biến có thể gán lại sau khi user bấm chọn
└─ khai báo biến có thể thay đổi giá trị
```

**Lớp 3a. Ví dụ tối thiểu** (kiểu nguyên thủy và kiểu kết hợp `null`)

```ts
const postTitle: string = 'Hello TypeScript'
const viewCount: number = 128
const isPublished: boolean = true

let activeTag: string | null = null
activeTag = 'frontend'
```

**Lớp 3b. Ví dụ thực tế** (mô tả thông tin cơ bản của một User)

```ts
const userId = 42 // TS tự suy luận: number
const userEmail = 'linh.nguyen@example.com' // TS tự suy luận: string
const isEmailVerified = false // TS tự suy luận: boolean

// Biến có thể chưa có tên hiển thị hoặc bị xoá sau đó
let displayName: string | undefined = undefined

function formatBio(name: string | undefined, posts: number): string {
  const safeName = name ?? 'Anonymous'
  return `${safeName} — ${posts} posts`
}

console.log(formatBio(displayName, 5))
```

### 3.2. Các kiểu cho hàm và dữ liệu chưa xác định: `void`, `unknown`, `never`

**Lớp 1. Cú pháp tổng quát**

```ts
function <fnName>(<inputName>: unknown): <voidOrNever> {
  // Kiểm tra kiểu trước khi thao tác với <inputName>
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<fnName>` | Tên hàm mô tả hành động | Có | tên hàm |
| `<inputName>: unknown` | Tham số nhận dữ liệu chưa rõ hình dạng | Tuỳ hàm | `unknown` |
| `: void` | Báo hiệu hàm thực hiện xong không trả giá trị | Nên có cho hàm side-effect | `void` |
| `: never` | Báo hiệu hàm luôn ném lỗi hoặc không bao giờ kết thúc | Dùng cho hàm throw | `never` |

**Đọc từ trái sang phải**

```
function readErrorText(err: unknown): string
│        │             │    │         └─ hàm luôn trả về một chuỗi thông báo
│        │             │    └─ đầu vào chưa rõ kiểu, phải kiểm tra trước khi dùng
│        │             └─ tên tham số nhận lỗi bắt được từ catch
│        └─ tên hàm chuyển đổi lỗi
└─ khai báo hàm
```

**Lớp 3a. Ví dụ tối thiểu** (`void` và `never`)

```ts
// void: chỉ in ra màn hình, không trả về kết quả
function logNotice(message: string): void {
  console.log(`[Notice]: ${message}`)
}

// never: luôn ném lỗi, không bao giờ chạy tới dòng return
function crashWithReason(reason: string): never {
  throw new Error(reason)
}

logNotice('System ready')
```

**Lớp 3b. Ví dụ thực tế** (xử lý lỗi `unknown` an toàn trong `try/catch`)

```ts
function extractErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  if (typeof error === 'string') {
    return error
  }
  return 'Unknown error occurred'
}

function requireValidId(id: number): number {
  if (id <= 0) {
    return crashOrThrow('User ID must be positive')
  }
  return id
}

function crashOrThrow(message: string): never {
  throw new Error(message)
}

console.log(extractErrorMessage(new Error('Network timeout')))
console.log(requireValidId(10))
```

## 4. Lỗi thường gặp

### Lỗi 1. Viết hoa tên kiểu nguyên thủy (`String`, `Number`, `Boolean`)

```ts
// ❌ Sai: dùng kiểu đối tượng bọc của JS, dễ xung đột khi truyền chuỗi thường
const userName: String = 'An'
const minLength: Number = 3

// ✅ Đúng: luôn dùng kiểu nguyên thủy chữ thường
const userName: string = 'An'
const minLength: number = 3
```

**Vì sao:** `String` (viết hoa) đại diện cho đối tượng bọc chuỗi trong JavaScript, còn `string` (viết thường) đại diện cho giá trị chuỗi thông thường. Nhiều thư viện và hàm chuẩn chỉ chấp nhận `string`, nên dùng `String` sẽ gây lỗi không tương thích kiểu.

### Lỗi 2. Thao tác trực tiếp trên biến `unknown` mà chưa kiểm tra kiểu

```ts
function printUpper(input: unknown): void {
  // ❌ Sai: Property 'toUpperCase' does not exist on type 'unknown'
  // console.log(input.toUpperCase())

  // ✅ Đúng: kiểm tra typeof trước để TypeScript biết chắc input là string
  if (typeof input === 'string') {
    console.log(input.toUpperCase())
  }
}
```

**Vì sao:** `unknown` được thiết kế để bảo vệ bạn khỏi việc giả định sai dữ liệu. TypeScript cố tình chặn mọi thao tác `.toUpperCase()`, `+ 1` hay đọc thuộc tính cho đến khi bạn viết câu lệnh kiểm tra điều kiện rõ ràng.

### Lỗi 3. Cố tình `return` giá trị trong hàm khai báo `: void`

```ts
// ❌ Sai: Type 'number' is not assignable to type 'void'
function saveDraft(title: string): void {
  console.log('Saving:', title)
  // return 1
}

// ✅ Đúng: hàm void chỉ dùng return; (trống) hoặc bỏ hẳn return
function saveDraftClean(title: string): void {
  if (!title.trim()) {
    return
  }
  console.log('Saving:', title)
}
```

**Vì sao:** Khi bạn chú thích rõ `: void` ở khai báo hàm, bạn đang cam kết hàm này không trả về giá trị hữu ích nào cho người gọi. Bạn chỉ có thể dùng `return` trống để thoát sớm khỏi hàm.

### Lỗi 4. Gán `null` hoặc `undefined` vào biến `string` / `number` khi bật strict

```ts
// ❌ Sai (khi strictNullChecks bật): Type 'null' is not assignable to type 'string'
// let nextCursor: string = null

// ✅ Đúng: khai báo rõ biến được phép mang giá trị null
let nextCursor: string | null = null
nextCursor = 'page_2_token'
```

**Vì sao:** Ở chế độ `strict`, TypeScript tách biệt rạch ròi giữa "chắc chắn có chuỗi" (`string`) và "có chuỗi hoặc rỗng" (`string | null`), buộc bạn phải kiểm tra `if (nextCursor !== null)` trước khi dùng để tránh sập ứng dụng.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Luôn dùng chữ thường **`string`**, **`number`**, **`boolean`** cho kiểu nguyên thủy (tránh `String`, `Number`, `Boolean`).
- Trong chế độ strict, **`null`** và **`undefined`** là hai kiểu riêng; biến có thể rỗng cần khai báo kèm `| null` hoặc `| undefined`.
- Dùng **`unknown`** cho dữ liệu chưa biết rõ hình dạng (như lỗi trong `catch` hoặc input ngoài); bắt buộc kiểm tra kiểu trước khi sử dụng.
- Dùng **`void`** cho hàm thực hiện tác vụ mà không trả về giá trị dùng tiếp.
- Dùng **`never`** cho hàm luôn ném lỗi (`throw`) hoặc không bao giờ kết thúc bình thường.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): đối chiếu nhóm kiểu `string`, `number`, `boolean`, lưu ý tránh viết hoa `String`/`Number`/`Boolean` và cách xử lý `null`/`undefined`.
- [TypeScript Handbook: More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html): đối chiếu mục `void`, `unknown` và `never` cho tham số và giá trị trả về của hàm.

*(Các kiểu ít dùng như `bigint` và `symbol` sẽ được tra cứu trực tiếp ở trang Everyday Types khi dự án có nhu cầu đặc thù.)*

Bài tiếp theo: **03. interface và type alias (so sánh, khi nào dùng cái nào)**.
