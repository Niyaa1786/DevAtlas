---
title: "Prototype chain và Class hiện đại (extends, super, #private)"
navTitle: "Prototypes and classes"
level: advanced
course: javascript
part: "Part B: Nâng cao"
order: 13
goals:
  - "Hiểu bản chất prototype chain bên dưới cú pháp class trong JavaScript."
  - "Viết class rõ ràng với constructor, method, private field (#field) và kế thừa bằng extends/super."
  - "Nhận biết khi nào nên dùng composition (object/function) thay cho kế thừa class nhiều tầng."
docs:
  - label: "MDN: Using classes"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_classes"
  - label: "MDN: Inheritance and the prototype chain"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain"
quiz:
  - question: "Bản chất của từ khoá class trong JavaScript ES6 là gì?"
    options: ["Một cơ chế hướng đối tượng hoàn toàn tách biệt khỏi prototype", "Cú pháp gọn hơn (syntactic sugar) xây dựng trên nền prototype chain có sẵn của JS", "Chỉ dùng được với TypeScript", "Tự động sao chép toàn bộ method vào từng object con"]
    answer: 1
    explanation: "Mọi method khai báo trong class đều nằm trên ClassName.prototype và được dùng chung bởi tất cả instance thông qua prototype chain."
  - question: "Ký hiệu # ở đầu tên trường trong class (ví dụ #balance = 0) có ý nghĩa gì?"
    options: ["Đánh dấu comment", "Tạo trường riêng tư thật (private field) — không thể truy cập từ bên ngoài class", "Tạo biến global", "Đánh dấu static method"]
    answer: 1
    explanation: "Private field với dấu # được engine JavaScript kiểm soát chặt: đọc obj.#balance từ ngoài class sẽ báo SyntaxError ngay."
  - question: "Trong constructor của class con kế thừa bằng extends, quy tắc bắt buộc nào phải tuân theo?"
    options: ["Không được có tham số", "Phải gọi super(...) trước khi truy cập từ khoá this", "Phải return null ở cuối", "Không được gọi method của class cha"]
    answer: 1
    explanation: "Class con chưa khởi tạo this cho tới khi super(...) chạy xong. Truy cập this trước super() sẽ ném ReferenceError."
---

## 1. Mục tiêu bài học

- **Hiểu** cách **prototype chain** hoạt động khi JavaScript tìm thuộc tính hoặc phương thức trên một object.
- **Dùng thành thạo** cú pháp **`class`** hiện đại: `constructor`, method, **`#private` field**, `static`, **`extends`** và **`super()`**.
- **Biết cân nhắc** giữa kế thừa class và *composition* (kết hợp object/hàm) để giữ kiến trúc đơn giản.

## 2. Giải thích

### Prototype là gì và vì sao `class` ra đời?

Mọi object trong JavaScript đều có một liên kết ẩn trỏ tới một object "mẫu" gọi là **prototype**. Khi bạn gọi `[1, 2].map(...)`, bản thân mảng `[1, 2]` không chứa riêng hàm `map` — JavaScript đi ngược lên `Array.prototype` để mượn dùng chung. Nhờ đó 1.000 mảng trong bộ nhớ chỉ chia sẻ **một bản duy nhất** của `map`, rất tiết kiệm RAM. Cú pháp **`class`** (ES6) không thay thế prototype mà cung cấp một lớp vỏ quen thuộc, dễ đọc hơn.

Hãy tưởng tượng **thẻ mượn sách tại thư viện**. Bạn có chiếc ba lô cá nhân chứa dữ liệu riêng (`this.name`, `this.email`). Khi cần tra công thức chung (`greet()`), nếu trong ba lô không có, bạn chạy lên kệ sách chung (**`User.prototype`**). Nếu trên kệ đó vẫn không có, bạn tiếp tục lên kho trung tâm (**`Object.prototype`**) — đó chính là **prototype chain** (*chuỗi nguyên mẫu*).

### Bảng so sánh: 4 thành phần chính trong `class` hiện đại

| Thành phần | Ví dụ | Nằm ở đâu / Dùng khi nào |
| --- | --- | --- |
| `constructor(...)` | `constructor(name) { ... }` | Chạy tự động khi gọi `new ClassName(...)` |
| Instance method | `greet() { ... }` | Nằm trên `prototype`, dùng chung mọi instance |
| Private field `#` | `#passwordHash = ''` | Bảo vệ dữ liệu tuyệt đối trong phạm vi class |
| `static` method | `static fromJson(raw)` | Gọi trực tiếp trên tên class (`User.fromJson(...)`) |

### Kế thừa (`extends`) hay Composition?

Kế thừa class hợp lý khi quan hệ thật sự là **"là một"** (ví dụ `AdminUser extends User`, `ApiError extends Error`). Với giao diện web hoặc logic nghiệp vụ thông thường, **composition** (ghép nhiều hàm nhỏ hoặc composable) thường linh hoạt hơn và tránh cây kế thừa sâu khó sửa.

### So sánh nhanh `class` với factory function (closure)

Ở bài 08 bạn đã dùng closure để giấu biến `count`. Với `class`, private field `#count` giải quyết cùng mục tiêu nhưng có thêm lợi thế **tiết kiệm bộ nhớ** nhờ method nằm chung trên prototype và kiểm tra kiểu nhanh bằng **`instanceof`**.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Khai báo `class` với `#private` field và `static`

**Lớp 1. Cú pháp tổng quát**

```js
class <ClassName> {
  #<privateField> = <initialValue>;

  constructor(<param>) {
    this.<publicProp> = <param>;
  }

  <methodName>() {
    return this.#<privateField>;
  }

  static <factoryName>(<input>) {
    return new <ClassName>(<input>);
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `class <ClassName>` | Khai báo khuôn mẫu object (chuẩn `PascalCase`) | Có | Tên class bắt đầu bằng chữ hoa |
| `#<privateField>` | Trường riêng tư chỉ đọc/ghi được bên trong thân class | Không | Khai báo ở đầu thân class |
| `constructor(<param>)` | Khởi tạo dữ liệu riêng cho từng instance | Không | Tham số đầu vào |
| `static <factoryName>` | Method gắn trên class thay vì từng instance | Không | Gọi qua `<ClassName>.<factoryName>()` |

**Đọc từ trái sang phải**

```text
const user = User.fromName('Leanne');
             └┬─┘ └───┬───┘
       Tên class   Static method trả về instance mới của User
```

**Lớp 3. Ví dụ chạy thật (`UserAccount`)**

```js
class UserAccount {
  #loginAttempts = 0;

  constructor(name) {
    this.name = name;
  }

  recordLoginAttempt() {
    this.#loginAttempts += 1;
    return this.#loginAttempts;
  }

  getAttempts() {
    return this.#loginAttempts;
  }

  static createGuest() {
    return new UserAccount('Guest');
  }
}

const guest = UserAccount.createGuest();
guest.recordLoginAttempt();
console.log(guest.name, guest.getAttempts()); // "Guest" 1
console.log(guest instanceof UserAccount);    // true
```

### 3.2. Kế thừa bằng `extends` và gọi `super()`

**Lớp 1. Cú pháp tổng quát**

```js
class <ChildClass> extends <ParentClass> {
  constructor(<parentArg>, <childArg>) {
    super(<parentArg>);
    this.<childProp> = <childArg>;
  }

  <overrideMethod>() {
    return `${super.<overrideMethod>()} — <extra>`;
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `extends <ParentClass>` | Nối prototype của class con lên class cha | Có | Class hoặc constructor cha |
| `super(<parentArg>)` | Gọi constructor cha để khởi tạo `this` | **Bắt buộc** nếu con có `constructor` | Phải đặt **trước** mọi dòng dùng `this` |
| `super.<overrideMethod>()` | Tái sử dụng logic phương thức gốc từ class cha | Không | Method tồn tại trên class cha |

**Đọc từ trái sang phải**

```text
class AdminUser extends UserAccount { constructor(n, p) { super(n); this.perms = p } }
      └───┬───┘ └──┬──┘ └────┬────┘                       └──┬───┘  └──────┬──────┘
     Class con   Kế thừa   Class cha               Khởi tạo cha trước   Gắn thêm field con
```

**Lớp 3. Ví dụ chạy thật**

```js
class AdminUser extends UserAccount {
  constructor(name, permissions = []) {
    super(name);
    this.permissions = permissions;
  }

  hasPermission(permission) {
    return this.permissions.includes(permission);
  }
}

const admin = new AdminUser('Ervin', ['users:write', 'posts:delete']);
admin.recordLoginAttempt();
console.log(admin.name, admin.getAttempts(), admin.hasPermission('users:write'));
// "Ervin" 1 true
console.log(admin instanceof UserAccount); // true (nhờ prototype chain!)
console.log(Object.getPrototypeOf(AdminUser.prototype) === UserAccount.prototype); // true
```

> **Mẹo kiểm chứng prototype chain:** Nếu muốn xem method của một instance có dùng chung không, hãy kiểm tra `user1.recordLoginAttempt === user2.recordLoginAttempt` — kết quả luôn là **`true`**.

## 4. Lỗi thường gặp

### Lỗi 1: Gọi `this` trước `super()` trong class con

**Sai:**

```js
class Admin extends UserAccount {
  constructor(name, role) {
    this.role = role; // ReferenceError: Must call super constructor first!
    super(name);
  }
}
```

**Đúng:**

```js
class Admin extends UserAccount {
  constructor(name, role) {
    super(name);
    this.role = role;
  }
}
```

**Vì sao sai:** Trong class kế thừa, đối tượng `this` chỉ được tạo ra sau khi `super()` chạy xong.

### Lỗi 2: Quên từ khoá `new` khi khởi tạo instance từ `class`

**Sai:**

```js
const user = UserAccount('Leanne'); // TypeError: Class constructor cannot be invoked without 'new'
```

**Đúng:**

```js
const user = new UserAccount('Leanne');
```

**Vì sao sai:** Khác với hàm thường, `class` bắt buộc phải gọi bằng toán tử `new` để tạo object mới và liên kết prototype.

### Lỗi 3: Cố truy cập `#privateField` từ bên ngoài class

**Sai:**

```js
const acc = new UserAccount('Leanne');
console.log(acc.#loginAttempts); // SyntaxError: Private field must be declared in an enclosing class
```

**Đúng:**

```js
const acc = new UserAccount('Leanne');
console.log(acc.getAttempts()); // Đọc qua method công khai
```

**Vì sao sai:** Trường có tiền tố `#` được bảo vệ ở mức cú pháp của ngôn ngữ — không ai bên ngoài có thể đọc hoặc sửa trực tiếp.

### Lỗi 4: Gọi `static` method trên instance thay vì trên class

**Sai:**

```js
const acc = new UserAccount('Leanne');
acc.createGuest(); // TypeError: acc.createGuest is not a function
```

**Đúng:**

```js
const guest = UserAccount.createGuest();
```

**Vì sao sai:** `static` method chỉ gắn trực tiếp trên hàm tạo `UserAccount`, không nằm trên `UserAccount.prototype`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **`class`** trong JS là cú pháp gọn xây trên nền **prototype chain** — method được dùng chung cho mọi instance.
- Dùng **`#field`** để tạo dữ liệu riêng tư thật (không đọc/ghi được từ ngoài class).
- Dùng **`static`** cho các hàm tiện ích hoặc factory method gọi trực tiếp trên tên class.
- Trong class con kế thừa bằng **`extends`**, luôn gọi **`super(...)`** trước khi dùng **`this`**.
- Ưu tiên *composition* khi logic linh hoạt và tránh tạo cây kế thừa sâu quá 2–3 tầng.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Using classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_classes) — Tài liệu chính thức về `class`, `constructor`, private fields `#`, `static`, `extends` và `super`.
- [MDN: Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain) — Cơ chế tra cứu thuộc tính qua prototype chain ở tầng nền tảng.
