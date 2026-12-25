---
title: "DOM và sự kiện cơ bản (querySelector, addEventListener, preventDefault)"
navTitle: "DOM and events"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 11
goals:
  - "Chọn đúng phần tử HTML bằng querySelector / querySelectorAll và cập nhật nội dung an toàn bằng textContent."
  - "Lắng nghe tương tác người dùng (click, input, submit) bằng addEventListener."
  - "Ngăn hành vi tải lại trang mặc định của form bằng event.preventDefault() và hiểu event bubbling cơ bản."
docs:
  - label: "MDN: Introduction to events"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events"
quiz:
  - question: "Vì sao nên dùng element.textContent thay vì element.innerHTML khi hiển thị dữ liệu người dùng nhập?"
    options: ["textContent hỗ trợ nhúng thẻ script", "textContent hiển thị đúng văn bản thuần và tránh lỗ hổng chèn mã độc XSS", "innerHTML không hoạt động trên thẻ <p>", "textContent chạy chậm hơn nhưng an toàn hơn"]
    answer: 1
    explanation: "innerHTML phân tích chuỗi thành HTML thật — nếu người dùng nhập <script> hoặc thẻ độc hại, trình duyệt sẽ thực thi. textContent chỉ gán chữ thuần nên an toàn."
  - question: "Trong sự kiện submit của thẻ <form>, lệnh event.preventDefault() có tác dụng gì?"
    options: ["Xoá toàn bộ nội dung trong ô input", "Ngăn trình duyệt tự động tải lại (reload) trang web", "Huỷ bỏ hàm addEventListener", "Đóng tab trình duyệt"]
    answer: 1
    explanation: "Mặc định khi bấm nút submit trong form, trình duyệt gửi dữ liệu và reload trang. event.preventDefault() giữ trang ở nguyên chỗ để JS tự xử lý bằng fetch()."
  - question: "Phương thức nào dùng để bật/tắt một class CSS trên phần tử DOM?"
    options: ["element.classList.toggle('active')", "element.style.toggle('active')", "element.addEventListener('active')", "document.querySelector('active')"]
    answer: 0
    explanation: "classList cung cấp add(), remove(), toggle() và contains() giúp quản lý class CSS sạch sẽ mà không ghi đè toàn bộ className."
---

## 1. Mục tiêu bài học

- **Chọn** phần tử trên trang bằng **`document.querySelector()`** và **`querySelectorAll()`**.
- **Cập nhật** văn bản và giao diện an toàn bằng **`textContent`** và **`classList`** (`add`, `remove`, `toggle`).
- **Xử lý** tương tác người dùng (`click`, `input`, `submit`) bằng **`addEventListener()`** và **`event.preventDefault()`**.

## 2. Giải thích

### DOM là gì và vì sao JavaScript sửa được giao diện?

Khi trình duyệt tải file HTML, nó chuyển toàn bộ thẻ (`<header>`, `<button>`, `<input>`, `<ul>`) thành một **cây đối tượng** trong bộ nhớ gọi là **DOM** (*Document Object Model*). JavaScript đọc và chỉnh sửa cây đối tượng này để thay đổi chữ, thêm/xoá class CSS, hoặc phản hồi khi người dùng bấm nút.

Hãy tưởng tượng trang HTML giống như một **bảng điều khiển trong phòng thu**. **`querySelector()`** giống như **chỉ tay đúng vào một nút bấm hoặc đèn báo** (ví dụ `#todo-form`, `.btn-save`). **`textContent`** giống như **đổi dòng chữ trên màn hình nhỏ**. Còn **`addEventListener()`** giống như **lắp một công tắc cảm ứng** — khi có người bấm (`click`), gõ phím (`input`) hoặc gửi biểu mẫu (`submit`), hàm xử lý (*handler*) lập tức chạy.

### Bảng so sánh: `textContent` và `innerHTML`

| Thuộc tính | Xử lý thẻ HTML trong chuỗi? | An toàn với dữ liệu người dùng? | Khi nào nên dùng |
| --- | --- | --- | --- |
| `textContent` | **Không** (hiện nguyên văn chữ) | **An toàn** (chống XSS) | **Mặc định** cho mọi văn bản động |
| `innerHTML` | Có (render thành HTML thật) | **Nguy hiểm** nếu chứa input lạ | Chỉ dùng cho chuỗi HTML tĩnh do bạn kiểm soát |

### Event object (`event`) và *bubbling* cơ bản

Mỗi khi sự kiện xảy ra, trình duyệt truyền một đối tượng **`event`** vào callback:

- **`event.target`**: phần tử thật sự nơi người dùng vừa bấm vào.
- **`event.preventDefault()`**: chặn hành vi mặc định (rất hay dùng cho `submit` form để không reload trang, hoặc `<a>` để tự điều hướng).
- **Event bubbling**: sự kiện `click` trên thẻ `<li>` sẽ **nổi bọt** lên thẻ `<ul>` cha — nhờ đó bạn có thể gắn **1 listener duy nhất trên `<ul>`** thay vì gắn hàng trăm listener lẻ (*event delegation*).

### Khi dùng Vue/React thì còn cần hiểu DOM không?

Có! Dù framework (như Vue) giúp bạn không phải gọi `querySelector` thủ công mỗi ngày, hiểu rõ `event.preventDefault()`, `event.target`, `classList` và *event bubbling* giúp bạn debug lỗi giao diện và tích hợp thư viện bên thứ ba nhanh hơn rất nhiều.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Chọn phần tử và cập nhật `textContent` / `classList`

**Lớp 1. Cú pháp tổng quát**

```js
const <element> = document.querySelector('<cssSelector>');
const <elements> = document.querySelectorAll('<cssSelector>');

<element>.textContent = <safeText>;
<element>.classList.toggle('<className>');
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `document.querySelector(...)` | Trả **phần tử đầu tiên** khớp selector (hoặc `null`) | Có | CSS selector (`'#id'`, `'.class'`, `'button'`) |
| `document.querySelectorAll(...)` | Trả danh sách `NodeList` mọi phần tử khớp | Khi lấy nhiều | CSS selector |
| `.textContent` | Đọc/ghi chữ thuần bên trong phần tử | Không | Chuỗi văn bản |
| `.classList.add/remove/toggle` | Thêm, xoá hoặc đảo trạng thái class CSS | Không | Tên class (không có dấu `.`) |

**Đọc từ trái sang phải**

```text
const saveBtn = document.querySelector('.btn-save');
                └───┬───┘ └────┬────┘  └────┬────┘
              Cây DOM    Tìm 1 phần tử  CSS selector
```

**Lớp 3. Ví dụ chạy thật (`Todo` UI)**

```js
const statusLabel = document.querySelector('#todo-status');
const filterBtns = document.querySelectorAll('.filter-btn');

// Luôn kiểm tra null trước khi thao tác DOM
if (statusLabel) {
  statusLabel.textContent = '3 công việc chưa xong';
  statusLabel.classList.add('is-highlighted');
}

// Duyệt NodeList bằng for...of để gắn trạng thái active
for (const btn of filterBtns) {
  btn.classList.toggle('is-active', btn.dataset.filter === 'all');
}

// Tạo và chèn phần tử mới vào DOM một cách an toàn
const todoContainer = document.querySelector('#todo-list');
if (todoContainer) {
  const newItem = document.createElement('li');
  newItem.textContent = 'Đọc tài liệu MDN';
  newItem.dataset.id = '1';
  todoContainer.append(newItem);
}
```

### 3.2. Lắng nghe sự kiện với `addEventListener()`

**Lớp 1. Cú pháp tổng quát**

```js
<element>.addEventListener('<eventType>', (<event>) => {
  <event>.preventDefault();
  <handleEvent>
});
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `'<eventType>'` | Tên sự kiện cần theo dõi | Có | `'click'`, `'input'`, `'submit'`, `'keydown'`... |
| `(<event>) => { ... }` | Hàm callback chạy mỗi khi sự kiện phát sinh | Có | Arrow function hoặc function |
| `<event>.preventDefault()` | Chặn hành vi mặc định của trình duyệt | Khi xử lý `submit` / `<a>` | Method của `Event` |

**Đọc từ trái sang phải**

```text
form.addEventListener('submit', (event) => { event.preventDefault() });
└┬─┘ └───────┬───────┘ └───┬──┘  └────────────────┬──────────────────┘
Thẻ form  Đăng ký nghe   Sự kiện      Chặn tải lại trang khi bấm gửi
```

**Lớp 3. Ví dụ chạy thật**

```js
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const todoList = document.querySelector('#todo-list');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input?.value.trim();
  if (!title || !todoList) return;

  const item = document.createElement('li');
  item.textContent = title; // An toàn chống XSS
  todoList.append(item);
  input.value = '';
});

// Event delegation: 1 listener cho toàn bộ danh sách <li>
todoList?.addEventListener('click', (event) => {
  const clickedItem = event.target.closest('li');
  if (!clickedItem) return;
  clickedItem.classList.toggle('is-done');
});
```

> **Mẹo kiểm tra an toàn:** Nếu bạn viết `form?.addEventListener(...)`, code sẽ **không ném lỗi** nếu một trang HTML nào đó không có phần tử `#todo-form`.

## 4. Lỗi thường gặp

### Lỗi 1: Gọi hàm ngay thay vì truyền tham chiếu callback vào `addEventListener`

**Sai:**

```js
function handleClick() {
  console.log('Đã bấm nút');
}
btn.addEventListener('click', handleClick()); // Chạy ngay lúc tải trang, click không chạy!
```

**Đúng:**

```js
btn.addEventListener('click', handleClick); // Không có cặp ngoặc ()!
```

**Vì sao sai:** Viết `handleClick()` là **gọi hàm ngay lập tức** và truyền giá trị trả về (`undefined`) vào `addEventListener`. Bạn phải truyền **chính tên hàm** để trình duyệt tự gọi khi sự kiện xảy ra.

### Lỗi 2: Dùng `innerHTML` với dữ liệu từ người dùng

**Sai:**

```js
const userInput = '<img src=x onerror="alert(1)">';
output.innerHTML = userInput; // Chạy mã độc XSS!
```

**Đúng:**

```js
const userInput = '<img src=x onerror="alert(1)">';
output.textContent = userInput; // Chỉ hiển thị đúng chuỗi chữ
```

**Vì sao sai:** `innerHTML` parse chuỗi thành thẻ DOM thật và thực thi sự kiện/script độc hại bên trong.

### Lỗi 3: Quên `event.preventDefault()` trong sự kiện `submit`

**Sai:**

```js
form.addEventListener('submit', () => {
  console.log('Đang gửi...'); // Trang bị reload ngay -> mất hết log và state!
});
```

**Đúng:**

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('Đang gửi bằng JS...');
});
```

**Vì sao sai:** Hành vi mặc định của `<form>` là tải lại trang khi gửi. Phải gọi `event.preventDefault()` để giữ nguyên ứng dụng.

### Lỗi 4: Thêm dấu chấm `.` vào tên class trong `classList`

**Sai:**

```js
button.classList.add('.is-active'); // Thêm class tên là ".is-active" (sai CSS!)
```

**Đúng:**

```js
button.classList.add('is-active');
```

**Vì sao sai:** Khác với `querySelector('.is-active')` cần cú pháp CSS selector, `classList` nhận trực tiếp **tên class** không có dấu chấm.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- Dùng **`document.querySelector()`** (lấy 1 phần tử) và **`querySelectorAll()`** (lấy danh sách) kèm kiểm tra `null` / `?.`.
- Luôn ưu tiên **`textContent`** thay cho `innerHTML` khi hiển thị dữ liệu động để tránh XSS.
- Dùng **`classList.add/remove/toggle('class-name')`** (không kèm dấu chấm `.`).
- Truyền **tên hàm** (không có `()`) vào **`addEventListener()`**; gọi **`event.preventDefault()`** khi xử lý `submit`.
- Áp dụng **event delegation** (gắn 1 listener trên thẻ cha như `<ul>`) cho danh sách động.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Introduction to events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events) — Hướng dẫn chính thức về `addEventListener()`, đối tượng `Event`, `preventDefault()`, event bubbling và delegation.
