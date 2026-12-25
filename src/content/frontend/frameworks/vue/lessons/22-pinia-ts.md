---
title: "Pinia với TypeScript: gõ kiểu cho state, getters và actions"
navTitle: "TypeScript with Pinia"
level: core
course: vue
part: "Part C: Pinia"
order: 22
goals:
  - "Hiểu Pinia suy luận kiểu tự động ở đâu và những chỗ nào phải tự gõ kiểu giúp (mảng rỗng, giá trị `null`)."
  - "Tự viết được state có kiểu rõ ràng trong cả setup store (`ref<T>`) và option store (`as`, `(): State`)."
  - "Biết khi nào getter cần khai báo kiểu trả về, và lấy được kiểu của một store bằng `ReturnType<typeof useXxxStore>`."
docs:
  - label: "Pinia: State (mục TypeScript)"
    url: "https://pinia.vuejs.org/core-concepts/state.html"
  - label: "Pinia: Getters"
    url: "https://pinia.vuejs.org/core-concepts/getters.html"
  - label: "Pinia: Defining a Store"
    url: "https://pinia.vuejs.org/core-concepts/"
quiz:
  - question: "Trong setup store, viết `const todos = ref([])` thì TypeScript suy luận kiểu của todos là gì?"
    options: ["Ref<Todo[]>", "Ref<never[]>", "Ref<any[]>", "Ref<unknown>"]
    answer: 1
    explanation: "Mảng rỗng không cho TypeScript manh mối nào về phần tử, nên nó suy luận never[] và bạn không push được Todo vào. Phải ghi rõ ref<Todo[]>([])."
  - question: "Với option store, khi nào bắt buộc ghi kiểu trả về cho getter?"
    options: ["Luôn luôn phải ghi", "Khi getter viết dạng hàm thường và dùng `this` (ví dụ để đọc getter khác)", "Khi getter viết bằng arrow function", "Không bao giờ phải ghi"]
    answer: 1
    explanation: "Tài liệu nói đây là giới hạn đã biết của TypeScript: getter dùng this thì phải khai báo kiểu trả về. Getter dùng arrow function hoặc không dùng this thì TS tự suy luận."
  - question: "Cách đúng để khai báo state `user` ban đầu chưa có dữ liệu, trong option store?"
    options: ["user: null", "user: null as User | null", "user: undefined as any", "user: {}"]
    answer: 1
    explanation: "Chỉ ghi null thì TS cho rằng user mãi mãi là null. `null as User | null` báo rằng user có thể là User hoặc null, và bắt bạn kiểm tra null trước khi dùng."
---

## 1. Mục tiêu bài học

- **Hiểu** Pinia suy luận kiểu tự động ở đâu và những chỗ nào phải tự gõ kiểu giúp (mảng rỗng, giá trị `null`).
- **Tự viết được** state có kiểu rõ ràng trong cả setup store (`ref<T>`) và option store (`as`, `(): State`).
- **Biết** khi nào getter cần khai báo kiểu trả về, và lấy được kiểu của một store bằng `ReturnType<typeof useXxxStore>`.

## 2. Giải thích

### Pinia và TypeScript hợp nhau ở đâu?

Một lý do Pinia được khuyến nghị là hỗ trợ TypeScript rất tốt. Bạn **không cần viết nhiều kiểu**: nếu bật `strict: true` trong `tsconfig.json` (tài liệu nói ít nhất cần `noImplicitThis`), Pinia tự suy luận kiểu của state, getters, actions từ chính code bạn viết. Gõ `store.` là editor gợi ý đầy đủ, gõ sai kiểu là báo đỏ ngay.

Nhưng TypeScript chỉ suy luận được khi có đủ manh mối. Hai tình huống **thiếu manh mối** hay gặp nhất là:

- **Mảng rỗng** `[]`: TypeScript không biết phần tử sau này là gì.
- **Giá trị ban đầu là `null`** (ví dụ user chưa tải xong): TypeScript cho rằng nó mãi mãi là `null`.

Hãy tưởng tượng một **bảng treo dụng cụ trong xưởng có vẽ viền hình từng món**. Búa có viền hình búa, kìm có viền hình kìm. Ai cầm nhầm món, đặt sai chỗ là thấy ngay lỗ trống sai hình. Kiểu TypeScript là những **đường viền** đó. Với mảng rỗng và `null`, ô trống chưa vẽ viền, nên bạn phải tự vẽ (ghi kiểu) để bảng làm được việc.

### Quy tắc áp dụng cho khoá học này

- Khai báo `interface` cho dữ liệu (`Todo`, `User`) ở một chỗ, rồi dùng lại.
- **Không dùng `any`**. Nếu chưa rõ kiểu thì dùng `unknown` rồi kiểm tra, hoặc viết interface đúng.
- Setup store thường ít phải gõ kiểu hơn option store, vì `ref<T>()` đã nói rõ kiểu.

## 3. Cú pháp

### 3.1. Gõ kiểu state trong setup store với `ref<T>`

**Lớp 1. Cú pháp tổng quát**

```ts
const <listName> = ref<<ItemType>[]>(<initialArray>)
const <nullableName> = ref<<ItemType> | null>(null)
const <valueName> = ref(<initialValue>) // kiểu tự suy luận từ giá trị
```

> `<ItemType>` là chỗ trống, thay bằng kiểu thật, ví dụ `Todo`. Khi viết thật bạn có `ref<Todo[]>([])` và `ref<User | null>(null)`.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `ref<...>` | `ref` nhận một *generic* (kiểu truyền vào) để chỉ rõ kiểu của `.value` | Khi giá trị đầu thiếu manh mối | hàm generic |
| `<ItemType>[]` | Mảng chứa phần tử kiểu `<ItemType>` | Với mảng rỗng | kiểu TS |
| `<ItemType> \| null` | Kiểu *union*: hoặc là `<ItemType>`, hoặc là `null` | Với dữ liệu chưa tải xong | kiểu TS |
| `<initialValue>` | Giá trị ban đầu. Số, chuỗi, boolean thì không cần ghi kiểu | Có | theo kiểu |

> **Ký hiệu lạ:** `|` giữa hai kiểu đọc là "hoặc". `User | null` nghĩa là "một `User`, hoặc `null`".

**Đọc từ trái sang phải**

```
const currentUser = ref<User | null>(null)
│     │             │   │    │      └─ giá trị ban đầu: chưa có user
│     │             │   │    └─ hoặc là null (chưa đăng nhập/chưa tải)
│     │             │   └─ kiểu User
│     │             └─ tạo dữ liệu reactive, chỉ rõ kiểu của .value
│     └─ tên state
└─ khai báo hằng
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
const todos = ref<Todo[]>([]) // ✅ push(Todo) hợp lệ
const count = ref(0)          // TS tự biết là số, không cần ghi kiểu
```

**Lớp 3b. Ví dụ thực tế** (domain User + Todo)

```ts
// types/user.ts
export interface User {
  id: number
  name: string
  email: string
}

// stores/user.ts
export const useUserStore = defineStore('user', () => {
  const currentUser = ref<User | null>(null)

  function login(user: User) {
    currentUser.value = user
  }
  function logout() {
    currentUser.value = null
  }

  return { currentUser, login, logout }
})
```

### 3.2. Gõ kiểu state trong option store

**Lớp 1. Cú pháp tổng quát**

```ts
// Cách A: ép kiểu từng thuộc tính bằng `as`
state: () => ({
  <listName>: [] as <ItemType>[],
  <nullableName>: null as <ItemType> | null,
}),

// Cách B: khai báo interface cho cả state
state: (): <StateInterface> => ({
  <listName>: [],
  <nullableName>: null,
}),
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `[] as <ItemType>[]` | Ép kiểu (*type assertion*): bảo TS "mảng rỗng này chứa `<ItemType>`" | Với mảng rỗng | biểu thức |
| `null as <ItemType> \| null` | Tương tự, cho giá trị có thể `null` | Với dữ liệu chưa tải | biểu thức |
| `(): <StateInterface> =>` | Ghi kiểu trả về của hàm `state` bằng một interface | Cách B | kiểu TS |
| `<StateInterface>` | Interface mô tả toàn bộ state | Cách B | `interface` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
state: () => ({
  todos: [] as Todo[],
  selectedTodo: null as Todo | null,
}),
```

**Lớp 3b. Ví dụ thực tế** (Cách B, interface riêng)

```ts
interface UserState {
  userList: User[]
  currentUser: User | null
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    userList: [],
    currentUser: null,
  }),
})
```

### 3.3. Getter dùng `this` cần ghi kiểu trả về (option store)

**Lớp 1. Cú pháp tổng quát**

```ts
getters: {
  // Không dùng this: TS tự suy luận kiểu trả về
  <getterName>: (state) => <expression>,

  // Dùng this (hàm thường): PHẢI ghi kiểu trả về
  <otherGetterName>(): <ReturnType> {
    return this.<getterName> <operator> <value>
  },
},
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `(state) => ...` | Dạng arrow, nhận `state` làm tham số. Kiểu tự suy luận | Khuyến khích | arrow function |
| `<otherGetterName>()` | Dạng hàm thường, dùng `this` để truy cập cả store (kể cả getter khác) | Khi cần getter khác | hàm |
| `: <ReturnType>` | Kiểu trả về. **Bắt buộc** khi dùng `this` | Có (khi dùng `this`) | kiểu TS |

Với **setup store** bạn không gặp chuyện này: getter là `computed` và TS tự suy luận.

**Lớp 3a. Ví dụ tối thiểu**

```ts
getters: {
  doubleCount: (state) => state.count * 2,
  doublePlusOne(): number { // dùng this nên phải ghi : number
    return this.doubleCount + 1
  },
},
```

**Lớp 3b. Ví dụ thực tế** (domain Todo)

```ts
getters: {
  completedCount: (state) => state.todos.filter((t) => t.completed).length,
  remainingCount(): number {
    return this.todos.length - this.completedCount
  },
},
```

### 3.4. Lấy kiểu của một store

**Lớp 1. Cú pháp tổng quát**

```ts
type <StoreType> = ReturnType<typeof <useStoreName>>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `typeof <useStoreName>` | Lấy "kiểu của hàm" `useXxxStore` | Có | toán tử TS |
| `ReturnType<...>` | Utility type của TS: lấy kiểu giá trị mà hàm trả về (ở đây là store) | Có | utility type |
| `<StoreType>` | Tên kiểu bạn đặt, dùng làm kiểu cho tham số hàm | Có | tên kiểu |

> **Lưu ý:** đây là cú pháp TypeScript chung, không nằm trong các trang docs Pinia mình đã đọc cho bài này. Nếu bạn muốn kiểu "chính chủ" của Pinia, **cần kiểm tra lại** ở phần API trên pinia.vuejs.org.

**Lớp 3a. Ví dụ tối thiểu**

```ts
type TodoStore = ReturnType<typeof useTodoStore>
```

**Lớp 3b. Ví dụ thực tế** (hàm tiện ích nhận store làm tham số)

```ts
import { useTodoStore } from '@/stores/todo'

type TodoStore = ReturnType<typeof useTodoStore>

// Hàm ngoài component, nhận store và dùng đúng kiểu, có gợi ý đầy đủ
function describeTodos(store: TodoStore): string {
  if (store.todos.length === 0) return 'Chưa có việc nào'
  return `Còn ${store.remainingCount} / ${store.todos.length} việc`
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Mảng rỗng không ghi kiểu

```ts
// ❌ Sai: TS suy luận never[], push Todo sẽ báo lỗi
const todos = ref([])
todos.value.push({ id: 1, title: 'Learn Pinia', completed: false })

// ✅ Đúng
const todos = ref<Todo[]>([])
```

**Vì sao:** mảng rỗng không có phần tử nào để TS đoán kiểu. Bạn phải nói rõ phần tử là gì.

### Lỗi 2. Giá trị `null` không ghi kiểu

```ts
// ❌ Sai: TS cho rằng currentUser luôn là null, gán User vào sẽ báo lỗi
const currentUser = ref(null)
currentUser.value = { id: 1, name: 'Ann', email: 'ann@example.com' }

// ✅ Đúng
const currentUser = ref<User | null>(null)
```

**Vì sao:** kiểu suy luận từ `null` chỉ là `null`. Cần `User | null` để biểu diễn "có thể có hoặc chưa có". Khi dùng, nhớ kiểm tra `currentUser.value !== null` trước.

### Lỗi 3. Getter dùng `this` mà quên kiểu trả về

```ts
// ❌ Sai: dùng this nhưng không ghi kiểu trả về, TS có thể báo lỗi kiểu ngầm định
getters: {
  doublePlusOne() {
    return this.doubleCount + 1
  },
},

// ✅ Đúng
getters: {
  doublePlusOne(): number {
    return this.doubleCount + 1
  },
},
```

**Vì sao:** đây là giới hạn đã biết của TypeScript, được ghi trong tài liệu. Getter arrow function hoặc không dùng `this` thì không bị ảnh hưởng.

### Lỗi 4. Dùng `any` cho nhanh

```ts
// ❌ Sai: mất hết gợi ý và kiểm tra kiểu
const todos = ref<any[]>([])

// ✅ Đúng: khai báo interface rồi dùng lại
interface Todo {
  id: number
  title: string
  completed: boolean
}
const todos = ref<Todo[]>([])
```

**Vì sao:** `any` tắt chức năng kiểm tra của TypeScript, lỗi sẽ chỉ lộ ra lúc chạy. Quy ước của khoá học là không dùng `any`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Bật `strict: true` (tối thiểu `noImplicitThis`), Pinia sẽ tự suy luận kiểu cho state, getters, actions.
- Cần tự gõ kiểu khi thiếu manh mối: mảng rỗng và giá trị `null`. Setup store dùng `ref<Todo[]>([])`, `ref<User | null>(null)`.
- Option store dùng `[] as Todo[]`, `null as User | null`, hoặc khai báo `state: (): State => ...`.
- Getter option store dùng `this` thì phải ghi kiểu trả về. Setup store không gặp vấn đề này.
- Không dùng `any`. Khai báo `interface` rồi tái sử dụng. Có thể lấy kiểu store bằng `ReturnType<typeof useXxxStore>`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Pinia. Bạn nên mở các trang dưới đây để đối chiếu:

- [Pinia: State](https://pinia.vuejs.org/core-concepts/state.html): đối chiếu mục TypeScript ở trang gốc với mục 3.1 và 3.2 (yêu cầu `strict`/`noImplicitThis`, `as` cho mảng rỗng và giá trị `null`, khai báo state bằng interface).
- [Pinia: Getters](https://pinia.vuejs.org/core-concepts/getters.html): đối chiếu mục 3.3 (getter dùng `this` phải khai báo kiểu trả về, không ảnh hưởng arrow function hay getter không dùng `this`).
- [Pinia: Defining a Store](https://pinia.vuejs.org/core-concepts/): đối chiếu cách viết setup store ở mục 3.1.

Phần `ReturnType<typeof useXxxStore>` ở mục 3.4 được viết theo hiểu biết TypeScript sẵn có, **cần kiểm tra lại** với tài liệu Pinia và TypeScript. Trang gốc State còn chỉ cách dùng JSDoc cho JavaScript thuần, bài này không dạy vì khoá học dùng TypeScript.

Bài tiếp theo: **23. `storeToRefs`: lấy state ra mà không mất reactivity**.
