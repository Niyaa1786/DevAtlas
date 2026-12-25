---
title: "Gọi API bằng Fetch API và làm việc với JSON (JSON.parse/stringify)"
navTitle: "Fetch and JSON"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 10
goals:
  - "Gửi yêu cầu GET và POST bằng fetch() kết hợp async/await, kiểm tra đúng response.ok."
  - "Chuyển đổi dữ liệu hai chiều giữa chuỗi JSON và object JavaScript bằng JSON.parse() và JSON.stringify()."
  - "Tránh được bẫy kinh điển: fetch() không tự ném lỗi khi server trả mã HTTP 404 hoặc 500."
docs:
  - label: "MDN: Using the Fetch API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
quiz:
  - question: "Khi server trả về mã lỗi HTTP 404 Not Found, lệnh await fetch(url) xử lý như thế nào?"
    options: ["Tự động nhảy vào khối catch (err)", "Vẫn hoàn thành bình thường (resolved) với response.ok === false", "Trả về null", "Tự động gọi lại request 3 lần"]
    answer: 1
    explanation: "fetch() chỉ reject khi gặp lỗi mạng (mất mạng, DNS lỗi, CORS). Với HTTP 4xx/5xx, bạn bắt buộc tự kiểm tra if (!response.ok) throw new Error(...)."
  - question: "Phương thức nào dùng để chuyển một object JS thành chuỗi JSON trước khi gửi trong body của POST request?"
    options: ["JSON.parse()", "JSON.stringify()", "response.json()", "Object.keys()"]
    answer: 1
    explanation: "JSON.stringify(obj) chuyển object thành chuỗi JSON hợp lệ để gửi qua mạng. Ngược lại, JSON.parse(str) chuyển chuỗi JSON về object JS."
  - question: "Khi gửi dữ liệu JSON bằng POST với fetch(), header nào cần khai báo?"
    options: ["Accept: text/html", "Content-Type: application/json", "Cache-Control: no-store", "Connection: close"]
    answer: 1
    explanation: "Header 'Content-Type': 'application/json' báo cho server biết phần body được gửi lên đang ở định dạng JSON."
---

## 1. Mục tiêu bài học

- **Gọi được API** `GET` và `POST` bằng **`fetch()`** kết hợp `async/await` và luôn kiểm tra **`response.ok`**.
- **Hiểu và chuyển đổi** qua lại giữa object JavaScript và chuỗi JSON bằng **`JSON.stringify()`** / **`JSON.parse()`**.
- **Nắm rõ** lý do `fetch()` không tự nhảy vào `catch` với lỗi HTTP `404`/`500` và cách xử lý đúng chuẩn.

## 2. Giải thích

### `fetch()` và JSON đóng vai trò gì trong web?

Trình duyệt và server thường nói chuyện với nhau qua giao thức **HTTP**. Dữ liệu trao đổi trên mạng gần như luôn ở dạng văn bản theo chuẩn **JSON** (*JavaScript Object Notation*) — trông giống object JS nhưng **mọi tên key bắt buộc nằm trong dấu ngoặc kép `"`**. **Fetch API** (`fetch()`) là hàm có sẵn trong trình duyệt và Node.js hiện đại giúp bạn gửi yêu cầu HTTP và nhận về một `Promise`.

Hãy tưởng tượng bạn **gửi bưu kiện đặt hàng qua bưu điện**. `JSON.stringify(payload)` giống như **đóng gói món đồ vào thùng carton** có dán nhãn rõ ràng (`Content-Type: application/json`). `fetch()` là **chuyến xe chở hàng đi và mang thùng hàng trả về** (`Response`). Cuối cùng, `await response.json()` giống như **mở thùng hàng ra** để lấy lại object JavaScript dùng trực tiếp trên màn hình.

### Bảng so sánh: 3 thao tác JSON dùng hằng ngày

| Hàm / Phương thức | Đầu vào | Đầu ra | Khi nào dùng |
| --- | --- | --- | --- |
| `JSON.stringify(data)` | Object / Array JS | Chuỗi JSON | Gửi `body` POST, lưu `localStorage` |
| `JSON.parse(text)` | Chuỗi JSON hợp lệ | Object / Array JS | Đọc dữ liệu chuỗi JSON có sẵn |
| `await response.json()` | Đối tượng `Response` | Object / Array JS | Đọc phản hồi JSON từ `fetch()` |

### Bẫy lớn nhất của `fetch()`: HTTP 404/500 không tự vào `catch`

Khác với Axios (bạn sẽ học hoặc đã gặp), **`fetch()` chỉ reject Promise khi có lỗi mạng** (mất internet, chặn CORS, sai tên miền). Nếu server trả về `404 Not Found` hoặc `500 Internal Server Error`, `fetch()` vẫn coi là "có phản hồi từ server thành công" nên **không ném lỗi**. Vì vậy, sau mỗi lệnh `fetch()`, bạn **bắt buộc** kiểm tra `if (!response.ok)`.

### Lưu ý về dữ liệu hợp lệ trong JSON

JSON chỉ hỗ trợ chuỗi (`"..."`), số, boolean, `null`, mảng và object. Nó **không** lưu được `undefined`, hàm (`function`) hay `Date` (sẽ bị đổi thành chuỗi ISO khi `stringify`).

## 3. Cú pháp (theo 3 lớp)

### 3.1. `GET` dữ liệu và kiểm tra `response.ok`

**Lớp 1. Cú pháp tổng quát**

```js
async function <fetchFn>(<url>) {
  const response = await fetch(<url>);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const <data> = await response.json();
  return <data>;
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `await fetch(<url>)` | Gửi HTTP GET và chờ đối tượng `Response` | Có | URL hợp lệ dạng chuỗi |
| `if (!response.ok)` | Kiểm tra mã trạng thái có nằm trong `200–299` không | **Bắt buộc** | Boolean (`true` khi HTTP 2xx) |
| `throw new Error(...)` | Chủ động chuyển sang nhánh `catch` khi gặp 4xx/5xx | Khuyến nghị | `Error` kèm `response.status` |
| `await response.json()` | Đọc body và parse chuỗi JSON thành object JS | Có | Trả `Promise` (phải có `await`) |

**Đọc từ trái sang phải**

```text
const users = await response.json();
              └─┬─┘ └──┬───┘ └─┬─┘
                │      │       └─ Đọc & parse body sang object/array
                │   Đối tượng Response trả về từ fetch()
          Phải chờ vì đọc stream dữ liệu là bất đồng bộ
```

**Lớp 3. Ví dụ chạy thật (`User` API)**

```js
async function getUserById(id) {
  const url = `https://jsonplaceholder.typicode.com/users/${id}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Không tải được user (HTTP ${response.status})`);
    }
    const user = await response.json();
    console.log(`${user.name} — ${user.email}`);
    return user;
  } catch (err) {
    console.error('Lỗi fetch:', err.message);
    return null;
  }
}

getUserById(1);
```

### 3.2. Gửi dữ liệu `POST` kèm `JSON.stringify()`

**Lớp 1. Cú pháp tổng quát**

```js
const response = await fetch(<url>, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(<payloadObject>),
});
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `method: 'POST'` | Chỉ định phương thức HTTP gửi tạo mới dữ liệu | Có | `'GET'`, `'POST'`, `'PUT'`, `'PATCH'`, `'DELETE'` |
| `headers` | Thông tin mô tả kèm theo request | Có (với JSON) | `'Content-Type': 'application/json'` |
| `body: JSON.stringify(...)` | Chuyển object JS thành chuỗi JSON để gửi đi | Có | Chuỗi (`string`), **không** truyền object trần |

**Đọc từ trái sang phải**

```text
fetch(url, { method: 'POST', body: JSON.stringify(newTodo) });
      └┬┘    └──────┬──────┘       └──────────┬──────────┘
    Địa chỉ API  Phương thức       Đóng gói object thành chuỗi JSON
```

**Lớp 3. Ví dụ chạy thật (`Todo`)**

```js
async function createTodo(title) {
  const newTodo = { title, completed: false, userId: 1 };
  const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newTodo),
  });

  if (!response.ok) {
    throw new Error(`Tạo todo thất bại (HTTP ${response.status})`);
  }
  const created = await response.json();
  console.log('Đã tạo todo:', created);
  return created;
}

createTodo('Master Fetch API');
```

> **Mẹo kiểm tra nhanh JSON lỗi:** Nếu chuỗi đưa vào `JSON.parse()` bị sai cú pháp (ví dụ thiếu ngoặc kép hoặc thừa dấu phẩy cuối), JavaScript sẽ ném `SyntaxError`. Luôn bọc `JSON.parse()` trong **`try/catch`** khi đọc chuỗi từ nguồn ngoài.

## 4. Lỗi thường gặp

### Lỗi 1: Không kiểm tra `response.ok` khi gọi `fetch()`

**Sai:**

```js
try {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/99999');
  const data = await res.json(); // res là 404 nhưng KHÔNG nhảy vào catch!
  console.log(data);
} catch (err) {
  console.error('Không bao giờ chạy khi gặp 404');
}
```

**Đúng:**

```js
try {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/99999');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  console.log(data);
} catch (err) {
  console.error('Đã bắt lỗi 404:', err.message);
}
```

**Vì sao sai:** `fetch()` chỉ reject khi lỗi mạng. Bạn phải tự kiểm tra `response.ok` (mã HTTP 200–299) để phát hiện 404 hoặc 500.

### Lỗi 2: Quên `await` trước `response.json()`

**Sai:**

```js
const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
const user = response.json(); // Promise { <pending> }!
console.log(user.name);       // undefined
```

**Đúng:**

```js
const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
const user = await response.json();
console.log(user.name);
```

**Vì sao sai:** `response.json()` cũng là thao tác bất đồng bộ trả về `Promise`. Thiếu `await`, bạn đang đọc thuộc tính `.name` trên một Promise.

### Lỗi 3: Truyền thẳng object vào `body` mà quên `JSON.stringify()`

**Sai:**

```js
await fetch('/api/todos', {
  method: 'POST',
  body: { title: 'Learn' }, // Bị đổi thành "[object Object]"!
});
```

**Đúng:**

```js
await fetch('/api/todos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Learn' }),
});
```

**Vì sao sai:** `fetch()` không tự chuyển object thành JSON. Nếu truyền thẳng object, trình duyệt gọi `.toString()` ra chuỗi vô nghĩa `"[object Object]"`.

### Lỗi 4: Gọi `JSON.parse()` ngoài `try/catch` với chuỗi hỏng

**Sai:**

```js
const broken = "{ name: 'Leanne' }"; // Sai chuẩn JSON (thiếu ngoặc kép ở key)
const user = JSON.parse(broken);     // SyntaxError làm sập chương trình!
```

**Đúng:**

```js
function safeParse(rawText) {
  try {
    return JSON.parse(rawText);
  } catch {
    return null;
  }
}
console.log(safeParse("{ name: 'Leanne' }")); // null
```

**Vì sao sai:** Chuẩn JSON bắt buộc dùng dấu ngoặc kép `"` cho cả key lẫn chuỗi. Bọc `try/catch` giúp ứng dụng không bị crash khi dữ liệu hỏng.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **`fetch(url)`** trả về `Promise<Response>` và **chỉ reject khi lỗi mạng** — luôn kiểm tra **`if (!response.ok)`**.
- Gọi **`await response.json()`** để chuyển body phản hồi từ chuỗi JSON về object/array JS.
- Với request **`POST`/`PUT`/`PATCH`**, đặt header **`'Content-Type': 'application/json'`** và bọc payload bằng **`JSON.stringify()`**.
- Bọc **`JSON.parse()`** trong **`try/catch`** khi đọc chuỗi JSON từ nguồn ngoài.
- Dùng `JSON.stringify()` cẩn thận vì nó bỏ qua `undefined` và hàm (`function`).

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — Hướng dẫn chính thức về `fetch()`, kiểm tra `response.ok`, đọc `.json()`, gửi `POST` kèm `headers` và `body`.
