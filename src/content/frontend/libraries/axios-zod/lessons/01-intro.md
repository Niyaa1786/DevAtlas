---
title: "Axios là gì? Khác gì fetch? Cài đặt và request đầu tiên"
navTitle: "Introduction"
level: core
course: axios-zod
part: "Part A: Axios"
order: 1
goals:
  - "Hiểu Axios là gì và vì sao dự án thật hay dùng nó thay vì gọi fetch trực tiếp."
  - "Biết cài Axios và gửi được request GET đầu tiên, đọc đúng dữ liệu trả về."
  - "Phân biệt được cách xử lý lỗi của Axios và fetch."
docs:
  - label: "Axios: Getting Started"
    url: "https://axios-http.com/docs/intro"
  - label: "Axios: Response Schema"
    url: "https://axios-http.com/docs/res_schema"
  - label: "Axios: Handling Errors"
    url: "https://axios-http.com/docs/handling_errors"
quiz:
  - question: "Dữ liệu JSON mà server trả về nằm ở thuộc tính nào của response Axios?"
    options: ["response.body", "response.data", "response.json()", "response.result"]
    answer: 1
    explanation: "Axios tự parse JSON và đặt vào response.data. Bạn không cần gọi .json() như fetch."
  - question: "Server trả về mã 404. Điều gì xảy ra với axios.get()?"
    options: ["Trả về response bình thường, phải tự kiểm tra status", "Promise bị reject và nhảy vào catch", "Trả về undefined", "Chương trình dừng hẳn"]
    answer: 1
    explanation: "Mặc định Axios coi mã ngoài 2xx là lỗi và reject Promise. fetch thì KHÔNG, nó chỉ reject khi lỗi mạng."
  - question: "Trong axios.get<User[]>('/users'), phần <User[]> dùng để làm gì?"
    options: ["Gửi kèm dữ liệu User lên server", "Báo cho TypeScript biết response.data có kiểu User[]", "Kiểm tra dữ liệu server trả về có đúng kiểu không lúc chạy", "Đặt tên cho request"]
    answer: 1
    explanation: "Generic chỉ giúp TypeScript gợi ý và kiểm tra lúc viết code. Nó KHÔNG kiểm tra dữ liệu thật lúc chạy, đó là việc của Zod (học ở Part B)."
---

## 1. Mục tiêu bài học

- **Hiểu** Axios là gì và khi nào nên dùng.
- **Biết** cài Axios và gửi request GET đầu tiên, đọc đúng dữ liệu trả về.
- **Phân biệt** được cách xử lý lỗi của Axios và `fetch`.

## 2. Giải thích

### Axios là gì?

Khi web của bạn cần dữ liệu (danh sách người dùng, bài viết...), nó phải "hỏi" một server qua mạng. Việc hỏi này gọi là **gọi API**, hay **gửi HTTP request**. **Axios** là một thư viện JavaScript giúp bạn gửi request đó gọn hơn và an toàn hơn.

Hãy tưởng tượng bạn đi nhà hàng. Trình duyệt có sẵn công cụ gọi món là `fetch`, giống như bạn tự vào bếp nói với đầu bếp, tự kiểm tra món đúng chưa, tự bưng ra. Axios giống như một **người phục vụ**: bạn chỉ cần nói món, người đó lo phần còn lại, và báo ngay nếu bếp hết nguyên liệu.

### Vì sao không dùng thẳng fetch?

`fetch` đã có sẵn trong trình duyệt và vẫn dùng tốt. Nhưng với dự án thật, bạn sẽ phải tự viết lặp đi lặp lại những việc nhỏ: chuyển JSON, kiểm tra lỗi, đặt thời gian chờ, gắn token vào mọi request. Axios làm sẵn những việc này, nên code ngắn và ít sót lỗi hơn. Quan trọng nhất là Axios có **interceptor** (chặn request/response để xử lý chung), thứ bạn sẽ học ở các bài sau.

### So sánh nhanh

| Việc cần làm | fetch | Axios |
| --- | --- | --- |
| Lấy dữ liệu JSON | Gọi `await res.json()` thêm một bước | Có sẵn ở `response.data` |
| Mã lỗi 404, 500 | **Không** báo lỗi, phải tự kiểm tra `res.ok` | Tự báo lỗi, nhảy vào `catch` |
| Đặt thời gian chờ | Phải tự ghép `AbortSignal` | Chỉ cần `timeout: 10000` |
| Gửi object lên server | Tự `JSON.stringify` và tự đặt header | Truyền thẳng object |
| Gắn token cho mọi request | Tự viết hàm bọc | Dùng interceptor |

Lưu ý: `fetch` vẫn là lựa chọn hợp lý cho dự án rất nhỏ hoặc khi bạn muốn không thêm thư viện. Axios không "tốt hơn mọi mặt", nó chỉ tiện hơn khi dự án có nhiều lời gọi API.

### Cài đặt

```bash
npm install axios
```

Rồi import ở file cần dùng:

```ts
import axios from 'axios'
```

## 3. Cú pháp

### 3.1. Gửi request GET bằng `axios.get()`

**Lớp 1. Cú pháp tổng quát**

```ts
const <responseName> = await axios.get<<DataType>>('<urlOrPath>', {
  <optionName>: <optionValue>,
})
const <dataName> = <responseName>.data
```

> `<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `User[]`. Dấu `<>` ngoài cùng là cú pháp **generic** của TypeScript, còn `<DataType>` bên trong là placeholder. Khi viết thật, bạn chỉ còn `axios.get<User[]>(...)`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<responseName>` | Tên biến chứa cả gói response | Có | tên biến |
| `await` | Chờ server trả lời rồi mới chạy dòng tiếp theo | Có (hoặc dùng `.then`) | từ khoá |
| `axios.get` | Gửi request bằng phương thức GET (lấy dữ liệu) | Có | hàm |
| `<DataType>` | Báo cho TypeScript biết `data` có hình dạng gì (*generic*) | Nên có | kiểu TS |
| `'<urlOrPath>'` | Địa chỉ cần gọi | Có | `string` |
| `<optionName>: <optionValue>` | Cấu hình thêm: `params`, `headers`, `timeout`... | Không | `object` |
| `.data` | Dữ liệu JSON server trả về, đã được parse | Có (khi muốn dùng dữ liệu) | đúng kiểu đã khai báo |

> **Ký hiệu lạ lần đầu gặp:** *generic* là cách "truyền một kiểu vào hàm", giống truyền tham số nhưng dành cho kiểu dữ liệu. Chi tiết ở course TypeScript.

**Đọc từ trái sang phải**

```
const res = await axios.get<User[]>('/users', { params: { page: 1 } })
│     │     │     │     │   │       │         └─ tuỳ chọn: params, headers, timeout...
│     │     │     │     │   │       └─ đường dẫn của API
│     │     │     │     │   └─ kiểu dữ liệu TS kỳ vọng ở res.data
│     │     │     │     └─ phương thức HTTP: GET
│     │     │     └─ thư viện Axios
│     │     └─ chờ kết quả
│     └─ tên biến chứa response
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu** (ngắn nhất chạy được)

```ts
import axios from 'axios'

const res = await axios.get('https://jsonplaceholder.typicode.com/users/1')
console.log(res.data) // { id: 1, name: 'Leanne Graham', ... }
```

**Lớp 3b. Ví dụ thực tế** (có kiểu, có xử lý lỗi, đúng domain User)

```ts
import axios from 'axios'

// Hình dạng của một User mà ta kỳ vọng
interface User {
  id: number
  name: string
  email: string
}

async function fetchUsers(): Promise<User[]> {
  // <User[]> báo TypeScript: res.data là mảng User
  const res = await axios.get<User[]>(
    'https://jsonplaceholder.typicode.com/users',
    { timeout: 10000 } // quá 10 giây thì báo lỗi
  )
  return res.data
}

try {
  const users = await fetchUsers()
  console.log(`Loaded ${users.length} users`)
} catch (error) {
  console.error('Failed to load users', error)
}
```

### 3.2. Cấu trúc đối tượng response

Mỗi lần gọi thành công, Axios trả về một object `response`. Bạn chủ yếu dùng 3 thuộc tính.

**Lớp 1. Cú pháp tổng quát**

```ts
const { data, status, headers } = await axios.get<<DataType>>('<urlOrPath>')
```

**Lớp 2. Giải phẫu**

| Thuộc tính | Ý nghĩa | Dùng khi nào | Kiểu |
| --- | --- | --- | --- |
| `data` | Nội dung server trả về (đã parse JSON) | Gần như luôn luôn | theo generic |
| `status` | Mã trạng thái HTTP (200, 201, 204...) | Khi cần phân biệt kết quả | `number` |
| `headers` | Các header server trả về | Hiếm, khi cần đọc thông tin phụ | `object` |

> **Cú pháp lạ:** `const { data, status } = ...` gọi là *destructuring*: lấy riêng từng thuộc tính của object ra thành biến.

**Lớp 3. Ví dụ cụ thể**

```ts
const { data, status } = await axios.get<User>(
  'https://jsonplaceholder.typicode.com/users/1'
)
console.log(status)    // 200
console.log(data.name) // 'Leanne Graham'
```

## 4. Lỗi thường gặp

### Lỗi 1. Quên `.data`

```ts
// ❌ Sai: res là cả object response, không phải danh sách user
const res = await axios.get<User[]>('/users')
console.log(res.length) // undefined

// ✅ Đúng: dữ liệu nằm trong res.data
console.log(res.data.length)
```

**Vì sao:** Axios trả về cả "gói hàng" (data, status, headers). Món bạn cần nằm trong `data`.

### Lỗi 2. Quên `await`

```ts
// ❌ Sai: res là một Promise, chưa phải kết quả
const res = axios.get<User[]>('/users')
console.log(res.data) // undefined

// ✅ Đúng
const res = await axios.get<User[]>('/users')
console.log(res.data)
```

**Vì sao:** Gọi API mất thời gian. Không `await` thì code chạy tiếp trước khi có kết quả.

### Lỗi 3. Không bắt lỗi (`try/catch`)

```ts
// ❌ Sai: server lỗi 500 hoặc mất mạng sẽ làm chương trình văng lỗi chưa xử lý
const res = await axios.get<User[]>('/users')

// ✅ Đúng
try {
  const res = await axios.get<User[]>('/users')
  console.log(res.data)
} catch (error) {
  console.error('Request failed', error)
}
```

**Vì sao:** Axios báo lỗi cho mọi mã ngoài 2xx và cả lỗi mạng. Nếu không bắt, người dùng chỉ thấy màn hình trắng.

### Lỗi 4. Tưởng `<User[]>` đã kiểm tra dữ liệu thật

```ts
// ❌ Hiểu nhầm: "Có <User[]> rồi nên dữ liệu chắc chắn đúng kiểu"
const res = await axios.get<User[]>('/users')

// ✅ Thực tế: server có thể trả sai format, TypeScript không biết.
// Muốn chắc chắn thì validate bằng Zod (Part B và C).
```

**Vì sao:** Kiểu TypeScript biến mất khi chạy chương trình. Nó chỉ giúp lúc viết code.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Axios là thư viện gọi API, tiện hơn `fetch` ở: tự parse JSON, tự báo lỗi mã ngoài 2xx, có `timeout` và interceptor.
- Cài bằng `npm install axios`, import `axios from 'axios'`.
- Gửi GET bằng `await axios.get<Type>(url, options)`, dữ liệu nằm ở `response.data`.
- Luôn dùng `await` và bọc trong `try/catch`.
- `<Type>` chỉ giúp TypeScript lúc viết code, không kiểm tra dữ liệu thật (Zod sẽ làm việc này).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Axios. Bạn nên mở các trang dưới đây để đối chiếu:

- [Axios: Getting Started](https://axios-http.com/docs/intro): đối chiếu phần "Axios là gì", cài đặt và request GET đầu tiên.
- [Axios: Response Schema](https://axios-http.com/docs/res_schema): đối chiếu mục 3.2 về `data`, `status`, `headers`.
- [Axios: Handling Errors](https://axios-http.com/docs/handling_errors): đối chiếu phần Axios báo lỗi với mã ngoài 2xx và mục "Lỗi thường gặp".

Bài tiếp theo: **02. Các phương thức HTTP (GET, POST, PUT, PATCH, DELETE)**. Nâng cao (tuỳ chọn): adapter và transform tự viết, xem Part D.
