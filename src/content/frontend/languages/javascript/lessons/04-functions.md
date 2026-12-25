---
title: "Hàm (function declaration, arrow function, tham số mặc định và early return)"
navTitle: "Functions"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 4
goals:
  - "Viết và gọi được hàm theo cả hai cú pháp dùng hằng ngày: function declaration và arrow function."
  - "Sử dụng tham số mặc định và kỹ thuật early return để code ngắn gọn, dễ đọc, ít lồng if."
  - "Tránh được lỗi quên return khi dùng dấu ngoặc nhọn {} trong arrow function."
docs:
  - label: "MDN: Functions"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"
quiz:
  - question: "Kết quả của const double = (n) => { n * 2 }; double(5) là gì?"
    options: ["10", "undefined", "5", "Báo lỗi SyntaxError"]
    answer: 1
    explanation: "Khi arrow function có cặp ngoặc nhọn {}, JavaScript không tự trả về giá trị. Bạn phải viết return n * 2 hoặc bỏ {} thành (n) => n * 2."
  - question: "Khi truyền undefined vào tham số có giá trị mặc định greet(undefined), điều gì xảy ra?"
    options: ["Tham số nhận undefined và bỏ qua giá trị mặc định", "Tham số tự dùng giá trị mặc định đã khai báo", "Báo lỗi TypeError", "Tham số nhận null"]
    answer: 1
    explanation: "Tham số mặc định chỉ kích hoạt khi đối số bị bỏ trống hoặc có giá trị undefined. Lưu ý: truyền null sẽ KHÔNG kích hoạt giá trị mặc định."
  - question: "Lợi ích chính của kỹ thuật early return là gì?"
    options: ["Làm hàm chạy song song nhiều luồng", "Thoát sớm khi gặp điều kiện lỗi/biên giúp giảm tầng lồng if/else và dễ đọc luồng chính", "Cho phép gọi hàm trước khi khai báo biến", "Thay thế hoàn toàn câu lệnh try/catch"]
    answer: 1
    explanation: "Kiểm tra các trường hợp không hợp lệ ngay đầu hàm và return sớm giúp phần còn lại của hàm thẳng hàng, rõ ràng và dễ bảo trì hơn."
---

## 1. Mục tiêu bài học

- **Viết** được hàm bằng cả hai cách dùng hằng ngày: **`function` declaration** và **arrow function (`=>`)**.
- **Áp dụng** tham số mặc định (*default parameters*) và **early return** để hàm ngắn gọn, không lồng nhiều tầng `if / else`.
- **Tránh** các lỗi kinh điển như quên **`return`** trong arrow function có `{}` hoặc nhầm phạm vi biến (*scope*) bên trong hàm.

## 2. Giải thích

### Hàm là gì và vì sao không thể lập trình thiếu hàm?

Khi làm dự án web, bạn sẽ liên tục lặp lại cùng một logic ở nhiều chỗ: định dạng tên người dùng (`formatUserName`), tính tổng số công việc chưa hoàn thành (`countPendingTodos`), kiểm tra email hợp lệ (`isValidEmail`). Nếu copy-paste đoạn code đó ra 5 nơi, mỗi lần sửa quy tắc bạn phải đi tìm sửa đủ 5 chỗ. **Hàm** (*function*) giúp bạn **đóng gói logic vào một khối có tên**, nhận đầu vào (*parameters*), xử lý và trả về kết quả (*return value*).

Hãy tưởng tượng hàm giống như một **máy xay sinh tố**. Bạn cho trái cây vào miệng máy (đó là **tham số đầu vào** — `parameters`), máy chạy theo công thức đã cài sẵn (đó là **thân hàm**), và rót ra một ly nước ở vòi (đó là **`return`**). Nếu máy có chức năng "không cho đường thì tự cho 1 thìa", đó chính là **tham số mặc định**. Và nếu kiểm tra thấy chưa cắm điện mà máy tự dừng ngay, đó chính là **early return**.

### So sánh nhanh: `function` declaration và Arrow function

| Tiêu chí | `function name() {}` | Arrow function `const name = () => {}` |
| --- | --- | --- |
| Hoisting (gọi trước dòng khai báo) | **Có** | Không (phải khai báo trước khi gọi) |
| Viết 1 dòng trả kết quả ngay | Phải viết `return` | **Implicit return** khi bỏ `{}` |
| Dùng làm callback (`map`, `filter`) | Hơi dài | **Rất gọn, chuẩn hiện đại** |
| `this` riêng | Có (sẽ học kỹ ở bài 08) | Không có `this` riêng |

### Kỹ thuật `early return` (thoát sớm)

Thay vì bọc toàn bộ logic chính bên trong một khối `if` dài, hãy xử lý các trường hợp rỗng/lỗi ngay ở đầu hàm và `return` sớm. Luồng chính bên dưới sẽ nằm sát lề trái, giúp đồng nghiệp đọc lướt một lần là hiểu ngay.

### Phạm vi biến (*scope*) cơ bản trong hàm

Mỗi hàm tạo ra một **vùng phạm vi riêng**. Biến khai báo bên trong hàm bằng `const`/`let` **chỉ sống bên trong hàm đó**; code bên ngoài không đọc được. Điều này rất tốt vì nó ngăn các hàm khác nhau vô tình giẫm lên tên biến của nhau. Ngược lại, hàm vẫn đọc được biến ở bên ngoài (nếu cùng file hoặc scope cha).

## 3. Cú pháp (theo 3 lớp)

### 3.1. `function` declaration và tham số mặc định

**Lớp 1. Cú pháp tổng quát**

```js
function <functionName>(<param1>, <param2> = <defaultValue>) {
  if (<invalidCondition>) return <fallbackValue>;
  return <result>;
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `function <functionName>` | Từ khoá và tên hàm theo chuẩn `camelCase` | Có | Tên hàm bắt đầu bằng động từ (`get...`, `format...`) |
| `(<param1>, <param2> = ...)` | Danh sách tham số đầu vào và giá trị mặc định | Có (có thể để rỗng `()`) | Tên biến, giá trị mặc định tuỳ chọn |
| `if (...) return ...;` | Guard clause / early return thoát sớm nếu dữ liệu thiếu | Khuyến nghị | Điều kiện kiểm tra biên |
| `return <result>;` | Trả giá trị về cho nơi gọi hàm | Không (không có thì trả `undefined`) | Biểu thức JS bất kỳ |

**Đọc từ trái sang phải**

```text
function greet(name = 'Guest') { return `Hello, ${name}` }
│        └─┬─┘ └──────┬──────┘   └──────────┬──────────┘
│       Tên hàm  Tham số có giá trị      Trả chuỗi kết quả
Từ khoá khai báo   mặc định khi thiếu     cho nơi gọi hàm
```

**Lớp 3. Ví dụ chạy thật (`User` & `Todo`)**

```js
// Ví dụ 1: Early return + tham số mặc định
function formatUserBadge(user, fallbackRole = 'viewer') {
  if (!user || !user.name) {
    return 'Unknown user';
  }
  const role = user.role ?? fallbackRole;
  return `${user.name} (${role})`;
}

console.log(formatUserBadge({ name: 'Leanne', role: 'admin' })); // "Leanne (admin)"
console.log(formatUserBadge({ name: 'Ervin' }));                 // "Ervin (viewer)"
console.log(formatUserBadge(null));                              // "Unknown user"
```

### 3.2. Arrow function (`=>`) và implicit return

**Lớp 1. Cú pháp tổng quát**

```js
const <fnName> = (<params>) => <singleExpression>;

const <blockFnName> = (<params>) => {
  <statements>
  return <result>;
};
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `const <fnName>` | Lưu hàm vào hằng tham chiếu (khuyến nghị `const`) | Có | Tên hàm `camelCase` |
| `(<params>)` | Tham số đầu vào (luôn nên giữ ngoặc tròn cho đồng nhất) | Có | 0, 1 hoặc nhiều tham số |
| `=>` | Ký hiệu mũi tên (*arrow*) định nghĩa hàm | Có | Toán tử cú pháp |
| `<singleExpression>` | Biểu thức 1 dòng được tự động `return` | Khi bỏ `{}` | Không có từ khoá `return` |
| `{ ... return ... }` | Thân hàm nhiều dòng | Khi cần nhiều bước | **Bắt buộc ghi `return`** nếu muốn trả giá trị |

**Đọc từ trái sang phải**

```text
const isDone = (todo) => todo.completed === true;
      └─┬──┘   └─┬──┘ │  └──────────┬──────────┘
     Tên hàm   Tham số │     Biểu thức tự trả về
                    Mũi tên   (implicit return)
```

**Lớp 3. Ví dụ chạy thật**

```js
// Ví dụ 1: Implicit return 1 dòng cho hàm kiểm tra ngắn
const isTodoCompleted = (todo) => todo.completed === true;

// Ví dụ 2: Trả về object trực tiếp phải bọc dấu ngoặc tròn ()
const createTodo = (id, title) => ({
  id,
  title,
  completed: false,
});

// Ví dụ 3: Block body nhiều dòng cần return rõ ràng
const getSummary = (todos) => {
  const doneCount = todos.filter(isTodoCompleted).length;
  return `${doneCount}/${todos.length} hoàn thành`;
};

const sampleTodos = [createTodo(1, 'Write code'), { id: 2, title: 'Review', completed: true }];
console.log(getSummary(sampleTodos)); // "1/2 hoàn thành"
```

> **Mẹo chọn kiểu hàm:** Dùng **`function` declaration** cho các hàm tiện ích chính ở cấp file (dễ quét mắt, có hoisting). Dùng **arrow function** cho hàm ngắn 1 dòng và callback truyền vào `map`, `filter`, `addEventListener`.

## 4. Lỗi thường gặp

### Lỗi 1: Quên `return` khi dùng dấu ngoặc nhọn `{}` trong arrow function

**Sai:**

```js
const add = (a, b) => {
  a + b; // Không có return -> luôn trả undefined!
};
console.log(add(2, 3)); // undefined
```

**Đúng:**

```js
const add = (a, b) => a + b;
// Hoặc nếu có ngoặc nhọn {}:
const addBlock = (a, b) => {
  return a + b;
};
console.log(add(2, 3), addBlock(2, 3)); // 5 5
```

**Vì sao sai:** Trong arrow function, cặp ngoặc nhọn `{}` báo hiệu **thân hàm nhiều câu lệnh** (*block body*), nên JavaScript không tự trả về kết quả nếu thiếu `return`.

### Lỗi 2: Trả trực tiếp object `{ ... }` mà không bọc `()`

**Sai:**

```js
const makeUser = (name) => { name: name };
console.log(makeUser('Leanne')); // undefined!
```

**Đúng:**

```js
const makeUser = (name) => ({ name });
console.log(makeUser('Leanne')); // { name: 'Leanne' }
```

**Vì sao sai:** JavaScript hiểu `{` ngay sau `=>` là mở đầu của thân hàm (không phải object literal). Bọc `({ ... })` giúp bộ phân tích cú pháp hiểu đây là biểu thức trả về một object.

### Lỗi 3: Nhầm `null` cũng kích hoạt tham số mặc định

**Sai:**

```js
function greet(name = 'Guest') {
  return `Hello, ${name}`;
}
console.log(greet(null)); // "Hello, null" (không phải "Hello, Guest"!)
```

**Đúng:**

```js
function greet(name) {
  const safeName = name ?? 'Guest';
  return `Hello, ${safeName}`;
}
console.log(greet(null));      // "Hello, Guest"
console.log(greet(undefined)); // "Hello, Guest"
```

**Vì sao sai:** Tham số mặc định chỉ áp dụng cho `undefined` (hoặc không truyền đối số). Nếu dữ liệu API có thể trả `null`, hãy xử lý thêm bằng `??`.

### Lỗi 4: Cố đọc biến khai báo bên trong hàm từ bên ngoài

**Sai:**

```js
function calcTotal(price, qty) {
  const total = price * qty;
  return total;
}
console.log(total); // ReferenceError: total is not defined
```

**Đúng:**

```js
function calcTotal(price, qty) {
  return price * qty;
}
const total = calcTotal(100, 3);
console.log(total); // 300
```

**Vì sao sai:** Biến `total` nằm trong phạm vi nội bộ (*local scope*) của hàm `calcTotal`. Muốn dùng giá trị đó bên ngoài, hàm phải `return` nó và nơi gọi phải hứng vào một biến mới.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- Đóng gói logic lặp lại vào hàm với tên rõ ràng (ưu tiên bắt đầu bằng động từ như `getUser`, `formatPrice`).
- Dùng **arrow function** không ngoặc nhọn cho biểu thức ngắn 1 dòng; hễ đã mở `{}` là phải viết `return` nếu cần trả giá trị.
- Trả object literal trực tiếp từ arrow function bằng cách bọc dấu ngoặc tròn **`({ ... })`**.
- Dùng **tham số mặc định** cho trường hợp `undefined` (bổ sung **`??`** nếu giá trị có thể là `null`).
- Áp dụng **early return** ở đầu hàm để xử lý lỗi/biên và giữ luồng chính phẳng, dễ đọc.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) — Tài liệu chính thức về khai báo hàm, arrow function, tham số mặc định, return và phạm vi biến (scope).
