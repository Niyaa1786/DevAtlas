---
title: "Toán tử, so sánh chặt (===) và câu lệnh điều kiện (if/else, switch)"
navTitle: "Operators and conditionals"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 2
goals:
  - "Dùng thành thạo toán tử số học, gán, logic (&&, ||, !, ??) và phân biệt rõ === với ==."
  - "Hiểu cơ chế truthy/falsy để tránh lỗi điều kiện bất ngờ khi kiểm tra dữ liệu đầu vào."
  - "Viết được luồng rẽ nhánh sạch bằng if/else if/else, switch và toán tử ba ngôi (? :)."
docs:
  - label: "MDN: Expressions and operators"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators"
  - label: "MDN: Control flow and error handling"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling"
quiz:
  - question: "Vì sao JavaScript hiện đại luôn khuyến nghị dùng === thay cho == khi so sánh?"
    options: ["=== chạy chậm hơn nhưng đẹp hơn", "=== so sánh cả giá trị lẫn kiểu dữ liệu nên tránh được ép kiểu ngầm khó lường như '0' == 0", "== chỉ dùng được cho số, không dùng được cho chuỗi", "=== tự động chuyển chuỗi số thành number trước khi so sánh"]
    answer: 1
    explanation: "== tự ép kiểu ngầm (ví dụ 0 == '0' và '' == false đều trả true), rất dễ tạo bug ẩn. === chỉ trả true khi cùng kiểu và cùng giá trị."
  - question: "Giá trị nào dưới đây là falsy trong JavaScript?"
    options: ["[] (mảng rỗng)", "{} (object rỗng)", "'' (chuỗi rỗng)", "'false' (chuỗi có 5 ký tự)"]
    answer: 2
    explanation: "JavaScript chỉ có đúng 8 giá trị falsy (phổ biến nhất: false, 0, '', null, undefined, NaN). Mảng rỗng [], object rỗng {} và chuỗi khác rỗng 'false' đều là truthy."
  - question: "Khi nào nên dùng ?? (nullish coalescing) thay cho || để đặt giá trị mặc định?"
    options: ["Khi muốn thay thế cả 0 và '' bằng giá trị mặc định", "Khi chỉ muốn dùng giá trị mặc định nếu vế trái là null hoặc undefined", "Khi muốn kiểm tra điều kiện nhiều nhánh thay switch", "Khi muốn so sánh chặt hai object"]
    answer: 1
    explanation: "Toán tử || coi 0, '' và false là falsy nên sẽ ghi đè nhầm dữ liệu hợp lệ (ví dụ điểm 0 bị đổi thành 10). Toán tử ?? chỉ kích hoạt với null hoặc undefined."
---

## 1. Mục tiêu bài học

- **Dùng** thành thạo toán tử số học, logic (`&&`, `||`, `!`, `??`) và luôn ưu tiên so sánh chặt **`===` / `!==`** thay cho `==` / `!=`.
- **Hiểu** quy tắc **truthy / falsy** trong JavaScript để kiểm tra điều kiện chính xác, không bị mảng rỗng hay số `0` đánh lừa.
- **Viết** được luồng rẽ nhánh rõ ràng bằng **`if / else if / else`**, **`switch`** và toán tử ba ngôi **`condition ? a : b`**.

## 2. Giải thích

### Toán tử và câu lệnh điều kiện là gì?

Sau khi biết cách lưu dữ liệu bằng biến, bước tiếp theo là **tính toán trên dữ liệu đó** và **quyết định chương trình sẽ làm gì**. Trong một trang web thực tế, bạn liên tục gặp các câu hỏi như: người dùng đã đăng nhập chưa? Tổng đơn hàng có vượt 500.000₫ để miễn phí vận chuyển không? Trạng thái `todo` đang là `'pending'`, `'done'` hay `'cancelled'`? **Toán tử** (*operators*) là các ký hiệu giúp tính toán và so sánh giá trị, còn **câu lệnh điều kiện** (*conditional statements*) là bộ điều hướng chọn nhánh code sẽ chạy.

Hãy tưởng tượng một **nhân viên bảo vệ kiểm tra thẻ tại cổng toà nhà**. Bảo vệ xem thẻ của bạn (`user.role`), đối chiếu xem có đúng loại thẻ được phép không (`=== 'admin'`), kiểm tra còn hạn không (`&& isActive`), rồi mới chỉ bạn đi cửa nào (`if / else`). Nếu bảo vệ "dễ tính" tự suy diễn (`==`), một tấm giấy ghi chữ `"1"` có thể bị nhận nhầm là thẻ số `1`. Đó chính là lý do JavaScript hiện đại yêu cầu dùng **`===`** để kiểm tra chặt cả kiểu dữ liệu lẫn giá trị.

### Bảng so sánh: Nhóm toán tử dùng hằng ngày

| Nhóm | Toán tử phổ biến | Ví dụ | Kết quả |
| --- | --- | --- | --- |
| Số học | `+`, `-`, `*`, `/`, `%`, `**` | `10 % 3` | `1` (phần dư) |
| Gán nhanh | `=`, `+=`, `-=`, `*=` | `count += 2` | `count = count + 2` |
| So sánh chặt | `===`, `!==`, `>`, `<`, `>=`, `<=` | `'5' === 5` | `false` |
| Logic | `&&`, `||`, `!`, `??` | `0 ?? 10` | `0` (giữ nguyên số `0`) |

### Quy tắc Truthy và Falsy

Mỗi khi đặt một giá trị vào trong `if (value)`, JavaScript sẽ tự quy đổi giá trị đó thành `true` (*truthy*) hoặc `false` (*falsy*). Bạn chỉ cần nhớ danh sách ngắn các giá trị **falsy** hay gặp:

- `false`, `0`, `-0`, `0n` (số 0)
- `''` (chuỗi rỗng)
- `null`, `undefined`
- `NaN` (kết quả phép tính số không hợp lệ, ví dụ `Number('abc')`)

**Mọi giá trị còn lại đều là truthy**, kể cả những thứ trông có vẻ "trống rỗng" như mảng rỗng `[]`, object rỗng `{}`, chuỗi `'0'` hay chuỗi `'false'`. Muốn kiểm tra mảng có phần tử hay không, hãy viết `if (todos.length > 0)` thay vì `if (todos)`.

### Đánh giá ngắn mạch (*short-circuit*) với `&&` và `||`

Toán tử `&&` và `||` không chạy thừa: với `a && b`, nếu `a` falsy thì JavaScript dừng ngay và trả về `a` (không kiểm tra `b`). Nhờ đó bạn có thể kiểm tra `user !== null && user.isActive` mà không bị lỗi khi `user` là `null`. Tương tự, với `a || b`, nếu `a` truthy thì dừng ngay và trả về `a`.

## 3. Cú pháp (theo 3 lớp)

### 3.1. `if / else if / else` và so sánh chặt `===`

**Lớp 1. Cú pháp tổng quát**

```js
if (<condition>) {
  <branchIfTrue>
} else if (<otherCondition>) {
  <branchIfOtherTrue>
} else {
  <fallbackBranch>
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `if (<condition>)` | Nhánh kiểm tra đầu tiên; chạy block `{}` nếu `<condition>` truthy | Có | Biểu thức trả boolean hoặc truthy/falsy |
| `else if (<otherCondition>)` | Nhánh kiểm tra phụ, chỉ xét khi các nhánh trên đều falsy | Không | Có thể lặp lại nhiều lần |
| `else` | Nhánh mặc định cuối cùng khi không nhánh nào khớp | Không | Không nhận điều kiện |
| `{ ... }` | Khối lệnh thực thi tương ứng với nhánh | Có | Một hoặc nhiều câu lệnh JS |

**Đọc từ trái sang phải**

```text
if (user !== null && user.age >= 18) { allowAccess() }
│   └─────┬─────┘ └┬┘ └─────┬──────┘   └──────┬──────┘
│     So sánh chặt │   Đủ 18 tuổi      Chỉ chạy khi cả
│     khác null    │                   2 vế đều true
Từ khoá rẽ nhánh  Toán tử VÀ (AND)
```

**Lớp 3 — Ví dụ chạy thật (`User` & `Todo`)**

```js
// Ví dụ 1: Kiểm tra quyền truy cập theo role và trạng thái
const user = { name: 'Leanne', role: 'editor', isActive: true };

if (user.isActive && user.role === 'admin') {
  console.log('Full access');
} else if (user.isActive && user.role === 'editor') {
  console.log('Can edit posts');
} else {
  console.log('Read only');
}

// Ví dụ 2: Kiểm tra danh sách todos trước khi hiển thị
const todos = [];
const emptyMessage = todos.length === 0 ? 'Chưa có công việc nào' : `Có ${todos.length} việc`;
console.log(emptyMessage); // "Chưa có công việc nào"
```

### 3.2. `switch`, toán tử ba ngôi (`? :`) và `??`

Khi cần đối chiếu **một biến duy nhất** với nhiều giá trị cố định (như `status` hoặc `role`), `switch` giúp code dễ quét mắt hơn chuỗi dài `if / else if`.

**Lớp 1. Cú pháp tổng quát**

```js
switch (<expression>) {
  case <valueA>:
    <handleA>
    break;
  case <valueB>:
    <handleB>
    break;
  default:
    <handleDefault>
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<expression>` | Giá trị cần đem ra đối chiếu (so sánh bằng `===`) | Có | Biến hoặc biểu thức bất kỳ |
| `case <valueA>:` | Nhãn giá trị khớp với `<expression>` | Có | Chuỗi, số, boolean... |
| `break;` | Thoát khỏi `switch` để không chạy tràn xuống `case` dưới | Khuyến nghị | Từ khoá điều khiển |
| `default:` | Nhánh dự phòng khi không `case` nào khớp | Không | Giống `else` |

**Đọc từ trái sang phải**

```text
const label = status === 'done' ? 'Hoàn thành' : 'Đang làm';
              └───────┬───────┘ │ └────┬─────┘ │ └────┬────┘
                 Điều kiện      │   Nếu true   │   Nếu false
                            Dấu hỏi        Dấu hai chấm
```

**Lớp 3 — Ví dụ chạy thật**

```js
// Ví dụ 1: Dịch trạng thái công việc bằng switch
const status = 'in_progress';

switch (status) {
  case 'todo':
    console.log('Chờ làm');
    break;
  case 'in_progress':
    console.log('Đang thực hiện');
    break;
  case 'done':
    console.log('Đã xong');
    break;
  default:
    console.log('Không rõ trạng thái');
}

// Ví dụ 2: Giữ nguyên số 0 bằng ?? thay vì ||
const rawScore = 0;
const scoreWithOr = rawScore || 10;     // 10 (sai ý!)
const scoreWithNullish = rawScore ?? 10; // 0 (đúng ý!)
console.log(scoreWithOr, scoreWithNullish);
```

> **Mẹo dùng toán tử ba ngôi (`? :`):** Chỉ nên dùng cho biểu thức ngắn 1 dòng để gán giá trị (như chọn nhãn hiển thị). Nếu có từ 3 nhánh trở lên hoặc phải lồng `? :` bên trong nhau, hãy quay lại dùng `if / else` hoặc `switch` để đồng nghiệp dễ đọc.

## 4. Lỗi thường gặp

### Lỗi 1: Dùng `==` thay vì `===` khiến ép kiểu ngầm sai logic

**Sai:**

```js
const input = '';
if (input == 0) {
  console.log('Người dùng nhập số 0'); // Chạy nhầm vì '' == 0 là true!
}
```

**Đúng:**

```js
const input = '';
if (input === 0) {
  console.log('Người dùng nhập số 0');
} else {
  console.log('Không phải số 0'); // Đúng kiểu và đúng giá trị
}
```

**Vì sao sai:** Toán tử `==` cố gắng ép hai vế về cùng kiểu trước khi so sánh. Chuỗi rỗng `''` khi ép sang số lại biến thành `0`, gây ra điều kiện đúng giả tạo.

### Lỗi 2: Quên `break` trong `switch` (*fall-through*)

**Sai:**

```js
const role = 'admin';
switch (role) {
  case 'admin':
    console.log('Toàn quyền');
  case 'guest':
    console.log('Chỉ xem'); // Chạy tràn xuống đây dù role là 'admin'!
    break;
}
```

**Đúng:**

```js
const role = 'admin';
switch (role) {
  case 'admin':
    console.log('Toàn quyền');
    break;
  case 'guest':
    console.log('Chỉ xem');
    break;
}
```

**Vì sao sai:** Trong JavaScript, khi một `case` khớp, chương trình sẽ chạy liên tiếp các `case` bên dưới cho tới khi gặp `break` hoặc hết khối `switch`.

### Lỗi 3: Nhầm toán tử gán `=` thành so sánh `===` trong `if`

**Sai:**

```js
let isLoggedIn = false;
if (isLoggedIn = true) {
  console.log('Chào mừng'); // Luôn chạy vì phép gán trả về true!
}
```

**Đúng:**

```js
const isLoggedIn = false;
if (isLoggedIn === true) {
  console.log('Chào mừng');
}
```

**Vì sao sai:** Một dấu `=` là phép **gán giá trị mới** cho biến, không phải phép so sánh. Dùng `const` khi không cần gán lại sẽ giúp JavaScript chặn lỗi này ngay lập tức.

### Lỗi 4: Dùng `||` đặt mặc định làm mất số `0` hoặc chuỗi rỗng `''`

**Sai:**

```js
const retryCount = 0;
const effectiveRetry = retryCount || 3; // 3 — mất cấu hình "không thử lại"
```

**Đúng:**

```js
const retryCount = 0;
const effectiveRetry = retryCount ?? 3; // 0 — chỉ dùng 3 nếu null/undefined
```

**Vì sao sai:** Số `0` là giá trị falsy nên `||` bỏ qua nó và lấy vế phải `3`. Khi chỉ muốn bắt trường hợp "chưa có dữ liệu" (`null` hoặc `undefined`), hãy dùng `??`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- Luôn ưu tiên **so sánh chặt `===` và `!==`** để tránh ép kiểu ngầm khó lường của `==` và `!=`.
- Chỉ có vài giá trị **falsy** (`false`, `0`, `''`, `null`, `undefined`, `NaN`); mảng rỗng `[]` và object rỗng `{}` đều là **truthy**.
- Dùng **`??`** khi muốn giữ nguyên `0`, `''`, `false` và chỉ thay thế `null` hoặc `undefined`.
- Dùng **`if / else`** cho điều kiện phức tạp, **`switch`** (kèm `break`) khi đối chiếu một biến với nhiều giá trị cố định.
- Chỉ dùng toán tử ba ngôi **`? :`** cho lựa chọn ngắn gọn 1 dòng; tránh lồng nhau nhiều tầng.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators) — Tra cứu đầy đủ thứ tự ưu tiên và hành vi của toán tử số học, gán, so sánh, logic và `??`.
- [MDN: Control flow and error handling](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling) — Đối chiếu cú pháp `if/else`, `switch`, quy tắc falsy và block statement chính thức.
