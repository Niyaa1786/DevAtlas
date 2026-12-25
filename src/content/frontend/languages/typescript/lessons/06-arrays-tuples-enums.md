---
title: "Arrays, Tuples và Enums: mảng có kiểu, cặp cố định và tập hằng số"
navTitle: "Arrays, tuples, and enums"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 6
goals:
  - "Định kiểu mảng bằng Type[] (và Array<Type>), kể cả mảng chứa nhiều kiểu."
  - "Phân biệt Array và Tuple (mảng cố định độ dài và kiểu theo vị trí), biết dùng readonly."
  - "Hiểu cách dùng String Enum và so sánh với cách thay thế hiện đại bằng object as const."
docs:
  - label: "TypeScript Handbook: Everyday Types"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
  - label: "TypeScript Handbook: Object Types (Tuples)"
    url: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
  - label: "TypeScript Handbook: Enums"
    url: "https://www.typescriptlang.org/docs/handbook/enums.html"
quiz:
  - question: "Điểm khác nhau chính giữa mảng string[] và tuple [string, number] là gì?"
    options: ["Tuple chạy nhanh gấp đôi mảng", "Tuple khoá chặt cả số lượng phần tử lẫn kiểu dữ liệu tại từng vị trí index", "Mảng không thể chứa string", "Tuple chỉ dùng được với number"]
    answer: 1
    explanation: "Mảng string[] có độ dài tự do và mọi phần tử đều là string. Tuple [string, number] quy định rõ vị trí 0 là string, vị trí 1 là number và đúng 2 phần tử."
  - question: "Khi nào nên ưu tiên object as const kèm union type thay cho enum trong TypeScript hiện đại?"
    options: ["Chỉ khi dùng JavaScript thuần không có TypeScript", "Khi muốn mã JS xuất ra tối giản, dễ tree-shake và bám sát chuẩn ECMAScript chuẩn", "Khi muốn tạo reverse mapping tự động từ số sang chuỗi", "Không bao giờ nên dùng object as const"]
    answer: 1
    explanation: "enum sinh ra thêm code object lúc biên dịch (runtime code) còn object as const + literal union hoàn toàn tuân thủ JavaScript chuẩn và rất gọn nhẹ."
  - question: "Với enum Numeric (mặc định không gán giá trị), nếu viết enum Status { Pending, Active, Closed } thì Status.Active có giá trị bao nhiêu?"
    options: ["0", "1", "2", "'Active'"]
    answer: 1
    explanation: "Numeric enum tự động tăng dần bắt đầu từ 0: Pending = 0, Active = 1, Closed = 2."
---

## 1. Mục tiêu bài học

- **Định kiểu** đúng cho mảng (`Type[]`) và hiểu khi nào dùng mảng kết hợp union (`(string | number)[]`).
- **Sử dụng** Tuple để mô tả danh sách cố định độ dài và kiểu theo từng vị trí (có `readonly` khi cần an toàn).
- **Hiểu** cách dùng `enum` (ưu tiên string enum) và biết cách thay thế hiện đại bằng `as const`.

## 2. Giải thích

### Arrays (mảng có kiểu)

Hãy tưởng tượng một khay đựng trứng: mọi ô trên khay đều thiết kế để chứa đúng **một loại đồ**. Trong TypeScript, **mảng** (`User[]`, `number[]`, `string[]`) cho phép danh sách có số lượng phần tử bất kỳ (0, 1 hay 1.000), nhưng đảm bảo mọi phần tử bên trong đều cùng một kiểu quy định.

TypeScript hỗ trợ hai cú pháp tương đương: `string[]` (phổ biến, ngắn gọn) và `Array<string>` (cú pháp generic). Trong dự án hằng ngày, bạn nên thống nhất dùng `Type[]` cho dễ đọc.

### Tuples (mảng cố định vị trí)

Khác với mảng thông thường, **Tuple** giống như **cặp toạ độ `(x, y)`** hoặc **cặp `[tên, tuổi]`**: nó quy định rõ có **bao nhiêu phần tử** và **mỗi vị trí index mang kiểu gì**. Ví dụ `[string, number]` luôn yêu cầu phần tử đầu (`[0]`) là chuỗi và phần tử hai (`[1]`) là số.

Bạn có thể đánh dấu phần tử cuối là tuỳ chọn bằng `?` (ví dụ `[number, number, number?]`) và khoá không cho chỉnh sửa bằng `readonly [string, number]`.

### Enums và lựa chọn hiện đại `as const`

**`enum`** là tính năng riêng của TypeScript (không có sẵn trong JavaScript thuần) để nhóm các hằng số có tên dễ đọc, ví dụ các vai trò người dùng hay trạng thái đơn hàng. Có hai loại chính:
- **Numeric enum**: giá trị là số, tự tăng từ `0` (có hỗ trợ ánh xạ ngược từ số sang tên).
- **String enum**: giá trị là chuỗi rõ nghĩa (`'ACTIVE'`, `'DRAFT'`), rất dễ đọc khi debug trong console hoặc xem JSON.

Trong TypeScript hiện đại, tài liệu chính chủ nhắc rằng một **object gắn `as const`** kết hợp union type thường thay thế tốt cho `enum` vì nó giữ mã nguồn sát với chuẩn JavaScript thuần và không sinh ra mã phụ rườm rà khi biên dịch.

### So sánh nhanh Array vs Tuple vs Enum vs `as const`

| Cấu trúc | Ví dụ | Sinh mã JS thêm? | Dùng khi nào |
| --- | --- | --- | --- |
| Array | `Post[]` | Không | Danh sách dữ liệu độ dài thay đổi |
| Tuple | `readonly [number, number]` | Không | Bộ giá trị cố định vị trí (toạ độ, cặp key-value) |
| Enum (string) | `enum Role { Admin = 'ADMIN' }` | **Có** | Dự án hoặc team đã quy ước dùng `enum` |
| Object `as const` | `const Role = { Admin: 'ADMIN' } as const` | Chỉ là object thường | Lựa chọn gọn, bám chuẩn JS trong dự án mới |

## 3. Cú pháp

### 3.1. Array và Tuple có kiểu (kèm `readonly`)

**Lớp 1. Cú pháp tổng quát**

```ts
const <listName>: <ItemType>[] = [<item1>, <item2>]
const <tupleName>: readonly [<FirstType>, <SecondType>] = [<firstValue>, <secondValue>]
```

> **Ký hiệu lạ lần đầu gặp:** từ khoá `readonly` đứng trước `[...]` biến tuple hoặc mảng thành **chỉ đọc** — TypeScript sẽ chặn mọi thao tác `.push()`, `.pop()` hoặc gán đè `tuple[0] = ...`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<ItemType>[]` | Mảng chứa các phần tử cùng kiểu `<ItemType>` | Có (nếu ghi kiểu) | array type |
| `readonly [...]` | Tuple chỉ đọc, cấm sửa phần tử hoặc thêm bớt | Không (khuyên dùng) | readonly tuple |
| `<FirstType>, <SecondType>` | Kiểu cố định tương ứng index `0`, `1` | Có | tuple element |

**Đọc từ trái sang phải**

```
const coords: readonly [number, number] = [21.0285, 105.8542]
│     │       │         │       │         └─ giá trị literal gồm đúng 2 số
│     │       │         │       └─ vị trí [1]: kinh độ (number)
│     │       │         └─ vị trí [0]: vĩ độ (number)
│     │       └─ không cho phép sửa phần tử hay gọi .push()
│     └─ tên biến lưu cặp toạ độ
└─ khai báo hằng số
```

**Lớp 3a. Ví dụ tối thiểu** (mảng và tuple)

```ts
const tags: string[] = ['typescript', 'frontend']
const mixed: (string | number)[] = ['post', 101]

const userPair: readonly [number, string] = [1, 'An Nguyen']
const [id, fullName] = userPair
console.log(tags, mixed, id, fullName)
```

**Lớp 3b. Ví dụ thực tế** (domain User/Post với hàm trả về Tuple)

```ts
interface Todo {
  id: number
  title: string
  completed: boolean
}

function splitTodos(todos: readonly Todo[]): [Todo[], Todo[]] {
  const done: Todo[] = []
  const pending: Todo[] = []
  for (const todo of todos) {
    if (todo.completed) done.push(todo)
    else pending.push(todo)
  }
  return [done, pending]
}

const [doneList, pendingList] = splitTodos([
  { id: 1, title: 'Read docs', completed: true },
  { id: 2, title: 'Write code', completed: false },
])
console.log(doneList.length, pendingList.length)
```

### 3.2. Khai báo `enum` và cách thay thế bằng `as const`

**Lớp 1. Cú pháp tổng quát**

```ts
enum <EnumName> {
  <MemberA> = '<VALUE_A>',
  <MemberB> = '<VALUE_B>',
}

const <ConstObjName> = {
  <MemberA>: '<VALUE_A>',
  <MemberB>: '<VALUE_B>',
} as const
type <DerivedUnion> = (typeof <ConstObjName>)[keyof typeof <ConstObjName>]
```

> **Ký hiệu lạ lần đầu gặp:** `keyof typeof <ConstObjName>` lấy hợp tất cả **tên key** của object (`'MemberA' | 'MemberB'`), sau đó `[...]` lấy hợp tất cả **giá trị** tương ứng (`'VALUE_A' | 'VALUE_B'`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `enum <EnumName>` | Khai báo tập hằng số có tên theo PascalCase | Khi dùng `enum` | từ khoá TS |
| `<MemberA> = '<VALUE_A>'` | Thành viên string enum (dễ đọc khi debug) | Nên gán chuỗi | string member |
| `as const` | Khoá toàn bộ thuộc tính object thành literal chỉ đọc | Khi thay `enum` | const assertion |
| `[keyof typeof <Obj>]` | Trích union các giá trị của object `as const` | Khi lấy type | indexed access |

**Đọc từ trái sang phải**

```
type Role = (typeof USER_ROLE)[keyof typeof USER_ROLE]
│    │       │      │          └─ lấy tất cả tên key ('Member' | 'Admin')
│    │       │      └─ object hằng số có `as const`
│    │       └─ lấy kiểu của object hằng số
│    └─ kết quả: 'member' | 'admin'
└─ khai báo type alias dùng thay enum
```

**Lớp 3a. Ví dụ tối thiểu** (String Enum)

```ts
enum UserStatus {
  Active = 'ACTIVE',
  Suspended = 'SUSPENDED',
}

function canSignIn(status: UserStatus): boolean {
  return status === UserStatus.Active
}

console.log(canSignIn(UserStatus.Active)) // true
```

**Lớp 3b. Ví dụ thực tế** (Object `as const` thay cho `enum`)

```ts
const OrderStatus = {
  Pending: 'pending',
  Paid: 'paid',
  Cancelled: 'cancelled',
} as const

type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

function getOrderBadge(status: OrderStatus): string {
  switch (status) {
    case OrderStatus.Pending:
      return 'Chờ thanh toán'
    case OrderStatus.Paid:
      return 'Đã thanh toán'
    case OrderStatus.Cancelled:
      return 'Đã huỷ'
  }
}

console.log(getOrderBadge(OrderStatus.Paid))
```

## 4. Lỗi thường gặp

### Lỗi 1. Viết thiếu ngoặc tròn ở mảng chứa Union type

```ts
// ❌ Sai ý định: nghĩa là "một string HOẶC một mảng number"
const badList: string | number[] = [1, 2, 3]

// ✅ Đúng: bọc ngoặc tròn để nói "mảng chứa phần tử string hoặc number"
const goodList: (string | number)[] = ['id', 101, 'active']
```

**Vì sao:** Toán tử mảng `[]` có độ ưu tiên cao hơn dấu `|`. Không có ngoặc tròn, `string | number[]` bị tách thành hai vế riêng biệt.

### Lỗi 2. Cố gắng `.push()` hoặc gán sai kiểu vào Tuple `readonly`

```ts
const point: readonly [number, number] = [10, 20]

// ❌ Sai: Property 'push' does not exist on type 'readonly [number, number]'
// point.push(30)

// ❌ Sai: Cannot assign to '0' because it is a read-only property
// point[0] = 99

// ✅ Đúng: tạo tuple mới khi muốn thay đổi dữ liệu (bất biến)
const movedPoint: readonly [number, number] = [point[0] + 5, point[1]]
console.log(movedPoint)
```

**Vì sao:** Khai báo `readonly` ngăn hàm khác vô tình làm thay đổi độ dài hoặc giá trị phần tử của tuple gốc. Lưu ý: với tuple **không** có `readonly`, TypeScript lịch sử vẫn có thể cho gọi `.push()`, nên `readonly` rất đáng dùng.

### Lỗi 3. Dùng Numeric Enum khi truyền dữ liệu từ API khiến khó debug

```ts
// ⚠️ Dễ nhầm khi xem JSON/log: server trả về số 2 khó biết là trạng thái gì
enum Priority {
  Low,
  Medium,
  High,
}

// ✅ Rõ ràng hơn: dùng string enum hoặc object `as const`
const PriorityLabel = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const
```

**Vì sao:** Khi xem network log hoặc lưu vào database, chuỗi `'high'` tự giải thích ý nghĩa tốt hơn nhiều so với con số `2`, và cũng ít bị lệch nghĩa khi ai đó chèn thêm một mục mới vào giữa danh sách.

### Lỗi 4. Truyền chuỗi trực tiếp `'ACTIVE'` vào hàm nhận `enum UserStatus`

```ts
enum AccountState {
  Active = 'ACTIVE',
  Locked = 'LOCKED',
}

function checkState(state: AccountState): boolean {
  return state === AccountState.Active
}

// ❌ Sai: Argument of type '"ACTIVE"' is not assignable to parameter of type 'AccountState'
// checkState('ACTIVE')

// ✅ Đúng: phải dùng thành viên enum
checkState(AccountState.Active)
```

**Vì sao:** `enum` trong TypeScript kiểm tra theo danh tính (nominal), không phải theo chuỗi literal trần. Nếu bạn muốn người gọi truyền thẳng `'ACTIVE'` được (như dữ liệu JSON từ API), hãy dùng `as const` + literal union thay cho `enum`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Mảng có kiểu dùng cú pháp **`Type[]`** (hoặc `(A | B)[]` khi chứa nhiều kiểu).
- **Tuple** `[TypeA, TypeB]` khoá cả độ dài lẫn kiểu theo từng vị trí; thêm **`readonly`** để chống sửa đổi ngoài ý muốn.
- **Enum** (đặc biệt string enum) nhóm các hằng số có tên nhưng sinh thêm mã JS khi biên dịch và kiểm tra kiểu chặt hơn literal string.
- Trong dự án TypeScript hiện đại, **object `as const` + union type** thường gọn nhẹ và thân thiện với dữ liệu JSON/API hơn `enum`.
- Tránh numeric enum cho dữ liệu lưu trữ/API vì khó đọc và dễ lệch khi thêm phần tử mới.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html): đối chiếu mục *Arrays* (`number[]` và `Array<number>`).
- [TypeScript Handbook: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html): đối chiếu mục *Tuple Types*, phần tử tuỳ chọn và `readonly` tuple.
- [TypeScript Handbook: Enums](https://www.typescriptlang.org/docs/handbook/enums.html): đối chiếu *Numeric Enums*, *String Enums* và mục *Objects vs Enums*.

Bài tiếp theo: **07. Generics cơ bản (`<T>`, generic function, generic interface)**.
