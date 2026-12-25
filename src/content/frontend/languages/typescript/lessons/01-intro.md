---
title: "TypeScript là gì? Vì sao dùng TypeScript? Cài đặt và biên dịch đầu tiên"
navTitle: "Introduction"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 1
goals:
  - "Hiểu TypeScript là gì, khác gì JavaScript và vì sao dự án web thực tế ưu tiên dùng nó."
  - "Phân biệt được suy luận kiểu (type inference) và khai báo kiểu tường minh (type annotation)."
  - "Biết cài đặt TypeScript và dùng lệnh tsc để kiểm tra lỗi kiểu, biên dịch file .ts sang .js."
docs:
  - label: "TypeScript for JavaScript Programmers"
    url: "https://www.typescriptlang.org/docs/handbook/typescript-for-javascript-programmers.html"
  - label: "TypeScript Handbook: The Basics"
    url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
  - label: "TypeScript Tooling in 5 minutes"
    url: "https://www.typescriptlang.org/docs/handbook/typescript-tooling-in-5-minutes.html"
quiz:
  - question: "TypeScript phát hiện lỗi sai kiểu dữ liệu (như truyền string vào nơi cần number) vào thời điểm nào?"
    options: ["Chỉ khi người dùng mở trang web và chạy tới dòng code đó", "Ngay lúc viết code trong editor và khi chạy trình biên dịch tsc", "Sau khi đẩy code lên server production", "Khi gọi API lấy dữ liệu từ database"]
    answer: 1
    explanation: "TypeScript thực hiện kiểm tra kiểu tĩnh (static type-checking) trước khi chương trình chạy, giúp bạn bắt lỗi sớm ngay trong editor hoặc bước build."
  - question: "Khi tsc biên dịch file .ts thành .js, các khai báo kiểu như : string hay interface User sẽ đi đâu?"
    options: ["Được giữ nguyên trong file .js để trình duyệt kiểm tra tiếp", "Biến thành câu lệnh if/throw để kiểm tra lúc chạy", "Bị xoá sạch hoàn toàn (erased types) để tạo thành JavaScript thuần", "Được nén lại thành file JSON đi kèm"]
    answer: 2
    explanation: "Trình duyệt và Node.js không hiểu cú pháp kiểu của TypeScript. Khi biên dịch, tsc xoá sạch chú thích kiểu nên TypeScript không làm chậm lúc chạy."
  - question: "Vì sao câu lệnh const userName = 'An' vẫn có kiểu string dù không viết : string?"
    options: ["Vì mọi biến const đều tự biến thành string", "Vì TypeScript tự suy luận kiểu (type inference) từ giá trị gán ban đầu", "Vì JavaScript bắt buộc biến phải giữ cố định kiểu", "Vì trình duyệt tự gắn kiểu khi tải file"]
    answer: 1
    explanation: "TypeScript tự động suy luận kiểu dựa trên giá trị khởi tạo. Bạn chỉ cần ghi : Type khi muốn chỉ định rõ hơn hoặc khi biến/tham số chưa có giá trị."
---

## 1. Mục tiêu bài học

- **Hiểu** TypeScript là gì, cơ chế kiểm tra kiểu tĩnh và vì sao nên dùng thay vì viết JavaScript thuần ở dự án lớn.
- **Phân biệt** được khi nào nên để TypeScript tự suy luận kiểu và khi nào cần viết chú thích kiểu tường minh.
- **Biết** cài đặt công cụ `tsc`, kiểm tra lỗi kiểu và biên dịch file `.ts` sang `.js`.

## 2. Giải thích

### TypeScript là gì?

**TypeScript** (viết tắt là TS) là ngôn ngữ xây dựng trên nền JavaScript, bổ sung thêm **hệ thống kiểu tĩnh** (*static type system*). Mọi đoạn code JavaScript hợp lệ đều là điểm khởi đầu hợp lệ trong TypeScript, vì TypeScript kế thừa toàn bộ cú pháp của JavaScript và chỉ thêm phần mô tả "dữ liệu này có hình dạng ra sao".

Hãy tưởng tượng việc đóng gói hành lý đi xa. Viết **JavaScript thuần** giống như cứ xếp đồ vào vali rồi ra sân bay mới mở ra kiểm tra: nếu quên hộ chiếu hay mang nhầm sạc, tới lúc đó bạn mới phát hiện. **TypeScript** giống như bảng danh sách kiểm tra ngay tại nhà trước khi khoá vali: thiếu món nào hoặc nhét nhầm món nào, hệ thống báo đỏ ngay lập tức để bạn sửa trước khi lên đường.

Một nguyên tắc cốt lõi của TypeScript là **kiểm tra theo cấu trúc** (*structural typing*): hai dữ liệu được coi là khớp kiểu nếu chúng có đủ các thuộc tính và kiểu giống nhau, chứ không cần phải khai báo trùng tên lớp từ trước.

### Vì sao không dùng thẳng JavaScript?

JavaScript rất linh hoạt vì không ép kiểu dữ liệu cố định. Tuy nhiên, sự linh hoạt đó trở thành nguồn gây lỗi âm thầm khi dự án phình to lên hàng chục file và nhiều người cùng sửa.

Trong JavaScript, các lỗi như gõ nhầm tên thuộc tính (`user.nmae` thay vì `user.name`), gọi nhầm hàm như `user.toUpperCase()` khi `user` là một object, hoặc cộng nhầm `'10' + 5` thành `'105'` không hề báo đỏ lúc bạn gõ code. Trình duyệt chỉ dừng lại và báo lỗi khi người dùng bấm đúng vào nút chạy tới dòng code đó.

TypeScript giải quyết vấn đề bằng **kiểm tra kiểu tĩnh** (*static type-checking*): nó phân tích toàn bộ mã nguồn **trước khi chạy** để bắt lỗi sai kiểu, lỗi có thể nhận `undefined`, và đồng thời giúp editor (như VS Code) gợi ý chính xác tên hàm, tên thuộc tính khi bạn gõ dấu chấm `.`.

### So sánh nhanh JavaScript và TypeScript

| Tiêu chí | JavaScript | TypeScript |
| --- | --- | --- |
| Thời điểm phát hiện lỗi kiểu | Khi code đang chạy (runtime) | Trước khi chạy, ngay trong editor / lúc build |
| Gợi ý thuộc tính trong editor | Đoán tương đối | Chính xác theo cấu trúc dữ liệu đã khai báo |
| Chạy trực tiếp trên trình duyệt | Có, chạy thẳng | Không, cần biên dịch (compile) ra `.js` |
| Chi phí hiệu năng lúc chạy | Gốc | Bằng 0 (kiểu bị xoá sạch sau khi biên dịch) |
| Đổi tên hàm/thuộc tính toàn dự án | Dễ sót chỗ | Editor tìm và kiểm tra an toàn cả dự án |

Lưu ý: với những script nhỏ vài chục dòng hoặc bài thử nhanh, JavaScript thuần vẫn rất gọn vì không cần bước cấu hình. TypeScript phát huy sức mạnh rõ rệt nhất từ các ứng dụng vừa và lớn, hoặc khi làm việc nhóm.

### Cài đặt và công cụ `tsc`

Để dùng TypeScript trong một dự án Node/Vite mới, bạn cài gói `typescript` như một công cụ phát triển (`-D`):

```bash
npm install -D typescript
```

Công cụ dòng lệnh đi kèm tên là **`tsc`** (*TypeScript Compiler*). Nó đảm nhiệm hai việc chính: đọc file `.ts` để báo lỗi kiểu, và dịch (emit) thành file `.js` sạch sẽ để trình duyệt hoặc Node.js thực thi.

Bạn có thể tạo file cấu hình mặc định và kiểm tra phiên bản bằng:

```bash
npx tsc --version
npx tsc --init
```

## 3. Cú pháp

### 3.1. Chú thích kiểu tường minh và suy luận kiểu

TypeScript có hai cách biết kiểu của một biến hoặc tham số: bạn tự ghi rõ (chú thích kiểu — *type annotation*), hoặc để nó tự đoán từ giá trị gán ban đầu (suy luận kiểu — *type inference*).

**Lớp 1. Cú pháp tổng quát**

```ts
const <variableName>: <TypeName> = <initialValue>
```

> **Ký hiệu lạ lần đầu gặp:** dấu hai chấm `:` đứng ngay sau tên biến (hoặc tên tham số hàm) là **chú thích kiểu** (*type annotation*), nghĩa là "hãy kiểm tra để giá trị ở đây luôn đúng kiểu `<TypeName>`". Nó không phải cú pháp gán giá trị của object.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `const` / `let` | Từ khoá khai báo biến quen thuộc của JS | Có | từ khoá |
| `<variableName>` | Tên biến bạn đặt theo chuẩn camelCase | Có | tên biến |
| `: <TypeName>` | Khai báo kiểu tường minh cho biến | Không (nếu TS tự suy luận được) | chú thích kiểu |
| `= <initialValue>` | Giá trị khởi tạo ban đầu | Có với `const` | biểu thức JS/TS |

**Đọc từ trái sang phải**

```
const userName: string = 'An Nguyen'
│     │         │        └─ giá trị khởi tạo thuộc kiểu string
│     │         └─ chú thích kiểu: biến này chỉ nhận chuỗi
│     └─ tên biến
└─ khai báo hằng số
```

**Lớp 3a. Ví dụ tối thiểu** (so sánh tự suy luận và ghi tường minh)

```ts
// TypeScript tự suy luận: city là string, year là number
const city = 'Hanoi'
const year = 2026

// Ghi tường minh khi biến chưa có giá trị ban đầu
let currentRole: string
currentRole = 'admin'
// currentRole = 123 -> Báo lỗi ngay: Type 'number' is not assignable to type 'string'
```

**Lớp 3b. Ví dụ thực tế** (mô tả dữ liệu `User` và hàm chào người dùng)

```ts
// Định nghĩa hình dạng của một User
interface User {
  id: number
  name: string
  isActive: boolean
}

function buildWelcomeText(user: User): string {
  const statusLabel = user.isActive ? 'Online' : 'Offline'
  return `Xin chào ${user.name} (${statusLabel})`
}

const sampleUser: User = { id: 1, name: 'Minh Tran', isActive: true }
console.log(buildWelcomeText(sampleUser))
```

### 3.2. Biên dịch file `.ts` sang `.js` bằng `tsc`

Vì trình duyệt chỉ hiểu JavaScript, bạn dùng `tsc` để kiểm tra kiểu và xuất ra file `.js`. Quá trình này sẽ **xoá sạch** phần kiểu của TypeScript (*erased types*).

**Lớp 1. Cú pháp tổng quát**

```bash
npx tsc <filePath.ts> --<compilerFlag>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `npx tsc` | Gọi trình biên dịch TypeScript đã cài trong dự án | Có | lệnh CLI |
| `<filePath.ts>` | Đường dẫn tới file `.ts` cần kiểm tra và dịch | Không (nếu đã có `tsconfig.json`) | đường dẫn file |
| `--<compilerFlag>` | Cờ tuỳ chọn hành vi cho trình biên dịch | Không | cờ CLI |

**Đọc từ trái sang phải**

```
npx tsc src/greet.ts --noEmitOnError
│   │   │            └─ không tạo file .js nếu còn lỗi kiểu
│   │   └─ file nguồn TypeScript cần biên dịch
│   └─ chạy TypeScript Compiler
└─ chạy công cụ cài cục bộ trong node_modules
```

> **Mẹo dùng hằng ngày:** khi dùng Vite hoặc các framework hiện đại (như Vue trong dự án này), công cụ build chỉ gỡ kiểu để chạy cho nhanh, còn việc kiểm tra lỗi kiểu thường chạy riêng bằng `tsc --noEmit` (kiểm tra sạch lỗi mà không sinh file rác).

**Lớp 3a. Ví dụ tối thiểu** (file trước và sau khi `tsc` xoá kiểu)

```ts
// File gốc: src/greet.ts
function greetUser(name: string, visits: number): string {
  return `Chào ${name}, đây là lần ghé thăm thứ ${visits}`
}
console.log(greetUser('Linh', 3))
```

Sau khi chạy `npx tsc src/greet.ts`, file JavaScript được sinh ra sẽ mất toàn bộ `: string`, `: number`:

```js
// File sinh ra: src/greet.js (kiểu đã bị xoá sạch)
function greetUser(name, visits) {
  return "Ch\u00E0o ".concat(name, ", \u0111\u00E2y l\u00E0 l\u1EA7n gh\u00E9 th\u0103m th\u1EE9 ").concat(visits);
}
console.log(greetUser('Linh', 3));
```

**Lớp 3b. Ví dụ thực tế** (dùng cờ phổ biến khi làm việc)

```bash
# 1. Chỉ kiểm tra lỗi kiểu toàn dự án theo tsconfig.json, không xuất file .js
npx tsc --noEmit

# 2. Chỉ xuất file .js khi không có lỗi kiểu nào
npx tsc src/greet.ts --noEmitOnError
```

## 4. Lỗi thường gặp

### Lỗi 1. Nghĩ trình duyệt chạy trực tiếp được file `.ts`

```html
<!-- ❌ Sai: trình duyệt báo lỗi cú pháp khi gặp : string hay interface -->
<script type="module" src="/src/app.ts"></script>

<!-- ✅ Đúng: trỏ tới file .js sau khi tsc/Vite biên dịch (hoặc để dev server của Vite tự xử lý) -->
<script type="module" src="/dist/app.js"></script>
```

**Vì sao:** Trình duyệt web chỉ tích hợp bộ máy chạy JavaScript, không hiểu cú pháp kiểu của TypeScript. Khi dùng Vite ở chế độ dev, Vite tự động biến đổi `.ts` thành `.js` ngầm trước khi gửi cho trình duyệt.

### Lỗi 2. Viết chú thích kiểu thừa cho mọi biến đơn giản

```ts
// ❌ Rườm rà không cần thiết: giá trị đã nói rõ kiểu
const totalPrice: number = 150000
const isPublished: boolean = false

// ✅ Đúng: để TypeScript tự suy luận cho biến khởi tạo trực tiếp
const totalPrice = 150000
const isPublished = false
```

**Vì sao:** TypeScript đủ thông minh để suy luận `number` và `boolean` từ giá trị bên phải dấu `=`. Viết kiểu lặp lại khắp nơi làm code rối mắt mà không tăng thêm độ an toàn. Hãy dành `: Type` cho tham số hàm, giá trị trả về (khi cần rõ ràng) và biến chưa gán giá trị ngay.

### Lỗi 3. Tưởng có lỗi kiểu là `tsc` tự động dừng không tạo file `.js`

```bash
# ❌ Hiểu nhầm: chạy lệnh dưới đây dù file có lỗi kiểu, file .js VẪN được sinh ra
npx tsc src/broken.ts

# ✅ Đúng: thêm --noEmitOnError (hoặc bật trong tsconfig.json) để chặn xuất file lỗi
npx tsc src/broken.ts --noEmitOnError
```

**Vì sao:** Theo thiết kế mặc định của TypeScript, trình biên dịch ưu tiên cho phép dự án JavaScript cũ chuyển dần sang TypeScript vẫn chạy được, nên nó báo lỗi ra màn hình nhưng **vẫn xuất file `.js`**. Muốn chặn hẳn file lỗi, bạn cần bật cờ `--noEmitOnError`.

### Lỗi 4. Tưởng khai báo kiểu TS đã bảo vệ được dữ liệu từ API lúc chạy

```ts
interface Todo {
  id: number
  title: string
}

// ❌ Hiểu nhầm: ép kiểu/ghi kiểu khiến dữ liệu thật từ mạng chắc chắn đúng
async function loadTodo(): Promise<Todo> {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  return res.json()
}

// ✅ Thực tế: kiểu Todo biến mất sau khi biên dịch; nếu server trả sai trường, TS không chặn được lúc chạy.
// Cần kiểm tra dữ liệu thật bằng thư viện runtime như Zod (học ở course Axios + Zod).
```

**Vì sao:** Mọi kiểu của TypeScript đều bị xoá hoàn toàn khi chuyển sang JavaScript. TypeScript chỉ bảo vệ bạn ở bước viết code và biên dịch, không tự động kiểm tra JSON gửi về từ server lúc người dùng bấm trang.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- **TypeScript** bổ sung kiểm tra kiểu tĩnh lên trên JavaScript, giúp phát hiện lỗi sai kiểu và lỗi gõ nhầm thuộc tính trước khi chạy code.
- Hệ thống kiểu của TS là **structural typing** (so khớp theo hình dạng dữ liệu) và hỗ trợ **type inference** (tự suy luận kiểu từ giá trị ban đầu).
- Dùng `:` sau tên biến hoặc tham số hàm khi cần ghi chú thích kiểu tường minh.
- Trình biên dịch `tsc` kiểm tra lỗi và **xoá sạch toàn bộ kiểu** (*erased types*) để xuất ra `.js` thuần, không làm chậm lúc chạy.
- Mặc định `tsc` vẫn xuất file `.js` kể cả khi có lỗi kiểu; dùng `--noEmit` để chỉ kiểm tra hoặc `--noEmitOnError` để chặn xuất file lỗi.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript for JavaScript Programmers](https://www.typescriptlang.org/docs/handbook/typescript-for-javascript-programmers.html): đối chiếu định nghĩa TS, suy luận kiểu (Types by Inference) và kiểm tra theo cấu trúc (Structural Type System).
- [TypeScript Handbook: The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html): đối chiếu kiểm tra kiểu tĩnh, công cụ `tsc`, hành vi vẫn xuất file khi có lỗi (Emitting with Errors) và cơ chế xoá kiểu (Erased Types).
- [TypeScript Tooling in 5 minutes](https://www.typescriptlang.org/docs/handbook/typescript-tooling-in-5-minutes.html): đối chiếu cài đặt `typescript` và chạy `tsc` biên dịch file `.ts` đầu tiên.

Bài tiếp theo: **02. Các kiểu dữ liệu cơ bản (string, number, boolean, unknown, never)**. Nâng cao (tuỳ chọn): file khai báo kiểu `.d.ts` và cấu hình sâu, xem Part B.
