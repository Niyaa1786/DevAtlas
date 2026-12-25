---
title: "Mẫu ứng dụng thực chiến của Closure (debounce, memoize, once)"
navTitle: "Closure patterns"
level: advanced
course: javascript
part: "Part B: Nâng cao"
order: 17
goals:
  - "Ứng dụng closure để tự viết được 3 tiện ích dùng hằng ngày trong dự án thật: debounce, memoize và once."
  - "Hiểu và tránh được lỗi rò rỉ bộ nhớ (memory leak) khi cache trong closure phình to không giới hạn."
  - "Giải thích được bẫy kinh điển dùng var trong vòng lặp kết hợp callback bất đồng bộ."
docs:
  - label: "MDN: Closures"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures"
quiz:
  - question: "Kỹ thuật debounce dùng closure giữ biến gì qua nhiều lần người dùng gõ phím liên tiếp?"
    options: ["Danh sách toàn bộ DOM", "Biến timerId để huỷ timeout cũ (clearTimeout) trước khi đặt timeout mới", "Mã token đăng nhập", "Bản sao toàn bộ mảng users"]
    answer: 1
    explanation: "Mỗi lần người dùng gõ, hàm debounce gọi clearTimeout(timerId) rồi đặt hẹn giờ mới. Hàm thật chỉ chạy sau khi người dùng dừng gõ đủ thời gian delay."
  - question: "Điểm cần cẩn trọng khi dùng memoize bằng Map bên trong closure là gì?"
    options: ["Map không thể lưu chuỗi làm key", "Cache có thể tăng kích thước mãi gây tốn RAM (memory leak) nếu không giới hạn hoặc xoá bớt", "memoize chỉ chạy được 1 lần", "memoize làm hỏng hàm async"]
    answer: 1
    explanation: "Vì closure giữ tham chiếu tới Map xuyên suốt vòng đời ứng dụng, các kết quả cũ sẽ không được garbage collector thu hồi trừ khi có cơ chế giới hạn."
  - question: "Trong vòng lặp for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0) }, kết quả in ra là gì?"
    options: ["0, 1, 2", "3, 3, 3", "undefined, undefined, undefined", "0, 0, 0"]
    answer: 1
    explanation: "var chỉ có 1 binding dùng chung cho cả vòng lặp; khi setTimeout chạy thì vòng lặp đã xong nên i bằng 3. Đổi sang let sẽ tạo binding riêng cho mỗi lượt -> 0, 1, 2."
---

## 1. Mục tiêu bài học

- **Tự viết được** 3 pattern closure cực kỳ hữu ích trong frontend: **`debounce`**, **`memoize`** và **`once`**.
- **Nhận diện** rủi ro rò rỉ bộ nhớ (*memory leak*) khi giữ tham chiếu lớn bên trong closure và cách kiểm soát.
- **Hiểu rõ** vì sao `let` sửa được lỗi closure kinh điển trong vòng lặp `for` có callback bất đồng bộ.

## 2. Giải thích

### Vì sao closure là "vũ khí bí mật" của lập trình viên JS?

Ở bài 08, bạn đã biết closure giúp một hàm con nhớ biến trong scope cha. Trong thực tế sản phẩm, hầu hết tiện ích hiệu năng quen thuộc ở thư viện lớn đều xây dựng từ đúng một cơ chế này: **giữ lại một ít trạng thái ẩn giữa các lần gọi hàm** mà không cần tạo biến toàn cục hay viết cả `class` nặng nề.

Hãy tưởng tượng một **người gác cổng thông minh**:
- **`debounce`**: *"Khoan hãy gọi xếp hàng — nếu trong 300ms nữa vẫn có người gõ phím tiếp thì bấm lại đồng hồ chờ."* (Tránh spam API tìm kiếm.)
- **`memoize`**: *"Câu hỏi này tôi vừa tính xong rồi, mở sổ ghi chú (`Map`) đọc luôn kết quả thay vì tính lại."* (Tối ưu tính toán nặng.)
- **`once`**: *"Nút này chỉ được kích hoạt đúng 1 lần duy nhất, bấm lần hai sẽ bỏ qua."* (Tránh gửi form thanh toán 2 lần.)

### Bảng so sánh: 3 pattern closure dùng hằng ngày

| Pattern | State giữ trong closure | Công dụng thực tế |
| --- | --- | --- |
| `debounce(fn, delay)` | `let timerId` | Tìm kiếm autocomplete, resize cửa sổ |
| `memoize(fn)` | `const cache = new Map()` | Lưu đệm phép tính lặp lại theo key |
| `once(fn)` | `let called = false` | Khởi tạo app, chặn double-submit |

### Lưu ý về Garbage Collection và rò rỉ bộ nhớ

Vì hàm con vẫn giữ liên kết tới scope cha, mọi biến được hàm con dùng **sẽ không bị bộ dọn rác (Garbage Collector) xoá** chừng nào hàm con còn tồn tại. Do đó, với `memoize`, đừng nhét object khổng lồ vào `cache` vô hạn — hãy đặt kích thước tối đa hoặc chỉ cache dữ liệu thuần nhỏ gọn.

### Cẩn trọng với `var` trong vòng lặp

Mỗi lượt của `for (let i = 0; ...)` tạo một biến `i` mới riêng cho closure của lượt đó. Ngược lại, `var` dùng chung đúng **1** biến `i` duy nhất cho toàn bộ vòng lặp — đó là lý do `setTimeout` luôn đọc thấy giá trị cuối cùng.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Pattern `debounce(fn, delay)`

**Lớp 1. Cú pháp tổng quát**

```js
function debounce(<fn>, <delayMs>) {
  let <timerId>;
  return (...args) => {
    clearTimeout(<timerId>);
    <timerId> = setTimeout(() => <fn>(...args), <delayMs>);
  };
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `let <timerId>` | Lưu ID của bộ đếm giờ trước đó trong closure | Có | `undefined` lúc đầu |
| `(...args)` | Gom mọi đối số người gọi truyền vào (rest params) | Có | Danh sách đối số bất kỳ |
| `clearTimeout(<timerId>)` | Huỷ hẹn giờ cũ nếu người dùng tiếp tục thao tác sớm | Có | `timerId` (an toàn dù `undefined`) |
| `setTimeout(..., <delayMs>)` | Đặt hẹn giờ mới gọi `<fn>(...args)` | Có | Số mili-giây chờ (ví dụ `300`) |

**Đọc từ trái sang phải**

```text
clearTimeout(timerId); timerId = setTimeout(() => fn(...args), 300);
└────────┬──────────┘            └──────────────┬─────────────────┘
   Huỷ hẹn cũ nếu còn         Chỉ chạy fn khi người dùng im 300ms
```

**Lớp 3. Ví dụ chạy thật (Search input)**

```js
function debounce(fn, delayMs = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delayMs);
  };
}

const searchUsers = (keyword) => {
  console.log(`Gọi API tìm: "${keyword}"`);
};

const debouncedSearch = debounce(searchUsers, 250);
// Giả lập gõ nhanh liên tiếp: chỉ gọi API 1 lần duy nhất cho "leanne"!
debouncedSearch('l');
debouncedSearch('le');
debouncedSearch('lean');
debouncedSearch('leanne');
```

### 3.2. Pattern `once(fn)` và `memoize(fn)`

**Lớp 1. Cú pháp tổng quát**

```js
function once(<fn>) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = <fn>(...args);
    }
    return result;
  };
}

function memoize(<fn>) {
  const cache = new Map();
  return (key) => {
    if (!cache.has(key)) cache.set(key, <fn>(key));
    return cache.get(key);
  };
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `called` + `result` | Ghi nhớ đã chạy chưa và tái dùng kết quả cũ | Có (với `once`) | `boolean` + giá trị bất kỳ |
| `const cache = new Map()` | Bảng tra cứu giữ kết quả đã tính theo `key` | Có (với `memoize`) | `Map` |
| `if (!cache.has(key))` | Chỉ tính thật khi chưa từng gặp `key` (kể cả kết quả là `0`/`false`) | Có | Method `Map.has()` |

**Đọc từ trái sang phải**

```text
if (!cache.has(key)) cache.set(key, fn(key)); return cache.get(key);
    └──────┬──────┘  └──────────┬──────────┘         └──────┬──────┘
   Chưa có trong sổ?    Tính & lưu vào Map          Trả luôn bản đệm
```

**Lớp 3. Ví dụ chạy thật**

```js
// Ví dụ 1: once() chạy hàm khởi tạo đúng 1 lần duy nhất
function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

const initApp = once(() => {
  console.log('Khởi tạo ứng dụng!');
  return { ready: true };
});
console.log(initApp(), initApp()); // Chỉ log 1 lần!
```

```js
// Ví dụ 2: memoize() lưu đệm kết quả bằng Map
function memoize(fn) {
  const cache = new Map();
  return (key) => {
    if (!cache.has(key)) cache.set(key, fn(key));
    return cache.get(key);
  };
}

const doubleSlow = memoize((n) => {
  console.log(`Đang tính cho ${n}`);
  return n * 2;
});
console.log(doubleSlow(5), doubleSlow(5)); // Chỉ tính 1 lần!
```

> **Mẹo kiểm tra với `cache.has()`:** Luôn kiểm tra bằng **`cache.has(key)`** thay vì `if (!cache.get(key))` để tránh tính lại nhầm khi kết quả hợp lệ là **`0`**, **`''`** hoặc **`false`**.

## 4. Lỗi thường gặp

### Lỗi 1: Dùng `var` trong vòng lặp có `setTimeout`

**Sai:**

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 10); // In ra: 3, 3, 3!
}
```

**Đúng:**

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 10); // In ra: 0, 1, 2
}
```

**Vì sao sai:** `var` bỏ qua block scope của `for` nên cả 3 callback cùng trỏ vào 1 biến `i` duy nhất. `let` tạo 1 biến `i` riêng cho mỗi lượt lặp.

### Lỗi 2: Tạo lại hàm `debounce` bên trong mỗi lần gõ phím

**Sai:**

```js
input.addEventListener('input', (e) => {
  // Mỗi lần gõ tạo closure MỚI -> timerId mới, KHÔNG hề huỷ timer cũ!
  debounce(searchUsers, 300)(e.target.value);
});
```

**Đúng:**

```js
const debouncedSearch = debounce(searchUsers, 300); // Tạo 1 lần bên ngoài!
input.addEventListener('input', (e) => {
  debouncedSearch(e.target.value);
});
```

**Vì sao sai:** Muốn `clearTimeout(timerId)` hoạt động, mọi lần gõ phím phải gọi **cùng một instance closure** đã tạo sẵn.

### Lỗi 3: Kiểm tra cache bằng `if (!cache.get(key))`

**Sai:**

```js
const cached = cache.get(0);
if (!cached) { // 0 là falsy -> tưởng chưa có trong cache, tính lại vô ích!
  cache.set(0, compute(0));
}
```

**Đúng:**

```js
if (!cache.has(0)) {
  cache.set(0, compute(0));
}
```

**Vì sao sai:** `Map.has(key)` phân biệt chính xác "chưa từng lưu key" với "đã lưu giá trị falsy (`0`, `false`, `''`)".

### Lỗi 4: Để cache trong closure phình vô hạn gây tốn RAM

**Sai:**

```js
const cache = new Map();
// Lưu mãi mọi chuỗi tìm kiếm của người dùng trong suốt phiên làm việc
```

**Đúng:**

```js
const MAX_CACHE = 50;
function setLimited(cache, key, value) {
  if (cache.size >= MAX_CACHE) {
    const oldestKey = cache.keys().next().value;
    cache.delete(oldestKey);
  }
  cache.set(key, value);
}
```

**Vì sao sai:** Khi vượt ngưỡng `MAX_CACHE`, việc xoá key cũ nhất giúp ứng dụng không bị phình bộ nhớ theo thời gian.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **`debounce`** giữ `timerId` trong closure để trì hoãn gọi hàm cho tới khi ngừng thao tác đủ `delayMs` — **khởi tạo 1 lần bên ngoài** event listener.
- **`once`** giữ cờ `called` và `result` để đảm bảo hàm khởi tạo/thanh toán chỉ chạy đúng **1 lần**.
- **`memoize`** dùng **`Map`** và kiểm tra bằng **`cache.has(key)`** (không dùng truthy check) để lưu đệm kết quả.
- Giới hạn kích thước cache để tránh **memory leak** ở ứng dụng chạy lâu.
- Luôn dùng **`let`** trong vòng lặp `for` khi có callback bất đồng bộ.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) — Tài liệu chính thức về cơ chế lexical environment, closure trong vòng lặp (`var` vs `let`) và mẫu module riêng tư.
