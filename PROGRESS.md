# NHẬT KÝ CÔNG VIỆC DỰ ÁN

(Đây là ghi chú để đổi chat/account vẫn làm tiếp được. Không phải tính năng của website.)

## Phiên bản đã cài

- Node.js: `v24.21.0`, npm: `11.19.0` (máy hiện chưa cài `pnpm`, dùng `npm.cmd` / `npx.cmd`)
- `vue`: `^3.5.48`
- `vue-router`: `^4.6.5` (giữ Vue Router 4 theo AGENT.md)
- `vite`: `^8.4.4`, `@vitejs/plugin-vue`: `^6.1.2`
- `typescript`: `^6.0.3`, `vue-tsc`: `^3.4.3`, `@vue/tsconfig`: `^0.9.1`, `@types/node`: `^26.6.12`
- `tailwindcss`: `^4.3.5`, `@tailwindcss/vite`: `^4.3.5` (CSS-first config, `@custom-variant dark`)
- `shadcn-vue` CLI: `2.9.0` (cài 14 component: `button`, `tabs`, `accordion`, `alert`, `command`, `tooltip`, `sonner`, `sheet`, `table`, `radio-group`, `card`, `scroll-area`, `collapsible`, `badge` + phụ thuộc `dialog`)
- `reka-ui`: `^2.12.0`, `vue-sonner`: `^2.1.0`, `cn`: `^0.5.2`, `class-variance-authority`: `^0.7.1`
- `@lucide/vue`: `^1.94.0` (CLI shadcn-vue@2.9.0 tự cài và import gói này; `lucide-vue-next@^1.0.0` đã deprecated)
- `@vueuse/core`: `^15.1.0`
- `@fontsource-variable/geist`: `^5.3.1` (có subset `vietnamese`)
- `@fontsource-variable/geist-mono`: `^5.3.1` (có subset `vietnamese`)
- `shiki`: `^4.6.1` (fine-grained bundle: `shiki/core` + `shiki/engine/javascript`, theme `github-dark-default`, 9 ngôn ngữ web)
- `markdown-it`: `^15.1.1`, `@types/markdown-it`: `^14.2.0`

*(Chưa cài `axios`, `zod`, `pinia`, `fuse.js` — sẽ cài đúng giai đoạn cần dùng.)*

## Đã xong

- **Khởi tạo tài liệu dự án** (`dad3f42`): `AGENT.md`, `ROADMAP.md`, `PROGRESS.md`, `README.md`, `.gitignore`.
- **Bài mẫu chuẩn (nội dung `.md`)** (`6f6e3ee`):
  - `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` — đủ 7 mục theo khuôn AGENT.md mục 4, 5, 7 (3 mục tiêu, giải thích có ví von đời thường + bảng so sánh + cài đặt, 2 mục cú pháp 3 lớp + sơ đồ đọc từ trái sang phải, 4 lỗi thường gặp, 3 câu Quiz trong frontmatter, tóm tắt, 3 link Đối chiếu tài liệu chính chủ).
- **Giai đoạn 1: Dựng khung dự án** (`cfa3515`, checkpoint `fecd889`):
  - Vite + Vue 3 + TypeScript `strict: true`, Tailwind CSS v4, font Geist Sans/Mono, 14 component `shadcn-vue`, `src/styles/tokens.css`, `useTheme.ts`, `tracks.ts`, 3 `meta.ts` mẫu (`javascript`, `vue`, `axios-zod`), `useContent.ts`, router, Navbar/Sidebar/SearchCommand, `Home`/`TrackHome`/`CourseHome`.
- **Giai đoạn 2: Component đặc thù & pipeline render `.md`**:
  - `src/types/content.ts`: bổ sung types (`DocLink`, `QuizItem`, `LessonFrontmatter`, `TocItem`, `BreakdownRow`, `LessonBlock`, `LoadedLesson`).
  - `src/lib/frontmatter.ts`: parser YAML frontmatter thuần TypeScript (không thêm thư viện ngoài danh sách cho phép), hỗ trợ CRLF/LF, inline array, block list scalar/object.
  - `src/lib/slugify.ts`: tạo slug anchor tiếng Việt không trùng lặp cho heading `h2`/`h3`.
  - `src/lib/shiki.ts`: singleton Shiki fine-grained bundle (`shiki/core` + `createJavaScriptRegexEngine`, không có WASM, không kéo 200+ ngôn ngữ thừa), theme `github-dark-default`, hỗ trợ sentinel tô màu riêng placeholder `<placeholderName>` ở Lớp 1 (kể cả `axios.get<<DataType>>`) mà không ảnh hưởng generic thật (`<User[]>`).
  - `src/lib/markdown.ts`: parse `.md` bằng `markdown-it` (`html: false`) thành chuỗi `LessonBlock` có kiểu (`heading`, `code`, `breakdown`, `table`, `callout`, `quiz-slot`, `html`), tự trích TOC `h2`/`h3`, mở link ngoài ở tab mới an toàn.
  - `src/composables/useLessons.ts`: lazy-load `src/content/*/*/*/lessons/*.md` bằng `import.meta.glob(..., { query: '?raw', import: 'default' })` kèm cache bộ nhớ.
  - `src/components/CodeBlock.vue`: nền `#0F0F10` cả 2 theme, thanh tiêu đề ngôn ngữ + badge `Template` cho Lớp 1, nút Copy bằng `@vueuse/core` `useClipboard` đổi sang `"Đã copy!"` + icon Check trong 1.5s, cuộn ngang trên mobile, hỗ trợ chế độ sơ đồ `Sơ đồ`.
  - `src/components/SyntaxBreakdown.vue`: dùng shadcn `Table` cho bảng giải phẫu Lớp 2 (`Phần | Ý nghĩa | Bắt buộc? | Kiểu`), hỗ trợ kèm sơ đồ "Đọc từ trái sang phải".
  - `src/components/Quiz.vue`: dùng shadcn `Card`, `RadioGroup`, `Button`, `Alert`, `Badge`; chấm tại chỗ kèm giải thích và nút "Làm lại". **Không lưu điểm/trạng thái**.
  - `src/components/DocsReference.vue`: dùng shadcn `Card` hiển thị thẻ "Đối chiếu tài liệu chính chủ" từ frontmatter `docs`.
  - `src/components/LessonLayout.vue`: bố cục 3 cột cho bài học (content max 720px + TOC phải 200px sticky có `IntersectionObserver` scroll-spy + slot breadcrumb/docs + điều hướng "← Bài trước" / "Bài tiếp theo →").
  - `src/views/Lesson.vue`: kết nối pipeline render thật bài mẫu `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` (fallback thông báo sạch cho bài chưa viết `.md`).
  - `src/styles/tokens.css`: bổ sung styling thống nhất cho `.lesson-prose`, `.lesson-callout`, `.code-block-body` và `.code-placeholder`.
  - `src/views/Home.vue` & `src/content/frontend/libraries/axios-zod/meta.ts`: cập nhật nhãn dẫn tới bài mẫu `01-intro`.
  - **Kiểm thử**:
    - `vue-tsc -b && vite build`: pass sạch, 0 lỗi TS, 0 cảnh báo Vite (`01-intro` tách riêng chunk `4.60 kB` gzip; các grammar Shiki split gọn).
    - Script kiểm tra parser qua Vite SSR (`parseLessonMarkdown` + `highlightCode`) trên `01-intro.md`: parse đúng frontmatter (3 goals, 3 docs, 3 quiz), 17 mục TOC tiếng Việt, 12 code block (đúng 2 block `template=true`, 1 block `diagram=true`), 7/7 placeholder Lớp 1 được bọc `.code-placeholder`, code generic thật `<User[]>` không bị đánh dấu nhầm, 2 bảng `SyntaxBreakdown`, 1 bảng so sánh, 3 callout, 1 `quiz-slot`.
    - Probe HTTP server phục vụ `dist/` tại `/frontend/libraries/axios-zod/01-intro`: trả `200 OK`.

- **Giai đoạn 3 — Course `vue` / Part A: Vue cơ bản**:
  - `src/content/frontend/frameworks/vue/lessons/01-intro-setup.md` (`b680fac`) — đủ 7 mục theo khuôn, 4 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/02-template-syntax.md` (`8653c3c`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/03-reactivity.md` (`a9eb1ce`) — đủ 7 mục theo khuôn, link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/04-computed-watch.md` (`3690ac3`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/05-conditional-list.md` (`b452ec8`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/06-events-forms.md` (`914c62d`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/07-components-props-emit.md` (`43a9ac8`) — đủ 7 mục theo khuôn, 3 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/08-slots.md` (`f457a31`) — đủ 7 mục theo khuôn, 1 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/09-lifecycle.md` (`748079b`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/10-composables.md` (`f3c46ac`) — đủ 7 mục theo khuôn, link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/11-provide-inject.md` (`d203ee7`) — đủ 7 mục theo khuôn, 2 link `vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/12-typing-vue-ts.md` (`67f45ae`) — đủ 7 mục theo khuôn, hoàn tất **12/12 bài Part A: Vue cơ bản**.
  - `src/content/frontend/frameworks/vue/lessons/13-router-setup.md` (`6243193`) — đủ 7 mục theo khuôn, 2 link `router.vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/14-dynamic-routes.md` (`085e16f`) — đủ 7 mục theo khuôn, 2 link `router.vuejs.org`.
  - `src/content/frontend/frameworks/vue/lessons/15-nested-routes.md` — đủ 7 mục theo khuôn (288 dòng, ví von búp bê Nga, bảng so sánh Flat vs Nested, 2 mục cú pháp 3 lớp: `children` + `<RouterView />` lồng nhau + sơ đồ đọc từ trái sang phải, 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 2 link `router.vuejs.org`). Verified qua Vite SSR parser.
  - `src/content/frontend/frameworks/vue/lessons/17-navigation-guards.md` (chưa commit) — đủ 7 mục theo khuôn (ví von sân bay, bảng vị trí đặt guard + bảng giá trị trả về, 5 mục cú pháp 3 lớp: `beforeEach`, `meta` + `RouteMeta` typing, `afterEach`, `beforeEnter`, `onBeforeRouteLeave` + thứ tự chạy, 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 1 link `router.vuejs.org`). Đã đối chiếu trang docs; `next` được ghi là deprecated (theo docs: từ Vue Router 5.0.3), bài chỉ dạy cách `return`. Phần ít dùng (`beforeResolve`, guard Options API, `inject()` trong guard) chỉ nhắc trong mục Đối chiếu.
  - `src/content/frontend/frameworks/vue/lessons/18-lazy-loading-routes.md` (chưa commit) — đủ 7 mục theo khuôn (ví von cặp sách đi học, bảng so sánh import tĩnh vs lazy, 2 mục cú pháp 3 lớp: `component: () => import(...)` + `defineAsyncComponent`, 1 mục "Biết thêm" về `manualChunks`, 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 1 link `router.vuejs.org`). Đã đối chiếu trang docs. Cần kiểm tra lại với tài liệu Vue: phần `defineAsyncComponent` (tuỳ chọn loading/error) và việc dùng `router.onError()` để bắt lỗi tải chunk.

## Đang làm

- Đã hoàn tất 2 bài trong lượt này (`17`, `18`). Tổng tiến độ course `vue`: **12/12 Part A (Vue cơ bản)** + **5/6 Part B (Vue Router)** = **17/30 bài**. Bài `16-navigation` của Part B vẫn chưa viết.

## Bước tiếp theo

- **Giai đoạn 3 (tiếp tục Vue / Part B: Vue Router)**: còn `16-navigation` (`RouterLink`, `useRouter`). Sau đó sang **Part C: Pinia**, bắt đầu từ `19-pinia-intro`.
- Danh sách bài không còn gõ tay trong `meta.ts`. `loadCourseMeta` đọc `lessons/*.md` (chỉ frontmatter) và điền `parts[].lessons`. Thêm bài mới chỉ cần tạo file `.md`, không sửa `meta.ts`.
  - Lưu ý: khi chuyển sang Giai đoạn 3 các course khác, nhớ đồng bộ thứ tự `ROADMAP.md` (`axios-zod` từ `02-http-methods` → `javascript` → `typescript` → `vue` → `tailwindcss`). Frontmatter `part` của bài phải khớp `title` Part trong `meta.ts`.
- **Cải tiến nhỏ cần duyệt cho `src/lib/shiki.ts`**: ở bài `vue/01-intro-setup.md`, code block Lớp 1 ngôn ngữ `vue` có các thẻ thật `<template>`, `<h1>` hiện cũng khớp regex `/<([a-zA-Z][a-zA-Z0-9]*)>/g` của `preparePlaceholders()`. Chưa sửa vì quy tắc lượt này chỉ tạo/sửa file bài đang làm — có thể bổ sung danh sách bỏ qua thẻ HTML/Vue ở lượt bảo trì riêng.
- **Giai đoạn 4**: `Cheatsheet` (`CheatsheetCard.vue` + `cheatsheet.ts`), `Playground` (Axios + Zod gọi API thật), tìm kiếm `Fuse.js` xuyên nội dung bài, và deploy Vercel.

## Quyết định / lưu ý phát sinh

- **Shiki fine-grained bundle**: chuyển từ `import { createHighlighter } from 'shiki'` sang `shiki/core` + `shiki/engine/javascript` + import động riêng từng grammar (`typescript`, `tsx`, `javascript`, `jsx`, `vue`, `html`, `css`, `json`, `bash`) và theme `github-dark-default`. Loại bỏ hoàn toàn WASM chunk và 200+ ngôn ngữ thừa.
- **Không dùng thư viện ngoài danh sách cho phép**: frontmatter parser viết tay gọn nhẹ trong `src/lib/frontmatter.ts` thay vì cài `gray-matter`/`js-yaml`.
- **Icon package**: giữ nhất quán `@lucide/vue` (được `shadcn-vue@2.9.0` sử dụng). Chưa gỡ `lucide-vue-next` khỏi `package.json` cho đến khi bạn xác nhận.
- **PowerShell**: chạy `npm.cmd` / `npx.cmd` do execution policy chặn `npm.ps1`.
- **Commit `.git` / mạng trong sandbox**: chạy `npm.cmd install` và `git commit` ngoài sandbox.
