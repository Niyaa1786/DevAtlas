---
title: "Thuộc tính optional (?), readonly và truy cập an toàn với ?. và ??"
navTitle: "Optional and readonly"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 8
goals:
  - "Dùng đúng dấu ? cho thuộc tính tuỳ chọn và hiểu khác biệt giữa thiếu thuộc tính với undefined."
  - "Dùng từ khoá readonly (và Readonly<T>) để ngăn gán đè ngoài ý muốn trong TypeScript."
  - "Kết hợp Optional Chaining (?.) và Nullish Coalescing (??) để đọc dữ liệu rỗng an toàn."
docs:
  - label: "TypeScript Handbook: Object Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
  - label: "TypeScript Handbook: Utility Types"
    url: "https://www.typescriptlang.org/docs/handbook/utility-types.html"
quiz:
  - question: "Khi bật strict, thuộc tính bio?: string trong interface User có kiểu thực tế là gì?"
    options: ["string", "string | undefined", "string | null", "never"]
    answer: 1
    explanation: "Thuộc tính tuỳ chọn (?) cho phép object không có key bio hoặc mang giá trị undefined. Nó không tự động chấp nhận null."
  - question: "Phát biểu nào ĐÚNG về từ khoá readonly trong TypeScript?"
    options: ["Nó khoá dữ liệu ở cả runtime bằng Object.freeze()", "Nó chỉ kiểm tra lúc viết code/biên dịch; khi chạy JS thuần vẫn có thể bị sửa nếu ép kiểu", "Nó không thể dùng cho mảng", "Nó biến mọi thuộc tính con lồng nhau thành bất biến"]
    answer: 1
    explanation: "readonly là quy tắc kiểm tra tĩnh ở mức TypeScript (bị xoá khi biên dịch) và chỉ bảo vệ một cấp (shallow)."
  - question: "Biểu thức count ?? 10 trả về giá trị gì khi count = 0?"
    options: ["10", "0", "undefined", "null"]
    answer: 1
    explanation: "Toán tử Nullish Coalescing (??) chỉ dùng giá trị dự phòng bên phải khi bên trái là null hoặc undefined. Số 0 và chuỗi '' vẫn được giữ nguyên."
---

## 1. Mục tiêu bài học

- **Sử dụng** đúng thuộc tính tuỳ chọn (`?`) trong `interface` và `type` khi làm việc với dữ liệu không đầy đủ.
- **Áp dụng** `readonly` và `Readonly<T>` để bảo vệ ID, cấu hình hoặc props không bị sửa nhầm.
- **Kết hợp** Optional Chaining (`?.`) và Nullish Coalescing (`??`) để đọc thuộc tính tuỳ chọn sạch sẽ, không lỗi runtime.

## 2. Giải thích

### Thuộc tính tuỳ chọn (`?`) là gì?

Hãy tưởng tượng một tờ khai hồ sơ người dùng. Có những mục **bắt buộc** (họ tên, email), nhưng cũng có những mục **có thể bỏ trống** (tiểu sử, số điện thoại phụ, ảnh đại diện). Trong TypeScript, bạn đánh dấu những mục không bắt buộc đó bằng dấu **`?`** ngay sau tên thuộc tính.

Khi đọc một thuộc tính tuỳ chọn như `user.bio`, TypeScript biết nó có thể mang giá trị `undefined`, nên sẽ nhắc bạn kiểm tra trước khi gọi `user.bio.trim()` để tránh sập ứng dụng.

### `readonly` là gì?

Trong thực tế, nhiều dữ liệu một khi đã tạo ra thì **không nên bị sửa lại**, chẳng hạn `id` của user, `createdAt` của bài viết, hoặc object `props` truyền vào component Vue. Từ khoá **`readonly`** gắn nhãn "chỉ đọc" ngay trước tên thuộc tính.

Lưu ý quan trọng từ tài liệu chính chủ: `readonly` **chỉ tồn tại ở lúc kiểm tra kiểu của TypeScript** (không tự gọi `Object.freeze()` ở runtime) và chỉ bảo vệ **cấp đầu tiên** (*shallow*). Thuộc tính object con bên trong vẫn có thể bị sửa trừ khi chính nó cũng được gắn `readonly`.

### Cặp đôi `?.` và `??` khi đọc thuộc tính tuỳ chọn

Khi làm việc với dữ liệu có nhiều thuộc tính `?` hoặc `| null`, hai toán tử JavaScript hiện đại phối hợp cực ăn ý với TypeScript:
- **Optional Chaining (`?.`)**: dừng lại và trả về `undefined` nếu object phía trước là `null`/`undefined`, thay vì ném lỗi `TypeError`.
- **Nullish Coalescing (`??`)**: chỉ lấy giá trị dự phòng khi vế trái là **`null` hoặc `undefined`**. Khác với `||`, toán tử `??` **không** ghi đè số `0`, `false` hay chuỗi rỗng `''`.

### So sánh nhanh `??` vs `||` và `readonly` vs `const`

| So sánh | Hành vi | Lưu ý dùng hằng ngày |
| --- | --- | --- |
| `const x = {}` | Cấm gán lại biến `x`, **vẫn sửa được** `x.name` | `const` bảo vệ tên biến, không bảo vệ ruột object |
| `readonly name: string` | Cấm gán lại `user.name` lúc compile | Bảo vệ thuộc tính object khỏi bị ghi đè nhầm |
| `a \|\| 'default'` | Thay thế cả `0`, `''`, `false`, `null`, `undefined` | Dễ bug với số lượng `0` hoặc chuỗi rỗng hợp lệ |
| `a ?? 'default'` | **Chỉ** thay thế `null` và `undefined` | An toàn hơn cho dữ liệu tuỳ chọn trong TS |

## 3. Cú pháp

### 3.1. Thuộc tính optional (`?`) và `readonly`

**Lớp 1. Cú pháp tổng quát**

```ts
interface <InterfaceName> {
  readonly <immutableProp>: <PropType>
  <optionalProp>?: <OptionalType>
}
```

> **Ký hiệu lạ lần đầu gặp:** `readonly` đặt **trước** tên thuộc tính, còn `?` đặt **ngay sau** tên thuộc tính (trước dấu `:`). Bạn có thể dùng cả hai cùng lúc: `readonly code?: string`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `readonly` | Khoá không cho phép gán lại giá trị cho thuộc tính | Không | modifier TS |
| `<immutableProp>` | Tên thuộc tính cố định (như `id`, `createdAt`) | Tuỳ model | tên thuộc tính |
| `<optionalProp>?` | Thuộc tính có thể vắng mặt (`\| undefined`) | Không | optional property |

**Đọc từ trái sang phải**

```
interface UserProfile { readonly id: number; bio?: string }
│         │             │        │   │       │     └─ nếu có thì phải là string
│         │             │        │   │       └─ có thể vắng mặt hoặc undefined
│         │             │        │   └─ kiểu số
│         │             │        └─ tên thuộc tính định danh
│         │             └─ cấm gán lại user.id = 999
│         └─ tên interface
└─ khai báo cấu trúc object
```

**Lớp 3a. Ví dụ tối thiểu** (`readonly` và `?` trên cùng interface)

```ts
interface Tag {
  readonly id: number
  label: string
  description?: string
}

const tag: Tag = { id: 1, label: 'typescript' }
// tag.id = 2 -> Báo lỗi: Cannot assign to 'id' because it is a read-only property
console.log(tag.label, tag.description?.toUpperCase())
```

**Lớp 3b. Ví dụ thực tế** (kết hợp `Readonly<T>` cho cấu hình app)

```ts
interface User {
  readonly id: number
  name: string
  avatarUrl?: string
  address?: {
    city: string
    zip?: string
  }
}

function getCityLabel(user: Readonly<User>): string {
  return user.address?.city ?? 'Chưa cập nhật'
}

const currentUser: User = { id: 10, name: 'An' }
console.log(getCityLabel(currentUser)) // Chưa cập nhật
```

### 3.2. Optional Chaining (`?.`) và Nullish Coalescing (`??`)

**Lớp 1. Cú pháp tổng quát**

```ts
const <resultName> = <objectName>?.<nestedProp>?.<leafProp> ?? <fallbackValue>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<objectName>?.<nestedProp>` | Nếu `<objectName>` null/undefined thì dừng trả về `undefined` | Có | optional chaining |
| `??` | Kiểm tra vế trái có phải `null`/`undefined` hay không | Không | nullish coalescing |
| `<fallbackValue>` | Giá trị dùng thay thế khi vế trái rỗng | Khi có `??` | cùng kiểu mong muốn |

**Đọc từ trái sang phải**

```
const city = user?.address?.city ?? 'Unknown'
│     │      │     │        │    │  └─ giá trị mặc định nếu kết quả là null/undefined
│     │      │     │        │    └─ chỉ kích hoạt khi vế trái null hoặc undefined
│     │      │     │        └─ đọc city nếu address tồn tại
│     │      │     └─ dừng an toàn nếu address bị undefined
│     │      └─ dừng an toàn nếu user bị null/undefined
│     └─ kiểu suy luận: string
└─ khai báo hằng số
```

**Lớp 3a. Ví dụ tối thiểu** (so sánh `??` với `||`)

```ts
const retries: number | undefined = 0

console.log(retries || 3) // 3  (sai ý: số 0 hợp lệ bị coi là falsy)
console.log(retries ?? 3) // 0  (đúng ý: 0 không phải null/undefined)
```

**Lớp 3b. Ví dụ thực tế** (hiển thị tóm tắt bài viết `Post` thiếu trường)

```ts
interface Post {
  readonly id: number
  title: string
  views?: number
  author?: {
    name?: string
  }
}

function formatPostMeta(post: Post): string {
  const authorName = post.author?.name ?? 'Anonymous'
  const viewCount = post.views ?? 0
  return `${post.title} — ${authorName} (${viewCount} views)`
}

console.log(formatPostMeta({ id: 1, title: 'Intro TS', views: 0 }))
```

## 4. Lỗi thường gặp

### Lỗi 1. Nghĩ `readonly` chặn được cả thuộc tính con lồng nhau

```ts
interface Profile {
  readonly id: number
  readonly settings: {
    theme: string
  }
}

const p: Profile = { id: 1, settings: { theme: 'dark' } }
// ❌ Không sửa được p.settings = ... nhưng VẪN sửa được p.settings.theme!
p.settings.theme = 'light'

// ✅ Đúng: phải ghi readonly cho cả thuộc tính lồng nhau nếu muốn khoá sâu
interface StrictProfile {
  readonly id: number
  readonly settings: {
    readonly theme: string
  }
}
```

**Vì sao:** `readonly` trong TypeScript chỉ áp dụng cho **cấp đầu tiên** của thuộc tính mà nó đứng trước, không tự động lan sâu vào các object con.

### Lỗi 2. Gọi trực tiếp phương thức trên thuộc tính tuỳ chọn mà thiếu `?.` hoặc `if`

```ts
interface Note {
  title: string
  content?: string
}

function getPreview(note: Note): string {
  // ❌ Sai: 'note.content' is possibly 'undefined'
  // return note.content.slice(0, 20)

  // ✅ Đúng: dùng ?. kèm ?? để luôn trả về string an toàn
  return note.content?.slice(0, 20) ?? ''
}
```

**Vì sao:** Khi `strictNullChecks` bật, TypeScript bắt bạn xử lý rõ trường hợp `content` là `undefined`.

### Lỗi 3. Dùng toán tử `||` thay cho `??` với dữ liệu số `0` hoặc chuỗi rỗng

```ts
function getPageSize(limit?: number): number {
  // ❌ Sai khi limit = 0: trả về 20 thay vì 0
  // return limit || 20

  // ✅ Đúng: chỉ fallback khi limit là undefined/null
  return limit ?? 20
}
console.log(getPageSize(0)) // 0
```

**Vì sao:** `||` kiểm tra *falsy* (`0`, `''`, `false`, `NaN`, `null`, `undefined`), còn `??` chỉ kiểm tra *nullish* (`null`, `undefined`).

### Lỗi 4. Nghĩ dấu `?` tự động cho phép gán `null`

```ts
interface Member {
  id: number
  nickname?: string
}

// ❌ Sai: Type 'null' is not assignable to type 'string | undefined'
// const m: Member = { id: 1, nickname: null }

// ✅ Đúng: nếu API thực sự trả null, hãy viết rõ `string | null`
interface ApiMember {
  id: number
  nickname?: string | null
}
```

**Vì sao:** Dấu `?` chỉ tương đương với `| undefined`, không bao gồm `null`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Thuộc tính tuỳ chọn dùng **`prop?: Type`**, cho phép vắng mặt hoặc mang `undefined` (không tự nhận `null`).
- Từ khoá **`readonly`** (hoặc `Readonly<T>`) chặn gán lại thuộc tính ở bước biên dịch; lưu ý nó chỉ bảo vệ **một cấp** (shallow).
- Dùng **`?.`** để truy cập chuỗi thuộc tính tuỳ chọn an toàn mà không ném lỗi runtime.
- Ưu tiên **`??`** thay cho **`||`** khi đặt giá trị mặc định để không làm mất số `0`, `false` hay chuỗi `''`.
- Khi API có thể trả `null`, phải khai báo tường minh `prop?: string | null`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html): đối chiếu mục *Optional Properties* (`?`) và *readonly Properties* (lưu ý tính chất shallow và chỉ kiểm tra lúc compile).
- [TypeScript Handbook: Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html): đối chiếu `Readonly<Type>` để khoá toàn bộ thuộc tính cấp 1 của một object type.

Bài tiếp theo: **09. Thu hẹp kiểu (Type Narrowing: `typeof`, `in`, `instanceof`, discriminated union)**.
