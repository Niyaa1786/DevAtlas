---
title: "Event Loop, Call Stack, Microtask và Macrotask"
navTitle: "Event loop"
level: advanced
course: javascript
part: "Part B: Nâng cao"
order: 14
goals:
  - "Hiểu thứ tự thực thi của Call Stack, Microtask queue (Promise) và Task queue (setTimeout)."
  - "Dự đoán chính xác kết quả console.log khi kết hợp code đồng bộ, Promise.resolve().then() và setTimeout(..., 0)."
  - "Tránh được lỗi làm nghẽn luồng chính (blocking main thread) và vòng lặp microtask vô hạn."
docs:
  - label: "MDN: JavaScript execution model"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model"
  - label: "MDN: Using microtasks in JavaScript"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide"
quiz:
  - question: "Thứ tự ưu tiên chạy của JavaScript khi Call Stack vừa trống là gì?"
    options: ["setTimeout trước rồi mới đến Promise.then", "Xử lý hết Microtask queue (Promise.then, queueMicrotask) trước rồi mới lấy 1 task từ Macrotask queue (setTimeout)", "Chạy ngẫu nhiên tuỳ trình duyệt", "Chạy task dài nhất trước"]
    answer: 1
    explanation: "Event Loop luôn xả sạch toàn bộ microtask queue ngay sau khi code đồng bộ kết thúc, trước khi chuyển sang macrotask tiếp theo như setTimeout."
  - question: "Lệnh setTimeout(fn, 0) có đảm bảo hàm fn chạy NGAY LẬP TỨC sau 0ms không?"
    options: ["Có, nó ngắt ngang dòng code đang chạy", "Không — nó chỉ đưa fn vào Task queue để chờ Call Stack trống và Microtask queue chạy xong", "Chỉ đúng trong Node.js", "Chỉ đúng khi dùng với const"]
    answer: 1
    explanation: "JavaScript chạy theo nguyên tắc run-to-completion: code đồng bộ hiện tại và mọi microtask phải kết thúc trước khi setTimeout(fn, 0) được gọi."
  - question: "Điều gì xảy ra nếu một microtask liên tục tự gọi queueMicrotask() đệ quy vô hạn?"
    options: ["Trình duyệt tự chuyển sang setTimeout", "Microtask queue không bao giờ rỗng, làm treo giao diện và chặn render/click", "Chỉ chạy tối đa 10 lần rồi dừng", "Không ảnh hưởng gì tới giao diện"]
    answer: 1
    explanation: "Vì trình duyệt phải xả hết microtask trước khi render khung hình mới hoặc xử lý macrotask, vòng lặp microtask vô hạn sẽ khoá cứng tab trình duyệt."
---

## 1. Mục tiêu bài học

- **Giải thích** được vai trò của **Call Stack**, **Microtask queue** và **Macrotask (Task) queue** trong Event Loop.
- **Dự đoán chính xác** thứ tự in ra của code đồng bộ, `Promise.then()` / `await`, và `setTimeout(..., 0)`.
- **Nhận diện** và tránh các thao tác làm **chặn luồng chính** (*blocking main thread*) khiến giao diện giật lag.

## 2. Giải thích

### Vì sao `Promise.then()` lại chạy trước `setTimeout(..., 0)`?

Nếu từng thử chạy một đoạn code có `setTimeout(() => console.log('A'), 0)` và `Promise.resolve().then(() => console.log('B'))`, bạn sẽ ngạc nhiên thấy **`B` luôn in trước `A`**. Lý do nằm ở **mô hình thực thi Event Loop** của JavaScript: không phải mọi callback bất đồng bộ đều xếp chung một hàng.

Hãy tưởng tượng một **quầy phục vụ khách ở bệnh viện**. **Call Stack** là bác sĩ đang khám cho đúng **1 bệnh nhân hiện tại** (chạy xong hẳn mới khám người tiếp theo — *run-to-completion*). **Microtask queue** (chứa `Promise.then`, phần sau của `await`, `queueMicrotask`) là **đơn thuốc khẩn cấp** ngay sau ca khám: bác sĩ giải quyết **hết toàn bộ** đơn khẩn cấp rồi mới ngẩng đầu ra. Còn **Task queue / Macrotask** (chứa `setTimeout`, sự kiện click, render) là **hàng ghế chờ ngoài hành lang** — chỉ được gọi vào khi cả phòng khám lẫn xấp đơn khẩn cấp đều trống.

### Bảng so sánh: 3 hàng đợi chính trong Event Loop

| Thành phần | Ví dụ code | Thứ tự ưu tiên | Đặc điểm |
| --- | --- | --- | --- |
| Call Stack | Code thường, `console.log` | **1 (Cao nhất)** | LIFO, chạy hết không bị ngắt ngang |
| Microtask queue | `Promise.then`, sau `await`, `queueMicrotask` | **2** | Xả **sạch cả hàng** trước khi sang task mới |
| Task (Macrotask) queue | `setTimeout`, `setInterval`, I/O, click | **3** | Lấy **1 task** mỗi vòng lặp Event Loop |

### Liên hệ thực tế với `async / await`

Mỗi khi gặp `await somePromise`, phần code **phía trước** `await` chạy đồng bộ ngay lập tức, còn phần code **phía sau** `await` được đặt vào **Microtask queue** khi `somePromise` hoàn thành. Hiểu điều này giúp bạn giải mã rất nhiều bug thứ tự cập nhật state trong Vue/React.

### Lưu ý về nguyên tắc *run-to-completion*

Một hàm đang chạy trên Call Stack không bao giờ bị hàm khác chen ngang. Nếu bạn viết một vòng lặp nặng tính toán hàng trăm triệu lần, `setTimeout` lẫn nút bấm của người dùng đều phải **đợi đơ** cho tới khi vòng lặp đó xong.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Theo dõi thứ tự Call Stack → Microtask → Macrotask

**Lớp 1. Cú pháp tổng quát**

```js
console.log('<syncStart>');
setTimeout(() => console.log('<macrotask>'), 0);
Promise.resolve().then(() => console.log('<microtask>'));
console.log('<syncEnd>');
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `console.log('<syncStart/End>')` | Lệnh đồng bộ chạy trực tiếp trên Call Stack | Minh hoạ | Mọi câu lệnh JS đồng bộ |
| `setTimeout(..., 0)` | Đẩy callback vào **Macrotask queue** sau ít nhất `0ms` | Minh hoạ | Hàm callback + số ms chờ tối thiểu |
| `Promise.resolve().then(...)` | Đẩy callback vào **Microtask queue** ưu tiên cao | Minh hoạ | Hàm callback `.then` / `queueMicrotask` |

**Đọc từ trái sang phải**

```text
Sync code (Call Stack)  -->  Microtasks (Promise / await)  -->  Macrotask (setTimeout)
└─────────┬──────────┘       └────────────┬─────────────┘       └──────────┬─────────┘
   Chạy hết trước            Xả sạch toàn bộ hàng đợi           Lấy 1 việc rồi lặp lại
```

**Lớp 3. Ví dụ chạy thật**

```js
console.log('1. Sync start');

setTimeout(() => {
  console.log('4. Macrotask (setTimeout 0)');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('3a. Microtask 1');
  })
  .then(() => {
    console.log('3b. Microtask 2');
  });

console.log('2. Sync end');

// Kết quả in đúng thứ tự:
// 1. Sync start
// 2. Sync end
// 3a. Microtask 1
// 3b. Microtask 2
// 4. Macrotask (setTimeout 0)
```

### 3.2. `queueMicrotask()` và tách tác vụ nặng bằng `setTimeout`

**Lớp 1. Cú pháp tổng quát**

```js
queueMicrotask(() => {
  <runAfterCurrentStackBeforeRender>
});

function <scheduleChunk>(<workFn>) {
  setTimeout(<workFn>, 0); // Nhường main thread cho trình duyệt render
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `queueMicrotask(fn)` | Đưa thẳng `fn` vào Microtask queue không cần tạo Promise giả | Khi cần ưu tiên cao | Arrow function |
| `setTimeout(fn, 0)` | Nhường luồng cho trình duyệt xử lý click/render rồi chạy tiếp | Khi chia việc nặng | Arrow function |

**Đọc từ trái sang phải**

```text
queueMicrotask(() => flushUpdates());
└─────┬──────┘       └─────┬──────┘
  API có sẵn          Chạy ngay khi Call Stack trống
  (Microtask)         nhưng trước setTimeout & render
```

**Lớp 3. Ví dụ chạy thật**

```js
function processBatch(items, index = 0) {
  const chunkSize = 2;
  const end = Math.min(index + chunkSize, items.length);

  for (let i = index; i < end; i++) {
    console.log('Xử lý todo:', items[i]);
  }

  if (end < items.length) {
    // Nhường Call Stack để UI không bị đơ
    setTimeout(() => processBatch(items, end), 0);
  }
}

processBatch(['A', 'B', 'C', 'D', 'E']);
console.log('UI vẫn phản hồi ngay trong khi đang xử lý lô!');
```

> **Mẹo nhớ cực nhanh:** `Sync` (đang làm) → `Microtask` (việc khẩn làm luôn trước khi rời bàn) → `Render / Macrotask` (việc xếp hàng lượt kế tiếp).

## 4. Lỗi thường gặp

### Lỗi 1: Nghĩ `setTimeout(fn, 0)` chạy trước `Promise.then()`

**Sai:**

```js
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
// Dự đoán sai: "timeout" rồi mới "promise"
```

**Đúng:**

```js
// Kết quả thật luôn là:
// 1. "promise" (Microtask)
// 2. "timeout" (Macrotask)
```

**Vì sao sai:** Event Loop luôn ưu tiên xả hết Microtask queue (`Promise.then`) trước khi đụng tới Task queue (`setTimeout`).

### Lỗi 2: Nghĩ `new Promise((resolve) => { ... })` chạy phần thân bất đồng bộ

**Sai:**

```js
console.log('A');
new Promise(() => {
  console.log('B'); // Nghĩ B chạy sau C
});
console.log('C');
```

**Đúng:**

```js
// Kết quả thật: A -> B -> C!
// Chỉ callback trong .then()/.catch()/.finally() mới chạy ở Microtask.
```

**Vì sao sai:** Hàm executor truyền vào `new Promise(...)` chạy **đồng bộ ngay lập tức** trên Call Stack.

### Lỗi 3: Dùng `setTimeout(fn, 0)` như hẹn giờ chính xác tuyệt đối

**Sai:**

```js
setTimeout(() => console.log('Đúng 0ms?'), 0);
const start = Date.now();
while (Date.now() - start < 1000) {} // Khoá main thread 1 giây!
```

**Đúng:**

```js
// Không viết vòng lặp bận (busy-wait) trên main thread;
// Thời gian của setTimeout chỉ là độ trễ TỐI THIỂU, không phải chính xác tuyệt đối.
```

**Vì sao sai:** `setTimeout` chỉ đảm bảo chờ **tối thiểu** số ms đó rồi đưa vào queue; nếu Call Stack đang bận 1 giây, callback phải chờ trọn 1 giây.

### Lỗi 4: Đệ quy `queueMicrotask()` vô hạn làm đóng băng trang

**Sai:**

```js
function freezeTab() {
  queueMicrotask(freezeTab); // Không bao giờ dừng -> trình duyệt treo cứng!
}
```

**Đúng:**

```js
function runLimitedSteps(remaining) {
  if (remaining <= 0) return;
  queueMicrotask(() => runLimitedSteps(remaining - 1));
}
runLimitedSteps(3);
```

**Vì sao sai:** Microtask nối đuôi nhau sinh ra microtask mới khiến Event Loop không bao giờ đến bước vẽ lại giao diện (*render*) hay nhận sự kiện chuột.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- JavaScript chạy đơn luồng với **Call Stack** (đồng bộ), **Microtask queue** (`Promise.then`, sau `await`, `queueMicrotask`) và **Macrotask queue** (`setTimeout`, sự kiện).
- Thứ tự ưu tiên bất biến: **Call Stack → xả sạch Microtask → lấy 1 Macrotask**.
- Executor bên trong `new Promise(...)` chạy **đồng bộ ngay lập tức**; chỉ `.then/.catch/.finally` mới vào Microtask.
- `setTimeout(fn, 0)` là độ trễ **tối thiểu** và hữu ích để **nhường luồng chính** cho UI render.
- Luôn có điều kiện dừng khi lặp bằng `queueMicrotask()` để tránh đóng băng trình duyệt.

## 7. Đối chiếu tài liệu chính chủ

- [MDN: JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) — Mô hình thực thi chính thức về call stack, heap, task queue và nguyên tắc run-to-completion.
- [MDN: Using microtasks in JavaScript](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide) — So sánh chi tiết giữa microtask (`queueMicrotask`, Promise) và macrotask (`setTimeout`).
