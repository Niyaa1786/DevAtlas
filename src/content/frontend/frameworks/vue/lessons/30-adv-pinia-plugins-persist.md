---
title: "Pinia plugins và persist: mở rộng store và lưu state qua lần tải lại trang"
navTitle: "Pinia plugins and persist"
level: advanced
course: vue
part: "Part D: Nâng cao"
order: 30
goals:
  - "Hiểu Pinia plugin là gì, nhận những gì qua `context` và vì sao plugin chỉ áp dụng cho store tạo sau nó."
  - "Tự viết được plugin lưu state vào `localStorage` bằng `$subscribe`, có tuỳ chọn `persist` riêng được gõ kiểu bằng `DefineStoreOptionsBase`."
  - "Biết dùng thư viện cộng đồng `pinia-plugin-persistedstate` với `persist: true`, `pick`, `storage` và nhớ các cảnh báo về dữ liệu nhạy cảm."
docs:
  - label: "Pinia: Plugins"
    url: "https://pinia.vuejs.org/core-concepts/plugins.html"
  - label: "npm: pinia-plugin-persistedstate"
    url: "https://npmjs.com/package/pinia-plugin-persistedstate"
quiz:
  - question: "Plugin Pinia nhận tham số `context` gồm những gì?"
    options: ["Chỉ có store", "pinia, app, store và options (object tuỳ chọn truyền cho defineStore)", "Chỉ có router", "Chỉ có state ban đầu"]
    answer: 1
    explanation: "Theo tài liệu Pinia, context có pinia (instance từ createPinia), app (ứng dụng hiện tại), store (store plugin đang mở rộng) và options (object định nghĩa store truyền cho defineStore)."
  - question: "Plugin Pinia được áp dụng cho những store nào?"
    options: ["Mọi store, kể cả store đã tạo trước khi thêm plugin", "Chỉ những store được tạo sau khi plugin được thêm vào pinia và pinia đã được truyền cho app", "Chỉ store dạng option store", "Chỉ store có tên bắt đầu bằng use"]
    answer: 1
    explanation: "Tài liệu nêu rõ plugin chỉ áp dụng cho store được tạo sau chính plugin và sau khi pinia đã truyền cho app. Vì vậy nên pinia.use(...) ngay khi khởi tạo, trước khi bất kỳ store nào được dùng."
  - question: "Vì sao không nên lưu token đăng nhập vào localStorage thông qua plugin persist?"
    options: ["Vì localStorage không lưu được chuỗi", "Vì dữ liệu trong localStorage đọc được bởi mọi đoạn JavaScript chạy trên trang, nên nếu trang dính lỗi XSS thì token có thể bị đánh cắp", "Vì plugin persist chỉ lưu được số", "Vì Pinia cấm lưu token"]
    answer: 1
    explanation: "localStorage không có cơ chế bảo vệ riêng: bất kỳ script nào chạy trên trang đều đọc được. Chỉ persist dữ liệu không nhạy cảm như bộ lọc, ngôn ngữ, giao diện. Token nên được xử lý theo hướng dẫn bảo mật của backend."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** Pinia plugin là gì, nhận những gì qua `context` và vì sao plugin chỉ áp dụng cho store tạo sau nó.
- **Tự viết được** plugin lưu state vào `localStorage` bằng `$subscribe`, có tuỳ chọn `persist` riêng được gõ kiểu bằng `DefineStoreOptionsBase`.
- **Biết** dùng thư viện cộng đồng `pinia-plugin-persistedstate` với `persist: true`, `pick`, `storage` và nhớ các cảnh báo về dữ liệu nhạy cảm.

## 2. Giải thích

### Plugin Pinia làm được gì?

Pinia cho phép bạn **mở rộng mọi store** bằng một API cấp thấp gọi là **plugin**. Theo tài liệu, bạn có thể: thêm thuộc tính mới cho store, thêm tuỳ chọn mới khi định nghĩa store, thêm phương thức mới, bọc lại phương thức có sẵn, chặn action và kết quả của nó, và làm các hiệu ứng phụ (side effect) như ghi vào `localStorage`. Plugin cũng có thể chỉ áp dụng cho một số store nhất định.

Plugin Pinia khác với plugin Vue ở bài 28: plugin Vue mở rộng **ứng dụng** qua `app.use()`, còn plugin Pinia mở rộng **từng store** qua `pinia.use()`. Chúng không thay thế nhau.

Hãy tưởng tượng **chụp ảnh quầy hàng trước khi đóng cửa**. Mỗi tối, người chủ chụp lại quầy (state) và cất ảnh vào ngăn kéo (`localStorage`). Sáng hôm sau, ông mở ảnh ra và bày lại hàng y như cũ. Người dùng tải lại trang giống như một đêm đóng cửa: không có ảnh thì quầy trống trơn, có ảnh thì mọi thứ trở lại như hôm qua. Plugin persist chính là thói quen chụp ảnh đó, làm tự động cho mọi quầy (store) được đánh dấu.

### Vì sao cần persist?

State của Pinia nằm trong bộ nhớ, nên **mất khi tải lại trang**. Với một số dữ liệu, người dùng muốn giữ lại: ngôn ngữ, giao diện sáng/tối, bộ lọc danh sách đang chọn. Plugin persist lưu state vào bộ nhớ trình duyệt rồi khôi phục khi store được tạo lại.

### Plugin chỉ áp dụng cho store tạo sau nó

Theo tài liệu, plugin chỉ áp dụng cho những store được tạo **sau chính plugin và sau khi `pinia` được truyền cho ứng dụng**. Vì vậy hãy thêm plugin ngay lúc khởi tạo, trước khi bất kỳ store nào được dùng.

### Cài đặt

Phần tự viết plugin không cần cài gì thêm. Với thư viện cộng đồng ở mục 3.3:

```bash
npm install pinia-plugin-persistedstate
```

Đây là thư viện **của cộng đồng**, không do đội Pinia phát hành. Bài không cài sẵn trong dự án mẫu. Xem lưu ý phiên bản ở mục Đối chiếu.

## 3. Cú pháp

### 3.1. Khung plugin Pinia và `context`

**Lớp 1. Cú pháp tổng quát**

```ts
import type { PiniaPluginContext } from 'pinia'

export function <pluginName>(context: PiniaPluginContext) {
  // context.pinia, context.app, context.store, context.options
  return { <newPropertyName>: <value> }
}
```

```ts
pinia.use(<pluginName>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<pluginName>` | Hàm plugin. Có thể (không bắt buộc) trả về object thuộc tính để thêm vào **mọi** store | Có | hàm |
| `context.pinia` | Instance pinia tạo bởi `createPinia()` | Tuỳ chọn | `Pinia` |
| `context.app` | Ứng dụng hiện tại tạo bởi `createApp()` | Tuỳ chọn | `App` |
| `context.store` | Store mà plugin đang mở rộng. Mỗi lần một store được tạo, plugin chạy một lần cho store đó | Tuỳ chọn | store |
| `context.options` | Object tuỳ chọn truyền cho `defineStore()` | Tuỳ chọn | object |
| `pinia.use(<pluginName>)` | Thêm plugin vào pinia | Có | phương thức |

> **Mẹo của tài liệu gốc:** để thêm thuộc tính, nếu có thể hãy dùng cách **trả về object**, vì thuộc tính trả về được devtools theo dõi tự động.

**Đọc từ trái sang phải**

```
export function loggerPlugin({ store }: PiniaPluginContext) { return { createdAt: new Date() } }
│               │            │                                │       └─ thuộc tính mới gắn vào MỌI store
│               │            │                                └─ trả về object: Pinia gắn vào store
│               │            └─ destructuring: lấy store từ context
│               └─ tên plugin
└─ plugin là một hàm nhận context
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
import { createPinia } from 'pinia'

// Thêm thuộc tính secret vào mọi store tạo sau plugin
function secretPlugin() {
  return { secret: 'the cake is a lie' }
}

const pinia = createPinia()
pinia.use(secretPlugin)

// ở nơi khác: useAnyStore().secret === 'the cake is a lie'
```

**Lớp 3b. Ví dụ thực tế** (ghi log mỗi khi một store của dự án được tạo)

```ts
// plugins/logStores.ts
import type { PiniaPluginContext } from 'pinia'

export function logStoresPlugin({ store }: PiniaPluginContext): void {
  console.info(`[pinia] store "${store.$id}" đã được tạo`)

  store.$subscribe((mutation) => {
    console.info(`[pinia] ${mutation.storeId}: ${mutation.type}`)
  })
}
```

> Trong plugin, bạn có thể dùng `store.$subscribe` (theo dõi thay đổi state) và `store.$onAction` (theo dõi action). Lưu ý: các thay đổi state bên trong chính plugin (kể cả `store.$patch()`) xảy ra **trước khi store hoạt động** nên **không kích hoạt** subscription.

### 3.2. Tự viết plugin persist với tuỳ chọn `persist`

**Lớp 1. Cú pháp tổng quát**

```ts
// 1. Khai báo kiểu cho tuỳ chọn mới
import 'pinia'

declare module 'pinia' {
  export interface DefineStoreOptionsBase<S, Store> {
    persist?: boolean
  }
}
```

```ts
// 2. Plugin đọc tuỳ chọn và lưu / khôi phục state
export function <pluginName>({ store, options }: PiniaPluginContext): void {
  if (!options.persist) return
  // khôi phục từ storage, rồi lưu mỗi khi state đổi
}
```

```ts
// 3. Dùng tuỳ chọn khi định nghĩa store (setup store: tuỳ chọn là tham số thứ 3)
export const <useStoreName> = defineStore('<storeId>', () => { /* ... */ }, { persist: true })
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `declare module 'pinia'` | Mở rộng kiểu của Pinia để TypeScript biết tuỳ chọn mới | Có (nếu dùng TS) | khai báo kiểu |
| `DefineStoreOptionsBase<S, Store>` | Interface chứa tuỳ chọn của `defineStore()`. Tên generic phải đúng như trong mã nguồn (`S`, `Store`) | Có | interface |
| `persist?: boolean` | Tuỳ chọn mới của bạn, đọc trong plugin qua `options.persist` | Có | `boolean` |
| `options.persist` | Plugin dùng để quyết định store nào được lưu | Có | `boolean \| undefined` |
| Tham số thứ 3 của `defineStore` | Với **setup store**, tuỳ chọn tuỳ chỉnh truyền ở đây. Với option store, viết ngay trong object | Có | object |

**Lớp 3a. Ví dụ tối thiểu**

```ts
export const useSettingsStore = defineStore(
  'settings',
  () => {
    const language = ref('vi')
    return { language }
  },
  { persist: true },
)
```

**Lớp 3b. Ví dụ thực tế** (plugin lưu / khôi phục bằng `localStorage`, có `try/catch`)

```ts
// plugins/persist.ts
import type { PiniaPluginContext } from 'pinia'

declare module 'pinia' {
  export interface DefineStoreOptionsBase<S, Store> {
    persist?: boolean
  }
}

export function persistPlugin({ store, options }: PiniaPluginContext): void {
  if (!options.persist) return
  const storageKey = `pinia:${store.$id}`

  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (typeof parsed === 'object' && parsed !== null) store.$patch(parsed)
    }
  } catch {
    // dữ liệu hỏng hoặc không đọc được: bỏ qua, dùng state mặc định
  }

  store.$subscribe((_mutation, state) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // storage đầy hoặc bị chặn: bỏ qua
    }
  })
}
```

```ts
// main.ts: thêm plugin TRƯỚC khi dùng bất kỳ store nào
const pinia = createPinia()
pinia.use(persistPlugin)
app.use(pinia)
```

> **Ký hiệu lạ:** `catch { ... }` không có biến sau `catch` là cú pháp cho phép bỏ qua đối tượng lỗi khi bạn không cần dùng. `_mutation` có dấu gạch dưới đầu tên là quy ước "tham số này không dùng". Việc `store.$patch(parsed)` nhận kiểu `object` được viết theo hiểu biết sẵn có về kiểu của Pinia, cần kiểm tra lại với tài liệu.

### 3.3. Dùng thư viện `pinia-plugin-persistedstate`

**Lớp 1. Cú pháp tổng quát**

```ts
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

pinia.use(piniaPluginPersistedstate)
```

```ts
export const <useStoreName> = defineStore('<storeId>', () => { /* ... */ }, {
  persist: {
    key: '<storageKey>',
    storage: <storageObject>,
    pick: ['<statePath>'],
  },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `pinia.use(piniaPluginPersistedstate)` | Cài plugin một lần cho cả pinia | Có | phương thức |
| `persist: true` | Bật lưu cho store với cấu hình mặc định | Có (chọn một trong hai) | `boolean` |
| `persist: { ... }` | Cấu hình chi tiết thay cho `true` | Có (chọn một trong hai) | object |
| `key` | Khoá lưu trong storage. Mặc định là id của store | Tuỳ chọn | `string` |
| `storage` | Nơi lưu, ví dụ `sessionStorage`. Mặc định theo bản thư viện bạn cài (cần kiểm tra lại) | Tuỳ chọn | `Storage` |
| `pick` | Danh sách đường dẫn state **chỉ** lưu những phần này | Tuỳ chọn | `string[]` |
| `omit` | Danh sách đường dẫn state **không** lưu | Tuỳ chọn | `string[]` |

**Lớp 3a. Ví dụ tối thiểu**

```ts
// main.ts
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
```

```ts
export const useSettingsStore = defineStore(
  'settings',
  () => {
    const theme = ref<'light' | 'dark'>('light')
    return { theme }
  },
  { persist: true },
)
```

**Lớp 3b. Ví dụ thực tế** (store Todo: chỉ lưu bộ lọc, KHÔNG lưu dữ liệu tải từ API)

```ts
// stores/todo.ts
import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Todo } from '@/types/todo'

export const useTodoStore = defineStore(
  'todo',
  () => {
    const todos = ref<Todo[]>([]) // dữ liệu từ API, luôn tải lại
    const filter = ref<'all' | 'done' | 'open'>('all') // lựa chọn của người dùng

    return { todos, filter }
  },
  {
    persist: {
      pick: ['filter'], // chỉ nhớ bộ lọc
    },
  },
)
```

> Ý tưởng chọn `pick`: dữ liệu lấy từ server luôn nên được tải mới, chỉ lưu những lựa chọn nhỏ của người dùng. Cách này vừa nhẹ vừa tránh hiển thị dữ liệu cũ.

## 4. Lỗi thường gặp

### Lỗi 1. Thêm plugin sau khi đã tạo store

```ts
// ❌ Sai: store đã được tạo trước pinia.use, plugin không áp dụng cho nó
const pinia = createPinia()
app.use(pinia)
const settings = useSettingsStore()
pinia.use(persistPlugin)

// ✅ Đúng: thêm plugin ngay lúc khởi tạo, trước khi dùng bất kỳ store nào
const pinia = createPinia()
pinia.use(persistPlugin)
app.use(pinia)
```

**Vì sao:** plugin chỉ áp dụng cho store tạo **sau** nó. Store đã tạo rồi sẽ không được mở rộng.

### Lỗi 2. Lưu dữ liệu nhạy cảm vào `localStorage`

```ts
// ❌ Sai: persist cả token đăng nhập
defineStore('auth', () => { const token = ref(''); return { token } }, { persist: true })

// ✅ Đúng: chỉ lưu dữ liệu không nhạy cảm, ví dụ ngôn ngữ hay giao diện
defineStore('settings', () => { const language = ref('vi'); return { language } }, { persist: true })
```

**Vì sao:** mọi đoạn JavaScript chạy trên trang đều đọc được `localStorage`. Nếu trang có lỗi XSS, dữ liệu nhạy cảm có thể bị đánh cắp.

### Lỗi 3. Đọc / ghi `localStorage` không có `try/catch`

```ts
// ❌ Sai: storage bị chặn hoặc dữ liệu hỏng sẽ làm sập cả ứng dụng
const saved = localStorage.getItem(storageKey)
store.$patch(JSON.parse(saved as string))

// ✅ Đúng: bọc try/catch, lỗi thì dùng state mặc định
try {
  const saved = localStorage.getItem(storageKey)
  if (saved) store.$patch(JSON.parse(saved))
} catch {
  // bỏ qua
}
```

**Vì sao:** `localStorage` có thể bị chặn (chế độ riêng tư, chính sách trình duyệt), đầy dung lượng, hoặc dữ liệu cũ không còn đúng định dạng.

### Lỗi 4. Tự thêm tuỳ chọn `persist` mà không khai báo kiểu

```ts
// ❌ Sai: TypeScript báo tuỳ chọn 'persist' không tồn tại trong defineStore
defineStore('settings', () => ({}), { persist: true })

// ✅ Đúng: mở rộng DefineStoreOptionsBase (đặt trong file plugin, có import/export)
declare module 'pinia' {
  export interface DefineStoreOptionsBase<S, Store> {
    persist?: boolean
  }
}
```

**Vì sao:** tuỳ chọn mới thêm bằng plugin không có sẵn trong kiểu của Pinia. Tài liệu hướng dẫn mở rộng `DefineStoreOptionsBase`, và tên generic phải đúng như trong mã nguồn Pinia. (Khi dùng thư viện `pinia-plugin-persistedstate`, kiểu `persist` đã được thư viện khai báo sẵn.)

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Plugin Pinia là hàm nhận `context` (`pinia`, `app`, `store`, `options`), thêm bằng `pinia.use()`, chạy **một lần cho mỗi store**, và chỉ áp dụng cho store tạo **sau** nó.
- Plugin có thể thêm thuộc tính (trả về object), thêm tuỳ chọn mới, bọc action, hoặc dùng `$subscribe` / `$onAction` cho hiệu ứng phụ.
- Plugin persist tự viết: đọc `options.persist`, khôi phục bằng `store.$patch()` rồi lưu bằng `store.$subscribe()`. Luôn bọc `localStorage` trong `try/catch`.
- Tuỳ chọn mới cần được khai báo kiểu bằng cách mở rộng `DefineStoreOptionsBase`. Với setup store, tuỳ chọn truyền ở tham số thứ 3 của `defineStore`.
- Thư viện cộng đồng `pinia-plugin-persistedstate` cho `persist: true` hoặc `{ key, storage, pick, omit }`. Chỉ persist dữ liệu không nhạy cảm, và nên `pick` đúng phần cần nhớ.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Pinia. Bạn nên mở các trang dưới đây để đối chiếu:

- [Pinia: Plugins](https://pinia.vuejs.org/core-concepts/plugins.html): đối chiếu mục 2 và 3.1 (`pinia.use()`, `context`, plugin chỉ áp dụng cho store tạo sau, trả về object, lưu ý devtools), mục 3.2 (thêm tuỳ chọn mới, tham số thứ 3 của setup store, typing `DefineStoreOptionsBase`, `$subscribe` trong plugin, state thay đổi trong plugin không kích hoạt subscription). Các phần ít dùng chỉ nhắc ở đây: thêm state mới cho store (phải thêm ở cả `store` và `store.$state`), ghi đè `$reset` để reset cả state do plugin thêm, `markRaw()` cho đối tượng ngoài như router, các kiểu `PiniaCustomProperties` / `PiniaCustomStateProperties`, và cách dùng với Nuxt.
- [npm: pinia-plugin-persistedstate](https://npmjs.com/package/pinia-plugin-persistedstate): đối chiếu cách cài, `pinia.use(piniaPluginPersistedstate)`, `persist: true` và cấu hình `storage`, `pick` ở mục 3.3.

Trang tài liệu của chính Pinia chỉ nêu việc ghi vào `localStorage` như một ví dụ hiệu ứng phụ, **không** có plugin persist chính thức. Phần plugin tự viết ở mục 3.2 là ví dụ của bài. Thư viện `pinia-plugin-persistedstate` do cộng đồng duy trì; trang npm mà bài đã đối chiếu ghi phiên bản 4.x, nơi lưu mã nguồn có thể đã chuyển chỗ, và danh sách đầy đủ các tuỳ chọn (`omit`, `serializer`, `beforeHydrate`, `afterHydrate`, giá trị mặc định của `storage`, tương thích Pinia phiên bản bạn cài) **cần kiểm tra lại** trên trang tài liệu của thư viện, vì trang tài liệu riêng của thư viện chưa được mở để đối chiếu trong lượt viết bài này.

Bài này là bài cuối của **Part D: Nâng cao** và cũng là bài cuối của course Vue. Bài tiếp theo trong lộ trình dự án: course **Axios + Zod**, bài `02-http-methods`.
