---
title: "Proxy và Reflect (chặn thao tác object & nền tảng reactivity)"
navTitle: "Proxy and Reflect"
level: advanced
course: javascript
part: "Part B: Nâng cao"
order: 16
goals:
  - "Hiểu cách Proxy bọc quanh một object để chặn và tuỳ biến các thao tác get, set."
  - "Dùng Reflect.get() / Reflect.set() để chuyển tiếp thao tác mặc định an toàn và giữ đúng receiver (this)."
  - "Liên hệ trực tiếp với cơ chế reactive() trong Vue 3 và kiểm tra dữ liệu đầu vào tự động."
docs:
  - label: "MDN: Proxy"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy"
  - label: "MDN: Reflect"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect"
quiz:
  - question: "Trong trap set(target, prop, value, receiver) của Proxy ở strict mode, bạn bắt buộc phải return gì khi gán thành công?"
    options: ["undefined", "true", "object target", "giá trị value mới"]
    answer: 1
    explanation: "Ở strict mode (bao gồm ES modules), trap set trả về falsy (kể cả undefined) sẽ làm JavaScript ném TypeError. Reflect.set(...) tự động trả boolean đúng chuẩn."
  - question: "Vì sao luôn khuyến nghị dùng Reflect.get(target, prop, receiver) thay vì target[prop] bên trong trap get?"
    options: ["Vì target[prop] là lỗi cú pháp", "Để giữ đúng ngữ cảnh this (receiver) nếu thuộc tính là getter hoặc có kế thừa prototype", "Để tự động chuyển đổi sang JSON", "Để xoá thuộc tính cũ"]
    answer: 1
    explanation: "Reflect.get truyền đúng receiver nên nếu target có getter dùng this.otherProp, getter đó vẫn đi qua Proxy thay vì bỏ qua reactivity."
  - question: "Vue 3 dùng Proxy chủ yếu để giải quyết bài toán nào?"
    options: ["Biên dịch CSS nhanh hơn", "Theo dõi khi component đọc/ghi thuộc tính (get/set) để tự động cập nhật giao diện (reactivity)", "Thay thế hoàn toàn Fetch API", "Mã hoá mật khẩu người dùng"]
    answer: 1
    explanation: "reactive() của Vue 3 bọc state trong Proxy: trap get thu thập dependency đang đọc, trap set kích hoạt render lại khi dữ liệu thay đổi."
---

## 1. Mục tiêu bài học

- **Hiểu** cách **`new Proxy(target, handler)`** đánh chặn thao tác đọc (`get`) và ghi (`set`) trên object.
- **Sử dụng đúng chuẩn** **`Reflect.get()`** và **`Reflect.set()`** bên trong trap để chuyển tiếp hành vi mặc định an toàn.
- **Liên hệ** được cơ chế `Proxy` với **`reactive()` của Vue 3**, logging truy cập và validate dữ liệu ngay khi gán.

## 2. Giải thích

### `Proxy` và `Reflect` là gì?

Bình thường, khi bạn chạy `user.age = -5`, JavaScript lặng lẽ chấp nhận mà không hề hỏi lại. Với **`Proxy`**, bạn đặt một **lớp bảo vệ đứng trước `user`**. Mọi thao tác đọc (`user.name`), ghi (`user.age = -5`), kiểm tra `'age' in user` đều phải đi qua các hàm đánh chặn (*traps*) của `Proxy`. Còn **`Reflect`** là bộ hàm chuẩn đi kèm giúp bạn thực hiện lại hành vi gốc trên `target` một cách sạch sẽ, đúng đặc tả ECMAScript.

Hãy tưởng tượng một **quầy lễ tân ở chung cư cao cấp**. Object gốc (`target`) là căn hộ bên trong. **`Proxy`** là **nhân viên lễ tân đứng ngoài sảnh**: mỗi khi có người đến hỏi thông tin (**`get`**) hoặc gửi đồ vào (**`set`**), lễ tân ghi sổ lại, kiểm tra đồ có hợp lệ không rồi mới cho phép chuyển vào căn hộ. **`Reflect`** chính là **quy trình giao nhận chuẩn** để lễ tân chuyển đúng món đồ vào đúng phòng mà không làm sai lệch chữ ký người nhận (`receiver`).

### Bảng so sánh: 4 trap hay gặp nhất của `Proxy`

| Trap | Khi nào kích hoạt | Hàm `Reflect` tương ứng |
| --- | --- | --- |
| `get(target, prop, receiver)` | Đọc `proxy.prop` | `Reflect.get(target, prop, receiver)` |
| `set(target, prop, value, receiver)` | Ghi `proxy.prop = value` | `Reflect.set(target, prop, value, receiver)` |
| `has(target, prop)` | Kiểm tra `'prop' in proxy` | `Reflect.has(target, prop)` |
| `deleteProperty(target, prop)` | Xoá `delete proxy.prop` | `Reflect.deleteProperty(target, prop)` |

### Vì sao Vue 3 chuyển từ `Object.defineProperty` sang `Proxy`?

Ở Vue 2, `Object.defineProperty` không phát hiện được khi bạn thêm thuộc tính mới hoặc xoá thuộc tính trên object. Với **`Proxy`**, Vue 3 phát hiện tự động **mọi** thao tác đọc/ghi, thêm/xoá key và thay đổi mảng — chỉ cần trả về đúng kết quả qua `Reflect`.

### Cảnh báo nhỏ về hiệu năng và so sánh `===`

`proxy !== target` vì chúng là hai tham chiếu khác nhau. Trong hầu hết ứng dụng, chi phí của `Proxy` rất nhỏ, nhưng tránh bọc `Proxy` vô tội vạ cho các mảng hàng trăm nghìn phần tử chỉ đọc (đó là lý do Vue có `shallowRef`).

## 3. Cú pháp (theo 3 lớp)

### 3.1. Tạo `Proxy` chặn `get` / `set` kết hợp `Reflect`

**Lớp 1. Cú pháp tổng quát**

```js
const <proxyObj> = new Proxy(<targetObj>, {
  get(target, prop, receiver) {
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    if (<invalidValue>) return false;
    return Reflect.set(target, prop, value, receiver);
  },
});
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<targetObj>` | Object gốc cần bảo vệ hoặc theo dõi | Có | Object, Array, Function |
| `get(target, prop, receiver)` | Chặn thao tác đọc thuộc tính | Không | Trap function |
| `set(target, prop, value, receiver)` | Chặn thao tác gán giá trị mới | Không | Phải trả **boolean** (`true`/`false`) |
| `Reflect.get / Reflect.set` | Thực hiện hành vi gốc đúng chuẩn và truyền `receiver` | Khuyến nghị | Built-in `Reflect` |

**Đọc từ trái sang phải**

```text
return Reflect.set(target, prop, value, receiver);
       └────┬────┘ └─┬──┘  └─┬─┘ └─┬─┘  └───┬───┘
     Gán chuẩn JS  Gốc   Tên key  Mới   Ngữ cảnh proxy
```

**Lớp 3. Ví dụ chạy thật (Validate `User` age)**

```js
function createValidatedUser(initialUser) {
  return new Proxy(initialUser, {
    get(target, prop, receiver) {
      if (!(prop in target)) {
        return 'N/A'; // Giá trị mặc định khi đọc key không tồn tại
      }
      return Reflect.get(target, prop, receiver);
    },
    set(target, prop, value, receiver) {
      if (prop === 'age' && (typeof value !== 'number' || value < 0)) {
        throw new RangeError('Tuổi phải là số không âm');
      }
      return Reflect.set(target, prop, value, receiver);
    },
  });
}

const user = createValidatedUser({ name: 'Leanne', age: 25 });
user.age = 26;
console.log(user.name, user.age, user.nickname); // "Leanne" 26 "N/A"
```

### 3.2. Mô phỏng `reactive()` mini theo ý tưởng Vue 3

**Lớp 1. Cú pháp tổng quát**

```js
function <createReactive>(<stateObj>, <onChange>) {
  return new Proxy(<stateObj>, {
    set(target, prop, value, receiver) {
      const ok = Reflect.set(target, prop, value, receiver);
      if (ok) <onChange>(prop, value);
      return ok;
    },
  });
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<stateObj>` | Trạng thái ban đầu cần theo dõi | Có | Plain object |
| `Reflect.set(...)` | Cập nhật giá trị thật và lấy kết quả thành công (`ok`) | Có | Boolean |
| `if (ok) <onChange>(...)` | Thông báo UI/listener **chỉ sau khi** gán thành công | Có | Callback function |

**Đọc từ trái sang phải**

```text
state.count = 1  -->  Proxy.set()  -->  Reflect.set()  -->  onChange('count', 1)
└──────┬──────┘       └────┬────┘       └─────┬─────┘       └─────────┬────────┘
  Code người dùng     Chặn ghi giá trị   Lưu vào target     Kích hoạt cập nhật UI
```

**Lớp 3. Ví dụ chạy thật**

```js
function createReactiveState(initialState, onChange) {
  return new Proxy(initialState, {
    set(target, prop, value, receiver) {
      const previous = target[prop];
      const ok = Reflect.set(target, prop, value, receiver);
      if (ok && previous !== value) {
        onChange(prop, previous, value);
      }
      return ok;
    },
  });
}

const todoState = createReactiveState({ count: 0, filter: 'all' }, (key, oldVal, newVal) => {
  console.log(`[Render] ${String(key)}: ${oldVal} -> ${newVal}`);
});

todoState.count = 1;       // [Render] count: 0 -> 1
todoState.filter = 'done'; // [Render] filter: all -> done
todoState.filter = 'done'; // Không đổi -> không render lại!
```

> **Mẹo kiểm tra tránh đệ quy:** Nếu bạn sửa **trực tiếp `target`** (`target.count = 1`), trap `set` **không** chạy. Hãy luôn thao tác thông qua **`proxy`** (`todoState.count = 1`).

## 4. Lỗi thường gặp

### Lỗi 1: Quên `return true` (hoặc `return Reflect.set(...)`) trong trap `set`

**Sai:**

```js
const proxy = new Proxy({ count: 0 }, {
  set(target, prop, value) {
    target[prop] = value; // Trả về undefined (falsy) -> TypeError ở strict mode!
  },
});
proxy.count = 1; // TypeError: 'set' on proxy: trap returned falsish
```

**Đúng:**

```js
const proxy = new Proxy({ count: 0 }, {
  set(target, prop, value, receiver) {
    return Reflect.set(target, prop, value, receiver); // Trả về true/false đúng chuẩn
  },
});
proxy.count = 1;
```

**Vì sao sai:** Chuẩn ES Modules luôn bật strict mode, bắt buộc trap `set` trả về `true` nếu phép gán thành công.

### Lỗi 2: Gọi `proxy[prop]` bên trong chính trap `get` (đệ quy vô hạn)

**Sai:**

```js
const p = new Proxy({ a: 1 }, {
  get(target, prop, receiver) {
    return receiver[prop]; // Gọi lại chính trap get -> RangeError: Maximum call stack size exceeded!
  },
});
```

**Đúng:**

```js
const p = new Proxy({ a: 1 }, {
  get(target, prop, receiver) {
    return Reflect.get(target, prop, receiver);
  },
});
```

**Vì sao sai:** Đọc trên `receiver` (tức `proxy`) bên trong trap `get` sẽ kích hoạt lại trap `get` mãi mãi cho tới khi tràn Call Stack.

### Lỗi 3: So sánh trực tiếp `proxy === target`

**Sai:**

```js
const raw = { id: 1 };
const wrapped = new Proxy(raw, {});
console.log(wrapped === raw); // false!
```

**Đúng:**

```js
// Khi cần định danh ổn định, luôn lưu và so sánh cùng một biến (hoặc dùng id).
console.log(wrapped.id === raw.id); // true
```

**Vì sao sai:** `Proxy` là một đối tượng bọc mới hoàn toàn nên địa chỉ tham chiếu khác với `target` gốc.

### Lỗi 4: Dùng `target[prop]` làm mất reactivity của `getter`

**Sai:**

```js
const obj = { first: 'Leanne', get full() { return this.first; } };
const p = new Proxy(obj, {
  get(target, prop) {
    return target[prop]; // this bên trong getter là target gốc, không phải proxy!
  },
});
```

**Đúng:**

```js
const p = new Proxy(obj, {
  get(target, prop, receiver) {
    return Reflect.get(target, prop, receiver);
  },
});
```

**Vì sao sai:** `Reflect.get(target, prop, receiver)` truyền đúng `receiver` (`proxy`) làm `this` cho getter nên mọi truy cập lồng bên trong getter vẫn đi qua Proxy.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **`new Proxy(target, handler)`** đánh chặn đọc (`get`), ghi (`set`), `has`, `deleteProperty` trên object.
- Luôn ưu tiên **`Reflect.get(target, prop, receiver)`** và **`Reflect.set(target, prop, value, receiver)`** bên trong trap.
- Trong strict mode / ES Modules, trap **`set`** bắt buộc trả **boolean** (`true` khi thành công).
- Tránh đọc/ghi trực tiếp vào `receiver` trong chính trap để không gây **tràn Call Stack**.
- Hiểu `Proxy` giúp bạn nắm rõ cơ chế **`reactive()` của Vue 3** và kiểm tra dữ liệu tự động.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy) — Tài liệu chính thức về danh sách các trap (`get`, `set`, `has`, `deleteProperty`) và các bất biến (invariants) của Proxy.
- [MDN: Reflect](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect) — Danh sách đầy đủ các hàm tĩnh `Reflect` tương ứng với từng trap của `Proxy`.
