---
title: "Iterators và Generators (Symbol.iterator, function* và yield)"
navTitle: "Iterators and generators"
level: advanced
course: javascript
part: "Part B: Nâng cao"
order: 15
goals:
  - "Hiểu giao thức Iterator ({ value, done }) và Iterable ([Symbol.iterator]) đứng sau vòng lặp for...of."
  - "Viết được Generator function (function* / yield) để sinh chuỗi dữ liệu lười (lazy evaluation) tiết kiệm bộ nhớ."
  - "Biết dừng và tái sử dụng chuỗi giá trị mà không cần tạo sẵn cả mảng lớn trong RAM."
docs:
  - label: "MDN: Iterators and generators"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators"
quiz:
  - question: "Phương thức next() của một Iterator trả về đối tượng có hai thuộc tính nào?"
    options: ["{ key, index }", "{ value, done }", "{ data, error }", "{ current, finished }"]
    answer: 1
    explanation: "Theo chuẩn Iterator protocol, next() luôn trả { value, done }, trong đó done là boolean báo đã duyệt hết hay chưa."
  - question: "Điều gì xảy ra khi bạn gọi một Generator function (ví dụ const gen = idGenerator())?"
    options: ["Toàn bộ thân hàm chạy xong ngay lập tức", "Hàm chưa chạy dòng nào mà trả về một Generator object chờ lệnh .next() hoặc for...of", "Tự động tạo vòng lặp vô hạn làm treo trình duyệt", "Báo lỗi vì thiếu từ khoá return"]
    answer: 1
    explanation: "Generator chạy theo từng bước: mỗi lần gọi gen.next(), hàm chỉ chạy đến từ khoá yield kế tiếp rồi tạm dừng."
  - question: "Vì sao một Generator đã duyệt hết (done: true) không dùng lại được trong vòng lặp for...of thứ hai?"
    options: ["Vì for...of chỉ chấp nhận mảng", "Vì Generator là iterator dùng 1 lần (single-use); khi cạn, cần gọi lại hàm generator để tạo instance mới", "Vì yield xoá biến khỏi bộ nhớ", "Vì JavaScript cấm lặp quá 1 lần"]
    answer: 1
    explanation: "Trạng thái con trỏ bên trong Generator đã ở cuối chuỗi. Muốn duyệt lại từ đầu, hãy gọi lại hàm tạo generator mới."
---

## 1. Mục tiêu bài học

- **Hiểu** hai giao thức đứng sau `for...of` và toán tử spread `...`: **Iterator** (`next()`) và **Iterable** (`[Symbol.iterator]`).
- **Viết được** **Generator function (`function*`)** dùng **`yield`** để tạm dừng và tiếp tục hàm theo nhu cầu (*lazy evaluation*).
- **Ứng dụng** vào các bài toán thực tế như tạo bộ sinh ID vô hạn an toàn hoặc duyệt dữ liệu phân đoạn mà không tốn RAM.

## 2. Giải thích

### Iterator và Generator giải quyết vấn đề gì?

Bình thường, muốn tạo danh sách 1.000.000 số để duyệt qua từng số, bạn phải cấp phát sẵn cả mảng 1.000.000 phần tử trong bộ nhớ — rất tốn RAM nếu bạn chỉ cần lấy đúng 5 số đầu tiên. **Iterator** và **Generator** cho phép bạn **sản xuất từng giá trị một đúng lúc người dùng cần** (*lazy evaluation*): lấy 1 cái, dừng chờ, khi nào hỏi tiếp mới tính tiếp.

Hãy tưởng tượng một **máy lấy số thứ tự ở ngân hàng**. Máy **không in sẵn** 10.000 tờ giấy rồi chất đầy bàn; nó chỉ nhớ con số hiện tại. Mỗi khi khách bấm nút (**`.next()`**), máy in ra đúng **1 tờ số mới** (**`yield`**) kèm trạng thái còn giấy hay không (**`done`**) rồi lại ngủ chờ lượt bấm tiếp theo.

### Bảng so sánh: Mảng thường vs Generator

| Tiêu chí | Mảng (`Array`) | Generator (`function*`) |
| --- | --- | --- |
| Thời điểm tính giá trị | Tính **tất cả ngay lập tức** (eager) | Chỉ tính **khi gọi `.next()`** (lazy) |
| Bộ nhớ cho chuỗi lớn | Tốn RAM tỷ lệ thuận với độ dài | Rất nhỏ (chỉ giữ trạng thái hiện tại) |
| Duyệt lại nhiều lần | Được | Không (phải gọi lại hàm `genFn()`) |
| Dùng với `for...of` / `[...]` | Được | Được (vì Generator cũng là Iterable) |

### Giao thức đứng sau `for...of`

Bất kỳ đối tượng nào có phương thức `[Symbol.iterator]()` trả về một đối tượng có hàm `next()` (trả `{ value, done }`) đều dùng được với **`for...of`**, **spread `[...obj]`** và **array destructuring**. Đó là lý do `Array`, `String`, `Set`, `Map` đều lặp bằng `for...of` mượt mà như nhau.

### Khi nào nên (và không nên) dùng Generator?

Dùng Generator khi cần **chuỗi dữ liệu vô hạn** (sinh ID, số trang, retry delay), **tạo custom iterable** gọn nhẹ thay vì viết tay object `[Symbol.iterator]`. Với dữ liệu nhỏ thông thường (vài chục đến vài nghìn `todos`/`users`), mảng thường kèm `map`/`filter` vẫn đơn giản và dễ đọc hơn nhiều.

Một mẫu rất thực tế khi làm việc với generator vô hạn là viết thêm hàm tiện ích `take(iterable, limit)` chỉ rút đúng số phần tử bạn cần rồi dừng. Nhờ kết hợp `yield` và `for...of`, toàn bộ pipeline chạy đúng theo cơ chế kéo (*pull-based*): không tính dư một bước nào.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Generator function (`function*` và `yield`)

**Lớp 1. Cú pháp tổng quát**

```js
function* <generatorName>(<params>) {
  yield <firstValue>;
  yield <secondValue>;
}

const <gen> = <generatorName>(<args>);
const { value, done } = <gen>.next();
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `function*` | Dấu hoa thị `*` đánh dấu đây là generator function | Có | `function* name()` hoặc `function *name()` |
| `yield <value>` | Tạm dừng hàm và trả `<value>` ra ngoài cho `.next()` | Có | Biểu thức JS bất kỳ |
| `<gen>.next()` | Chạy tiếp đến `yield` kế tiếp, trả `{ value, done }` | Có | Không cần đối số (hoặc truyền giá trị) |

**Đọc từ trái sang phải**

```text
function* createId(start = 1) { let id = start; while (true) { yield id++ } }
└────┬──┘ └──┬───┘                                             └────┬────┘
Generator  Tên hàm                            Trả id rồi tạm dừng chờ lần next() sau
```

**Lớp 3. Ví dụ chạy thật (ID generator & `for...of`)**

```js
// Bộ sinh ID tăng dần không bao giờ làm treo máy dù có while (true)
function* createIdGenerator(start = 1) {
  let current = start;
  while (true) {
    yield `todo-${current++}`;
  }
}

const todoIds = createIdGenerator(101);
console.log(todoIds.next()); // { value: 'todo-101', done: false }
console.log(todoIds.next()); // { value: 'todo-102', done: false }
console.log(todoIds.next()); // { value: 'todo-103', done: false }

// Generator hữu hạn dùng trực tiếp với for...of và spread
function* countSteps(max) {
  for (let i = 1; i <= max; i++) {
    yield i;
  }
}
console.log([...countSteps(3)]); // [1, 2, 3]
```

### 3.2. Tự tạo Iterable bằng `[Symbol.iterator]`

**Lớp 1. Cú pháp tổng quát**

```js
const <iterableObj> = {
  *[Symbol.iterator]() {
    yield <item1>;
    yield <item2>;
  },
};
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `*[Symbol.iterator]()` | Dùng method generator làm hàm khởi tạo iterator chuẩn | Có | Symbol có sẵn của JS |
| `yield <item>` | Lần lượt phát ra từng phần tử khi dùng `for...of` | Có | Giá trị bất kỳ |

**Đọc từ trái sang phải**

```text
const list = { items: ['a', 'b'], *[Symbol.iterator]() { yield* this.items } };
                                  └────────┬─────────┘   └───┬────────────┘
                            Cài giao thức Iterable     Uỷ quyền phát từng phần tử
```

**Lớp 3. Ví dụ chạy thật (`TodoBoard`)**

```js
const todoBoard = {
  urgent: ['Fix API timeout'],
  normal: ['Write unit tests', 'Update docs'],
  *[Symbol.iterator]() {
    yield* this.urgent;
    yield* this.normal;
  },
};

// Dùng được ngay với for...of và spread [...]
for (const task of todoBoard) {
  console.log('Task:', task);
}
console.log([...todoBoard]); // ['Fix API timeout', 'Write unit tests', 'Update docs']

// Rút an toàn N phần tử đầu tiên từ bất kỳ iterable nào
function take(iterable, limit) {
  const result = [];
  for (const item of iterable) {
    result.push(item);
    if (result.length >= limit) break;
  }
  return result;
}
console.log(take(createIdGenerator(1), 3)); // ['todo-1', 'todo-2', 'todo-3']
```

> **Mẹo dùng `yield*`:** Dấu sao sau `yield*` cho phép **chuyển tiếp** toàn bộ phần tử của một mảng hoặc generator khác, giúp code gọn hơn hẳn việc viết vòng lặp `for...of` rồi `yield` từng cái.

## 4. Lỗi thường gặp

### Lỗi 1: Dùng spread `[...gen]` lên một generator vô hạn

**Sai:**

```js
function* infinite() {
  let n = 0;
  while (true) yield n++;
}
const all = [...infinite()]; // Treo trình duyệt và hết bộ nhớ!
```

**Đúng:**

```js
const gen = infinite();
const firstThree = [gen.next().value, gen.next().value, gen.next().value];
console.log(firstThree); // [0, 1, 2]
```

**Vì sao sai:** Toán tử spread `[...]` cố đọc đến khi `done === true`. Với generator `while (true)` không có điểm dừng, nó sẽ lặp mãi đến khi tràn bộ nhớ.

### Lỗi 2: Tái sử dụng một Generator đã chạy cạn

**Sai:**

```js
const steps = countSteps(2);
console.log([...steps]); // [1, 2]
console.log([...steps]); // [] — đã cạn ở lượt trước!
```

**Đúng:**

```js
console.log([...countSteps(2)]); // [1, 2]
console.log([...countSteps(2)]); // [1, 2]
```

**Vì sao sai:** Generator chỉ chạy một chiều từ đầu tới cuối. Muốn duyệt lại từ đầu, phải gọi lại `countSteps(2)` để tạo generator object mới.

### Lỗi 3: Quên dấu `*` sau `function` khi dùng `yield`

**Sai:**

```js
function getNumbers() {
  yield 1; // SyntaxError: Unexpected number
}
```

**Đúng:**

```js
function* getNumbers() {
  yield 1;
}
```

**Vì sao sai:** Từ khoá `yield` chỉ hợp lệ bên trong hàm generator (`function*`).

### Lỗi 4: Đọc trực tiếp kết quả `.next()` thay vì `.next().value`

**Sai:**

```js
const ids = createIdGenerator(1);
console.log(ids.next().toUpperCase()); // TypeError: toUpperCase is not a function
```

**Đúng:**

```js
const ids = createIdGenerator(1);
console.log(ids.next().value.toUpperCase()); // "TODO-1"
```

**Vì sao sai:** `.next()` luôn trả về object `{ value, done }`, không phải trả thẳng giá trị.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **Iterator** có hàm **`next()`** trả về **`{ value, done }`**; **Iterable** cài đặt **`[Symbol.iterator]()`**.
- **Generator (`function*` + `yield`)** tạm dừng/tiếp tục hàm theo từng lượt gọi `.next()`, phù hợp cho **lazy evaluation**.
- Dùng **`yield*`** để phát tiếp toàn bộ phần tử của mảng hoặc generator khác.
- Generator là **dùng 1 lần**; không bao giờ spread `[...]` trực tiếp lên generator vô hạn.
- Chỉ cần dùng Generator khi thật sự cần chuỗi lười hoặc giao thức iterable tuỳ chỉnh; dữ liệu nhỏ hãy dùng mảng thường.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Iterators and generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators) — Tài liệu chính thức về Iterator protocol, Iterable protocol, `function*`, `yield` và `yield*`.
