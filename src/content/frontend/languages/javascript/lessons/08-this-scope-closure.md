---
title: "Phạm vi biến (scope), từ khoá this và closure mức cơ bản"
navTitle: "Scope and closures"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 8
goals:
  - "Phân biệt rõ global scope, function scope và block scope khi đọc hoặc khai báo biến."
  - "Hiểu quy tắc xác định giá trị this theo cách gọi hàm và sự khác biệt của arrow function."
  - "Áp dụng được closure mức cơ bản để tạo biến nội bộ (state riêng) trong factory function."
docs:
  - label: "MDN: Closures"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures"
  - label: "MDN: this"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this"
quiz:
  - question: "Giá trị của từ khoá this trong một hàm thường (function) được quyết định vào lúc nào?"
    options: ["Lúc khai báo hàm trong file", "Lúc gọi hàm (dựa vào đối tượng đứng trước dấu chấm)", "Luôn trỏ tới biến const gần nhất", "Luôn là undefined ở mọi trường hợp"]
    answer: 1
    explanation: "Với hàm thường, this phụ thuộc vào cách gọi (runtime binding): gọi user.greet() thì this là user; tách hàm ra gọi lẻ greet() thì mất ngữ cảnh user."
  - question: "Arrow function xử lý từ khoá this khác hàm thường như thế nào?"
    options: ["Arrow function luôn tạo this mới là window", "Arrow function không có this riêng mà kế thừa this từ scope cha bao quanh nó", "Arrow function không được phép đặt trong object", "Arrow function tự bind this vào tham số đầu tiên"]
    answer: 1
    explanation: "Vì kế thừa lexical this từ scope bên ngoài, arrow function rất phù hợp cho callback bên trong method (như .map() hoặc setTimeout())."
  - question: "Closure là hiện tượng gì trong JavaScript?"
    options: ["Một hàm xoá toàn bộ biến sau khi chạy xong", "Một hàm con vẫn nhớ và truy cập được biến ở scope cha ngay cả khi hàm cha đã return", "Cách đóng gói code bằng import/export", "Vòng lặp không có điều kiện dừng"]
    answer: 1
    explanation: "Mỗi khi một hàm con được tạo bên trong hàm cha, nó giữ tham chiếu tới môi trường biến (lexical environment) của hàm cha — đó chính là closure."
---

## 1. Mục tiêu bài học

- **Phân biệt** 3 loại phạm vi biến (*scope*): **global**, **function** và **block** (`{}`) để biết biến sống và chết ở đâu.
- **Dự đoán đúng** giá trị của **`this`** khi gọi hàm qua object, khi tách hàm ra gọi lẻ và khi dùng **arrow function**.
- **Hiểu và viết được** **closure** mức cơ bản để giữ biến trạng thái riêng (*private state*) mà không tràn ra global.

## 2. Giải thích

### Scope, `this` và Closure liên kết với nhau ra sao?

Ba khái niệm này là nền tảng giúp bạn **đọc hiểu lỗi `undefined` bí ẩn** khi làm việc với callback, event listener và framework như Vue/React. **Scope** quyết định "tôi nhìn thấy những biến nào từ vị trí dòng code này". **`this`** cho biết "đoạn code hiện tại đang chạy trên đối tượng chủ nào". Còn **closure** là cơ chế giúp một hàm con **mang theo balô biến** từ nơi nó được sinh ra, dù hàm cha đã chạy xong từ lâu.

Hãy tưởng tượng một **nhân viên giao hàng rời khỏi kho**. **Scope** là quy định của từng phòng ban trong toà nhà (đồ để trong phòng kho thì bên ngoài không tự lấy được). **`this`** giống như **đồng phục bạn mặc khi gọi tên công ty**: ai gọi `user.sayHi()` thì `this` là `user`. Còn **closure** giống như **chiếc balô riêng** nhân viên mang theo khi rời kho — dù phòng kho đã đóng cửa (hàm cha đã `return`), nhân viên vẫn mở balô lấy đúng dữ liệu (`count`, `prefix`) để làm việc tiếp.

### Bảng so sánh: 3 loại Scope dùng hằng ngày

| Loại scope | Tạo ra bởi | Biến truy cập được ở đâu? | Từ khoá tuân thủ |
| --- | --- | --- | --- |
| Global scope | Ngoài mọi hàm và block | Khắp file (dễ xung đột nếu lạm dụng) | `const`, `let`, `var` |
| Function scope | Thân `function` / `=>` | Chỉ bên trong hàm đó | `const`, `let`, `var` |
| Block scope | Cặp `{}` (`if`, `for`, `switch`) | Chỉ bên trong cặp `{}` | **`const`, `let`** (không phải `var`) |

### Quy tắc nhanh đoán `this`

- Gọi qua object: `user.greet()` → `this` là **`user`**.
- Gọi hàm thường lẻ (không có object đứng trước): `const fn = user.greet; fn()` → `this` là **`undefined`** (ở strict mode / ES module).
- **Arrow function (`=>`)**: **không có `this` riêng**, nó lấy nguyên `this` của scope cha ngay bên ngoài.

### Closure giúp bảo vệ dữ liệu thế nào?

Khi bạn viết một hàm tạo bộ đếm (`createCounter`), biến `let count = 0` nằm bên trong `createCounter`. Hàm con `increment` được trả ra ngoài vẫn tăng được `count`, nhưng code bên ngoài **không thể gán bậy `count = 999`** vì không nhìn thấy biến đó.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Xác định `this` trong method và arrow callback

**Lớp 1. Cú pháp tổng quát**

```js
const <objectName> = {
  <prop>: <value>,
  <methodName>() {
    // this trỏ tới <objectName> khi gọi <objectName>.<methodName>()
    return this.<prop>;
  },
};
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<methodName>()` | Phương thức viết gọn (method shorthand) của object | Có | Hàm thường (không phải `=>`) |
| `this.<prop>` | Đọc thuộc tính của đối tượng đang gọi phương thức | Có | Thuộc tính/method trên `<objectName>` |
| Callback `() => ...` bên trong | Giữ nguyên `this` của `<methodName>` | Khi dùng callback | Arrow function |

**Đọc từ trái sang phải**

```text
const user = { name: 'Leanne', greet() { return this.name } };
user.greet();
└─┬┘ └──┬──┘
  │     └─ Gọi hàm thông qua user -> this bên trong là user
Đối tượng đứng trước dấu chấm
```

**Lớp 3. Ví dụ chạy thật (`User` & `Todo`)**

```js
// Ví dụ 1: Method thường giữ đúng this khi gọi qua object
const team = {
  title: 'Frontend',
  members: ['Leanne', 'Ervin'],
  listMembers() {
    // Arrow function kế thừa `this` là `team`
    return this.members.map((member) => `${this.title}: ${member}`);
  },
};

console.log(team.listMembers());
// ['Frontend: Leanne', 'Frontend: Ervin']

// Ví dụ 2: Sửa lỗi mất `this` khi tách method bằng bind hoặc wrapper
const greetTeam = team.listMembers.bind(team);
console.log(greetTeam().length); // 2
```

### 3.2. Closure cơ bản (factory function giữ state riêng)

**Lớp 1. Cú pháp tổng quát**

```js
function <createFactory>(<initialValue>) {
  let <privateState> = <initialValue>;
  return {
    <action>() {
      <privateState> += 1;
      return <privateState>;
    },
  };
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `let <privateState>` | Biến nội bộ nằm trong scope hàm cha | Có | `let` hoặc `const` |
| `return { <action>() {} }` | Trả ra ngoài các hàm con sử dụng `<privateState>` | Có | Function đơn hoặc object gồm nhiều method |
| Closure | Mối liên kết giữ `<privateState>` sống sau khi hàm cha chạy xong | Tự động | Có sẵn trong JS |

**Đọc từ trái sang phải**

```text
const counter = createCounter(0);
counter.increment(); // Hàm con vẫn nhớ biến count nằm bên trong createCounter
└─┬───┘ └───┬─────┘
Instance   Gọi hàm đã giữ closure tới state riêng
```

**Lớp 3. Ví dụ chạy thật**

```js
// Ví dụ 1: Bộ đếm số todo hoàn thành không dùng biến global
function createTodoCounter(initial = 0) {
  let count = initial;

  return {
    increment() {
      count += 1;
      return count;
    },
    getValue() {
      return count;
    },
  };
}

const doneCounter = createTodoCounter(0);
console.log(doneCounter.increment()); // 1
console.log(doneCounter.increment()); // 2
console.log(doneCounter.getValue());  // 2
console.log(doneCounter.count);       // undefined (bị bảo vệ trong closure!)
```

> **Mẹo thực tế:** Mỗi lần gọi `createTodoCounter()`, JavaScript tạo ra **một closure hoàn toàn độc lập**. Hai bộ đếm `counterA` và `counterB` không bao giờ chia sẻ hay ghi đè biến `count` của nhau.

## 4. Lỗi thường gặp

### Lỗi 1: Dùng arrow function làm method trực tiếp trên object

**Sai:**

```js
const user = {
  name: 'Leanne',
  greet: () => `Hello, ${this.name}`, // this không phải là user!
};
console.log(user.greet()); // "Hello, undefined" (hoặc TypeError ở strict mode)
```

**Đúng:**

```js
const user = {
  name: 'Leanne',
  greet() {
    return `Hello, ${this.name}`;
  },
};
console.log(user.greet()); // "Hello, Leanne"
```

**Vì sao sai:** Arrow function không có `this` riêng; nó lấy `this` từ scope bao ngoài object `user`, vốn không có thuộc tính `name`.

### Lỗi 2: Tách method ra biến riêng rồi gọi làm mất `this`

**Sai:**

```js
const user = {
  name: 'Leanne',
  greet() {
    return `Hello, ${this.name}`;
  },
};
const sayHi = user.greet;
console.log(sayHi()); // TypeError: Cannot read properties of undefined
```

**Đúng:**

```js
const sayHi = user.greet.bind(user);
console.log(sayHi()); // "Hello, Leanne"
```

**Vì sao sai:** Khi gọi `sayHi()`, không còn `user.` đứng trước dấu ngoặc nên `this` trở thành `undefined`. Dùng `.bind(user)` (hoặc `() => user.greet()`) để khoá đúng ngữ cảnh.

### Lỗi 3: Nhầm lẫn giữa `this` trong hàm thường khi truyền làm callback

**Sai:**

```js
const prefixer = {
  prefix: 'Todo',
  formatAll(items) {
    return items.map(function (item) {
      return `${this.prefix}: ${item}`; // this bên trong function() bị mất!
    });
  },
};
```

**Đúng:**

```js
const prefixer = {
  prefix: 'Todo',
  formatAll(items) {
    return items.map((item) => `${this.prefix}: ${item}`);
  },
};
console.log(prefixer.formatAll(['Read', 'Code'])); // ['Todo: Read', 'Todo: Code']
```

**Vì sao sai:** Hàm thường truyền vào `.map()` được gọi độc lập nên không giữ `this` của `prefixer`. Arrow function kế thừa đúng `this` từ `formatAll`.

### Lỗi 4: Đọc biến block scope từ bên ngoài khối `if`

**Sai:**

```js
if (true) {
  const label = 'Active';
}
console.log(label); // ReferenceError: label is not defined
```

**Đúng:**

```js
let label = 'Inactive';
if (true) {
  label = 'Active';
}
console.log(label); // "Active"
```

**Vì sao sai:** Biến khai báo bằng `const`/`let` bên trong `{}` chỉ tồn tại trong block đó. Nếu cần dùng bên ngoài, hãy khai báo ở scope cha trước khối `if`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **`const` / `let`** tuân theo **block scope `{}`**; không lọt ra ngoài `if`/`for`.
- Với hàm thường, **`this`** được quyết định bởi **đối tượng đứng trước dấu chấm lúc gọi hàm**.
- **Arrow function** không có `this` riêng — tránh dùng làm method chính trên object, nhưng **rất lý tưởng** làm callback bên trong method.
- Dùng **`.bind(obj)`** khi cần tách một method ra truyền riêng mà vẫn giữ đúng `this`.
- **Closure** giúp hàm con nhớ biến của hàm cha, tạo **state riêng an toàn** mà không cần biến toàn cục.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) — Giải thích chính thức về lexical scoping, cơ chế closure và ví dụ che giấu biến nội bộ.
- [MDN: this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this) — Quy tắc xác định `this` ở hàm thường, method, strict mode và arrow function.
