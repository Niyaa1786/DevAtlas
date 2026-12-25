---
title: "Vòng lặp (for, for...of, while) và điều khiển luồng (break/continue)"
navTitle: "Loops"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 3
goals:
  - "Chọn đúng loại vòng lặp cho từng tình huống: for khi cần chỉ số, for...of khi duyệt giá trị, while khi số lần lặp chưa biết trước."
  - "Điều khiển luồng lặp an toàn bằng break và continue mà không rơi vào vòng lặp vô hạn."
  - "Phân biệt rõ for...of (duyệt mảng/chuỗi) với for...in (duyệt key của object)."
docs:
  - label: "MDN: Loops and iteration"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration"
quiz:
  - question: "Vòng lặp nào được khuyến nghị dùng hằng ngày để duyệt từng phần tử trong một mảng users?"
    options: ["for...in", "for...of", "while (true)", "switch"]
    answer: 1
    explanation: "for...of duyệt trực tiếp giá trị từng phần tử của mảng/chuỗi/iterable, code gọn và không bị nhầm với chỉ số dạng chuỗi hay thuộc tính kế thừa như for...in."
  - question: "Từ khoá continue trong vòng lặp làm gì?"
    options: ["Dừng hẳn toàn bộ vòng lặp ngay lập tức", "Bỏ qua phần còn lại của lần lặp hiện tại và chuyển sang lần lặp kế tiếp", "Quay lại từ đầu vòng lặp với i = 0", "Tạm dừng 1 giây rồi chạy tiếp"]
    answer: 1
    explanation: "continue chỉ bỏ qua lượt hiện tại (ví dụ bỏ qua các todo đã hoàn thành), trong khi break mới thoát hẳn khỏi vòng lặp."
  - question: "Vì sao vòng lặp while rất dễ gây treo trình duyệt nếu viết thiếu bước cập nhật?"
    options: ["Vì while không hỗ trợ mảng", "Vì nếu điều kiện luôn true và biến đếm không đổi, vòng lặp sẽ chạy vô hạn", "Vì while luôn chạy ít nhất 1000 lần", "Vì while tự động khoá biến const"]
    answer: 1
    explanation: "Khác với for có ô cập nhật i++ ngay ở dòng đầu, while yêu cầu bạn tự cập nhật biến điều kiện bên trong thân vòng lặp để có điểm dừng."
---

## 1. Mục tiêu bài học

- **Chọn** đúng vòng lặp dùng hằng ngày: **`for`** (khi cần chỉ số `i`), **`for...of`** (khi duyệt từng phần tử của mảng/chuỗi) và **`while`** (khi chưa biết trước số lần lặp).
- **Điều khiển** luồng lặp gọn gàng bằng **`break`** (dừng hẳn) và **`continue`** (bỏ qua lượt hiện tại).
- **Phân biệt** rõ **`for...of`** (giá trị) với **`for...in`** (tên key của object) để không duyệt nhầm kiểu dữ liệu.

## 2. Giải thích

### Vòng lặp là gì và vì sao cần đến nó?

Trong thực tế, dữ liệu trên web hiếm khi chỉ có một `user` hay một `todo`. Bạn thường nhận về một danh sách 20 bài viết (`posts`), 50 công việc (`todos`) hoặc 100 người dùng (`users`). Nếu viết lặp đi lặp lại `console.log(users[0].name)`, `console.log(users[1].name)`... code vừa dài vừa vỡ ngay khi danh sách có 21 phần tử. **Vòng lặp** (*loop*) cho phép bạn viết **một đoạn xử lý duy nhất** và yêu cầu JavaScript tự lặp qua từng phần tử cho đến khi hết.

Hãy tưởng tượng một **nhân viên thu ngân quét mã vạch ở siêu thị**. Mỗi món hàng trên băng chuyền đi qua cùng một thao tác: quét mã, cộng tiền, chuyển sang món tiếp theo. Bạn biết trước số lượt quét (đếm từ 1 đến 10) thì giống **`for`**. Quét lần lượt từng món đặt trong giỏ mà không cần bận tâm món thứ mấy thì giống **`for...of`**. Cứ tiếp tục quét "miễn là trên băng chuyền còn hàng" thì giống **`while`**. Nếu gặp món khách đổi ý không mua nữa thì bỏ qua (**`continue`**); nếu máy in hoá đơn hết giấy thì dừng cả lượt quét (**`break`**).

### So sánh nhanh: `for`, `for...of`, `while` và `for...in`

| Loại vòng lặp | Duyệt / Điều kiện | Khi nào nên dùng | Lưu ý quan trọng |
| --- | --- | --- | --- |
| `for` | Chỉ số `i` từ `0` đến `n - 1` | Cần vị trí `i`, duyệt ngược, hoặc nhảy bước `i += 2` | Dễ sai dấu `<` thành `<=` (vượt biên mảng) |
| `for...of` | Giá trị từng phần tử | **Mặc định** khi duyệt `array`, `string`, `Set`, `Map` | Dùng `const` cho biến phần tử mỗi lượt |
| `while` | Điều kiện truthy | Chưa biết trước số lần lặp (đến khi đạt ngưỡng) | Bắt buộc cập nhật điều kiện bên trong |
| `for...in` | Tên thuộc tính (*key*) | Chỉ dùng khi cần duyệt **key của object** | **Tránh dùng cho mảng** (trả `i` dạng chuỗi) |

### Điều khiển luồng bằng `break` và `continue`

Hai từ khoá này giúp vòng lặp tránh làm việc thừa:

- **`break`**: thoát ngay khỏi vòng lặp gần nhất. Thường dùng khi bạn **đã tìm thấy** thứ cần tìm (ví dụ tìm thấy `user` có `id === 5`) và không cần quét phần còn lại nữa.
- **`continue`**: bỏ qua phần code bên dưới trong lượt hiện tại, nhảy ngay sang lượt kế tiếp. Thường dùng để **lọc sớm** những phần tử không hợp lệ (ví dụ bỏ qua `todo` đã hoàn thành `todo.completed`).

### Khi nào nên chuyển từ vòng lặp sang phương thức mảng?

Ở bài học về mảng sau này, bạn sẽ gặp `map`, `filter`, `find` và `reduce`. Quy tắc thực tế rất đơn giản: khi cần **biến đổi** hoặc **lọc** mảng thành mảng mới, hãy ưu tiên phương thức mảng cho ngắn gọn. Khi cần **dừng sớm** bằng `break`, xử lý logic nhiều bước, hoặc chạy tác vụ tuần tự (`await` từng lượt), **`for...of`** vẫn là lựa chọn rõ ràng và mạnh mẽ nhất.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Vòng lặp `for` truyền thống và `for...of`

**Lớp 1. Cú pháp tổng quát**

```js
for (let <index> = 0; <index> < <array>.length; <index>++) {
  <handleItemByIndex>
}

for (const <item> of <iterable>) {
  <handleItem>
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `let <index> = 0` | Khởi tạo biến đếm (chỉ số mảng luôn bắt đầu từ `0`) | Có (với `for`) | `let` (vì biến sẽ tăng mỗi lượt) |
| `<index> < <array>.length` | Điều kiện để tiếp tục lặp | Có (với `for`) | Biểu thức boolean |
| `<index>++` | Bước cập nhật sau mỗi lượt lặp (tăng 1) | Có (với `for`) | `++`, `--`, `+= 2`... |
| `const <item> of <iterable>` | Lấy trực tiếp giá trị từng phần tử ở mỗi lượt | Có (với `for...of`) | Mảng, chuỗi, iterable |
| `{ ... }` | Khối lệnh chạy lặp lại | Có | Một hoặc nhiều câu lệnh JS |

**Đọc từ trái sang phải**

```text
for (const todo of todos) { console.log(todo.title) }
│    └────┬────┘ │ └─┬─┘    └──────────┬───────────┘
│  Mỗi phần tử   │  Mảng nguồn         │
│  của lượt này  │              Chạy 1 lần cho mỗi todo
Từ khoá lặp   Duyệt giá trị
```

**Lớp 3. Ví dụ chạy thật (`User` & `Todo`)**

```js
// Ví dụ 1: Duyệt từng phần tử bằng for...of kết hợp continue
const todos = [
  { id: 1, title: 'Read MDN docs', completed: true },
  { id: 2, title: 'Practice loops', completed: false },
  { id: 3, title: 'Build mini quiz', completed: false },
];

for (const todo of todos) {
  if (todo.completed) continue; // Bỏ qua việc đã xong
  console.log(`Todo: ${todo.title}`);
}

// Ví dụ 2: Dùng for khi cần hiển thị số thứ tự (index)
const users = ['Leanne', 'Ervin', 'Clementine'];
for (let i = 0; i < users.length; i++) {
  console.log(`${i + 1}. ${users[i]}`);
}
```

### 3.2. Vòng lặp `while` và `break`

**Lớp 1. Cú pháp tổng quát**

```js
while (<condition>) {
  <loopBody>
  if (<stopCondition>) {
    break;
  }
  <updateConditionVariable>
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<condition>` | Điều kiện kiểm tra **trước** mỗi lượt lặp | Có | Biểu thức boolean hoặc truthy/falsy |
| `<loopBody>` | Code thực thi khi điều kiện còn đúng | Có | Một hoặc nhiều câu lệnh JS |
| `if (<stopCondition>) break;` | Điểm thoát khẩn cấp khi đã đạt mục tiêu sớm | Không | Câu lệnh điều kiện + `break` |
| `<updateConditionVariable>` | Thay đổi giá trị biến điều kiện để tiến tới lúc dừng | Bắt buộc về logic | Phép gán, tăng/giảm, pop phần tử... |

**Đọc từ trái sang phải**

```text
while (attempts < maxAttempts) { attempts++ }
│      └──────────┬──────────┘   └────┬─────┘
│     Kiểm tra trước mỗi lượt    Tăng biến đếm
Từ khoá lặp theo điều kiện       để đảm bảo có điểm dừng
```

**Lớp 3. Ví dụ chạy thật**

```js
// Ví dụ 1: Thử lại tối đa 3 lần bằng while + break
const maxAttempts = 3;
let attempts = 0;
let isConnected = false;

while (attempts < maxAttempts) {
  attempts += 1;
  console.log(`Đang kết nối lần ${attempts}...`);
  if (attempts === 2) {
    isConnected = true;
    break; // Kết nối thành công ở lần 2 -> dừng ngay
  }
}
console.log('Trạng thái:', isConnected); // true

// Ví dụ 2: So sánh ngắn với for...in khi duyệt key của object
const user = { name: 'Leanne', role: 'admin' };
for (const key in user) {
  console.log(`${key}: ${user[key]}`);
}
```

> **Mẹo chọn biến lặp:** Trong `for...of`, bạn vẫn dùng được **`const`** (ví dụ `for (const todo of todos)`) vì mỗi lượt lặp tạo ra một binding `todo` mới riêng biệt — không phải gán lại biến cũ.

## 4. Lỗi thường gặp

### Lỗi 1: Dùng `<=` thay vì `<` gây truy cập ngoài biên mảng (*off-by-one*)

**Sai:**

```js
const users = ['Leanne', 'Ervin'];
for (let i = 0; i <= users.length; i++) {
  console.log(users[i].toUpperCase()); // Lượt i = 2: users[2] là undefined -> TypeError!
}
```

**Đúng:**

```js
const users = ['Leanne', 'Ervin'];
for (let i = 0; i < users.length; i++) {
  console.log(users[i].toUpperCase()); // Chỉ chạy i = 0, 1
}
```

**Vì sao sai:** Mảng có `length === 2` chỉ có các chỉ số hợp lệ là `0` và `1`. Viết `i <= users.length` sẽ chạy thêm lượt `i = 2`, truy cập phần tử không tồn tại `undefined`.

### Lỗi 2: Quên cập nhật biến điều kiện trong `while` (vòng lặp vô hạn)

**Sai:**

```js
let count = 0;
while (count < 3) {
  console.log('Lần', count); // Quên count++ -> treo tab trình duyệt!
}
```

**Đúng:**

```js
let count = 0;
while (count < 3) {
  console.log('Lần', count);
  count += 1;
}
```

**Vì sao sai:** Biến `count` mãi bằng `0` nên `count < 3` luôn `true`. Vòng lặp không bao giờ dừng và chiếm trọn luồng chính (*main thread*).

### Lỗi 3: Dùng `for...in` để duyệt mảng

**Sai:**

```js
const scores = [10, 20, 30];
for (const item in scores) {
  console.log(item + 5); // "05", "15", "25" — item là chuỗi index, không phải số điểm!
}
```

**Đúng:**

```js
const scores = [10, 20, 30];
for (const score of scores) {
  console.log(score + 5); // 15, 25, 35
}
```

**Vì sao sai:** `for...in` duyệt **tên thuộc tính (key)** ở dạng chuỗi (`'0'`, `'1'`, `'2'`), không phải giá trị phần tử. Với mảng, hãy luôn dùng `for...of`.

### Lỗi 4: Khai báo `const` cho biến đếm `i` trong `for`

**Sai:**

```js
for (const i = 0; i < 3; i++) {
  console.log(i); // TypeError: Assignment to constant variable!
}
```

**Đúng:**

```js
for (let i = 0; i < 3; i++) {
  console.log(i);
}
```

**Vì sao sai:** Phép `i++` gán lại giá trị mới cho chính biến `i` sau mỗi lượt. Vì vậy biến đếm trong `for` bắt buộc dùng `let`, còn biến phần tử trong `for...of` dùng `const`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- Dùng **`for...of`** làm mặc định khi duyệt giá trị trong mảng hoặc chuỗi (dùng `const` cho biến phần tử).
- Dùng **`for`** (với `let i = 0; i < arr.length; i++`) khi cần chỉ số `i` hoặc duyệt bước nhảy đặc biệt.
- Dùng **`while`** khi chưa biết trước số lần lặp và luôn kiểm tra chắc chắn biến điều kiện được cập nhật.
- Dùng **`break`** để dừng sớm vòng lặp, **`continue`** để bỏ qua lượt hiện tại.
- Chỉ dùng **`for...in`** để duyệt key của object — tránh dùng cho mảng.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Loops and iteration](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration) — Tài liệu chính thức về `for`, `while`, `do...while`, `for...of`, `for...in`, `break` và `continue`.
