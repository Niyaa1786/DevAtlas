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
- `reka-ui`: `^2.12.0`, `vue-sonner`: `^2.1.0`, `cn`: `^0.5.2`, `class-variance-authority`: `^0.7.1` (bổ sung cho `alert`, `badge`, `button`)
- `@lucide/vue`: `^1.94.0` (CLI shadcn-vue@2.9.0 tự cài và import gói này; `lucide-vue-next@^1.0.0` đã deprecated)
- `@vueuse/core`: `^15.1.0`
- `@fontsource-variable/geist`: `^5.3.1` (có subset `vietnamese`)
- `@fontsource-variable/geist-mono`: `^5.3.1` (có subset `vietnamese`)

*(Chưa cài `axios`, `zod`, `pinia`, `shiki`, `fuse.js`, `markdown-it` — sẽ cài đúng giai đoạn cần dùng.)*

## Đã xong

- **Khởi tạo tài liệu dự án** (`dad3f42`): `AGENT.md`, `ROADMAP.md`, `PROGRESS.md`, `README.md`, `.gitignore`.
- **Bài mẫu chuẩn (nội dung `.md`)** (`6f6e3ee`):
  - `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` — đã viết đủ 7 mục theo khuôn (`Mục tiêu`, `Giải thích`, `Cú pháp 3 lớp`, `Lỗi thường gặp`, `Quiz` trong frontmatter, `Tóm tắt`, `Đối chiếu tài liệu chính chủ` với 3 link docs Axios). *(Chưa được render lên UI vì pipeline `.md` thuộc Giai đoạn 2.)*
- **Giai đoạn 1: Dựng khung dự án** (`cfa3515`):
  - Khởi tạo Vite + Vue 3 + TypeScript `strict: true` (kèm `noUnusedLocals`, `noUnusedParameters`, `noUncheckedSideEffectImports`), alias `@/*` trỏ `./src/*` (`vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `index.html`, `src/vite-env.d.ts`).
  - Cài Tailwind CSS v4 (`@tailwindcss/vite`), font Geist Sans & Geist Mono (variable, hỗ trợ tiếng Việt).
  - Khởi tạo `components.json` và cài đúng 14 component `shadcn-vue` vào `src/components/ui/` (kèm `dialog` phụ thuộc của `command`).
  - `src/styles/tokens.css`: file design tokens duy nhất theo AGENT.md mục 3 (light/dark, accent indigo `#4F46E5` / `#818CF8`, callout semantic colors, code block `#0F0F10`, font Geist, bo góc 8px/6px, reduced-motion, focus ring) + mapping shadcn-vue qua `@theme inline`.
  - `src/composables/useTheme.ts`: dark mode qua `@vueuse/core` `useDark` bọc `try/catch` (lưu duy nhất key `devatlas-theme`). Không có tracking tiến độ hay đăng nhập.
  - `src/content/tracks.ts` (Frontend đủ 3 category `languages`, `frameworks`, `libraries`; Backend rỗng để kiểm thử ẩn tự động) và 3 `meta.ts` mẫu:
    - `src/content/frontend/languages/javascript/meta.ts`
    - `src/content/frontend/frameworks/vue/meta.ts`
    - `src/content/frontend/libraries/axios-zod/meta.ts`
  - `src/composables/useContent.ts`: lazy-load `meta.ts` bằng `import.meta.glob`, tự ẩn category rỗng (`getVisibleCategories`).
  - `src/router/index.ts`: `/`, `/cheatsheet`, `/playground`, `/:track`, `/:track/:category/:course`, `/:track/:category/:course/:lesson`.
  - Bố cục 3 cột: `src/App.vue`, `src/components/Navbar.vue` (56px sticky, blur, `Ctrl+K`, nút theme, mobile `Sheet`), `src/components/Sidebar.vue` (260px, category viết hoa, tự ẩn category rỗng, Part "Nâng cao" thu gọn mặc định + badge `Nâng cao`, active lesson có nền nhạt + vạch trái indigo), `src/components/SearchCommand.vue`.
  - Views: `src/views/Home.vue`, `src/views/TrackHome.vue`, `src/views/CourseHome.vue` (và khung placeholder cho `Lesson`, `Cheatsheet`, `Playground`).
  - Build verification: `vue-tsc -b && vite build` pass sạch, 0 lỗi TS, 0 cảnh báo Vite.

## Đang làm / Đang dở (ranh giới sạch cuối Giai đoạn 1)

Chưa có code viết dở giữa chừng; mọi file đã commit và build sạch. Các phần chưa triển khai (nêu rõ đường dẫn và mục còn thiếu):

- **Giai đoạn 2 (chưa bắt đầu)**:
  - `src/components/CodeBlock.vue`: chưa tạo (cần Shiki, nền `#0F0F10`, thanh tiêu đề ngôn ngữ + nút Copy `"Đã copy!"`, tô màu riêng placeholder `<...>` ở Lớp 1).
  - `src/components/Quiz.vue`: chưa tạo (đọc `quiz` từ frontmatter, dùng `RadioGroup`, chấm tại chỗ, không lưu điểm).
  - `src/components/SyntaxBreakdown.vue`: chưa tạo (bảng giải phẫu Lớp 2 + sơ đồ đọc từ trái sang phải).
  - `src/components/LessonLayout.vue`: chưa tạo (tách khung bài học 3 cột, mục lục phải highlight heading đang cuộn bằng scroll-spy, Prev/Next).
  - `src/components/DocsReference.vue`: chưa tạo (render thẻ "Đối chiếu tài liệu chính chủ" từ frontmatter `docs`).
  - Pipeline render `.md`: chưa cài `shiki`, `markdown-it` (hoặc `unplugin-vue-markdown`) và parser frontmatter để đọc file `lessons/*.md`.
  - `src/views/Lesson.vue`: hiện chỉ là placeholder hiển thị `sampleToc` tĩnh và `Alert` thông báo; còn thiếu kết nối pipeline `.md` để render `src/content/frontend/libraries/axios-zod/lessons/01-intro.md`.
- **Giai đoạn 3 (chưa bắt đầu viết thêm bài)**:
  - `src/content/frontend/libraries/axios-zod/meta.ts`: mới có 5 bài mẫu (3 Core + 2 Nâng cao), cần đồng bộ đầy đủ 37 bài theo `ROADMAP.md` khi viết course `axios-zod` (từ `02-http-methods` trở đi).
  - `src/content/frontend/languages/javascript/meta.ts` & `src/content/frontend/frameworks/vue/meta.ts`: mới là dữ liệu mẫu kiểm thử khung, chưa có thư mục `lessons/`.
  - `src/content/frontend/languages/typescript/meta.ts` & `src/content/frontend/libraries/tailwindcss/meta.ts`: chưa tạo (tạo khi tới course đó ở Giai đoạn 3).
- **Giai đoạn 4 (chưa bắt đầu)**:
  - `src/components/SearchCommand.vue`: mới lọc theo metadata `tracks.ts`/`meta.ts` bằng `CommandDialog`; còn thiếu tìm kiếm toàn văn bằng `fuse.js` xuyên nội dung mọi bài.
  - `src/views/Cheatsheet.vue`: mới là placeholder; còn thiếu `src/components/CheatsheetCard.vue` và các file `cheatsheet.ts`.
  - `src/views/Playground.vue`: mới là placeholder; còn thiếu cài `axios`, `zod` và giao diện gọi API thật (JSONPlaceholder / DummyJSON).
  - Deploy Vercel: chưa cấu hình (`vercel.json` SPA rewrite nếu cần).
- **Dọn dẹp nhỏ cần bạn xác nhận**:
  - `package.json`: còn `lucide-vue-next@^1.0.0` (deprecated, hiện không import ở đâu trong `src/`) song song với `@lucide/vue@^1.94.0` (được `shadcn-vue@2.9.0` và toàn bộ app sử dụng). Chưa gỡ vì đang chờ bạn duyệt.

## Bước tiếp theo

1. Duyệt kết quả Giai đoạn 1 (và xác nhận có gỡ `lucide-vue-next` khỏi `package.json` hay không).
2. Bắt đầu **Giai đoạn 2**: cài `shiki`, `markdown-it` (hoặc `unplugin-vue-markdown`) + thư viện parse frontmatter; tạo các component đặc thù (`CodeBlock`, `Quiz`, `SyntaxBreakdown`, `LessonLayout`, `DocsReference`); kết nối `src/views/Lesson.vue` với bài mẫu `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` và kiểm tra hiển thị cả light/dark mode.
3. Sang **Giai đoạn 3**: viết từng bài một theo thứ tự `ROADMAP.md` (`axios-zod` từ `02-http-methods` → `javascript` → `typescript` → `vue` → `tailwindcss`), sau mỗi bài tick `ROADMAP.md`, cập nhật `PROGRESS.md`, commit.
4. Cuối cùng **Giai đoạn 4**: `Cheatsheet`, `Playground`, tìm kiếm `Fuse.js` xuyên nội dung bài, và deploy Vercel.

## Quyết định / lưu ý phát sinh

- **Icon package**: `shadcn-vue@2.9.0` mặc định cài và import từ `@lucide/vue` (thay thế chính thức cho `lucide-vue-next` đã deprecated). Code của app cũng dùng `@lucide/vue` để thống nhất.
- **`cn` & `class-variance-authority`**: `shadcn-vue@2.9.0` import `cn` từ gói npm `cn` (không dùng `src/lib/utils.ts`), và `alert`/`badge`/`button` cần `class-variance-authority@^0.7.1` nên đã cài bổ sung để pass TypeScript.
- **Vite 8 config**: dùng `import.meta.dirname` thay cho `__dirname` trong `vite.config.ts` để tương thích native config loader.
- **PowerShell**: trên máy này `npm.ps1` bị chặn execution policy, chạy bằng `npm.cmd` và `npx.cmd`.
- **Track Backend / Category rỗng**: `tracks.ts` có sẵn track `backend` với 3 category rỗng; UI tự động ẩn category rỗng và hiển thị empty state cho track rỗng mà không phải sửa khung.
- **Commit `.git` trong sandbox**: sandbox trên Windows chặn ghi `.git/index.lock` và mạng, nên các lệnh `npm.cmd install` / `npx.cmd` / `git commit` cần chạy ngoài sandbox.
