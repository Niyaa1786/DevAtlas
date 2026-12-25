---
title: "Giới thiệu Vue 3, cài đặt dự án và cấu trúc file .vue (<script setup>)"
navTitle: "Introduction"
level: core
course: vue
part: "Part A: Vue cơ bản"
order: 1
goals:
  - "Hiểu Vue 3 là gì và vì sao Single-File Component (.vue) giúp xây dựng giao diện dễ bảo trì."
  - "Tạo được dự án Vue 3 + TypeScript bằng Vite thông qua lệnh create-vue và khởi động bằng createApp()."
  - "Viết được component đầu tiên đúng chuẩn với <script setup lang=\"ts\">, <template> và <style scoped>."
docs:
  - label: "Vue.js: Introduction"
    url: "https://vuejs.org/guide/introduction.html"
  - label: "Vue.js: Quick Start"
    url: "https://vuejs.org/guide/quick-start.html"
  - label: "Vue.js: Creating a Vue Application"
    url: "https://vuejs.org/guide/essentials/application.html"
  - label: "Vue.js: <script setup>"
    url: "https://vuejs.org/api/sfc-script-setup.html"
quiz:
  - question: "Lệnh nào tạo một dự án Vue 3 mới dùng Vite theo tài liệu chính chủ?"
    options: ["npm install vue-cli", "npm create vue@latest", "npm init vue-app", "npx vue-start"]
    answer: 1
    explanation: "Vue 3 dùng công cụ chính thức create-vue qua lệnh npm create vue@latest để khởi tạo dự án trên nền Vite."
  - question: "Ứng dụng Vue có hiển thị lên trình duyệt không nếu bạn chỉ gọi createApp(App) mà quên .mount('#app')?"
    options: ["Có, Vue tự gắn vào thẻ body", "Có, Vue tự tìm thẻ div đầu tiên", "Không, ứng dụng chỉ được render sau khi gọi .mount()", "Tự động báo lỗi cú pháp khi build"]
    answer: 2
    explanation: "Theo tài liệu chính chủ, application instance không render bất kỳ thứ gì cho tới khi .mount() được gọi kèm selector hoặc phần tử DOM đích."
  - question: "Ưu điểm chính của <script setup lang=\"ts\"> so với <script> thường trong file .vue là gì?"
    options: ["Thay thế hoàn toàn thẻ <template>", "Tự động đưa biến, hàm và component import ở top-level ra dùng trong <template> mà không cần return", "Biến mọi CSS thành scoped", "Cho phép gọi API mà không cần async/await"]
    answer: 1
    explanation: "<script setup> là syntactic sugar lúc biên dịch cho Composition API: code gọn hơn, suy luận kiểu TypeScript tốt hơn và không phải viết return thủ công."
---

## 1. Mục tiêu bài học

- **Hiểu** Vue 3 là gì và vì sao dự án frontend dùng framework thay cho thao tác DOM thủ công.
- **Tạo** được dự án Vue 3 + TypeScript bằng `npm create vue@latest` và nắm cách `createApp(App).mount('#app')` khởi động ứng dụng.
- **Viết** được Single-File Component (`.vue`) đầu tiên với `<script setup lang="ts">`, `<template>` và `<style scoped>`.

## 2. Giải thích

### Vue 3 là gì?

**Vue** là một JavaScript framework dùng để xây dựng giao diện web (UI). Thay vì bạn tự viết hàng chục dòng `document.querySelector` và `innerText` mỗi khi dữ liệu thay đổi, bạn chỉ cần mô tả giao diện sẽ trông như thế nào ứng với từng dữ liệu; Vue tự cập nhật DOM khi dữ liệu đổi.

Hãy tưởng tượng việc xây một ngôi nhà. Làm bằng HTML/JS thuần giống như bạn tự trộn vữa, xếp từng viên gạch và mỗi lần muốn đổi màu tường lại phải tháo ra sơn lại bằng tay. **Vue** giống như **hệ thống nhà lắp ghép theo mô-đun**: mỗi phòng (header, danh sách user, nút bấm) là một **component** độc lập, có sẵn cấu trúc, logic và màu sơn riêng; khi cần tái sử dụng hoặc sửa đổi, bạn chỉ động tới đúng mô-đun đó.

### Vì sao dùng Vue thay vì HTML/JS thuần?

Với một trang tĩnh vài dòng chữ, HTML/JS thuần hoàn toàn đủ. Nhưng khi ứng dụng có nhiều màn hình, danh sách dữ liệu động (User, Post, Todo), form nhập liệu và trạng thái loading/error, thao tác DOM thủ công rất nhanh trở nên rối rắm và dễ sót cập nhật. Vue giải quyết bằng hai cơ chế cốt lõi: **declarative rendering** (giao diện bám theo dữ liệu) và **Single-File Component** (gom HTML, logic, CSS của một khối UI vào chung một file `.vue`).

Trong khoá học này, chúng ta chỉ dùng **Composition API** với `<script setup lang="ts">` (chuẩn khuyến nghị cho dự án Vue 3 hiện đại, kết hợp tốt nhất với TypeScript). *Options API* là cách viết cũ hơn và không dùng trong phần Cơ bản.

### So sánh nhanh

| Việc cần làm | HTML / JS thuần | Vue 3 (SFC + `<script setup>`) |
| --- | --- | --- |
| Hiển thị biến lên màn hình | Tự tìm element rồi gán `.textContent` | Viết `{{ variableName }}` trong `<template>` |
| Gom UI + logic + CSS | Thường tách 3 nơi xa nhau | Nằm chung 1 file `.vue`, có `<style scoped>` |
| Tái sử dụng khối giao diện | Copy-paste HTML hoặc ghép chuỗi | Tách thành component rồi import dùng lại |
| Kiểm tra kiểu với TypeScript | Phải tự cấu hình thủ công | Hỗ trợ sẵn với `<script setup lang="ts">` |

### Yêu cầu môi trường và cài đặt dự án

Trước khi tạo dự án, máy cần cài **Node.js** phiên bản mới (tài liệu chính chủ của Vue hiện yêu cầu `^22.18.0 || >=24.12.0`). Kiểm tra nhanh trong terminal:

```bash
node -v
```

> Lưu ý: Bạn có thể nhúng Vue qua CDN không cần bước build cho demo nhỏ, nhưng dự án thực tế với TypeScript và file `.vue` luôn dùng **Vite** thông qua công cụ chính thức `create-vue`.

## 3. Cú pháp

### 3.1. Tạo dự án Vue 3 bằng `create-vue`

**Lớp 1. Cú pháp tổng quát**

```bash
npm create vue@latest
cd <projectName>
npm install
npm run dev
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `npm create vue@latest` | Tải và chạy `create-vue` (bộ khởi tạo chính thức dùng Vite) | Có | lệnh terminal |
| `<projectName>` | Tên thư mục dự án bạn đặt khi CLI hỏi | Có | chuỗi không dấu, viết thường |
| `npm install` | Cài toàn bộ thư viện khai báo trong `package.json` | Có | lệnh terminal |
| `npm run dev` | Chạy server phát triển cục bộ có Hot Module Replacement | Có | lệnh terminal |

> **Ký hiệu lạ lần đầu gặp:** *HMR (Hot Module Replacement)* là tính năng của Vite giúp trình duyệt cập nhật ngay khi bạn lưu file mà không cần tải lại toàn bộ trang. Trong lúc `create-vue` hỏi tuỳ chọn, hãy bật **TypeScript** (`Yes`); các mục Router/Pinia sẽ học riêng ở Part B và Part C.

**Lớp 3a. Ví dụ tối thiểu** (tạo project và chạy lên)

```bash
npm create vue@latest
# Chọn: Project name = todo-demo, Add TypeScript? = Yes
cd todo-demo
npm install
npm run dev
```

**Lớp 3b. Ví dụ thực tế** (cấu trúc thư mục chính sau khi khởi tạo)

```text
todo-demo/
├─ index.html        # chứa thẻ <div id="app"></div> để Vue gắn vào
├─ package.json      # danh sách dependency và script (dev, build)
├─ tsconfig.json     # cấu hình TypeScript
└─ src/
   ├─ main.ts        # điểm vào khởi tạo ứng dụng bằng createApp()
   ├─ App.vue        # root component (thành phần gốc)
   └─ components/    # thư mục chứa các component con
```

### 3.2. Khởi động ứng dụng với `createApp()` và `.mount()`

Mọi ứng dụng Vue bắt đầu từ một file điểm vào (thường là `src/main.ts`). File này tạo ra **application instance** từ component gốc rồi gắn vào thẻ HTML trong `index.html`.

**Lớp 1. Cú pháp tổng quát**

```ts
import { createApp } from 'vue'
import <RootComponent> from './<RootComponent>.vue'

const <appName> = createApp(<RootComponent>)
<appName>.mount('<cssSelector>')
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `createApp` | Hàm của Vue tạo một *application instance* mới | Có | hàm |
| `<RootComponent>` | Component gốc bao bọc toàn bộ cây giao diện (thường là `App`) | Có | component Vue |
| `<appName>` | Tên biến giữ instance để cấu hình thêm nếu cần | Có (hoặc nối chuỗi `.mount()`) | tên biến |
| `.mount('<cssSelector>')` | Gắn ứng dụng vào phần tử DOM thật trong `index.html` | Có | `string` (CSS selector) |

**Đọc từ trái sang phải**

```
createApp(App).mount('#app')
│         │    │     └─ CSS selector trỏ tới <div id="app"></div> trong index.html
│         │    └─ lệnh bắt đầu render giao diện lên DOM thật
│         └─ component gốc (App.vue)
└─ hàm tạo một ứng dụng Vue mới
```

**Lớp 3a. Ví dụ tối thiểu** (dạng nối chuỗi gọn)

```ts
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

**Lớp 3b. Ví dụ thực tế** (tách biến `app` để dễ gắn plugin sau này như Router hoặc Pinia)

```ts
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'

// Tạo instance trước, gắn plugin ở đây (sẽ học ở Part B & C)
const app = createApp(App)

app.mount('#app')
```

> Ghi chú: Với cấu hình nâng cao như `app.config.errorHandler` hoặc viết plugin riêng, xem thêm ở Part D (Nâng cao) hoặc trang tài liệu `Creating a Vue Application`.

### 3.3. Cấu trúc Single-File Component (`.vue`)

Mỗi file `.vue` gói gọn 3 phần độc lập: logic (`<script setup lang="ts">`), giao diện (`<template>`) và kiểu dáng (`<style scoped>`).

**Lớp 1. Cú pháp tổng quát**

```vue
<script setup lang="ts">
const <valueName> = '<sampleText>'
</script>

<template>
  <section class="<className>">
    <h1>{{ <valueName> }}</h1>
  </section>
</template>

<style scoped>
.<className> {
  color: <colorValue>;
}
</style>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Giá trị cho phép |
| --- | --- | --- | --- |
| `<script setup lang="ts">` | Nơi viết logic TypeScript; biến/hàm top-level dùng thẳng được trong `<template>` | Nên có | khối TS |
| `<template>` | Khai báo cấu trúc HTML của component | Có (nếu có UI) | cú pháp template Vue |
| `{{ <valueName> }}` | Hiển thị giá trị biến ra màn hình (*interpolation*) | Tuỳ nhu cầu | biểu thức JS/TS |
| `<style scoped>` | CSS chỉ áp dụng riêng cho component hiện tại, tránh rò rỉ | Tuỳ chọn | CSS |

> **Ký hiệu lạ lần đầu gặp:** dấu ngoặc nhọn đôi `{{ ... }}` gọi là *mustache syntax* (text interpolation) — Vue thay phần bên trong bằng giá trị của biến. Thuộc tính `scoped` giúp CSS bạn viết trong file này không vô tình làm đổi màu nút ở component khác.

**Lớp 3a. Ví dụ tối thiểu**

```vue
<!-- src/App.vue -->
<script setup lang="ts">
const greeting = 'Hello Vue 3'
</script>

<template>
  <h1>{{ greeting }}</h1>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hiển thị thẻ thông tin User có kiểu TypeScript rõ ràng)

```vue
<!-- src/components/UserCard.vue -->
<script setup lang="ts">
interface User {
  id: number
  name: string
  role: string
}

// Dữ liệu User mẫu (chưa có reactivity, học ở bài 03)
const currentUser: User = { id: 1, name: 'Leanne Graham', role: 'Frontend Engineer' }
</script>

<template>
  <article class="user-card">
    <h2>{{ currentUser.name }}</h2>
    <p>{{ currentUser.role }}</p>
  </article>
</template>

<style scoped>
.user-card { padding: 16px; border: 1px solid #eaeaea; border-radius: 8px; }
</style>
```

## 4. Lỗi thường gặp

### Lỗi 1. Sai selector trong `.mount()`

```ts
// ❌ Sai: thiếu dấu # nên Vue tìm thẻ <app> thay vì id="app"
createApp(App).mount('app')

// ✅ Đúng: phải khớp với <div id="app"></div> trong index.html
createApp(App).mount('#app')
```

**Vì sao:** `.mount()` nhận một CSS selector (giống `document.querySelector`). Thiếu `#` khiến Vue không tìm thấy nơi để gắn giao diện.

### Lỗi 2. Quên gọi `.mount()`

```ts
// ❌ Sai: tạo app instance nhưng không gắn vào DOM
import { createApp } from 'vue'
import App from './App.vue'

createApp(App)

// ✅ Đúng
const app = createApp(App)
app.mount('#app')
```

**Vì sao:** Ứng dụng Vue chỉ bắt đầu render sau khi `.mount()` được gọi; nếu quên, trang web sẽ trắng tinh dù không có lỗi cú pháp.

### Lỗi 3. Quên thuộc tính `setup` hoặc viết `export default` trong `<script setup>`

```vue
<!-- ❌ Sai: thiếu `setup` nên biến không tự lộ ra template -->
<script lang="ts">
const title = 'Todo List'
</script>

<!-- ✅ Đúng: dùng <script setup lang="ts"> -->
<script setup lang="ts">
const title = 'Todo List'
</script>
```

**Vì sao:** Chỉ khi có từ khoá `setup`, Vue mới tự biên dịch biến, hàm và import ở cấp cao nhất ra cho `<template>` dùng trực tiếp.

### Lỗi 4. Viết `<style>` không có `scoped` khi muốn style riêng

```vue
<!-- ❌ Sai: ảnh hưởng tới TẤT CẢ thẻ h2 trong toàn bộ ứng dụng -->
<style>
h2 {
  color: red;
}
</style>

<!-- ✅ Đúng: chỉ áp dụng trong file component này -->
<style scoped>
h2 {
  color: red;
}
</style>
```

**Vì sao:** Mặc định CSS trong file `.vue` là global. Thêm `scoped` giúp Vue tự gắn thuộc tính định danh riêng cho từng component.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Vue 3 là framework xây dựng UI theo mô hình component: dữ liệu đổi, giao diện tự cập nhật.
- Khởi tạo dự án chuẩn bằng `npm create vue@latest` (dùng Vite, bật TypeScript; yêu cầu Node.js `^22.18.0 || >=24.12.0`).
- Điểm vào `src/main.ts` luôn tạo instance bằng `createApp(App)` và gắn lên DOM thật bằng `.mount('#app')`.
- Mỗi file `.vue` (SFC) gom `<script setup lang="ts">`, `<template>` và `<style scoped>` vào một nơi.
- Dùng `<script setup lang="ts">` để biến và hàm tự dùng được trong `<template>` mà không cần `return`.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue 3. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue.js: Introduction](https://vuejs.org/guide/introduction.html): đối chiếu định nghĩa Vue, declarative rendering và Single-File Component ở mục 2.
- [Vue.js: Quick Start](https://vuejs.org/guide/quick-start.html): đối chiếu yêu cầu Node.js và quy trình tạo dự án bằng `npm create vue@latest` ở mục 3.1.
- [Vue.js: Creating a Vue Application](https://vuejs.org/guide/essentials/application.html): đối chiếu cách dùng `createApp()`, root component và `.mount('#app')` ở mục 3.2.
- [Vue.js: `<script setup>`](https://vuejs.org/api/sfc-script-setup.html): đối chiếu cơ chế và lợi ích của `<script setup>` ở mục 3.3.

Bài tiếp theo: **02. Cú pháp Template (`template syntax`)**. Nâng cao (tuỳ chọn): tạo plugin và tuỳ chỉnh app instance nâng cao, xem Part D.
