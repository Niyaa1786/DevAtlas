---
title: "Object (destructuring, spread, optional chaining ?. và nullish ??)"
navTitle: "Objects"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 6
goals:
  - "Truy cập, sao chép và cập nhật object an toàn bằng destructuring và toán tử spread (...)."
  - "Hiểu sự khác nhau giữa shallow copy (spread) và sửa trực tiếp object gốc."
  - "Đọc dữ liệu lồng nhau từ API an toàn mà không bị crash bằng optional chaining (?.) kết hợp ??."
docs:
  - label: "MDN: Working with objects"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects"
  - label: "MDN: Destructuring assignment"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment"
  - label: "MDN: Optional chaining (?.)"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining"
quiz:
  - question: "Khi sao chép object bằng const copy = { ...user }, điều gì xảy ra nếu bạn sửa copy.address.city = 'Hue'?"
    options: ["user.address.city giữ nguyên giá trị cũ", "user.address.city cũng bị đổi thành 'Hue' vì spread chỉ sao chép nông (shallow copy) 1 cấp", "Báo lỗi TypeError", "JavaScript tự động clone sâu toàn bộ object"]
    answer: 1
    explanation: "Toán tử spread (...) chỉ tạo bản sao mới ở tầng ngoài cùng. Các object/mảng lồng bên trong vẫn dùng chung tham chiếu với object gốc."
  - question: "Biểu thức user?.profile?.city trả về gì khi user.profile là undefined?"
    options: ["null", "'' (chuỗi rỗng)", "undefined (không ném lỗi TypeError)", "Báo lỗi ReferenceError"]
    answer: 2
    explanation: "Optional chaining (?.) dừng ngay khi gặp null hoặc undefined trước dấu ?. và trả về undefined thay vì làm sập ứng dụng."
  - question: "Đoạn code const { name: userName = 'Guest' } = user làm gì?"
    options: ["Đổi tên thuộc tính trên object user gốc", "Lấy user.name gán vào biến mới tên userName; nếu undefined thì dùng 'Guest'", "Tạo mảng gồm 2 phần tử name và userName", "Gây lỗi cú pháp vì không thể vừa đổi tên vừa gán mặc định"]
    answer: 1
    explanation: "Trong destructuring object, dấu : dùng để đổi tên biến cục bộ, còn dấu = dùng để đặt giá trị mặc định khi thuộc tính là undefined."
---

## 1. Mục tiêu bài học

- **Truy cập** và tách dữ liệu nhanh gọn từ object/mảng bằng **destructuring** (kèm đổi tên và giá trị mặc định).
- **Sao chép và cập nhật** object theo kiểu không làm biến đổi bản gốc bằng toán tử **spread (`...`)**, đồng thời nhận biết giới hạn **shallow copy**.
- **Đọc** dữ liệu lồng nhau từ API an toàn mà không bị `TypeError` nhờ **optional chaining (`?.`)** kết hợp **`??`**.

## 2. Giải thích

### Object là gì và vì sao cần các cú pháp hiện đại này?

Nếu mảng lưu một **danh sách**, thì **object** lưu một **hồ sơ có nhiều trường** (*key–value*): một `user` có `id`, `name`, `email`, `address`; một `post` có `title`, `body`, `author`. Trong ứng dụng thực tế, dữ liệu JSON trả về từ API hầu hết là object (hoặc mảng chứa các object) lồng nhau nhiều tầng.

Hãy tưởng tượng một **chiếc cặp hồ sơ công việc**. Truy cập thông thường (`user.name`, `user.address.city`) giống như mở cặp lấy từng tờ giấy ra xem. **Destructuring** giống như **bày sẵn các tờ giấy cần dùng lên bàn** chỉ trong 1 dòng lệnh. **Spread (`...`)** giống như **photo ra một bộ hồ sơ mới rồi sửa vài dòng trên bản photo** — không chạm vào bản gốc. Còn **optional chaining (`?.`)** giống như **gõ cửa kiểm tra xem ngăn đó có tồn tại không rồi mới lấy giấy**, tránh đập đầu vào cánh cửa đóng kín gây crash chương trình.

### Bảng so sánh: 4 cú pháp xử lý object dùng hằng ngày

| Cú pháp | Công dụng chính | Ví dụ ngắn |
| --- | --- | --- |
| Dot / Bracket | Đọc thuộc tính (dùng `[]` khi key là biến) | `user.name` / `user[field]` |
| Destructuring | Tách nhiều thuộc tính thành biến riêng | `const { name, role = 'user' } = user` |
| Spread (`...`) | Sao chép nông hoặc gộp object/mảng | `{ ...user, role: 'admin' }` |
| Optional chaining (`?.`) | Đọc sâu an toàn, gặp `null`/`undefined` dừng ngay | `user?.address?.city ?? 'N/A'` |

### Lưu ý về *shallow copy* (sao chép nông)

Toán tử spread `{ ...obj }` chỉ sao chép **cấp đầu tiên**. Nếu bên trong `obj` còn một object con (như `user.address`), cả bản gốc lẫn bản sao vẫn trỏ chung vào `address` đó. Khi cần cập nhật an toàn thuộc tính lồng nhau, hãy spread cả tầng con: `{ ...user, address: { ...user.address, city: 'Hue' } }`.

### Shorthand property (viết tắt khi tên biến trùng tên key)

Trong JavaScript hiện đại, nếu tên biến giống hệt tên thuộc tính, bạn chỉ cần viết một lần thay vì lặp lại: `{ id, title }` tương đương `{ id: id, title: title }`. Kết hợp với `Object.keys(user)` (lấy mảng tên key) và `Object.values(user)` (lấy mảng giá trị), việc biến đổi object sang mảng để hiển thị giao diện rất nhanh gọn.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Destructuring và toán tử Spread (`...`)

**Lớp 1. Cú pháp tổng quát**

```js
const { <propA>, <propB>: <alias> = <defaultValue> } = <sourceObject>;
const <updatedObject> = { ...<sourceObject>, <overrideKey>: <newValue> };
const [<firstItem>, <secondItem>] = <sourceArray>;
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `{ <propA> }` | Tách thuộc tính cùng tên ra thành biến cục bộ | Có (với object) | Tên key có trong object |
| `: <alias>` | Đổi tên biến cục bộ để tránh trùng tên | Không | Tên biến `camelCase` |
| `= <defaultValue>` | Giá trị dự phòng nếu thuộc tính là `undefined` | Không | Giá trị JS bất kỳ |
| `...<sourceObject>` | Trải toàn bộ thuộc tính cấp 1 của object nguồn vào object mới | Có (khi copy) | Object hoặc biểu thức object |
| `<overrideKey>: <newValue>` | Ghi đè giá trị sau dấu `...` (đặt **sau** để không bị đè ngược) | Không | Cặp key–value |

**Đọc từ trái sang phải**

```text
const { name: userName = 'Guest' } = user;
        └┬─┘  └───┬───┘  └──┬──┘     └─┬┘
   Key gốc   Tên biến mới  Mặc định  Object nguồn
```

**Lớp 3. Ví dụ chạy thật (`User` & `Post`)**

```js
// Ví dụ 1: Destructuring kết hợp đổi tên và giá trị mặc định
const user = { id: 1, name: 'Leanne', role: 'editor', address: { city: 'Hanoi' } };
const { name: displayName, role = 'viewer' } = user;
console.log(displayName, role); // "Leanne" "editor"

// Ví dụ 2: Cập nhật bất biến (immutable) bằng spread cả cấp 1 và cấp 2
const updatedUser = {
  ...user,
  role: 'admin',
  address: { ...user.address, city: 'Da Nang' },
};
console.log(user.address.city, updatedUser.address.city); // "Hanoi" "Da Nang"

// Ví dụ 3: Destructuring mảng (rất hay dùng khi lấy 2 phần tử đầu)
const [firstTag, secondTag] = ['javascript', 'frontend', 'web'];
console.log(firstTag, secondTag); // "javascript" "frontend"
```

### 3.2. Optional chaining (`?.`) kết hợp Nullish coalescing (`??`)

**Lớp 1. Cú pháp tổng quát**

```js
const <value> = <object>?.<nestedKey>?.<leafKey> ?? <fallbackValue>;
const <first> = <array>?.[<index>];
const <result> = <object>?.<optionalMethod>?.();
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<object>?.<nestedKey>` | Chỉ đọc `<nestedKey>` nếu `<object>` khác `null` và `undefined` | Có | Biến/biểu thức bất kỳ |
| `?.[<index>]` | Đọc phần tử mảng hoặc key động an toàn | Không | Chỉ số hoặc tên key động |
| `?.()` | Chỉ gọi hàm nếu hàm đó tồn tại | Không | Hàm tuỳ chọn (callback) |
| `?? <fallbackValue>` | Gán giá trị thay thế nếu biểu thức bên trái ra `null`/`undefined` | Khuyến nghị | Chuỗi, số, object mặc định |

**Đọc từ trái sang phải**

```text
const city = response?.data?.address?.city ?? 'Chưa cập nhật';
             └──┬───┘  └┬─┘  └──┬──┘  └┬─┘    └──────┬──────┘
        Có thể null?  Kiểm tra từng cấp   Nếu null/undefined
        trước khi đọc tiếp                thì dùng nhãn này
```

**Lớp 3. Ví dụ chạy thật**

```js
// Ví dụ 1: Đọc dữ liệu API thiếu trường lồng nhau mà không bị crash
const post = { id: 10, title: 'ES Modules' }; // Không có trường author
const authorCity = post.author?.address?.city ?? 'Unknown city';
console.log(authorCity); // "Unknown city"

// Ví dụ 2: Gọi callback tuỳ chọn an toàn
const notify = (message, onDone) => {
  console.log(message);
  onDone?.(); // Không báo lỗi nếu người gọi bỏ qua onDone
};
notify('Đã lưu bài viết');

// Ví dụ 3: Truy cập key động bằng ngoặc vuông [] và Object.keys()
const key = 'title';
console.log(post[key]);        // "ES Modules"
console.log(Object.keys(post)); // ['id', 'title']
```

> **Mẹo đọc key động:** Khi tên thuộc tính nằm trong một biến (như `key = 'email'`), bạn bắt buộc viết **`user[key]`**. Nếu viết `user.key`, JavaScript sẽ đi tìm đúng thuộc tính tên chữ `'key'` (thường là `undefined`).

## 4. Lỗi thường gặp

### Lỗi 1: Đặt thuộc tính ghi đè **trước** `...source` trong spread

**Sai:**

```js
const user = { name: 'Leanne', role: 'viewer' };
const admin = { role: 'admin', ...user };
console.log(admin.role); // "viewer" — bị ...user ghi đè ngược lại!
```

**Đúng:**

```js
const user = { name: 'Leanne', role: 'viewer' };
const admin = { ...user, role: 'admin' };
console.log(admin.role); // "admin"
```

**Vì sao sai:** Trong object literal, thuộc tính viết **sau** luôn thắng nếu trùng tên. Muốn ghi đè giá trị cũ, luôn đặt `...user` ở phía trước.

### Lỗi 2: Nghĩ spread `{ ...user }` sao chép sâu cả object con

**Sai:**

```js
const user = { name: 'Leanne', address: { city: 'Hanoi' } };
const copy = { ...user };
copy.address.city = 'Hue';
console.log(user.address.city); // "Hue" — object gốc bị sửa lây!
```

**Đúng:**

```js
const user = { name: 'Leanne', address: { city: 'Hanoi' } };
const copy = { ...user, address: { ...user.address, city: 'Hue' } };
console.log(user.address.city, copy.address.city); // "Hanoi" "Hue"
```

**Vì sao sai:** Spread chỉ sao chép 1 cấp (*shallow copy*). Thuộc tính `address` vẫn là cùng một object trong bộ nhớ nếu bạn không copy thêm tầng con.

### Lỗi 3: Lạm dụng `?.` khi destructuring từ biến `null`/`undefined`

**Sai:**

```js
const user = null;
const { name } = user; // TypeError: Cannot destructure property 'name' of 'null'!
```

**Đúng:**

```js
const user = null;
const { name = 'Guest' } = user ?? {};
console.log(name); // "Guest"
```

**Vì sao sai:** Destructuring không tự chấp nhận `null` hoặc `undefined` ở vế phải. Hãy dự phòng bằng `?? {}` nếu object nguồn có khả năng vắng mặt.

### Lỗi 4: Dùng dấu chấm `user.field` khi tên thuộc tính là biến

**Sai:**

```js
const user = { name: 'Leanne', email: 'leanne@example.com' };
const field = 'email';
console.log(user.field); // undefined!
```

**Đúng:**

```js
const user = { name: 'Leanne', email: 'leanne@example.com' };
const field = 'email';
console.log(user[field]); // "leanne@example.com"
```

**Vì sao sai:** Dấu chấm luôn tìm tên thuộc tính cố định theo chữ viết ngay sau nó (`'field'`), không đọc giá trị của biến `field`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- Dùng **destructuring** (`const { name: alias = 'Guest' } = user`) để lấy nhanh dữ liệu từ object/mảng.
- Dùng **spread (`...`)** ở đầu object mới để sao chép và ghi đè bất biến (`{ ...user, role: 'admin' }`).
- Nhớ rằng spread chỉ là **shallow copy** — phải spread thêm tầng con nếu sửa object lồng nhau.
- Kết hợp **`?.`** và **`??`** (`user?.address?.city ?? 'N/A'`) để đọc dữ liệu thiếu trường an toàn.
- Dùng **`obj[key]`** khi tên thuộc tính được lưu trong biến.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects) — Hướng dẫn đầy đủ về khởi tạo, truy cập thuộc tính bằng `.` và `[]`, và làm việc với object.
- [MDN: Destructuring assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment) — Cú pháp chính thức cho destructuring object/mảng, đổi tên biến và giá trị mặc định.
- [MDN: Optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining) — Quy tắc dừng ngắn mạch cho truy cập thuộc tính, mảng và gọi hàm tuỳ chọn.
