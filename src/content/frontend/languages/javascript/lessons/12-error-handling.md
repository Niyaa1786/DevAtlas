---
title: "Xử lý lỗi chủ động (try/catch/finally, throw và Error tuỳ chỉnh)"
navTitle: "Error handling"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 12
goals:
  - "Phân biệt rõ lỗi lập trình (cần sửa trong code) với lỗi runtime (cần bắt bằng try/catch và báo thân thiện)."
  - "Dùng đúng throw new Error(...), thuộc tính error.message / error.name và khối finally."
  - "Tránh được lỗi 'nuốt lỗi' âm thầm (empty catch) và biết tạo class lỗi riêng khi dự án lớn dần."
docs:
  - label: "MDN: Control flow and error handling"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling"
quiz:
  - question: "Vì sao bạn KHÔNG nên để khối catch (err) {} trống rỗng?"
    options: ["Gây lỗi cú pháp SyntaxError", "Vì nó nuốt mất lỗi âm thầm, khiến bạn không biết chương trình hỏng ở đâu để debug", "Vì catch bắt buộc phải có return", "Vì khối finally sẽ không chạy nếu catch trống"]
    answer: 1
    explanation: "Khối catch trống giấu đi nguyên nhân lỗi thật. Tối thiểu hãy ghi log hoặc thông báo/re-throw lỗi có ngữ cảnh rõ ràng."
  - question: "Nên truyền đối tượng gì sau từ khoá throw trong JavaScript hiện đại?"
    options: ["throw 'Lỗi rồi'", "throw 404", "throw new Error('Thông báo rõ nguyên nhân')", "throw null"]
    answer: 2
    explanation: "Dùng new Error(...) giúp giữ đầy đủ error.name, error.message và error.stack (dòng code xảy ra lỗi) để dễ truy vết."
  - question: "Khối finally trong try/catch/finally chạy khi nào?"
    options: ["Chỉ khi có lỗi xảy ra", "Chỉ khi KHÔNG có lỗi xảy ra", "Luôn luôn chạy sau khi try hoặc catch kết thúc", "Chỉ chạy ở môi trường production"]
    answer: 2
    explanation: "finally đảm bảo các bước dọn dẹp (đóng kết nối, tắt cờ isLoading) luôn chạy bất kể code trong try thành công hay ném lỗi."
---

## 1. Mục tiêu bài học

- **Phân biệt** khi nào nên **dự phòng sớm** (`if`/`return`) và khi nào nên **ném/bắt lỗi** (`throw` / `try/catch/finally`).
- **Sử dụng đúng chuẩn** đối tượng **`Error`** (`new Error(message)`, `.name`, `.message`, `.stack`) và tạo lớp lỗi riêng (`extends Error`).
- **Tránh tuyệt đối** lỗi *nuốt lỗi âm thầm* (`catch {}` trống) và biết truyền lại lỗi (*re-throw*) khi cần.

## 2. Giải thích

### Vì sao cần xử lý lỗi bài bản?

Khi ứng dụng chạy thật, mọi thứ bên ngoài code của bạn đều có thể hỏng: mạng chập chờn, người dùng nhập sai định dạng, JSON từ server bị lỗi, `localStorage` hết dung lượng. Nếu không xử lý, chỉ một lỗi nhỏ cũng có thể làm **trắng xoá toàn bộ giao diện** hoặc khiến nút bấm chết đứng không phản hồi. **Xử lý lỗi chủ động** giúp ứng dụng **ngã mềm**: ghi nhận đúng nguyên nhân cho lập trình viên, đồng thời hiện thông báo dễ hiểu cho người dùng.

Hãy tưởng tượng một **cầu dao điện trong nhà**. Thay vì để chập điện cháy cả toà nhà (ứng dụng crash), cầu dao (`try/catch`) **khoanh vùng sự cố** đúng ở một phòng, ngắt an toàn và báo đèn đỏ để bạn biết chính xác chỗ cần sửa. Nếu bạn dán băng keo giữ cầu dao không cho ngắt (*nuốt lỗi âm thầm*), hậu quả sẽ còn khó lường hơn rất nhiều.

### Bảng so sánh: 3 kiểu xử lý tình huống bất thường

| Tình huống | Cách xử lý phù hợp | Ví dụ |
| --- | --- | --- |
| Dữ liệu thiếu dễ đoán | Kiểm tra sớm (`if`, `?.`, `??`) | `if (!user) return 'Guest'` |
| Ràng buộc nghiệp vụ bị phá vỡ | `throw new Error('...')` | `if (age < 0) throw new Error(...)` |
| Tác vụ có thể hỏng ngoài tầm kiểm soát | Bọc `try / catch / finally` | `fetch()`, `JSON.parse()` |

### Cấu trúc của một đối tượng `Error`

Mỗi đối tượng tạo từ `new Error('...')` có 3 thuộc tính chính dùng hằng ngày:

- **`error.name`**: tên loại lỗi (ví dụ `'Error'`, `'TypeError'`, `'SyntaxError'`).
- **`error.message`**: câu mô tả ngắn gọn do bạn (hoặc JS) viết ra.
- **`error.stack`**: dấu vết các hàm/dòng code dẫn tới lỗi — cực kỳ quý giá khi debug.

### Nguyên tắc "Fail fast" (báo lỗi sớm)

Nếu một hàm nhận tham số sai hoàn toàn (ví dụ `id` âm hoặc chuỗi rỗng), hãy `throw new Error(...)` ngay ở đầu hàm thay vì để giá trị sai trôi sâu vào hệ thống rồi hỏng ở nơi không liên quan. Nhờ vậy thông báo lỗi chỉ thẳng vào đúng nguyên nhân gốc, giúp bạn và đồng nghiệp sửa bug trong vài giây thay vì lần ngược qua nhiều file.

## 3. Cú pháp (theo 3 lớp)

### 3.1. `try / catch / finally` và `throw new Error()`

**Lớp 1. Cú pháp tổng quát**

```js
function <validateFn>(<input>) {
  if (<invalidCondition>) {
    throw new Error('<clearErrorMessage>');
  }
  return <validOutput>;
}

try {
  const <result> = <validateFn>(<value>);
} catch (<error>) {
  console.error(<error>.message);
} finally {
  <cleanup>
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `throw new Error(...)` | Dừng hàm ngay và ném đối tượng lỗi lên nơi gọi | Khi báo lỗi | `Error`, `TypeError`, custom error |
| `try { ... }` | Vùng code được giám sát lỗi | Có | Các câu lệnh có nguy cơ ném lỗi |
| `catch (<error>) { ... }` | Bắt lỗi xảy ra bên trong `try` | Có (hoặc `finally`) | Đọc `<error>.message`, log hoặc hiển thị UI |
| `finally { ... }` | Luôn chạy sau cùng để dọn dẹp | Không | Tắt spinner, đóng resource... |

**Đọc từ trái sang phải**

```text
throw new Error('Email không hợp lệ');
└─┬─┘ └───┬────┘ └─────────┬─────────┘
  │    Tạo đối tượng     Thông báo rõ nguyên nhân
  │    Error có stack    để người đọc biết cách sửa
Dừng luồng hiện tại
```

**Lớp 3. Ví dụ chạy thật (`User` validation)**

```js
function parseUserJson(rawText) {
  const user = JSON.parse(rawText);
  if (!user.name || !user.email) {
    throw new Error('Thiếu trường bắt buộc: name hoặc email');
  }
  return user;
}

let isBusy = true;
try {
  const validUser = parseUserJson('{"name":"Leanne"}');
  console.log(validUser.email);
} catch (error) {
  console.error(`[${error.name}] ${error.message}`);
} finally {
  isBusy = false;
  console.log('Hoàn tất xử lý, isBusy =', isBusy);
}
```

### 3.2. Tạo lớp lỗi tuỳ chỉnh (`extends Error`)

Khi ứng dụng lớn hơn, bạn có thể cần phân biệt **lỗi kiểm tra dữ liệu** với **lỗi mạng**. Tạo một class nhỏ kế thừa `Error` giúp dùng `error instanceof ValidationError` rất rõ ràng.

**Lớp 1. Cú pháp tổng quát**

```js
class <CustomError> extends Error {
  constructor(<message>) {
    super(<message>);
    this.name = '<CustomError>';
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `extends Error` | Kế thừa đầy đủ `message`, `stack` từ `Error` gốc | Có | Class có sẵn `Error` |
| `super(<message>)` | Gọi constructor cha để gắn thông điệp lỗi | **Bắt buộc** | Chuỗi thông báo |
| `this.name = '...'` | Đặt tên lỗi riêng để log dễ nhận biết | Khuyến nghị | Trùng tên class |

**Đọc từ trái sang phải**

```text
if (error instanceof ValidationError) { showFieldHint(error.message) }
    └─┬─┘ └────┬────┘ └──────┬──────┘   └──────────────┬─────────────┘
  Lỗi bắt được │      Kiểm tra đúng loại     Hiển thị nhắc nhở đúng chỗ
            Toán tử kiểm tra kế thừa
```

**Lớp 3. Ví dụ chạy thật**

```js
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function updateTodoTitle(title) {
  if (title.trim().length === 0) {
    throw new ValidationError('Tiêu đề todo không được để trống');
  }
  return title.trim();
}

try {
  updateTodoTitle('   ');
} catch (err) {
  if (err instanceof ValidationError) {
    console.warn('Nhắc người dùng:', err.message);
  } else {
    throw err; // Không biết loại lỗi này -> ném tiếp lên trên!
  }
}
```

> **Mẹo re-throw an toàn:** Trong `catch`, nếu bạn gặp một lỗi **không phải loại mình dự kiến xử lý**, hãy **`throw err`** lại để tầng cao hơn (hoặc hệ thống log lỗi toàn cục) phát hiện thay vì giấu nhẹm.

## 4. Lỗi thường gặp

### Lỗi 1: Nuốt lỗi âm thầm bằng `catch {}` trống rỗng

**Sai:**

```js
try {
  const data = JSON.parse(rawInput);
  saveUser(data);
} catch {
  // Im lặng bỏ qua -> khi user không lưu được, chẳng ai biết vì sao!
}
```

**Đúng:**

```js
try {
  const data = JSON.parse(rawInput);
  saveUser(data);
} catch (err) {
  console.error('Không thể lưu dữ liệu user:', err.message);
}
```

**Vì sao sai:** Bỏ trống `catch` xoá sạch bằng chứng lỗi, biến bug 5 giây thành buổi debug hàng giờ.

### Lỗi 2: Ném chuỗi trần (`throw 'Lỗi'`) thay vì `new Error(...)`

**Sai:**

```js
throw 'User not found'; // Không có stack trace, error.message là undefined!
```

**Đúng:**

```js
throw new Error('User not found');
```

**Vì sao sai:** Chuỗi trần không có thuộc tính `.message` và không lưu lại dòng code gây lỗi (`.stack`), làm hỏng các hàm `catch` đang đọc `err.message`.

### Lỗi 3: Lạm dụng `try/catch` để thay thế cho `if` đơn giản

**Sai:**

```js
function getEmail(user) {
  try {
    return user.email;
  } catch {
    return 'No email';
  }
}
```

**Đúng:**

```js
function getEmail(user) {
  return user?.email ?? 'No email';
}
```

**Vì sao sai:** Dữ liệu thiếu (`null`/`undefined`) là trường hợp bình thường, không phải ngoại lệ nghiêm trọng. Dùng `?.` và `??` vừa nhanh hơn vừa đúng ý định hơn.

### Lỗi 4: Quên gọi `super(message)` khi viết class kế thừa `Error`

**Sai:**

```js
class ApiError extends Error {
  constructor(message) {
    this.name = 'ApiError'; // ReferenceError: Must call super constructor first!
  }
}
```

**Đúng:**

```js
class ApiError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ApiError';
  }
}
```

**Vì sao sai:** Trong class con kế thừa `Error`, JavaScript bắt buộc gọi `super(message)` trước khi truy cập `this`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- Dùng **`?.`, `??`, `if`** cho dữ liệu thiếu bình thường; dùng **`try/catch/finally`** cho rủi ro ngoại lệ (`fetch`, `JSON.parse`).
- Luôn **`throw new Error('...')`** thay vì ném chuỗi trần để giữ đầy đủ `.name`, `.message`, `.stack`.
- Không bao giờ để khối **`catch` trống rỗng**; nếu không xử lý được loại lỗi đó, hãy **`throw err`** lại.
- Dùng **`finally`** cho bước dọn dẹp luôn phải chạy (ví dụ tắt `isLoading`).
- Tạo class **`extends Error`** khi cần phân biệt rõ các nhóm lỗi bằng `instanceof`.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Control flow and error handling](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling) — Tài liệu chính thức về `try...catch...finally`, `throw` và đối tượng `Error`.
