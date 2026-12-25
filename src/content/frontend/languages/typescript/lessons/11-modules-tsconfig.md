---
title: "Modules (import type / export type) và cấu hình tsconfig.json cơ bản"
navTitle: "Modules and tsconfig"
level: core
course: typescript
part: "Part A: Cơ bản"
order: 11
goals:
  - "Dùng đúng import type và export type để tách bạch kiểu dữ liệu khỏi code runtime."
  - "Hiểu ý nghĩa các tuỳ chọn quan trọng nhất trong tsconfig.json: strict, target, module, moduleResolution."
  - "Biết cách cấu hình đường dẫn alias (paths) và noEmit khi làm việc với Vite."
docs:
  - label: "TypeScript Handbook: Modules"
    url: "https://www.typescriptlang.org/docs/handbook/2/modules.html"
  - label: "TypeScript TSConfig Reference"
    url: "https://www.typescriptlang.org/tsconfig/"
quiz:
  - question: "Vì sao bạn nên dùng import type { User } from './types' thay vì import { User } thông thường?"
    options: ["Để tăng tốc độ chạy API", "Để đảm bảo trình biên dịch đơn lẻ (như Vite/esbuild) xoá sạch dòng import đó, không sinh mã tải file thừa lúc chạy", "Vì User không thể export bình thường", "Để biến User thành class"]
    answer: 1
    explanation: "Type-only import cam kết định danh đó chỉ dùng cho kiểm tra kiểu và sẽ bị xoá hoàn toàn khỏi JavaScript đầu ra, tránh side-effect và lỗi ở bundler."
  - question: "Tuỳ chọn nào trong tsconfig.json bật toàn bộ nhóm kiểm tra nghiêm ngặt (strictNullChecks, noImplicitAny...) cùng lúc?"
    options: ["\"checkJs\": true", "\"strict\": true", "\"noEmit\": true", "\"esModuleInterop\": true"]
    answer: 1
    explanation: "\"strict\": true kích hoạt đồng loạt bộ kiểm tra kiểu nghiêm ngặt giúp bắt lỗi sớm nhất có thể trong dự án."
  - question: "Trong dự án dùng Vite, tuỳ chọn \"moduleResolution\": \"bundler\" dùng để làm gì?"
    options: ["Chặn không cho cài thư viện npm", "Giúp TypeScript phân giải module theo đúng cách Vite/Webpack/esbuild xử lý package.json exports và đường dẫn tương đối", "Biên dịch file .ts thành file .exe", "Tự động nén ảnh"]
    answer: 1
    explanation: "Chế độ bundler được thiết kế riêng cho các công cụ đóng gói hiện đại như Vite, hỗ trợ trường exports trong package.json và không bắt buộc ghi đuôi .js ở mọi import tương đối."
---

## 1. Mục tiêu bài học

- **Sử dụng** đúng `import type` và `export type` để phân biệt rõ code chạy thật và khai báo kiểu.
- **Hiểu** vai trò của các tuỳ chọn cốt lõi trong `tsconfig.json`: `strict`, `target`, `module`, `moduleResolution`.
- **Áp dụng** được cấu hình `noEmit` và path alias (`paths`) phù hợp cho dự án frontend dùng Vite.

## 2. Giải thích

### Vì sao cần `import type` / `export type`?

Hãy tưởng tượng một công trường xây dựng có hai loại giấy tờ: **bản vẽ thiết kế** (chỉ để kỹ sư kiểm tra lúc thi công, xong việc là cất đi) và **vật liệu thật** (gạch, thép, xi măng phải chở tới công trường). Trong TypeScript, `interface` và `type` là bản vẽ, còn hàm/biến/class là vật liệu thật.

Khi dự án dùng **Vite, esbuild hoặc SWC**, các công cụ đó dịch từng file một cách độc lập để đạt tốc độ cao mà không quét toàn bộ đồ thị kiểu. Nếu bạn viết `import type { User }`, công cụ biết chắc đây **chỉ là bản vẽ** và xoá sạch dòng import đó ngay lập tức mà không cần đoán mò.

### `tsconfig.json` là gì?

File **`tsconfig.json`** đặt ở thư mục gốc của dự án để nói cho trình biên dịch `tsc` (và editor như VS Code) biết: thư mục nào chứa code cần kiểm tra, kiểm tra nghiêm ngặt tới mức nào, và nhắm tới phiên bản JavaScript nào.

### 4 tuỳ chọn `compilerOptions` dùng hằng ngày nhất

| Tuỳ chọn | Ý nghĩa ngắn gọn | Giá trị phổ biến (Vite / Web) |
| --- | --- | --- |
| `strict` | Bật toàn bộ nhóm kiểm tra nghiêm ngặt (`strictNullChecks`...) | `true` |
| `target` | Phiên bản JS mà mã nguồn nhắm tới (tính năng nào cần biên dịch hạ cấp) | `"ES2022"` hoặc `"ESNext"` |
| `module` | Hệ thống module đầu ra (ESM hay CommonJS) | `"ESNext"` |
| `moduleResolution` | Cách TS tìm file khi bạn viết `import ... from '...'` | `"bundler"` (Vite) / `"nodenext"` (Node) |

### Ghi chú quan trọng khi dùng Vite

Trong dự án Vite + Vue/React, Vite lo phần biến đổi `.ts` thành `.js` khi build, nên trong `tsconfig.json` thường bật **`"noEmit": true`** để `tsc` chỉ làm đúng một nhiệm vụ: **kiểm tra lỗi kiểu** mà không xuất thêm file `.js` rác vào thư mục `src/`.

## 3. Cú pháp

### 3.1. Type-only Imports và Exports

**Lớp 1. Cú pháp tổng quát**

```ts
import type { <TypeName> } from '<modulePath>'
import { <runtimeFn>, type <InlineType> } from '<modulePath>'
export type { <TypeName> }
```

> **Ký hiệu lạ lần đầu gặp:** từ khoá `type` đặt ngay sau `import`/`export` (hoặc đặt trước từng tên trong dấu `{}`) đánh dấu rõ đây là **type-only** — sẽ biến mất hoàn toàn ở bản JavaScript chạy trên trình duyệt.

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `import type { ... }` | Toàn bộ danh sách trong `{}` chỉ dùng cho kiểu | Khi chỉ lấy kiểu | cú pháp ESM/TS |
| `type <InlineType>` | Đánh dấu riêng 1 kiểu khi import chung với hàm/biến thật | Khi trộn lẫn | modifier inline |
| `export type { ... }` | Re-export kiểu mà không tạo liên kết runtime | Nên dùng | cú pháp export TS |

**Đọc từ trái sang phải**

```
import { fetchUsers, type User } from '@/api/userApi'
│        │           │    │           └─ đường dẫn alias trỏ tới src/api/userApi
│        │           │    └─ chỉ import kiểu User (bị xoá khi chạy)
│        │           └─ đánh dấu type-only inline
│        └─ hàm chạy thật lúc runtime
└─ từ khoá import chuẩn ES Module
```

**Lớp 3a. Ví dụ tối thiểu** (tách file `types.ts` và file sử dụng)

```ts
// types/user.ts
export interface User {
  id: number
  name: string
}

// services/greeting.ts
import type { User } from '../types/user'

export function greet(user: User): string {
  return `Hello, ${user.name}`
}
```

**Lớp 3b. Ví dụ thực tế** (import trộn hàm runtime và type trong cùng module)

```ts
// api/postApi.ts
export interface Post {
  id: number
  title: string
}

export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return (await res.json()) as Post[]
}

// consumer.ts
import { fetchPosts, type Post } from './api/postApi'

export async function getFirstTitle(): Promise<string> {
  const posts: Post[] = await fetchPosts()
  return posts[0]?.title ?? 'Untitled'
}
```

### 3.2. Cấu trúc `tsconfig.json` cơ bản cho dự án frontend

**Lớp 1. Cú pháp tổng quát**

```json
{
  "compilerOptions": {
    "target": "<jsVersion>",
    "module": "<moduleSystem>",
    "moduleResolution": "<resolutionMode>",
    "strict": true,
    "noEmit": true
  },
  "include": ["<srcFolder>"]
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `compilerOptions` | Nhóm thiết lập hành vi của trình biên dịch `tsc` | Có | object JSON |
| `strict` | Bật toàn bộ kiểm tra nghiêm ngặt | Rất khuyên dùng | `boolean` |
| `noEmit` | Chỉ kiểm tra kiểu, không ghi file `.js` ra đĩa | Nên bật với Vite | `boolean` |
| `include` | Danh sách thư mục/file TS cần quét kiểm tra | Có | `string[]` |

**Đọc từ trái sang phải**

```
"paths": { "@/*": ["./src/*"] }
│          │      └─ trỏ thực tế vào thư mục src/ trên ổ đĩa
│          └─ mọi import bắt đầu bằng "@/"
└─ khai báo đường dẫn rút gọn (alias) cho TypeScript hiểu
```

**Lớp 3a. Ví dụ tối thiểu** (`tsconfig.json` gọn nhẹ cho bài tập TS)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

**Lớp 3b. Ví dụ thực tế** (bổ sung `paths` alias và `isolatedModules`)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "isolatedModules": true,
    "noEmit": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.vue"]
}
```

## 4. Lỗi thường gặp

### Lỗi 1. Dùng `import type` cho một `class` hoặc `enum` lại đem gọi lúc runtime

```ts
// ❌ Sai: 'UserService' cannot be used as a value because it was imported using 'import type'
// import type { UserService } from './userService'
// const service = new UserService()

// ✅ Đúng: class, hàm, hằng số và enum dùng lúc chạy phải import thường
import { UserService } from './userService'
const service = new UserService()
console.log(service)
```

**Vì sao:** `import type` bảo trình biên dịch xoá sạch định danh khi xuất JS, nên bất cứ thứ gì được dùng như giá trị (sau `new`, gọi hàm, đọc thuộc tính) đều không được gắn `import type`.

### Lỗi 2. Tắt `strict: false` để "né" lỗi đỏ tạm thời

```json
// ❌ Không nên: tắt strict làm mất giá trị cốt lõi của TypeScript
{
  "compilerOptions": {
    "strict": false
  }
}

// ✅ Đúng: giữ strict: true ngay từ đầu dự án
{
  "compilerOptions": {
    "strict": true
  }
}
```

**Vì sao:** Khi tắt `strict`, `null`/`undefined` lọt qua dễ dàng và tham số hàm âm thầm mất kiểu an toàn, khiến bug chỉ lộ ra khi người dùng thật gặp sự cố.

### Lỗi 3. Khai báo `paths` trong `tsconfig.json` nhưng quên cấu hình alias ở Vite

```ts
// Chỉ sửa tsconfig.json thì editor hết báo đỏ, nhưng khi chạy Vite sẽ lỗi không tìm thấy module '@/...'
// ✅ Cần cấu hình đồng bộ alias '@' trong vite.config.ts (resolve.alias)
export const aliasNote = 'Sync tsconfig paths with bundler config'
```

**Vì sao:** `tsconfig.json` chỉ giúp **editor và `tsc`** hiểu đường dẫn `@/`. Lúc chạy app thật, Vite cần cấu hình `resolve.alias` tương ứng để biết đường nạp file.

### Lỗi 4. Đặt `"moduleResolution"` không khớp với môi trường chạy

```json
// ❌ Dễ lỗi resolve gói npm mới khi dùng Vite
{
  "compilerOptions": {
    "module": "CommonJS",
    "moduleResolution": "classic"
  }
}

// ✅ Đúng cho dự án Vite hiện đại
{
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "bundler"
  }
}
```

**Vì sao:** Cách tìm file của dự án frontend qua bundler khác với Node.js cũ; chọn đúng `"bundler"` giúp import các gói npm hiện đại hoạt động trơn tru.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu bài (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **`import type`** / **`export type`** (hoặc inline `type`) cho các kiểu dữ liệu để bundler đơn lẻ (Vite/esbuild) xoá sạch an toàn.
- **`tsconfig.json`** điều khiển cách `tsc` và editor kiểm tra kiểu cho toàn dự án.
- Luôn bật **`"strict": true`** ở dự án mới để tận dụng trọn vẹn khả năng bắt lỗi sớm.
- Dự án Vite thường dùng `"module": "ESNext"`, `"moduleResolution": "bundler"`, `"isolatedModules": true`, và `"noEmit": true`.
- Khi thêm đường dẫn rút gọn `paths` (như `@/*`), nhớ cấu hình alias tương ứng ở bundler (`vite.config.ts`).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu chính thức của TypeScript. Bạn hãy mở các trang dưới đây để đối chiếu:

- [TypeScript Handbook: Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html): đối chiếu mục *Type-Only Imports and Exports* (`import type`, inline `type`, `export type`).
- [TypeScript TSConfig Reference](https://www.typescriptlang.org/tsconfig/): đối chiếu chi tiết các tuỳ chọn `strict`, `target`, `module`, `moduleResolution`, `noEmit`, và `paths`.

Bài tiếp theo: **12. Định kiểu dữ liệu API thực tế (tổng hợp Part A với `fetch`/JSONPlaceholder)**.
