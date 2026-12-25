---
title: "Mảng và phương thức hằng ngày (map, filter, find, reduce)"
navTitle: "Arrays"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 5
goals:
  - "Biết chọn đúng phương thức mảng: map để biến đổi, filter để lọc, find để tìm 1 phần tử, reduce để gom về 1 giá trị."
  - "Phân biệt rõ phương thức không làm đổi mảng gốc (immutable) với phương thức sửa trực tiếp mảng gốc (push, splice, sort)."
  - "Sử dụng thêm some, every, includes cho các câu hỏi kiểm tra nhanh trả về boolean."
docs:
  - label: "MDN: Array"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array"
quiz:
  - question: "Phương thức nào trả về mảng MỚI có cùng số lượng phần tử với mảng gốc sau khi biến đổi từng phần tử?"
    options: ["filter()", "map()", "find()", "reduce()"]
    answer: 1
    explanation: "map() biến đổi từng phần tử theo callback và luôn trả về mảng mới có cùng độ dài với mảng gốc (ví dụ lấy mảng chỉ gồm tên user)."
  - question: "Phương thức find() trả về gì nếu không có phần tử nào thoả điều kiện?"
    options: ["[] (mảng rỗng)", "null", "undefined", "-1"]
    answer: 2
    explanation: "filter() luôn trả mảng (không khớp thì []), còn find() chỉ trả phần tử đầu tiên khớp hoặc undefined nếu không tìm thấy."
  - question: "Vì sao luôn nên truyền initialValue (ví dụ 0) làm tham số thứ hai cho reduce()?"
    options: ["Để reduce() chạy nhanh gấp đôi", "Để tránh lỗi TypeError khi mảng rỗng và đảm bảo kiểu dữ liệu của bộ tích luỹ (accumulator) rõ ràng", "Vì thiếu tham số thứ hai là lỗi cú pháp", "Để reduce() tự động sắp xếp mảng"]
    answer: 1
    explanation: "Nếu mảng rỗng mà không có initialValue, reduce() sẽ ném TypeError: Reduce of empty array with no initial value."
---

## 1. Mục tiêu bài học

- **Dùng thành thạo** 4 phương thức mảng cốt lõi hằng ngày: **`map`**, **`filter`**, **`find`**, **`reduce`**.
- **Nhận biết** khi nào nên dùng thêm **`some`**, **`every`**, **`includes`** để code kiểm tra ngắn gọn hơn vòng lặp.
- **Phân biệt** rõ phương thức **tạo mảng mới** (không sửa mảng gốc) với phương thức **làm biến đổi trực tiếp mảng gốc** (*mutating*) như `push`, `splice`, `sort`.

## 2. Giải thích

### Vì sao phương thức mảng quan trọng hơn vòng lặp `for` trong frontend?

Hầu hết dữ liệu hiển thị trên giao diện web (danh sách `users`, `posts`, `todos`, giỏ hàng) đều ở dạng **mảng** (*array*). Nếu viết `for` cho mọi thao tác lọc, đổi định dạng, tìm kiếm, bạn sẽ phải tự tạo mảng tạm `const result = []`, đẩy phần tử bằng `result.push(...)` và đọc khá dài. Các phương thức mảng (*array methods*) như **`map`**, **`filter`**, **`find`**, **`reduce`** biến ý định của bạn thành **1 dòng rõ nghĩa** và giữ nguyên mảng gốc an toàn.

Hãy tưởng tượng mảng giống như một **khay nguyên liệu trong bếp**. **`map`** là cắt/chế biến từng miếng (số miếng giữ nguyên, chỉ đổi hình dạng). **`filter`** là nhặt ra những miếng đạt chuẩn vào khay mới. **`find`** là tìm đúng **1 miếng đầu tiên** thoả yêu cầu rồi dừng ngay. Còn **`reduce`** là cho tất cả vào nồi nấu chung để ra **1 kết quả duy nhất** (một con số tổng, hoặc một object gom nhóm).

### Bảng so sánh: 7 phương thức mảng dùng hằng ngày

| Phương thức | Trả về gì? | Độ dài mảng mới | Sửa mảng gốc? |
| --- | --- | --- | --- |
| `map(fn)` | Mảng mới đã biến đổi | Bằng mảng gốc | Không |
| `filter(fn)` | Mảng mới gồm các phần tử khớp | Nhỏ hơn hoặc bằng | Không |
| `find(fn)` | **1 phần tử đầu tiên** khớp (hoặc `undefined`) | — | Không |
| `reduce(fn, init)` | **1 giá trị bất kỳ** (số, object, mảng...) | — | Không |
| `some(fn)` | `true` nếu **ít nhất 1** phần tử khớp | — | Không |
| `every(fn)` | `true` nếu **tất cả** phần tử khớp | — | Không |
| `includes(val)` | `true` nếu mảng chứa giá trị `val` | — | Không |

### Cẩn trọng với phương thức làm đổi mảng gốc (*mutating*)

Một số phương thức cũ như **`push`**, **`pop`**, **`splice`**, **`reverse`**, **`sort`** sẽ **sửa trực tiếp mảng gốc**. Trong React/Vue hoặc khi nhiều hàm cùng dùng chung một mảng dữ liệu, sửa trực tiếp mảng gốc rất dễ gây bug khó đoán. Nếu cần sắp xếp mà vẫn giữ nguyên mảng gốc, hãy tạo bản sao trước bằng spread (`[...items].sort(...)`).

### Có thể nối chuỗi (*chaining*) các phương thức

Vì `filter` và `map` đều trả về mảng mới, bạn có thể nối tiếp chúng theo từng bước dễ đọc: lọc trước bằng `filter` để giảm số phần tử, rồi mới biến đổi bằng `map`.

## 3. Cú pháp (theo 3 lớp)

### 3.1. `map`, `filter` và `find`

**Lớp 1. Cú pháp tổng quát**

```js
const <mapped> = <array>.map((<item>) => <transformedItem>);
const <filtered> = <array>.filter((<item>) => <booleanCondition>);
const <found> = <array>.find((<item>) => <booleanCondition>);
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<array>` | Mảng nguồn cần xử lý (không bị thay đổi) | Có | Mảng JS bất kỳ |
| `.map` / `.filter` / `.find` | Tên phương thức chọn theo mục đích biến đổi / lọc / tìm | Có | Method của `Array` |
| `(<item>) => ...` | Hàm callback chạy cho từng phần tử | Có | Arrow function hoặc function |
| `<transformedItem>` | Giá trị mới thay thế cho `<item>` trong mảng kết quả | Có (với `map`) | Giá trị bất kỳ |
| `<booleanCondition>` | Điều kiện giữ lại / chọn phần tử | Có (với `filter`/`find`) | Biểu thức trả `true`/`false` |

**Đọc từ trái sang phải**

```text
const activeNames = users.filter((u) => u.active).map((u) => u.name);
                    └─┬─┘ └──────────┬──────────┘ └───────┬────────┘
                 Mảng gốc     Lọc user đang active   Lấy riêng tên từng user
```

**Lớp 3. Ví dụ chạy thật (`Todo` & `User`)**

```js
const todos = [
  { id: 1, title: 'Learn map', completed: true },
  { id: 2, title: 'Learn filter', completed: false },
  { id: 3, title: 'Learn reduce', completed: false },
];

// map: lấy danh sách tiêu đề
const titles = todos.map((todo) => todo.title);
// ['Learn map', 'Learn filter', 'Learn reduce']

// filter: giữ lại việc chưa xong
const pending = todos.filter((todo) => !todo.completed);
// 2 object chưa hoàn thành

// find: tìm đúng 1 việc theo id (có thể trả undefined!)
const target = todos.find((todo) => todo.id === 2);
console.log(titles.length, pending.length, target?.title); // 3 2 "Learn filter"
```

### 3.2. `reduce` và các phương thức kiểm tra (`some`, `every`, `includes`)

**Lớp 1. Cú pháp tổng quát**

```js
const <result> = <array>.reduce((<accumulator>, <item>) => {
  return <nextAccumulator>;
}, <initialValue>);
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<accumulator>` | Biến tích luỹ giữ kết quả cộng dồn qua từng lượt | Có | Số, mảng, object, chuỗi... |
| `<item>` | Phần tử hiện tại đang duyệt | Có | Phần tử của `<array>` |
| `return <nextAccumulator>` | Giá trị tích luỹ mới truyền sang lượt kế tiếp | Có | Cùng kiểu với `<initialValue>` |
| `<initialValue>` | Giá trị khởi tạo ban đầu cho `<accumulator>` | **Rất nên có** | `0`, `{}`, `[]`, `''`... |

**Đọc từ trái sang phải**

```text
const total = prices.reduce((sum, price) => sum + price, 0);
              └─┬──┘        └────┬─────┘    └────┬────┘  │
           Mảng nguồn   Tích luỹ & phần tử  Cộng dồn   Giá trị đầu
```

**Lớp 3. Ví dụ chạy thật**

```js
const cart = [
  { name: 'Keyboard', price: 850000, inStock: true },
  { name: 'Mouse', price: 450000, inStock: true },
  { name: 'Monitor', price: 3200000, inStock: false },
];

// reduce: tính tổng tiền các món còn hàng
const totalPrice = cart
  .filter((item) => item.inStock)
  .reduce((sum, item) => sum + item.price, 0);

// Thêm phần tử không sửa mảng gốc (immutable)
const updatedCart = [...cart, { name: 'Headset', price: 600000, inStock: true }];

// Kiểm tra nhanh bằng some / every / includes
const hasOutOfStock = cart.some((item) => !item.inStock); // true
const allInStock = cart.every((item) => item.inStock);    // false
const tags = ['js', 'web', 'frontend'];
const hasJs = tags.includes('js');                        // true

console.log(totalPrice, updatedCart.length, hasOutOfStock, allInStock, hasJs);
```

> **Mẹo dùng `reduce`:** Nếu bạn chỉ cần biến đổi mảng thành mảng khác, dùng **`map`**. Nếu chỉ cần lọc, dùng **`filter`**. Chỉ dùng **`reduce`** khi thật sự cần gom mảng thành **một con số tổng** hoặc **một object thống kê**.

## 4. Lỗi thường gặp

### Lỗi 1: Quên `return` bên trong callback của `map` hoặc `filter`

**Sai:**

```js
const nums = [1, 2, 3];
const doubled = nums.map((n) => {
  n * 2; // Thiếu return!
});
console.log(doubled); // [undefined, undefined, undefined]
```

**Đúng:**

```js
const nums = [1, 2, 3];
const doubled = nums.map((n) => n * 2);
console.log(doubled); // [2, 4, 6]
```

**Vì sao sai:** Dùng `{}` trong arrow function bắt buộc có `return`. Không có `return`, mọi phần tử đều bị biến thành `undefined`.

### Lỗi 2: Gọi thuộc tính ngay trên kết quả `find()` mà không kiểm tra `undefined`

**Sai:**

```js
const users = [{ id: 1, name: 'Leanne' }];
const user = users.find((u) => u.id === 99);
console.log(user.name); // TypeError: Cannot read properties of undefined!
```

**Đúng:**

```js
const users = [{ id: 1, name: 'Leanne' }];
const user = users.find((u) => u.id === 99);
console.log(user ? user.name : 'Không tìm thấy'); // "Không tìm thấy"
```

**Vì sao sai:** Khi không có phần tử nào khớp, `find()` trả về `undefined`. Hãy luôn kiểm tra trước khi truy cập thuộc tính của kết quả (hoặc dùng `user?.name`, sẽ học kỹ ở bài 06).

### Lỗi 3: Gọi `reduce()` thiếu `initialValue`

**Sai:**

```js
const emptyPrices = [];
const total = emptyPrices.reduce((sum, price) => sum + price); // TypeError!
```

**Đúng:**

```js
const emptyPrices = [];
const total = emptyPrices.reduce((sum, price) => sum + price, 0);
console.log(total); // 0
```

**Vì sao sai:** Không có `initialValue`, JavaScript lấy phần tử đầu tiên làm `sum`. Với mảng rỗng, không có phần tử đầu nên chương trình ném lỗi ngay.

### Lỗi 4: Dùng `sort()` trực tiếp làm thay đổi mảng gốc (và xếp số sai thứ tự)

**Sai:**

```js
const scores = [10, 2, 30];
const sorted = scores.sort(); // [10, 2, 30] -> xếp theo chuỗi chữ cái, VÀ sửa luôn scores!
```

**Đúng:**

```js
const scores = [10, 2, 30];
const sorted = [...scores].sort((a, b) => a - b); // [2, 10, 30]
console.log(scores, sorted); // [10, 2, 30] [2, 10, 30]
```

**Vì sao sai:** `sort()` mặc định chuyển phần tử thành chuỗi để so sánh (`'10'` đứng trước `'2'`) và sửa trực tiếp mảng gốc. Hãy sao chép bằng `[...scores]` và truyền hàm so sánh `(a, b) => a - b`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **`map`** biến đổi từng phần tử → mảng mới cùng độ dài; **`filter`** lọc giữ lại phần tử khớp → mảng mới ngắn hơn hoặc bằng.
- **`find`** trả về phần tử đầu tiên khớp hoặc **`undefined`** — luôn kiểm tra trước khi đọc thuộc tính.
- **`reduce`** gom mảng về 1 giá trị duy nhất — luôn truyền **`initialValue`** (như `0`, `{}`, `[]`).
- Dùng **`some`**, **`every`**, **`includes`** cho các câu hỏi trả về `true`/`false`.
- Sao chép mảng (`[...arr]`) trước khi gọi các hàm sửa mảng gốc như **`sort()`**, **`reverse()`**, **`splice()`**.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) — Tra cứu chính thức toàn bộ phương thức `map`, `filter`, `find`, `reduce`, `some`, `every`, `includes`, `sort` và phân loại mutating/copying.
