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

- **Giai đoạn 1: Dựng khung dự án**
  - Khởi tạo Vite + Vue 3 + TypeScript `strict: true` (kèm `noUnusedLocals`, `noUnusedParameters`, `noUncheckedSideEffectImports`), alias `@/*` trỏ `./src/*`.
  - Cài Tailwind CSS v4 (`@tailwindcss/vite`), font Geist Sans & Geist Mono (variable, hỗ trợ tiếng Việt).
  - Khởi tạo `components.json` và cài đúng 14 component `shadcn-vue` vào `src/components/ui/` (kèm `dialog` phụ thuộc của `command`).
  - Viết `src/styles/tokens.css` (file design tokens duy nhất) theo đúng AGENT.md mục 3 (light/dark, accent indigo `#4F46E5` / `#818CF8`, callout semantic colors, code block `#0F0F10`, font Geist, bo góc 8px/6px, reduced-motion, focus ring) và map biến shadcn-vue qua `@theme inline`.
  - Dark mode qua `useTheme.ts` (`@vueuse/core` `useDark` bọc `try/catch`, lưu duy nhất key `devatlas-theme`). Không có tracking tiến độ hay đăng nhập.
  - Tạo `src/content/tracks.ts` (Frontend đủ 3 category `languages`, `frameworks`, `libraries`; Backend rỗng để kiểm thử ẩn tự động) và 3 `meta.ts` mẫu (`javascript`, `vue`, `axios-zod`), mỗi course có Part Cơ bản và Part Nâng cao.
  - Tạo `src/composables/useContent.ts` lazy-load `meta.ts` bằng `import.meta.glob`, tự ẩn category rỗng (`getVisibleCategories`).
  - Router `/:track`, `/:track/:category/:course`, `/:track/:category/:course/:lesson`, `/cheatsheet`, `/playground`.
  - Bố cục 3 cột (Navbar 56px sticky + SearchCommand `Ctrl+K` + Sidebar 260px collapsible với Part Nâng cao thu gọn mặc định + Badge "Nâng cao" + Content max 720px + Right TOC 200px; Mobile dùng `Sheet`).
  - Các view: `Home`, `TrackHome`, `CourseHome`, `Lesson` (khung placeholder), `Cheatsheet` (placeholder), `Playground` (placeholder).
  - Kiểm tra `vue-tsc -b && vite build` pass sạch, 0 lỗi TS, 0 cảnh báo Vite.
  - Giữ nguyên file bài mẫu `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` (chưa chỉnh sửa nội dung).

## Đang làm

- Chờ duyệt kết thúc Giai đoạn 1.

## Bước tiếp theo

- **Giai đoạn 2**: xây dựng các component đặc thù (`CodeBlock`, `Quiz`, `SyntaxBreakdown`, `LessonLayout`, `DocsReference`) + pipeline render `.md` (frontmatter, Shiki, mục lục phải, thẻ DocsReference từ `docs`) + kết nối bài mẫu `axios-zod/01-intro`.

## Quyết định / lưu ý phát sinh

- **Icon package**: `shadcn-vue@2.9.0` mặc định cài và import từ `@lucide/vue` (thay thế chính thức cho `lucide-vue-next` đã deprecated). Code của app cũng dùng `@lucide/vue` để thống nhất; có thể gỡ `lucide-vue-next` ở bước dọn dẹp nếu bạn đồng ý.
- **`cn` & `class-variance-authority`**: `shadcn-vue@2.9.0` import `cn` từ gói npm `cn` (không dùng `src/lib/utils.ts`), và `alert`/`badge`/`button` cần `class-variance-authority` nên đã cài bổ sung để pass TypeScript.
- **Vite 8 config**: dùng `import.meta.dirname` thay cho `__dirname` trong `vite.config.ts` để tương thích native config loader.
- **PowerShell**: trên máy này `npm.ps1` bị chặn execution policy, chạy bằng `npm.cmd` và `npx.cmd`.
- **Track Backend / Category rỗng**: `tracks.ts` có sẵn track `backend` với 3 category rỗng; UI tự động ẩn category rỗng và hiển thị empty state cho track rỗng mà không phải sửa khung.
- **Search Modal Giai đoạn 1**: `SearchCommand.vue` dùng `CommandDialog` tìm theo metadata `tracks.ts`/`meta.ts`; tìm kiếm toàn văn bằng Fuse.js xuyên nội dung bài sẽ làm ở Giai đoạn 4.
