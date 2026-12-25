---
title: "Bất đồng bộ trong JavaScript (Promise, async/await và try/catch)"
navTitle: "Async/await"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 9
goals:
  - "Hiểu 3 trạng thái của Promise (pending, fulfilled, rejected) và lý do JS cần xử lý bất đồng bộ."
  - "Viết code bất đồng bộ dễ đọc bằng async/await kết hợp try/catch/finally."
  - "Dùng Promise.all() để chạy song song nhiều tác vụ độc lập thay vì chờ tuần tự chậm chạp."
docs:
  - label: "MDN: Using promises"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"
  - label: "MDN: async function"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"
quiz:
  - question: "Một hàm được khai báo bằng từ khoá async luôn trả về kiểu dữ liệu gì?"
    options: ["Chuỗi JSON", "Một Promise", "Giá trị trực tiếp (không bọc Promise)", "Boolean true/false"]
    answer: 1
    explanation: "Mọi async function luôn tự động bọc giá trị return trong một Promise. Nếu hàm ném lỗi (throw), Promise đó sẽ chuyển sang trạng thái rejected."
  - question: "Điều gì xảy ra nếu bạn quên viết await trước một hàm trả về Promise (ví dụ const user = getUser())?"
    options: ["Code vẫn tự chờ và gán object user", "Biến user sẽ chứa đối tượng Promise { <pending> } thay vì dữ liệu thật", "Báo lỗi SyntaxError", "Tự động chuyển thành null"]
    answer: 1
    explanation: "Không có await, JavaScript không chờ kết quả mà gán ngay Promise chưa hoàn thành vào biến user, khiến user.name ra undefined."
  - question: "Khi cần gọi 2 API độc lập (users và todos), cách nào chạy nhanh hơn?"
    options: ["await getUsers(); await getTodos();", "const [users, todos] = await Promise.all([getUsers(), getTodos()]);", "Đặt trong vòng lặp while", "Bỏ try/catch đi cho nhẹ"]
    answer: 1
    explanation: "Promise.all() phát động cả hai yêu cầu cùng lúc (song song), tổng thời gian chỉ bằng yêu cầu chậm nhất thay vì cộng dồn cả hai."
---

## 1. Mục tiêu bài học

- **Hiểu** mô hình bất đồng bộ (*asynchronous*) và **3 trạng thái của `Promise`**: `pending`, `fulfilled`, `rejected`.
- **Viết** code bất đồng bộ sạch, dễ đọc bằng **`async` / `await`** kết hợp **`try` / `catch` / `finally`**.
- **Tối ưu** tốc độ bằng **`Promise.all()`** khi nhiều tác vụ độc lập có thể chạy song song.

## 2. Giải thích

### Vì sao JavaScript cần bất đồng bộ (*async*)?

JavaScript chạy trên **một luồng chính duy nhất** (*single-threaded*). Nếu bạn gọi API lấy danh sách `users` mất 2 giây mà bắt cả trình duyệt "đứng hình" chờ đủ 2 giây mới chạy dòng tiếp theo, người dùng sẽ không bấm nút, không cuộn trang được. **Bất đồng bộ** cho phép chương trình **gửi yêu cầu đi rồi làm việc khác ngay**, đến khi dữ liệu về mới quay lại xử lý tiếp.

Hãy tưởng tượng bạn **gọi đồ ở quán cà phê**. Sau khi trả tiền, nhân viên đưa bạn một **chiếc thẻ rung (đó chính là `Promise`)**. Lúc đầu thẻ im lặng chờ pha chế (**`pending`**). Khi nước xong, thẻ rung lên và bạn nhận ly cà phê (**`fulfilled`**). Nếu hết nguyên liệu, nhân viên báo huỷ đơn và hoàn tiền (**`rejected`**). Trong lúc chờ rung, bạn vẫn bấm điện thoại bình thường — không đứng chôn chân trước quầy!

### Bảng so sánh: 3 trạng thái của `Promise`

| Trạng thái | Ý nghĩa | Đi tiếp vào nhánh nào? |
| --- | --- | --- |
| `pending` | Đang thực hiện, chưa có kết quả | Chưa có |
| `fulfilled` | Thành công, đã có giá trị trả về | `.then(...)` hoặc dòng sau `await` |
| `rejected` | Thất bại, đã có lỗi (`Error`) | `.catch(...)` hoặc khối `catch (err)` |

### `async/await` và `.then/.catch` khác nhau thế nào?

Về bản chất, **`async/await` vẫn dùng `Promise` ở bên dưới**, chỉ là cú pháp viết giúp code bất đồng bộ **trông thẳng hàng như code đồng bộ**, không phải lồng nhiều tầng `.then(() => ... .then(...))`. Khi kết hợp với `try / catch / finally`, bạn kiểm soát cả nhánh thành công, nhánh lỗi và bước dọn dẹp (như tắt spinner `isLoading = false`) ở một nơi rõ ràng.

### Khi nào chạy tuần tự, khi nào chạy song song?

- **Tuần tự (`await` từng dòng):** dùng khi bước sau **phụ thuộc dữ liệu** của bước trước (ví dụ lấy `user.id` rồi mới lấy danh sách `todos` của `user` đó).
- **Song song (`Promise.all`):** dùng khi các yêu cầu **không phụ thuộc nhau** (ví dụ lấy `users` và `settings` cùng lúc).

## 3. Cú pháp (theo 3 lớp)

### 3.1. `async/await` kết hợp `try/catch/finally`

**Lớp 1. Cú pháp tổng quát**

```js
async function <functionName>(<params>) {
  try {
    const <data> = await <promiseReturningCall>;
    return <data>;
  } catch (<error>) {
    <handleError>
  } finally {
    <cleanupAlwaysRuns>
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `async` | Đánh dấu hàm có thể dùng `await` và luôn trả `Promise` | Có | Đặt trước `function` hoặc `() =>` |
| `await <promise>` | Tạm dừng **riêng hàm này** chờ `Promise` xong (không khoá trình duyệt) | Có (nếu chờ) | Biểu thức trả `Promise` |
| `try { ... } catch (err)` | Bắt lỗi nếu `Promise` bị `rejected` hoặc code ném exception | Khuyến nghị | Khối xử lý thành công và lỗi |
| `finally { ... }` | Luôn chạy dù thành công hay lỗi (thường dùng tắt `loading`) | Không | Code dọn dẹp |

**Đọc từ trái sang phải**

```text
const user = await fetchUserById(1);
             └─┬─┘ └──────┬──────┘
               │     Hàm trả Promise
        Chờ kết quả xong rồi mới gán vào user
```

**Lớp 3. Ví dụ chạy thật (`User` & `Todo`)**

```js
// Hàm giả lập độ trễ mạng 300ms bằng Promise
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadUser(id) {
  await delay(200);
  if (id <= 0) {
    throw new Error('ID người dùng phải lớn hơn 0');
  }
  return { id, name: 'Leanne' };
}

async function run() {
  let isLoading = true;
  try {
    const user = await loadUser(1);
    console.log('Đã tải:', user.name);
  } catch (err) {
    console.error('Lỗi tải user:', err.message);
  } finally {
    isLoading = false;
    console.log('isLoading:', isLoading); // Luôn chạy -> false
  }
}

run();
```

### 3.2. `Promise.all()` để chạy song song

**Lớp 1. Cú pháp tổng quát**

```js
const [<resultA>, <resultB>] = await Promise.all([
  <promiseA>,
  <promiseB>,
]);
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `Promise.all([...])` | Nhận mảng các Promise, đợi **tất cả cùng xong** | Có | Mảng các lời gọi async |
| `[<resultA>, <resultB>]` | Destructuring kết quả đúng **thứ tự đầu vào** | Khuyến nghị | Biến nhận kết quả từng Promise |
| Hành vi khi 1 cái lỗi | Cả `Promise.all` lập tức `rejected` (vào `catch`) | Mặc định | Nếu muốn chịu lỗi từng phần, dùng `Promise.allSettled` |

**Đọc từ trái sang phải**

```text
const [users, todos] = await Promise.all([getUsers(), getTodos()]);
       └─────┬─────┘         └────┬────┘ └──────────┬──────────┘
   Nhận kết quả theo đúng      Đợi tất cả     Chạy 2 hàm cùng lúc
   thứ tự trong mảng đầu vào   hoàn thành     (không chờ nhau)
```

**Lớp 3. Ví dụ chạy thật**

```js
const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

const getUsers = () => wait(300, [{ id: 1, name: 'Leanne' }]);
const getTodos = () => wait(300, [{ id: 1, title: 'Practice async' }]);

async function loadDashboard() {
  // Chạy song song: chỉ mất ~300ms thay vì ~600ms
  const [users, todos] = await Promise.all([getUsers(), getTodos()]);
  console.log(`Users: ${users.length}, Todos: ${todos.length}`);
}

loadDashboard();
```

> **Mẹo chọn đúng công cụ:** Nếu 1 yêu cầu thất bại mà các yêu cầu còn lại vẫn phải hiển thị bình thường (ví dụ dashboard 3 widget độc lập), hãy dùng **`Promise.allSettled()`** thay cho `Promise.all()`.

## 4. Lỗi thường gặp

### Lỗi 1: Quên từ khoá `await` trước hàm `async`

**Sai:**

```js
async function getUserName() {
  return 'Leanne';
}
const name = getUserName(); // Promise { 'Leanne' } — không phải chuỗi!
console.log(name.toUpperCase()); // TypeError: name.toUpperCase is not a function
```

**Đúng:**

```js
async function printName() {
  const name = await getUserName();
  console.log(name.toUpperCase()); // "LEANNE"
}
printName();
```

**Vì sao sai:** Hàm `async` luôn bọc giá trị trả về trong một `Promise`. Phải dùng `await` để mở lấy giá trị `'Leanne'` bên trong.

### Lỗi 2: Dùng `await` tuần tự cho các tác vụ không phụ thuộc nhau

**Sai:**

```js
// Tốn tổng cộng 2 giây + 2 giây = 4 giây không cần thiết
const users = await fetchUsers();
const posts = await fetchPosts();
```

**Đúng:**

```js
// Chạy đồng thời: chỉ tốn ~2 giây
const [users, posts] = await Promise.all([fetchUsers(), fetchPosts()]);
```

**Vì sao sai:** Hai `await` nối tiếp nhau bắt trình duyệt chờ `fetchUsers()` xong hẳn mới gửi yêu cầu `fetchPosts()`, làm chậm gấp đôi khi hai API hoàn toàn độc lập.

### Lỗi 3: Quên `try/catch` khiến lỗi biến thành *Unhandled Promise Rejection*

**Sai:**

```js
async function load() {
  const data = await Promise.reject(new Error('Network down'));
  console.log(data);
}
load(); // UnhandledPromiseRejection!
```

**Đúng:**

```js
async function load() {
  try {
    const data = await Promise.reject(new Error('Network down'));
    console.log(data);
  } catch (err) {
    console.error('Đã xử lý lỗi:', err.message);
  }
}
load();
```

**Vì sao sai:** Khi `await` gặp một Promise bị `rejected`, JavaScript ném lỗi ra ngay tại dòng đó. Không có `try/catch`, lỗi lọt ra ngoài và có thể làm sập ứng dụng Node.js.

### Lỗi 4: Dùng `await` bên trong `array.forEach(async ...)`

**Sai:**

```js
const ids = [1, 2, 3];
ids.forEach(async (id) => {
  await delay(100);
  console.log('Xong', id);
});
console.log('Tất cả đã xong!'); // In ra TRƯỚC cả 1, 2, 3!
```

**Đúng:**

```js
async function processAll(ids) {
  for (const id of ids) {
    await delay(100);
    console.log('Xong', id);
  }
  console.log('Tất cả đã xong!');
}
processAll([1, 2, 3]);
```

**Vì sao sai:** `forEach` không chờ callback `async`. Khi cần chờ tuần tự từng phần tử, hãy dùng `for...of`; khi cần chạy song song tất cả, hãy dùng `Promise.all(ids.map(...))`.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- **`Promise`** đại diện cho kết quả sẽ có trong tương lai với 3 trạng thái: **`pending`**, **`fulfilled`**, **`rejected`**.
- Hàm **`async`** luôn trả về một `Promise`; luôn dùng **`await`** khi muốn lấy giá trị bên trong.
- Bọc các lời gọi `await` bằng **`try / catch / finally`** để xử lý lỗi an toàn và dọn dẹp trạng thái loading.
- Dùng **`Promise.all([...])`** cho các tác vụ độc lập chạy song song để tiết kiệm thời gian chờ.
- Không dùng `async` bên trong `forEach` — chọn **`for...of`** (tuần tự) hoặc **`Promise.all(arr.map(...))`** (song song).

## 7. Đối chiếu tài liệu chính chủ

- [MDN: Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Giải thích chính thức về vòng đời Promise, chaining `.then/.catch/.finally` và `Promise.all`.
- [MDN: async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) — Cú pháp, giá trị trả về và quy tắc xử lý lỗi của `async`/`await`.
