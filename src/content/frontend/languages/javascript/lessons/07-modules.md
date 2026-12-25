---
title: "ES Modules (import, export, default export và đổi tên với as)"
navTitle: "ES modules"
level: core
course: javascript
part: "Part A: Cơ bản"
order: 7
goals:
  - "Tách code thành nhiều file gọn gàng và kết nối chúng bằng named export/import và export default."
  - "Phân biệt rõ quy tắc dùng dấu ngoặc nhọn {} khi import và biết đổi tên bằng từ khoá as để tránh trùng."
  - "Biết bật ES Modules trên trình duyệt (type='module') và Node.js (.mjs hoặc 'type': 'module')."
docs:
  - label: "MDN: JavaScript modules"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules"
quiz:
  - question: "Một file JavaScript có thể có tối đa bao nhiêu câu lệnh export default?"
    options: ["Không giới hạn", "Tối đa 2", "Đúng 1", "0 (chỉ hỗ trợ named export)"]
    answer: 2
    explanation: "Mỗi file module chỉ có duy nhất 1 export default (đại diện cho phần xuất chính của file). Ngược lại, bạn có thể có bao nhiêu named export tuỳ thích."
  - question: "Với file utils.js viết export function formatDate() {}, cách import nào đúng?"
    options: ["import formatDate from './utils.js'", "import { formatDate } from './utils.js'", "import formatDate from 'utils'", "import [formatDate] from './utils.js'"]
    answer: 1
    explanation: "Named export bắt buộc import bằng đúng tên đặt trong dấu ngoặc nhọn {}. Với file nội bộ trên trình duyệt/Node ESM, đường dẫn tương đối bắt đầu bằng ./ hoặc ../ và nên ghi rõ đuôi .js."
  - question: "Khi import hai hàm trùng tên format từ hai file khác nhau, bạn giải quyết thế nào?"
    options: ["Không thể import cả hai trong cùng một file", "Dùng từ khoá as để đổi tên ít nhất một hàm, ví dụ import { format as formatDate } from './date.js'", "Bọc trong mảng import [format1, format2]", "Dùng var thay vì import"]
    answer: 1
    explanation: "Từ khoá as cho phép đặt bí danh cục bộ khi import (hoặc export) để tránh xung đột tên biến trong cùng file."
---

## 1. Mục tiêu bài học

- **Tách** chương trình thành nhiều file nhỏ rõ vai trò bằng **named `export`/`import`** và **`export default`**.
- **Nắm vững** quy tắc dấu ngoặc nhọn `{}` khi import, cách **đổi tên bằng `as`** và quy ước đường dẫn tương đối (`./`, `../`, `.js`).
- **Biết bật** chế độ ES Modules trên **trình duyệt** (`type="module"`) và **Node.js** (`"type": "module"`).

## 2. Giải thích

### Vì sao cần tách code thành module?

Khi mới học, bạn có thể viết toàn bộ 50 dòng code trong một file `app.js`. Nhưng trong dự án thực tế có hàng nghìn dòng (gọi API, định dạng ngày tháng, xử lý `User`, quản lý `Todo`), nhét tất cả vào 1 file sẽ khiến bạn **rất khó tìm lỗi**, dễ **trùng tên biến** và không thể tái sử dụng hàm ở trang khác. **ES Modules** (chuẩn module chính thức của JavaScript) cho phép bạn chia mỗi nhóm chức năng vào một file riêng và chỉ **chia sẻ ra ngoài (`export`)** những gì file khác cần dùng (**`import`**).

Hãy tưởng tượng một **xưởng sản xuất đồ nội thất**. Thay vì một người làm hết mọi thứ trên một cái bàn duy nhất, xưởng chia thành các phòng: phòng cắt gỗ (`format.js`), phòng sơn (`theme.js`), phòng lắp ráp (`app.js`). Mỗi phòng chỉ **giao ra ngoài** thành phẩm chính thức (`export`), và phòng lắp ráp chỉ **lấy đúng linh kiện cần dùng** (`import`) — các dụng cụ nội bộ trong từng phòng không bị xáo trộn với nhau.

### So sánh nhanh: Named export và Default export

| Tiêu chí | Named export (`export const ...`) | Default export (`export default ...`) |
| --- | --- | --- |
| Số lượng mỗi file | **Nhiều** (không giới hạn) | **Duy nhất 1** |
| Dấu `{}` khi `import` | **Bắt buộc**: `import { a, b } from ...` | **Không dùng**: `import x from ...` |
| Tên khi `import` | Phải khớp (hoặc đổi bằng `as`) | Tự đặt tên tuỳ ý |
| Khi nào nên dùng | File tiện ích nhiều hàm (`utils.js`) | File có 1 đối tượng/hàm chính (`UserCard.js`) |

### Quy tắc đường dẫn khi `import`

Khi chạy JavaScript thuần (không có bundler hỗ trợ sẵn), đường dẫn tới file nội bộ luôn phải **bắt đầu bằng `./` hoặc `../`** và **ghi đầy đủ đuôi `.js`** (ví dụ `'./utils.js'`). Nếu bạn bỏ `./` và viết `'utils.js'`, trình duyệt hoặc Node.js sẽ hiểu nhầm đây là một **gói thư viện cài từ npm** (như `'axios'` hay `'zod'`) và báo lỗi không tìm thấy.

### Bật ES Modules trên trình duyệt và Node.js

- **Trên trình duyệt (HTML):** thêm thuộc tính `type="module"` vào thẻ script: `<script type="module" src="./main.js"></script>`.
- **Trên Node.js:** đặt `"type": "module"` trong file `package.json`, hoặc đặt đuôi file là `.mjs`.
- **Điểm cộng tự động:** file module luôn chạy ở chế độ chặt (*strict mode*), biến khai báo ở cấp file **không lọt ra biến toàn cục (`window`)** và trình duyệt tự hoãn chạy tới khi HTML sẵn sàng.

### Cách tổ chức file thực tế cho người mới

Khi dự án bắt đầu lớn hơn một file, bạn có thể tách gọn theo vai trò:

- `main.js` — điểm khởi chạy, gọi các module khác.
- `todoUtils.js` — hàm thuần xử lý dữ liệu (`countCompleted`, `formatTitle`).
- `user.js` — tạo và định dạng đối tượng `User`.

## 3. Cú pháp (theo 3 lớp)

### 3.1. Named `export` và `import` (kèm đổi tên `as`)

**Lớp 1. Cú pháp tổng quát**

```js
// File nguồn (./<moduleFile>.js)
export const <exportedValue> = <value>;
export function <exportedFn>(<params>) {
  return <result>;
}

// File sử dụng
import { <exportedValue>, <exportedFn> as <localAlias> } from './<moduleFile>.js';
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `export` | Công khai biến/hàm ra bên ngoài file hiện tại | Có | Đặt trước `const`, `let`, `function`, `class` |
| `import { ... }` | Nhập đúng các named export cần dùng | Có | Danh sách tên cách nhau bởi dấu phẩy |
| `as <localAlias>` | Đổi tên cục bộ trong file đang import để tránh trùng | Không | Tên biến `camelCase` |
| `from './<moduleFile>.js'` | Đường dẫn tương đối tới file nguồn | Có | Chuỗi bắt đầu bằng `./` hoặc `../`, kèm `.js` |

**Đọc từ trái sang phải**

```text
import { formatDate as formatTodoDate } from './date.js';
│        └────┬───┘ │  └──────┬──────┘  │    └────┬────┘
│       Tên gốc     │    Tên dùng ở     │   Đường dẫn file
│     trong date.js │    file này       │   (có ./ và .js)
Từ khoá nhập      Đổi tên             Từ đâu
```

**Lớp 3. Ví dụ chạy thật (`User` & `Todo`)**

```js
// File: ./todoUtils.js
export const DEFAULT_STATUS = 'pending';

export function countCompleted(todos) {
  return todos.filter((todo) => todo.completed).length;
}

export function formatTitle(todo) {
  return `[${todo.completed ? 'x' : ' '}] ${todo.title}`;
}

// File: ./app.js
import { DEFAULT_STATUS, countCompleted, formatTitle as formatTodoLine } from './todoUtils.js';

const todos = [
  { id: 1, title: 'Learn ES Modules', completed: true },
  { id: 2, title: 'Split utils file', completed: false },
];

console.log(DEFAULT_STATUS, countCompleted(todos), formatTodoLine(todos[0]));
```

### 3.2. `export default` và kết hợp với named export

**Lớp 1. Cú pháp tổng quát**

```js
// File nguồn (./<moduleFile>.js)
export const <namedHelper> = <helperValue>;
export default function <mainFunction>(<params>) {
  return <result>;
}

// File sử dụng
import <customDefaultName>, { <namedHelper> } from './<moduleFile>.js';
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `export default` | Xuất **1 giá trị chính duy nhất** của cả file | Có (1 lần/file) | `function`, `class`, biến hoặc biểu thức |
| `<customDefaultName>` | Tên tuỳ chọn bạn đặt cho default export khi import | Có | Không bọc trong `{}` |
| `, { <namedHelper> }` | Nhập thêm named export từ cùng 1 file (nếu có) | Không | Đặt **sau** default import |

**Đọc từ trái sang phải**

```text
import createUser, { DEFAULT_ROLE } from './user.js';
       └────┬───┘    └─────┬─────┘       └────┬────┘
     Default export   Named export      Cùng 1 file nguồn
     (tự đặt tên)     (bắt buộc {})     (ghi rõ đuôi .js)
```

**Lớp 3. Ví dụ chạy thật**

```js
// File: ./user.js
export const DEFAULT_ROLE = 'viewer';

export default function createUser(name, role = DEFAULT_ROLE) {
  return { name, role };
}

// File: ./main.js
import makeUser, { DEFAULT_ROLE } from './user.js';

const guest = makeUser('Leanne');
const admin = makeUser('Ervin', 'admin');
console.log(DEFAULT_ROLE, guest, admin);
// "viewer" { name: 'Leanne', role: 'viewer' } { name: 'Ervin', role: 'admin' }
```

> **Mẹo thực tế của nhóm frontend:** Nhiều dự án ưu tiên **named export** làm mặc định vì IDE tự động gợi ý tên khi gõ `import { ... }` và đồng đội luôn dùng thống nhất một tên hàm xuyên suốt codebase.

## 4. Lỗi thường gặp

### Lỗi 1: Bọc `{}` cho `export default` (hoặc quên `{}` cho named export)

**Sai:**

```js
// Giả sử user.js dùng: export default function createUser() {}
import { createUser } from './user.js'; // SyntaxError: does not provide an export named 'createUser'
```

**Đúng:**

```js
import createUser from './user.js';
```

**Vì sao sai:** `export default` **không** được bọc dấu `{}` khi import. Ngược lại, named export (`export const ...`) mới **bắt buộc** dùng `{}`.

### Lỗi 2: Quên `./` hoặc đuôi `.js` trong đường dẫn module thuần

**Sai:**

```js
import { countCompleted } from 'todoUtils'; // Lỗi: trình duyệt tưởng là gói npm!
import { formatTitle } from './todoUtils';  // Lỗi 404 trên trình duyệt / ERR_MODULE_NOT_FOUND ở Node!
```

**Đúng:**

```js
import { countCompleted, formatTitle } from './todoUtils.js';
```

**Vì sao sai:** ES Modules gốc của trình duyệt và Node.js yêu cầu đường dẫn tương đối (`./` hoặc `../`) và phần mở rộng file rõ ràng (`.js`). Chỉ công cụ bundler (như Vite) mới tự suy đoán đuôi file.

### Lỗi 3: Quên `type="module"` trong thẻ `<script>` HTML

**Sai:**

```html
<script src="./main.js"></script>
<!-- SyntaxError: Cannot use import statement outside a module -->
```

**Đúng:**

```html
<script type="module" src="./main.js"></script>
```

**Vì sao sai:** Theo mặc định lịch sử, trình duyệt coi file `.js` là script cổ điển không hỗ trợ `import`/`export`. Thêm `type="module"` mới kích hoạt chuẩn ES Modules.

### Lỗi 4: Khai báo 2 lần `export default` trong cùng một file

**Sai:**

```js
export default function formatUser(user) { return user.name; }
export default function formatTodo(todo) { return todo.title; } // SyntaxError!
```

**Đúng:**

```js
export function formatUser(user) { return user.name; }
export function formatTodo(todo) { return todo.title; }
```

**Vì sao sai:** Một module chỉ được có tối đa **1** `export default`. Khi file xuất nhiều hàm ngang vai trò nhau, hãy dùng named export cho tất cả.

## 5. Kiểm tra nhanh (Quiz)

*(Phần câu hỏi tương tác nằm ở dữ liệu bài học — chọn đáp án và bấm **Kiểm tra** để xem giải thích ngay tại chỗ.)*

## 6. Tóm tắt

- Dùng **ES Modules** để tách code theo từng nhiệm vụ (mỗi file nhỏ gọn, biến nội bộ không tràn ra global).
- **Named export**: xuất được nhiều thứ trong 1 file, khi import bắt buộc dùng **`{}`** (đổi tên bằng **`as`** nếu trùng).
- **Default export**: chỉ **1 cái duy nhất** mỗi file, khi import không dùng `{}` và được tự đặt tên.
- Với JS thuần trên trình duyệt/Node ESM, luôn viết đường dẫn tương đối có **`./` hoặc `../`** và **đuôi `.js`**.
- Nhớ thêm **`type="module"`** trên thẻ `<script>` trong HTML (hoặc `"type": "module"` trong `package.json`).

## 7. Đối chiếu tài liệu chính chủ

- [MDN: JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) — Hướng dẫn chính thức về cú pháp `export`, `import`, default/named export, đổi tên với `as`, `type="module"` và đường dẫn module.
