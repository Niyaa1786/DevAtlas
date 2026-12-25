---
title: "Giới thiệu JavaScript, biến (const/let) và các kiểu dữ liệu cơ bản"
navTitle: "Variables and types"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 1
goals:
  - "Hiểu JavaScript là gì, vai trò của biến và vì sao nên ưu tiên const, let thay cho var."
  - "Biết khai báo biến đúng chuẩn, phân biệt không gán lại với không thể thay đổi bên trong object/array."
  - "Nhận biết được các kiểu dữ liệu dùng hằng ngày và kiểm tra kiểu an toàn bằng typeof, === null, Array.isArray()."
docs:
  - label: "MDN: Grammar and types"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types"
  - label: "MDN: const"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const"
  - label: "MDN: let"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let"
  - label: "MDN: typeof"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof"
quiz:
  - question: "Khi khai báo const user = { name: 'Leanne' }, điều gì xảy ra nếu bạn chạy user.name = 'Ervin'?"
    options: ["Báo lỗi TypeError vì const khoá cứng toàn bộ object", "Chạy bình thường — const chỉ cấm gán lại biến user sang object khác, không cấm sửa thuộc tính bên trong", "user.name vẫn giữ nguyên 'Leanne'", "Tự động tạo bản sao object mới"]
    answer: 1
    explanation: "const tạo tham chiếu chỉ đọc tới giá trị: bạn không thể viết user = {}, nhưng vẫn sửa được user.name hoặc gọi todos.push(...)."
  - question: "Kết quả của biểu thức typeof null trong JavaScript là gì?"
    options: ["'null'", "'undefined'", "'object'", "'empty'"]
    answer: 2
    explanation: "Đây là lỗi lịch sử nổi tiếng từ phiên bản JavaScript đầu tiên và không thể sửa để tránh hỏng web cũ. Hãy kiểm tra null bằng value === null."
  - question: "Quy tắc chọn từ khoá khai báo biến khuyến nghị trong JavaScript hiện đại là gì?"
    options: ["Luôn dùng var cho mọi biến", "Dùng const làm mặc định; chỉ đổi sang let khi biến thật sự cần gán lại giá trị", "Dùng let làm mặc định, hiếm khi dùng const", "Không cần viết từ khoá trước tên biến"]
    answer: 1
    explanation: "Ưu tiên const giúp code rõ ý định hơn và ngăn lỗi vô tình ghi đè biến ở các dòng sau. Tránh var vì nó bỏ qua phạm vi block {}."
---

## 1. Mục tiêu bài học

- **Hiểu** JavaScript là gì và cách chương trình lưu trữ, đặt tên dữ liệu bằng biến.
- **Biết** dùng **`const`** làm mặc định, **`let`** khi cần gán lại và giải thích được vì sao tránh **`var`**.
- **Nhận biết** được 7 kiểu dữ liệu thường dùng trong dự án web và cách kiểm tra kiểu chính xác bằng **`typeof`**, **`=== null`**, **`Array.isArray()`**.

## 2. Giải thích

### JavaScript là gì?

Trên một trang web, **HTML** dựng phần khung (tiêu đề, nút bấm, danh sách), **CSS** lo phần màu sắc và bố cục, còn **JavaScript** (viết tắt **JS**) là ngôn ngữ tạo ra **sự tương tác và logic**: đọc dữ liệu người dùng nhập, gọi API lấy danh sách `User`/`Todo`, tính toán và cập nhật màn hình. Vì khoá học này là JavaScript thuần (ES modules), bạn có thể chạy thử mọi đoạn code ngay trên **Console** của trình duyệt (`F12`) hoặc bằng Node.js (`node file.js`).

### Biến là gì và vì sao cần `const` / `let` thay cho `var`?

Khi viết chương trình, bạn cần nhớ nhiều thông tin: tên người dùng hiện tại, số công việc chưa hoàn thành, trạng thái đang tải. **Biến** (*variable*) là cái tên bạn đặt để gắn vào một giá trị và dùng lại về sau.

Hãy tưởng tượng một **kệ tủ có dán nhãn**. Mỗi giá trị (chuỗi `'Leanne'`, số `10`, danh sách `todos`) là món đồ đặt trong ngăn; tên biến là **tờ nhãn dán bên ngoài** để bạn gọi đúng món cần lấy. Khai báo bằng **`const`** giống như **nhãn dán cố định** — chiếc hộp đó luôn trỏ tới đúng ngăn đó, không được chuyển nhãn sang ngăn khác (nhưng nếu bên trong ngăn là một giỏ đồ `object`/`array`, bạn vẫn thêm hoặc bớt đồ trong giỏ được). Khai báo bằng **`let`** giống như **nhãn nam châm có thể tháo ra dán sang giá trị mới** (ví dụ biến đếm `count` tăng từ `0` lên `1`). Còn **`var`** là cách cũ bỏ qua ranh giới các khối `{}` (như `if`, `for`), rất dễ gây ghi đè biến ngoài ý muốn nên dự án hiện đại không dùng nữa.

### So sánh nhanh: `const`, `let` và `var`

| Tiêu chí | `const` (Mặc định) | `let` | `var` (Cũ — tránh dùng) |
| --- | --- | --- | --- |
| Phạm vi (*scope*) | Block `{}` | Block `{}` | Hàm (*function*) — **lọt ra ngoài `if`/`for`** |
| Được gán lại (`=`)? | **Không** (bắt buộc khởi tạo ngay) | **Có** | Có |
| Khai báo trùng tên cùng chỗ? | Báo lỗi | Báo lỗi | **Không báo lỗi** (dễ ghi đè ngầm) |
| Dùng trước dòng khai báo? | Lỗi `ReferenceError` | Lỗi `ReferenceError` | Trả `undefined` (dễ sinh bug ẩn) |

> **Khái niệm lần đầu gặp:** **dynamically typed** (kiểu động) nghĩa là trong JavaScript, kiểu dữ liệu gắn với **giá trị**, không gắn cố định với **biến**. Một biến `let value = 10` sau đó vẫn gán được `value = 'hello'`. (Đó cũng là lý do sau này bạn sẽ học TypeScript để kiểm tra kiểu chặt hơn!)

### Các kiểu dữ liệu dùng hằng ngày

| Kiểu dữ liệu | Loại | Ví dụ giá trị | Ghi chú nhanh |
| --- | --- | --- | --- |
| `string` | Nguyên thuỷ (*primitive*) | `'Leanne'`, `` `Hello` `` | Văn bản; đặt trong `'...'`, `"..."` hoặc `` `...` `` |
| `number` | Nguyên thuỷ | `42`, `3.14`, `NaN` | Cả số nguyên và số thập phân đều là `number` |
| `boolean` | Nguyên thuỷ | `true`, `false` | Chỉ đúng hoặc sai |
| `undefined` | Nguyên thuỷ | `undefined` | Biến đã khai báo `let` nhưng chưa gán giá trị |
| `null` | Nguyên thuỷ | `null` | Cố ý biểu thị "chưa có dữ liệu / trống" |
| `object` | Đối tượng | `{ id: 1, name: 'Leanne' }` | Lưu nhiều cặp `key: value` |
| `array` | Đối tượng (mảng) | `['Buy milk', 'Read MDN']` | Danh sách có thứ tự (thực chất là một dạng `object`) |

> Ghi chú: JavaScript còn 2 kiểu nguyên thuỷ ít dùng hơn là `bigint` (số nguyên cực lớn) và `symbol` (định danh duy nhất). Trong phần Cơ bản bạn chỉ cần nắm chắc 7 nhóm ở bảng trên.

## 3. Cú pháp

### 3.1. Khai báo biến với `const` và `let`

**Lớp 1. Cú pháp tổng quát**

```js
const <constantName> = <initialValue>
let <variableName> = <initialValue>
<variableName> = <newValue>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `const` | Khai báo biến không được gán lại tham chiếu | Có (chọn mặc định) | từ khoá |
| `let` | Khai báo biến có thể gán lại giá trị mới | Khi cần gán lại | từ khoá |
| `<constantName>` / `<variableName>` | Tên biến theo chuẩn `camelCase` (không dấu cách, không bắt đầu bằng số) | Có | tên biến hợp lệ |
| `=` | Toán tử gán giá trị cho biến | Bắt buộc với `const`, tuỳ chọn với `let` | toán tử |
| `<initialValue>` / `<newValue>` | Giá trị dữ liệu gán vào biến | Có (với `const`) | mọi kiểu dữ liệu JS |

> **Ký hiệu lạ lần đầu gặp:** dấu ngoặc huyền `` `...` `` gọi là *template literal*, cho phép nhúng biến trực tiếp vào chuỗi bằng `${variableName}` (ví dụ `` `User: ${userName}` ``) thay vì phải cộng chuỗi với dấu `+`.

**Đọc từ trái sang phải**

```
const greeting = `Hello, ${userName}!`
│     │        │ │       └─ biểu thức JS được chèn giá trị vào chuỗi
│     │        │ └─ template literal (mở/đóng bằng dấu backtick `)
│     │        └─ toán tử gán giá trị
│     └─ tên biến viết kiểu camelCase (không gán lại được)
└─ từ khoá khai báo hằng tham chiếu
```

**Lớp 3a. Ví dụ tối thiểu**

```js
const maxRetries = 3
let attempt = 0
attempt = 1

console.log(maxRetries, attempt) // 3 1
```

**Lớp 3b. Ví dụ thực tế** (dữ liệu `User` và `Todo`, kèm sửa thuộc tính trong `const` object/array)

```js
const currentUser = {
  id: 1,
  name: 'Leanne Graham',
  isActive: true,
}

const todos = ['Read MDN Guide', 'Practice let and const']
let selectedFilter = 'all'

// Hợp lệ: sửa nội dung bên trong object/array khai báo bằng const
currentUser.name = 'Ervin Howell'
todos.push('Check typeof operator')
selectedFilter = 'active'

console.log(`${currentUser.name} - ${todos.length} todos (${selectedFilter})`)
```

### 3.2. Kiểm tra kiểu dữ liệu với `typeof`, `=== null` và `Array.isArray()`

**Lớp 1. Cú pháp tổng quát**

```js
const <typeLabel> = typeof <valueToCheck>
const <isNull> = <valueToCheck> === null
const <isArray> = Array.isArray(<valueToCheck>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `typeof <valueToCheck>` | Trả về chuỗi mô tả kiểu (`'string'`, `'number'`, `'boolean'`, `'undefined'`, `'object'`, `'function'`) | Có | mọi giá trị / biểu thức |
| `=== null` | So sánh nghiêm ngặt (*strict equality*) để kiểm tra đúng `null` | Khi kiểm tra `null` | trả về `true` / `false` |
| `Array.isArray(<valueToCheck>)` | Cách chính xác để phân biệt mảng `[]` với object thường `{}` | Khi kiểm tra mảng | trả về `true` / `false` |

> **Ký hiệu lạ lần đầu gặp:** toán tử `===` so sánh bằng **nghiêm ngặt** (kiểm tra cả giá trị lẫn kiểu dữ liệu, không tự ép kiểu như `==`). Chi tiết ở bài 02.

**Lớp 3a. Ví dụ tối thiểu**

```js
console.log(typeof 'Leanne')   // 'string'
console.log(typeof 42)         // 'number'
console.log(typeof true)       // 'boolean'
console.log(typeof undefined)  // 'undefined'
console.log(typeof null)       // 'object' (lỗi lịch sử!)
console.log(typeof [1, 2, 3])  // 'object'
```

**Lớp 3b. Ví dụ thực tế** (viết hàm nhỏ kiểm tra dữ liệu `Post` nhận vào trước khi dùng)

```js
const postTitle = 'Hello JavaScript'
const postTags = ['js', 'mdn']
const deletedAt = null

console.log(typeof postTitle === 'string')  // true
console.log(Array.isArray(postTags))        // true
console.log(deletedAt === null)             // true
```

### 3.3. Quy ước đặt tên biến rõ nghĩa

- Dùng **`camelCase`** cho biến và hàm: `userName`, `todoList`, `isLoading`.
- Dùng tiền tố **`is` / `has` / `can`** cho biến `boolean`: `isDone`, `hasError`.
- Dùng **`UPPER_SNAKE_CASE`** cho hằng số cấu hình cố định biết trước khi chạy: `MAX_ITEMS_PER_PAGE = 20`, `API_TIMEOUT_MS = 10000`.

> Xem thêm: Cơ chế *hoisting*, *Temporal Dead Zone* và phạm vi hàm/closure sẽ được giải thích sâu hơn ở bài `08-this-scope-closure`.

## 4. Lỗi thường gặp

### Lỗi 1. Gán lại biến đã khai báo bằng `const`

```js
// ❌ Sai: TypeError: Assignment to constant variable.
const todoCount = 0
todoCount = 1

// ✅ Đúng: dùng let khi giá trị cần thay đổi
let todoCount = 0
todoCount = 1
```

**Vì sao:** `const` khoá không cho phép gán lại biến bằng toán tử `=`; nếu giá trị thay đổi theo thời gian (như bộ đếm, từ khoá tìm kiếm), hãy dùng `let`.

### Lỗi 2. Khai báo `const` nhưng quên gán giá trị ban đầu

```js
// ❌ Sai: SyntaxError: Missing initializer in const declaration
const currentUser
currentUser = { id: 1, name: 'Leanne' }

// ✅ Đúng: khởi tạo ngay khi khai báo const (hoặc dùng let nếu chưa có giá trị)
const currentUser = { id: 1, name: 'Leanne' }
```

**Vì sao:** Vì `const` không được gán lại về sau, JavaScript bắt buộc bạn phải gán giá trị ngay lúc tạo biến.

### Lỗi 3. Dùng `typeof` để kiểm tra `null` hoặc mảng `[]`

```js
const value = null
const todos = ['Learn JS']

// ❌ Sai: cả hai đều không phân biệt được với object thường `{}`
console.log(typeof value === 'null')   // false (vì typeof null là 'object'!)
console.log(typeof todos === 'array')  // false (vì typeof [] là 'object'!)

// ✅ Đúng: dùng === null và Array.isArray()
console.log(value === null)            // true
console.log(Array.isArray(todos))      // true
```

**Vì sao:** `typeof null` trả `'object'` do lỗi lịch sử của JS, còn mảng là một dạng object đặc biệt nên phải dùng `Array.isArray()`.

### Lỗi 4. Dùng `var` khiến biến bị rò rỉ ra ngoài khối `if`

```js
// ❌ Nguy hiểm: biến var lọt ra ngoài khối if, dễ ghi đè biến ở ngoài
if (true) {
  var status = 'done'
}
console.log(status) // 'done' (vẫn truy cập được!)

// ✅ Đúng: dùng let/const để biến chỉ sống đúng trong block {}
if (true) {
  const status = 'done'
  console.log(status) // 'done'
}
```

**Vì sao:** `var` có phạm vi theo hàm (*function scope*) chứ không theo khối `{}` (*block scope*), rất khó kiểm soát trong file dài.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **JavaScript** điều khiển logic và tương tác của trang web; dùng `console.log()` để kiểm tra nhanh kết quả.
- Luôn ưu tiên **`const`** làm mặc định; chỉ đổi sang **`let`** khi thật sự cần gán lại giá trị; tránh **`var`**.
- `const` ngăn **gán lại biến**, nhưng vẫn cho phép **sửa nội dung bên trong** object hoặc array.
- 7 nhóm kiểu dữ liệu dùng hằng ngày: `string`, `number`, `boolean`, `undefined`, `null`, `object`, `array`.
- Dùng **`typeof`** cho kiểu nguyên thuỷ, **`=== null`** cho `null`, và **`Array.isArray()`** cho mảng.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của MDN Web Docs. Bạn nên mở các trang dưới đây để đối chiếu:

- [MDN: Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types): đối chiếu cách khai báo biến, quy tắc đặt tên, phạm vi và các kiểu dữ liệu cơ bản ở mục 2–3.
- [MDN: `const`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const): đối chiếu quy tắc phải khởi tạo ngay và sự khác nhau giữa không gán lại với bất biến (*immutability*) ở mục 2–4.
- [MDN: `let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let): đối chiếu phạm vi block `{}` và lý do tránh `var` ở mục 2 và lỗi 4.
- [MDN: `typeof`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof): đối chiếu bảng giá trị trả về của `typeof`, lỗi lịch sử `typeof null === 'object'` và cách kiểm tra mảng bằng `Array.isArray()` ở mục 3.2 và lỗi 3.

Bài tiếp theo: **02. Toán tử và câu lệnh điều kiện (`if/else`, `switch`, `===`)**. Nâng cao (tuỳ chọn): cơ chế kế thừa prototype và class, xem Part B.
