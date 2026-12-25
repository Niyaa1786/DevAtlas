---
title: "Declaration Files (.d.ts): mô tả kiểu cho code JavaScript và mở rộng module"
navTitle: "Declaration files"
level: advanced
course: typescript
part: "Part B: Nâng cao"
order: 18
goals:
  - "Hiểu file .d.ts là gì và vì sao nó không chứa logic thực thi hay sinh ra file JavaScript."
  - "Biết cách dùng declare module để mô tả kiểu cho thư viện JS cũ hoặc tài nguyên tĩnh (.svg, .css)."
  - "Biết mở rộng kiểu toàn cục (declare global) và module có sẵn (module augmentation) đúng cách."
docs:
  - label: "TypeScript Documentation"
    url: "https://www.typescriptlang.org/docs/"
  - label: "TypeScript Handbook: Modules"
    url: "https://www.typescriptlang.org/docs/handbook/2/modules.html"
  - label: "TypeScript TSConfig Reference"
    url: "https://www.typescriptlang.org/tsconfig/"
quiz:
  - question: "File kết thúc bằng đuôi .d.ts được TypeScript xử lý như thế nào khi biên dịch?"
    options: ["Biên dịch thành file .js riêng để chạy trên trình duyệt", "Chỉ dùng để kiểm tra kiểu và gợi ý code, không sinh ra bất kỳ dòng code JavaScript nào", "Tự động đóng gói vào bundle CSS", "Bắt buộc phải import trực tiếp trong main.ts"]
    answer: 1
    explanation: "Chữ 'd' trong .d.ts nghĩa là declaration (khai báo). File chỉ mô tả hình dạng kiểu của code nằm ở nơi khác và bị xoá hoàn toàn khi emit."
  - question: "Khi bạn dùng import từ một package JavaScript không có @types/... đi kèm, giải pháp nhanh để hết lỗi TS là gì?"
    options: ["Tắt strict mode cho toàn bộ dự án", "Tạo file src/types/<ten-goi>.d.ts và khai báo declare module '<ten-goi>'", "Đổi đuôi tất cả file sang .js", "Xoá tsconfig.json"]
    answer: 1
    explanation: "Khai báo ambient module bằng declare module '...' giúp bạn mô tả chính xác các hàm/kiểu cần dùng mà không làm giảm an toàn kiểu của cả dự án."
  - question: "Điều gì xảy ra nếu bạn đặt declare global { ... } trong một file .d.ts KHÔNG có bất kỳ câu lệnh import hay export nào?"
    options: ["Hoạt động bình thường", "TypeScript báo lỗi vì augmentations cho global scope chỉ hợp lệ bên trong module (thêm export {})", "Tự động tạo thêm biến thật trên window", "Xoá toàn bộ kiểu DOM mặc định"]
    answer: 1
    explanation: "File không có import/export được xem là script toàn cục. Muốn dùng declare global đúng chuẩn, hãy thêm dòng export {} ở cuối file."
---

> **Bài này tuỳ chọn, học khi đã vững phần Cơ bản.**

## 1. Mục tiêu bài học

- **Hiểu** vai trò của file khai báo kiểu `.d.ts` (*Declaration Files*) trong hệ sinh thái TypeScript.
- **Biết** viết `declare module` cho thư viện JavaScript chưa có gói `@types/...` và cho file tài nguyên (`*.svg`, `*.css`).
- **Biết** mở rộng kiểu có sẵn bằng *module augmentation* (ví dụ thêm trường cho `Window` hoặc `RouteMeta` của Vue Router).

## 2. Giải thích

### Vì sao cần file `.d.ts`?

Khi bạn cài một thư viện JavaScript viết thuần (không viết bằng TypeScript), trình duyệt chạy nó hoàn toàn bình thường — nhưng TypeScript lại **không biết** thư viện đó export những hàm gì, nhận tham số kiểu gì hay trả về gì.

Hãy tưởng tượng file `.d.ts` giống như **mục lục ở bìa sau của một cuốn sách**. Mục lục không chứa nội dung câu chuyện (không có logic chạy thật), nó chỉ cho bạn biết *có những chương nào, nằm ở đâu, gồm nội dung gì*. Nhờ file `.d.ts`, IDE cung cấp autocomplete và kiểm tra lỗi chính xác cho code JavaScript mà bạn không cần viết lại thư viện đó.

### Phân biệt 3 nơi thường gặp khai báo kiểu

| Loại file / nguồn | Mục đích | Ví dụ thực tế |
| --- | --- | --- |
| Gói `@types/<pkg>` (DefinitelyTyped) | Khai báo kiểu cộng đồng cho thư viện JS | `npm i -D @types/node` |
| File `env.d.ts` / `vite-env.d.ts` | Khai báo môi trường build (biến env, import ảnh/CSS) | `import.meta.env.VITE_API_URL` |
| File `src/types/*.d.ts` | Bổ sung kiểu cho package thiếu types hoặc mở rộng `Window` | `declare module 'legacy-logger'` |

### Quy tắc vàng: Không viết logic chạy thật trong `.d.ts`

Trong file `.d.ts`, bạn **chỉ** khai báo chữ ký hàm, `interface`, `type`, `const` kèm kiểu (dùng từ khoá `declare`). Không bao giờ viết phần thân `{ ... }` của hàm hay gán giá trị cụ thể như `= 123` (trừ một số kiểu literal). TypeScript sẽ **không sinh ra** file `.js` tương ứng từ `.d.ts`.

### Lưu ý về `include` trong `tsconfig.json`

Để TypeScript tự động đọc các file `.d.ts` bạn tự tạo (như `src/types/custom.d.ts`), thư mục chứa file đó phải nằm trong phạm vi `include` của `tsconfig.json` (thường mặc định đã bao gồm `src/**/*.d.ts`).

## 3. Cú pháp

### 3.1. Khai báo module cho thư viện JS hoặc tài nguyên (`declare module`)

**Lớp 1. Cú pháp tổng quát**

```ts
// File: src/types/<fileName>.d.ts
declare module '<moduleName>' {
  export function <fnName>(<paramName>: <ParamType>): <ReturnType>
  export const <constName>: <ConstType>
}
```

> `<moduleName>` có thể là tên gói npm (ví dụ `'legacy-format'`) hoặc mẫu đường dẫn tài nguyên (ví dụ `'*.svg'`).

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `declare module` | Báo với TypeScript rằng module này tồn tại ở nơi khác | Có | ambient syntax |
| `'<moduleName>'` | Tên package npm hoặc wildcard đường dẫn file | Có | string literal |
| `export function ...` | Khai báo chữ ký hàm được export (không có thân hàm) | Tuỳ chọn | declaration |
| `export const ...` | Khai báo hằng số được export (chỉ ghi kiểu, không gán giá trị) | Tuỳ chọn | declaration |

**Đọc từ trái sang phải**

```
declare module 'simple-slug' { export function slugify(text: string): string }
│       │      │               │      │        │       │              └─ kiểu trả về
│       │      │               │      │        │       └─ tham số và kiểu đầu vào
│       │      │               │      │        └─ tên hàm được export từ thư viện JS
│       │      │               │      └─ chỉ khai báo chữ ký, không có thân hàm
│       │      │               └─ cho phép import { slugify } from 'simple-slug'
│       │      └─ đúng tên gói trong package.json / câu lệnh import
│       └─ khai báo module tồn tại ngoài TS
└─ từ khoá ambient declaration (không sinh code JS)
```

**Lớp 3a. Ví dụ tối thiểu** (khai báo import file `.svg` và một package JS nhỏ)

```ts
// src/types/assets.d.ts
declare module '*.svg' {
  const src: string
  export default src
}

// src/types/simple-slug.d.ts
declare module 'simple-slug' {
  export function slugify(input: string): string
}
```

**Lớp 3b. Ví dụ thực tế** (mô tả kiểu cho một module formatter JS có sẵn)

```ts
// src/types/user-formatter.d.ts
declare module 'user-formatter' {
  export interface FormatOptions {
    uppercase?: boolean
    fallback?: string
  }

  export interface RawUser {
    id: number
    firstName: string
    lastName: string
  }

  export function formatFullName(user: RawUser, options?: FormatOptions): string
  export default formatFullName
}
```

### 3.2. Mở rộng kiểu toàn cục (`declare global`) và Module Augmentation

**Lớp 1. Cú pháp tổng quát**

```ts
// File: src/types/<fileName>.d.ts
declare global {
  interface <GlobalInterface> {
    <newPropName>?: <PropType>
  }
}

export {}
```

> **Ký hiệu lạ lần đầu gặp:** dòng `export {}` ở cuối file biến file `.d.ts` thành một **module**, nhờ đó `declare global` hoạt động đúng cách mà không làm hỏng các kiểu toàn cục khác.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `declare global { ... }` | Mở rộng các kiểu toàn cục như `Window`, `Array`, `String` | Có | global augmentation |
| `interface <GlobalInterface>` | Trùng đúng tên interface cần bổ sung (declaration merging) | Có | interface |
| `<newPropName>?: <PropType>` | Nên để tuỳ chọn `?` nếu thuộc tính không luôn tồn tại | Nên có | property |
| `export {}` | Biến file thành module để `declare global` hợp lệ | Có | empty export |

**Đọc từ trái sang phải**

```
declare global { interface Window { appVersion?: string } } export {}
│       │        │         │        │            │          └─ bắt buộc để file là module
│       │        │         │        │            └─ kiểu dữ liệu bổ sung (nên tuỳ chọn)
│       │        │         │        └─ tên thuộc tính mới gắn lên window
│       │        │         └─ gộp thêm vào interface Window sẵn có của DOM
│       │        └─ chỉ dùng interface (không dùng type) để gộp thuộc tính
│       └─ nhắm tới phạm vi global của trình duyệt / runtime
└─ khai báo kiểu bổ sung, không tạo biến thật lúc chạy
```

**Lớp 3a. Ví dụ tối thiểu** (bổ sung thuộc tính tuỳ chọn lên `window`)

```ts
// src/types/window.d.ts
declare global {
  interface Window {
    __APP_VERSION__?: string
  }
}

export {}
```

**Lớp 3b. Ví dụ thực tế** (bổ sung kiểu `ImportMetaEnv` cho biến môi trường Vite và module augmentation)

```ts
// src/vite-env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_TITLE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Dùng trong code thực tế:
// const baseUrl = import.meta.env.VITE_API_BASE_URL // kiểu: string
```

## 4. Lỗi thường gặp

### Lỗi 1. Viết thân hàm hoặc gán giá trị bên trong file `.d.ts`

```ts
// ❌ Sai: file .d.ts không được chứa code thực thi
// declare module 'my-math' {
//   export function add(a: number, b: number): number {
//     return a + b
//   }
// }

// ✅ Đúng: chỉ khai báo chữ ký kiểu
declare module 'my-math' {
  export function add(a: number, b: number): number
}
```

**Vì sao:** Mọi phần triển khai runtime phải nằm ở file `.js`/`.ts`; file `.d.ts` chỉ mô tả kiểu dữ liệu.

### Lỗi 2. Quên `export {}` khi dùng `declare global`

```ts
// ❌ Sai nếu file không có import/export nào khác:
// "Augmentations for the global scope can only be directly nested in external modules"
// declare global {
//   interface Window { debugMode?: boolean }
// }

// ✅ Đúng: thêm export {} ở cuối file
declare global {
  interface Window {
    debugMode?: boolean
  }
}

export {}
```

**Vì sao:** TypeScript chỉ coi file có ít nhất một `import` hoặc `export` là một module để áp dụng *global augmentation*.

### Lỗi 3. Khai báo `declare module 'pkg'` rỗng quá lâu làm mất an toàn kiểu

```ts
// ❌ Chưa tốt: mọi import từ 'legacy-api' đều thành any ngầm
declare module 'legacy-api'

// ✅ Tốt hơn: tối thiểu mô tả kiểu cho các hàm mà dự án thực sự gọi
declare module 'legacy-api' {
  export interface LegacyPost {
    id: number
    title: string
  }
  export function getPosts(): Promise<LegacyPost[]>
}
```

**Vì sao:** Viết `declare module 'legacy-api'` không có phần thân khiến toàn bộ dữ liệu từ package đó bị mất kiểm tra kiểu.

### Lỗi 4. Khai báo kiểu mới trên `Window` nhưng quên kiểm tra lúc chạy

```ts
// Giả sử đã khai báo Window.__APP_VERSION__?: string
// ❌ Sai nếu bỏ ? và gọi trực tiếp: __APP_VERSION__.toUpperCase() có thể crash khi undefined
const version = window.__APP_VERSION__ ?? 'dev'
console.log(version.toUpperCase())
```

**Vì sao:** File `.d.ts` chỉ "hứa hẹn" với TypeScript — nó không tự tạo ra giá trị thật trên trình duyệt khi ứng dụng chạy.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- File **`.d.ts`** chỉ chứa khai báo kiểu, **không** chứa logic thực thi và **không** sinh ra file JavaScript.
- Dùng `declare module '<name>'` để mô tả kiểu cho thư viện JS thiếu `@types/...` hoặc file tài nguyên (`*.svg`).
- Luôn ưu tiên cài gói `@types/<pkg>` chính thức nếu có trước khi tự viết `.d.ts`.
- Khi dùng `declare global`, nhớ thêm **`export {}`** để file được hiểu là một module.
- Không lạm dụng `declare module 'pkg'` trống rỗng; hãy khai báo tối thiểu những hàm/kiểu dự án đang dùng.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, đối chiếu với tài liệu chính thức của TypeScript:

- [TypeScript Documentation](https://www.typescriptlang.org/docs/): mục *Declaration Files* (cần kiểm tra lại URL con chi tiết cho *Introduction*, *Modules .d.ts* và *Declaration Reference*).
- [TypeScript Handbook: Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html): đối chiếu cơ chế phân biệt script và module (`export {}`).
- [TypeScript TSConfig Reference](https://www.typescriptlang.org/tsconfig/): đối chiếu các tuỳ chọn `include`, `typeRoots`, `types` và `declaration`.

*Chúc mừng bạn đã hoàn thành trọn bộ **Part B: Nâng cao (6/6 bài)** và toàn bộ **18/18 bài** của course TypeScript!*
