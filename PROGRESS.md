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
- `axios`: `^1.23.0`
- `zod`: `^4.6.7`
- `fuse.js`: `^7.5.0`

*(Không cài `pinia` trong website vì Pinia chỉ là nội dung của course `vue`.)*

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
  - `src/content/frontend/frameworks/vue/lessons/16-navigation.md` (chưa ghi mã commit) — file đã có trong repo (ví von toà nhà: `RouterLink` là biển chỉ đường, `router.push` là gọi lễ tân), ROADMAP đã tick `[x]`; nhật ký các lượt trước chưa ghi nhận bài này, cần xác nhận lại commit.
  - `src/content/frontend/frameworks/vue/lessons/17-navigation-guards.md` (chưa commit) — đủ 7 mục theo khuôn (ví von sân bay, bảng vị trí đặt guard + bảng giá trị trả về, 5 mục cú pháp 3 lớp: `beforeEach`, `meta` + `RouteMeta` typing, `afterEach`, `beforeEnter`, `onBeforeRouteLeave` + thứ tự chạy, 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 1 link `router.vuejs.org`). Đã đối chiếu trang docs; `next` được ghi là deprecated (theo docs: từ Vue Router 5.0.3), bài chỉ dạy cách `return`. Phần ít dùng (`beforeResolve`, guard Options API, `inject()` trong guard) chỉ nhắc trong mục Đối chiếu.
  - `src/content/frontend/frameworks/vue/lessons/18-lazy-loading-routes.md` (chưa commit) — đủ 7 mục theo khuôn (ví von cặp sách đi học, bảng so sánh import tĩnh vs lazy, 2 mục cú pháp 3 lớp: `component: () => import(...)` + `defineAsyncComponent`, 1 mục "Biết thêm" về `manualChunks`, 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 1 link `router.vuejs.org`). Đã đối chiếu trang docs. Cần kiểm tra lại với tài liệu Vue: phần `defineAsyncComponent` (tuỳ chọn loading/error) và việc dùng `router.onError()` để bắt lỗi tải chunk.
  - `src/content/frontend/frameworks/vue/lessons/19-pinia-intro.md` (chưa commit) — đủ 7 mục theo khuôn (ví von chuỗi cửa hàng tiện lợi với kho trung tâm, bảng state/getters/actions ↔ data/computed/methods, bảng nên/không nên dùng store, 2 mục cú pháp 3 lớp: `createPinia()` + `app.use(pinia)` + sơ đồ đọc từ trái sang phải, bức tranh tổng thể một store, 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 3 link `pinia.vuejs.org`). Đã đối chiếu trang Getting Started: từ Pinia v4 cần cài thêm `@vue/devtools-api` (bài ghi `npm install pinia @vue/devtools-api`, kèm lưu ý xem docs theo phiên bản thực cài).
  - `src/content/frontend/frameworks/vue/lessons/20-define-store.md` (chưa commit) — đủ 7 mục theo khuôn (ví von tủ khoá gửi đồ ở nhà ga, bảng so sánh setup store vs option store, 4 mục cú pháp 3 lớp: `defineStore()` + id, setup store, option store, dùng store trong component, 4 lỗi thường gặp: quên `return` state, arrow function trong action option store, return `route`/inject, destructure store; 3 câu Quiz, 5 ý tóm tắt, 1 link `pinia.vuejs.org`). Đã đối chiếu trang Defining a Store. Bài chủ yếu dạy setup store, option store để nhận biết.
  - `src/content/frontend/frameworks/vue/lessons/21-state-getters-actions.md` (chưa commit) — đủ 7 mục theo khuôn (ví von máy bán nước tự động, 5 mục cú pháp 3 lớp: sửa state + `$patch`, `$reset` cho setup store, getters (kể cả getter trả về hàm) + sơ đồ đọc từ trái sang phải, actions, dùng store khác trong action; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 3 link `pinia.vuejs.org`). Đã đối chiếu 3 trang State/Getters/Actions (ví dụ gốc viết bằng option store, bài chuyển sang setup store). Phần ít dùng (`$subscribe`, `$onAction`, `mapState`/`mapActions`) chỉ nhắc ở mục Đối chiếu.
  - `src/content/frontend/frameworks/vue/lessons/22-pinia-ts.md` (chưa commit) — đủ 7 mục theo khuôn (ví von bảng treo dụng cụ có vẽ viền, 4 mục cú pháp 3 lớp: `ref<T>` trong setup store + sơ đồ đọc từ trái sang phải, `as` / `(): State` trong option store, getter dùng `this` cần kiểu trả về, `ReturnType<typeof useXxxStore>`; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 3 link `pinia.vuejs.org`). Đã đối chiếu mục TypeScript ở trang State và trang Getters. Cần kiểm tra lại: mục 3.4 (`ReturnType<typeof useXxxStore>`) viết theo hiểu biết TypeScript sẵn có, chưa có trong các trang docs đã đọc.
  - `src/content/frontend/frameworks/vue/lessons/23-store-to-refs.md` (chưa commit) — đủ 7 mục theo khuôn (ví von chụp ảnh bảng tỉ số vs camera trực tiếp, bảng so sánh 4 cách lấy dữ liệu, 3 mục cú pháp 3 lớp: `storeToRefs`, kết hợp destructure action, getter trả về hàm cần `.value` + sơ đồ đọc từ trái sang phải; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 2 link `pinia.vuejs.org`). Đã đối chiếu mục Destructuring from a Store và trang Getters. Tên file là `23-store-to-refs` (kebab-case), ROADMAP ghi `23-storeToRefs` cho cùng bài.
  - `src/content/frontend/frameworks/vue/lessons/24-pinia-with-axios.md` (chưa commit) — đủ 7 mục theo khuôn (ví von nhờ người đi chợ hộ, bảng 3 trạng thái loading/lỗi/rỗng, bảng tách lớp service-store-component, 3 mục cú pháp 3 lớp: service gọi Axios, action async với `try/catch/finally`, component hiển thị 3 trạng thái; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 2 link `pinia.vuejs.org` + 1 link `axios-http.com`). Hoàn tất **6/6 bài Part C: Pinia**. Đã đối chiếu trang Actions và Outside component usage. Cần kiểm tra lại: `axios.isAxiosError()` và `params`/`timeout` viết theo hiểu biết sẵn có; trang Axios Handling Errors lấy từ bài mẫu `axios-zod/01-intro`, chưa mở lại. Bài dùng Axios và `@/types/todo`, `@/api/todoApi` (file service minh hoạ) trong khi course `axios-zod` chưa viết.
  - `src/content/frontend/frameworks/vue/lessons/25-adv-custom-directives.md` (chưa commit) — `level: advanced`, đủ 7 mục theo khuôn, mở đầu bằng dòng "Bài này tuỳ chọn..." (ví von miếng dán nhám chống trượt, bảng so sánh component/composable/directive, 4 mục cú pháp 3 lớp: khai báo `vXxx` + `Directive<...>`, hook + `binding` (`v-click-outside` có dọn listener bằng `WeakMap`), đối số/modifier/hàm rút gọn (`v-status.uppercase`), đăng ký toàn cục + cảnh báo dùng trên component; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 2 link `vuejs.org`). Đã đối chiếu trang Custom Directives. Cần kiểm tra lại: cách gõ `Directive<HTMLElement, ...>`, ví dụ `v-click-outside` / `v-status` (tài liệu gốc chỉ có ví dụ JS) và việc cập nhật callback ở hook `updated`.
  - `src/content/frontend/frameworks/vue/lessons/26-adv-teleport-suspense.md` (chưa commit) — `level: advanced`, đủ 7 mục theo khuôn (ví von cánh cửa thần kỳ + bàn tiệc chờ đủ món, bảng 2 loại phụ thuộc của Suspense, 4 mục cú pháp 3 lớp: `<Teleport to>` (modal xác nhận xoá user, `#modals`), `disabled`/`defer`, `<Suspense>` + `#fallback` (top-level `await`), sự kiện/`timeout`/`onErrorCaptured`; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 3 link `vuejs.org`). Đã đối chiếu trang Teleport, Suspense và API Built-in Components; ghi rõ `<Suspense>` là tính năng thử nghiệm. Cần kiểm tra lại: `return false` trong `onErrorCaptured`, và cảnh báo của Vue khi component có top-level `await` thiếu `<Suspense>`. Phần ít dùng (Suspense kết hợp `<Transition>`/`<KeepAlive>`/`<RouterView>`, Suspense lồng nhau `suspensible`, Teleport với SSR) chỉ nhắc ở mục Đối chiếu.
  - `src/content/frontend/frameworks/vue/lessons/27-adv-render-functions.md` (chưa commit) — `level: advanced`, đủ 7 mục theo khuôn (ví von xếp Lego, bảng template ↔ render function, 4 mục cú pháp 3 lớp: `h()` + sơ đồ đọc từ trái sang phải, `defineComponent` + `setup()` trả về hàm render (`DynamicHeading`), sự kiện/class/slot function (`TodoRow`), functional component (`StatusBadge`); 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 2 link `vuejs.org`). Đã đối chiếu trang Render Functions & JSX và Render Function APIs. Cần kiểm tra lại: cách gõ kiểu `defineComponent` + `PropType` + `emits` dạng hàm kiểm tra. Phần ít dùng (JSX/TSX, `v-model` thủ công, `withDirectives`, template refs) chỉ nhắc ở mục Đối chiếu.
  - `src/content/frontend/frameworks/vue/lessons/28-adv-plugins.md` (chưa commit) — `level: advanced`, đủ 7 mục theo khuôn (ví von lắp wifi cho cả khách sạn, bảng việc plugin thường làm, 4 mục cú pháp 3 lớp: khung `install(app, options)` + `app.use()`, `globalProperties` + `declare module 'vue'`, `app.provide()` + `InjectionKey` + composable `useNotifier()`, plugin tổng hợp component/directive/options; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 2 link `vuejs.org`). Đã đối chiếu trang Plugins. Cần kiểm tra lại: các ví dụ TypeScript (trang gốc chỉ có JS); bài cố ý không dùng kiểu `Plugin` vì chữ ký thay đổi theo phiên bản. Ví dụ dùng `@/directives/vFocus` (bài 25) và `@/components/BaseSpinner.vue` (file minh hoạ).
  - `src/content/frontend/frameworks/vue/lessons/29-adv-performance.md` (chưa commit) — `level: advanced`, đủ 7 mục theo khuôn (ví von thư viện lớn: chuông ở cửa vs chuông từng cuốn sách, bảng 4 kỹ thuật, 4 mục cú pháp 3 lớp: `app.config.performance`, props ổn định, `v-once`/`v-memo`, `shallowRef()` + sơ đồ đọc từ trái sang phải; 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 3 link `vuejs.org`). Đã đối chiếu trang Performance, Built-in Directives và Reactivity Advanced. Cần kiểm tra lại: `import.meta.env.DEV` (tài liệu Vite). `triggerRef`, `computed` stability, ảo hoá danh sách chỉ nhắc ở mục Đối chiếu.
  - `src/content/frontend/frameworks/vue/lessons/30-adv-pinia-plugins-persist.md` (chưa commit) — `level: advanced`, đủ 7 mục theo khuôn (ví von chụp ảnh quầy hàng trước khi đóng cửa, 3 mục cú pháp 3 lớp: khung plugin Pinia + `context`, plugin persist tự viết (`DefineStoreOptionsBase`, `$subscribe`, `localStorage` bọc `try/catch`), thư viện `pinia-plugin-persistedstate` (`persist`, `pick`, `storage`); 4 lỗi thường gặp, 3 câu Quiz, 5 ý tóm tắt, 1 link `pinia.vuejs.org` + 1 link npm). Đã đối chiếu trang Pinia Plugins và trang npm của thư viện. Cần kiểm tra lại: kiểu của `store.$patch(parsed)`, giá trị mặc định của `storage` và danh sách tuỳ chọn đầy đủ của `pinia-plugin-persistedstate` (trang docs riêng của thư viện chưa mở được; repo GitHub cũ đã lưu trữ/chuyển chỗ). Thư viện này CHƯA được cài trong dự án, bài chỉ hướng dẫn. Hoàn tất **6/6 bài Part D: Nâng cao**, tức **30/30 bài course `vue`**.

- **Giai đoạn 3 — Course `axios-zod` / Part A: Axios**:
  - `src/content/frontend/libraries/axios-zod/lessons/01-intro.md` (`6f6e3ee`) — bài mẫu chuẩn (265 dòng, 10.296 ký tự).
  - `src/content/frontend/libraries/axios-zod/lessons/02-http-methods.md` (`076fb9e`) — đủ 7 mục theo khuôn, 3 link `axios-http.com`.
  - `src/content/frontend/libraries/axios-zod/lessons/03-request-options.md` (`e1c8870`) — đủ 7 mục theo khuôn, 2 link `axios-http.com`.
  - `src/content/frontend/libraries/axios-zod/lessons/04-axios-create.md` (`f9ac11c`) — đủ 7 mục theo khuôn, 2 link `axios-http.com`.
  - `src/content/frontend/libraries/axios-zod/lessons/05-generic-response.md` (`e1fce3d`) — đủ 7 mục theo khuôn, 3 link chính chủ.
  - `src/content/frontend/libraries/axios-zod/lessons/06-interceptor-request.md` (`e9b7f17`) — đủ 7 mục theo khuôn, 2 link `axios-http.com`.
  - `src/content/frontend/libraries/axios-zod/lessons/07-interceptor-response.md` (`b90032a`) — đủ 7 mục theo khuôn, 2 link `axios-http.com`.
  - `src/content/frontend/libraries/axios-zod/lessons/08-error-handling.md` (`5985a81`) — đủ 7 mục theo khuôn, 2 link `axios-http.com`.
  - `src/content/frontend/libraries/axios-zod/lessons/09-abort-request.md` (`eb9226e`) — đủ 7 mục theo khuôn, 2 link `axios-http.com`.
  - `src/content/frontend/libraries/axios-zod/lessons/10-api-structure.md` (`f20f03e`) — đủ 7 mục theo khuôn, 3 link `axios-http.com`. **Hoàn tất 10/10 bài Part A: Axios.**
- **Giai đoạn 3 — Course `axios-zod` / Part B: Zod** (đối chiếu tài liệu chính chủ **Zod v4** tại `zod.dev`):
  - `src/content/frontend/libraries/axios-zod/lessons/11-zod-intro.md` (`db9f9f1`) — đủ 7 mục theo khuôn, 3 link `zod.dev`.
  - `src/content/frontend/libraries/axios-zod/lessons/12-primitives.md` (`7efba9f`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/13-object-array.md` (`68c8856`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/14-optional-default.md` (`0195e5f`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/15-enum-union.md` (`8489a0a`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/16-constraints.md` (`6847904`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/17-parse-safeparse.md` (`93c258a`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/18-infer.md` (`8ee7f2d`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/19-error-fields.md` (`03ab4b5`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/20-transform-coerce.md` — đủ 7 mục theo khuôn (265+ dòng, 18 TOC, `z.coerce` + `.transform()` + bẫy `'false'`/`''`).
  - `src/content/frontend/libraries/axios-zod/lessons/21-refine.md` (`a6b0a02`) — đủ 7 mục theo khuôn. **Hoàn tất 11/11 bài Part B: Zod.**
- **Giai đoạn 3 — Course `axios-zod` / Part C: Kết hợp Axios + Zod**:
  - `src/content/frontend/libraries/axios-zod/lessons/22-validate-response.md` (`eb4373f`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/23-request-helper.md` (`92cd56b`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/24-error-classes.md` (`aac6910`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/25-user-service.md` (`84863ed`) — đủ 7 mục theo khuôn (mọi snippet ≤ 25 dòng).
  - `src/content/frontend/libraries/axios-zod/lessons/26-use-async.md` (`089b611` + fix `over25lines=0`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/27-form-validation.md` (`8a235ef` + `f5044fa`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/28-project-structure.md` (`340dd84`) — đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/29-production-checklist.md` (`8dd97a7`) — đủ 7 mục theo khuôn. **Hoàn tất 8/8 bài Part C: Kết hợp Axios + Zod.**
- **Giai đoạn 3 — Course `axios-zod` / Part D: Nâng cao**:
  - `src/content/frontend/libraries/axios-zod/lessons/30-adv-axios-adapter-transform.md` (`2994759`) — `level: advanced`, đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/31-adv-axios-progress.md` (`62b43a5`) — `level: advanced`, đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/32-adv-axios-retry-cache.md` (`5b66e45`) — `level: advanced`, đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/33-adv-zod-preprocess-pipe.md` (`3d608c8`) — `level: advanced`, đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/34-adv-zod-brand.md` (`7a2fbe4`) — `level: advanced`, đủ 7 mục theo khuôn.
  - `src/content/frontend/libraries/axios-zod/lessons/35-adv-zod-recursive.md` (`15cd3ed` + `a637c34`) — `level: advanced`, đủ 7 mục theo khuôn (Zod v4 getter `get replies()`).
  - `src/content/frontend/libraries/axios-zod/lessons/36-adv-zod-discriminated-union.md` (`3dc9701` + `a637c34`) — `level: advanced`, đủ 7 mục theo khuôn (`z.discriminatedUnion`, `assertNever`).
  - `src/content/frontend/libraries/axios-zod/lessons/37-adv-zod-custom-error.md` (`e9559a9` + `a637c34`) — `level: advanced`, đủ 7 mục theo khuôn (`z.config({ customError })`, 5 cấp ưu tiên). **Hoàn tất trọn bộ 37/37 bài course `axios-zod`!**
- **Giai đoạn 3 — Course `javascript` / Part A: Cơ bản** (đối chiếu MDN Web Docs):
  - `src/content/frontend/languages/javascript/lessons/01-intro-variables.md` (`f069d2f`) — đủ 7 mục theo khuôn (280 dòng, 13.768 ký tự, 18 TOC, 4 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/02-operators-conditions.md` (`5c8f999`) — đủ 7 mục theo khuôn (303 dòng, 11.959 ký tự, 17 TOC, 2 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/03-loops.md` (`811c876`) — đủ 7 mục theo khuôn (284 dòng, 11.338 ký tự, 17 TOC, 1 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/04-functions.md` (`f7fe1ba`) — đủ 7 mục theo khuôn (272 dòng, 10.910 ký tự, 17 TOC, 1 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/05-arrays.md` (`36eb149`) — đủ 7 mục theo khuôn (267 dòng, 11.416 ký tự, 17 TOC, 1 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/06-objects.md` (`c862c55`) — đủ 7 mục theo khuôn (265 dòng, 12.115 ký tự, 17 TOC, 3 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/07-modules.md` (`8a06b8f`) — đủ 7 mục theo khuôn (270 dòng, 11.479 ký tự, 18 TOC, 1 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/08-this-scope-closure.md` (`9cb6c59`) — đủ 7 mục theo khuôn (298 dòng, 11.002 ký tự, 17 TOC, 2 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/09-async.md` (`02081b7`) — đủ 7 mục theo khuôn (294 dòng, 11.149 ký tự, 17 TOC, 2 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/10-fetch-json.md` (`d877142`) — đủ 7 mục theo khuôn (284 dòng, 10.824 ký tự, 17 TOC, 1 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/11-dom-events.md` (`0c66369`) — đủ 7 mục theo khuôn (266 dòng, 10.828 ký tự, 17 TOC, 1 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/12-error-handling.md` (`4ddc2ee`) — đủ 7 mục theo khuôn (298 dòng, 10.408 ký tự, 17 TOC, 1 link MDN đã xác minh). **Hoàn tất 12/12 bài Part A: Cơ bản!**
- **Giai đoạn 3 — Course `javascript` / Part B: Nâng cao** (`level: advanced`, đối chiếu MDN Web Docs):
  - `src/content/frontend/languages/javascript/lessons/13-adv-prototype-class.md` (`f06c101`) — `level: advanced`, đủ 7 mục theo khuôn (285 dòng, 10.766 ký tự, 17 TOC, 2 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/14-adv-event-loop.md` (`98420bf`) — `level: advanced`, đủ 7 mục theo khuôn (270 dòng, 10.713 ký tự, 17 TOC, 2 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/15-adv-generators-iterators.md` (`38cafde`) — `level: advanced`, đủ 7 mục theo khuôn (275 dòng, 10.499 ký tự, 17 TOC, 1 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/16-adv-proxy-reflect.md` (`ccb1db8`) — `level: advanced`, đủ 7 mục theo khuôn (293 dòng, 11.615 ký tự, 17 TOC, 2 link MDN đã xác minh).
  - `src/content/frontend/languages/javascript/lessons/17-adv-closures-patterns.md` — `level: advanced`, đủ 7 mục theo khuôn (306 dòng, 10.593 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 1 link MDN đã xác minh). **Hoàn tất trọn bộ 17/17 bài course `javascript`!**
- **Giai đoạn 3 — Course `typescript` / Part A: Cơ bản** (đối chiếu `typescriptlang.org/docs`):
  - `src/content/frontend/languages/typescript/lessons/01-intro.md` (`fa06460`) — đủ 7 mục theo khuôn (292 dòng, 14.314 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 3 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/02-basic-types.md` (`64eb375`) — đủ 7 mục theo khuôn (296 dòng, 13.150 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/03-interface-type.md` (`7010357`) — đủ 7 mục theo khuôn (323 dòng, 13.151 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/04-functions-typing.md` (`b968c08`) — đủ 7 mục theo khuôn (315 dòng, 14.220 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/05-union-literal.md` (`5eb30d2`) — đủ 7 mục theo khuôn (284 dòng, 12.381 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/06-arrays-tuples-enums.md` (`8a48e8a`) — đủ 7 mục theo khuôn (313 dòng, 12.772 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 3 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/07-generics-basic.md` (`bd6bb02`) — đủ 7 mục theo khuôn (294 dòng, 11.910 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/08-optional-readonly.md` (`5a063b0`) — đủ 7 mục theo khuôn (297 dòng, 11.476 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/09-type-narrowing.md` (`a7096a9`) — đủ 7 mục theo khuôn (321 dòng, 12.854 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/10-utility-types.md` (`0ac634d`) — đủ 7 mục theo khuôn (308 dòng, 11.816 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/11-modules-tsconfig.md` (`38c4270`) — đủ 7 mục theo khuôn (294 dòng, 11.259 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/12-typing-api-data.md` — đủ 7 mục theo khuôn (308 dòng, 12.964 ký tự, 17 TOC, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 3 link `typescriptlang.org` đã xác minh). **Hoàn tất 12/12 bài Part A: Cơ bản!**
- **Giai đoạn 3 — Course `typescript` / Part B: Nâng cao** (`level: advanced`, đối chiếu `typescriptlang.org/docs`):
  - `src/content/frontend/languages/typescript/lessons/13-adv-generics-constraints.md` — `level: advanced`, đủ 7 mục theo khuôn (338 dòng, 13.386 ký tự, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 3 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/14-adv-conditional-types.md` — `level: advanced`, đủ 7 mục theo khuôn (308 dòng, 12.852 ký tự, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/15-adv-mapped-types.md` — `level: advanced`, đủ 7 mục theo khuôn (327 dòng, 11.945 ký tự, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/16-adv-template-literal-types.md` — `level: advanced`, đủ 7 mục theo khuôn (287 dòng, 11.772 ký tự, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 2 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/17-adv-infer-keyword.md` — `level: advanced`, đủ 7 mục theo khuôn (307 dòng, 13.035 ký tự, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 3 link `typescriptlang.org` đã xác minh).
  - `src/content/frontend/languages/typescript/lessons/18-adv-declaration-files.md` — `level: advanced`, đủ 7 mục theo khuôn (302 dòng, 12.328 ký tự, 2 template, 2 sơ đồ, 2 bảng giải phẫu, 4 lỗi thường gặp, 3 câu Quiz, 3 link `typescriptlang.org`; có ghi chú cần kiểm tra lại URL con trang Declaration Files). **Hoàn tất 6/6 bài Part B: Nâng cao — trọn bộ 18/18 bài course `typescript`!**
- **Giai đoạn 3 — Course `tailwindcss` / Part A: Cơ bản** (đối chiếu tài liệu chính chủ **Tailwind CSS v4** tại `tailwindcss.com/docs`):
  - `src/content/frontend/libraries/tailwindcss/lessons/01-intro-setup.md` — đủ 7 mục theo khuôn (294 dòng, 12.847 ký tự, 2 mục cú pháp 3 lớp + 2 sơ đồ, 4 lỗi thường gặp, 3 câu Quiz, 3 link `tailwindcss.com/docs` đã xác minh). Đã xác nhận phiên bản dự án cài `tailwindcss@^4.3.5` và `@tailwindcss/vite@^4.3.5`.
  - `src/content/frontend/libraries/tailwindcss/lessons/02-utility-first.md` — đủ 7 mục theo khuôn (265 dòng, 12.289 ký tự, 2 mục cú pháp 3 lớp, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/03-spacing-sizing.md` — đủ 7 mục theo khuôn (274 dòng, 11.476 ký tự, 2 mục cú pháp 3 lớp + bảng tham chiếu, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/04-typography-colors.md` — đủ 7 mục theo khuôn (274 dòng, 12.109 ký tự, 2 mục cú pháp 3 lớp, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/05-flexbox-grid.md` — đủ 7 mục theo khuôn (267 dòng, 11.218 ký tự, 2 mục cú pháp 3 lớp, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/06-responsive.md` — đủ 7 mục theo khuôn (269 dòng, 11.850 ký tự, 2 mục cú pháp 3 lớp + bảng mẫu responsive, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/07-states.md` — đủ 7 mục theo khuôn (267 dòng, 12.462 ký tự, 2 mục cú pháp 3 lớp, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/08-dark-mode.md` — đủ 7 mục theo khuôn (270 dòng, ~11.7k ký tự, `@custom-variant dark` chuẩn v4, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/09-borders-shadows.md` — đủ 7 mục theo khuôn (269 dòng, ~12.8k ký tự, `border`/`ring`/`shadow` v4, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/10-component-patterns.md` — đủ 7 mục theo khuôn (265 dòng, 12.750 ký tự, Button/Card/Form/Loading/Empty/Error, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/11-with-vue.md` — đủ 7 mục theo khuôn (286 dòng, 12.566 ký tự, `BaseButton.vue` lookup map + `Record<Variant, string>`, 4 lỗi thường gặp, 3 câu Quiz). **Hoàn tất 11/11 bài Part A: Cơ bản!**
- **Giai đoạn 3 — Course `tailwindcss` / Part B: Nâng cao** (`level: advanced`, đối chiếu **Tailwind CSS v4** tại `tailwindcss.com/docs`):
  - `src/content/frontend/libraries/tailwindcss/lessons/12-adv-customize-theme.md` — `level: advanced`, đủ 7 mục theo khuôn (298 dòng, 10.881 ký tự, `@theme` & `@theme inline`, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/13-adv-custom-utilities-plugins.md` — `level: advanced`, đủ 7 mục theo khuôn (282 dòng, 10.509 ký tự, `@utility`, `@plugin`, `@layer base`, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/14-adv-animation.md` — `level: advanced`, đủ 7 mục theo khuôn (274 dòng, 11.379 ký tự, `--animate-*` + `@keyframes` + `motion-safe:`/`motion-reduce:`, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/15-adv-arbitrary-values.md` — `level: advanced`, đủ 7 mục theo khuôn (272 dòng, ~11.7k ký tự, `[...]` & v4 `(--var)`, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/16-adv-group-peer-variants.md` — `level: advanced`, đủ 7 mục theo khuôn (274 dòng, 11.652 ký tự, `group`, `peer`, `has-*:`, 4 lỗi thường gặp, 3 câu Quiz).
  - `src/content/frontend/libraries/tailwindcss/lessons/17-adv-design-tokens.md` — `level: advanced`, đủ 7 mục theo khuôn (278 dòng, 11.631 ký tự, kiến trúc `tokens.css` + `@theme inline`, 4 lỗi thường gặp, 3 câu Quiz). **Hoàn tất 6/6 bài Part B: Nâng cao — trọn bộ 17/17 bài course `tailwindcss`!**

- **Giai đoạn 4: Tìm kiếm, Cheatsheet, Playground & cấu hình deploy Vercel**:
  - Cài thêm `axios` (`^1.23.0`), `zod` (`^4.6.7`), `fuse.js` (`^7.5.0`).
  - `src/components/SearchCommand.vue`: nâng cấp tìm kiếm `Ctrl+K` bằng `Fuse.js` (tìm mờ tiếng Việt + tiếng Anh xuyên khoá học, bài học theo `title`, `navTitle`, `courseTitle`, `partTitle`, `slug` và trang nhanh; hỗ trợ phím `↑↓`, `Enter`, `Esc`).
  - `src/types/content.ts`: bổ sung types `CheatsheetItem`, `CheatsheetSection`, `CourseCheatsheet`.
  - `src/composables/useCheatsheets.ts`: tự động glob & lazy-load `src/content/*/*/*/cheatsheet.ts` kèm cache bộ nhớ.
  - `src/components/CheatsheetCard.vue`: thẻ snippet có highlight Shiki, nút Copy (đổi sang `"Đã copy!"` trong 1.5s), tags và link mở thẳng bài học gốc.
  - 5 file `cheatsheet.ts` cho đủ 5 khoá học: `javascript`, `typescript`, `vue`, `tailwindcss`, `axios-zod` (tách chunk riêng khi build).
  - `src/views/Cheatsheet.vue`: chuyển khoá học (đồng bộ query `?course=`), lọc snippet theo từ khoá, trạng thái loading/error/empty.
  - `src/schemas/playground.ts` & `src/api/playgroundApi.ts`: tách riêng schema Zod v4 và service Axios (`baseURL`, `timeout`, `AbortController`, hàm giả lập dữ liệu sai để minh hoạ lỗi runtime).
  - `src/views/Playground.vue`: chọn tài nguyên (`Users`/`Posts`/`Todos`), giới hạn `_limit`, lọc `userId`, nút huỷ request, bật/tắt giả lập dữ liệu sai, hiển thị trạng thái loading/error/empty, badge HTTP status / thời gian / kết quả Zod, tab dữ liệu hiển thị & Raw JSON.
  - `vercel.json`: cấu hình SPA rewrite (`/(.*) -> /index.html`).
  - **Kiểm thử**: `npm.cmd run build` (`vue-tsc -b && vite build`) pass sạch, 0 lỗi TypeScript, 0 cảnh báo Vite (`2.75s`). 5 file `cheatsheet.ts` tách thành 5 chunk lazy riêng (~1.4 kB gzip mỗi chunk); `Playground` tách riêng chunk `53.06 kB` gzip.

## Đang làm

- Đã hoàn tất Giai đoạn 4 (code, build sạch). Còn lại: thực hiện deploy lên Vercel từ repository/dashboard Vercel.
- Xác nhận bổ sung: `src/content/tracks.ts` đã tự động glob `meta.ts` của cả 5 khoá học (không cần sửa tay).

## Bước tiếp theo

- **Hoàn tất toàn bộ nội dung Giai đoạn 3 (5/5 course Frontend: 119 bài học)**!
  - `vue` (30), `axios-zod` (37), `javascript` (17), `typescript` (18), `tailwindcss` (17).
- **Đồng bộ `src/content/tracks.ts`**: hiện `languages.courses` chỉ đăng ký `['javascript']` (chưa thêm `'typescript'`) và `libraries.courses` chỉ đăng ký `['axios-zod']` (chưa thêm `'tailwindcss'`).
- **Giai đoạn 4**: hoàn thiện `Cheatsheet` (`CheatsheetCard.vue` + `cheatsheet.ts`), `Playground` (Axios + Zod gọi API thật), tìm kiếm `Fuse.js` xuyên nội dung bài, kiểm tra lại các URL con docs đang ghi chú "cần kiểm tra lại", và deploy Vercel.
- Lưu ý: khi xong `javascript` sẽ chuyển sang `typescript` rồi `tailwindcss`.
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
