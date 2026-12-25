# ROADMAP (tick [x] khi bài đã xong và đạt khuôn)

Đường dẫn: src/content/frontend/<category>/<course>/lessons/NN-ten-bai.md
Thứ tự làm: axios-zod (chứa bài mẫu) → javascript → typescript → vue → tailwindcss.
Thứ tự HỌC hiển thị trên web: Languages → Frameworks → Libraries.
Mỗi bài phải có mục cuối "Đối chiếu tài liệu chính chủ" (AGENT.md mục 7).

# KHUNG & TÍNH NĂNG CHUNG

- [x] Khung: layout 3 cột, router /:track/:category/:course/:lesson, tokens.css, dark mode
- [x] Đăng ký tracks.ts + meta.ts (Track → Category → Course → Part, level), sidebar nhóm theo Category
- [x] Component: CodeBlock, LessonLayout, Quiz, SyntaxBreakdown, Sidebar, DocsReference, CheatsheetCard
- [x] Pipeline render .md (frontmatter, mục lục phải, Shiki, thẻ DocsReference từ frontmatter `docs`)
- [x] Trang Home (chia Track, 3 khối Category) + TrackHome + CourseHome
- [x] Tìm kiếm Ctrl+K xuyên course
- [x] Trang Cheatsheet (mỗi course 1 cheatsheet, có tìm kiếm + copy)
- [x] Trang Playground (Axios + Zod, gọi API thật)
- [ ] Deploy Vercel (đã cấu hình `vercel.json` SPA rewrite, chờ push/deploy)

# [Frontend / Libraries & Tools] COURSE: axios-zod  (làm đầu tiên)

Nguồn chính chủ: axios-http.com, zod.dev

## Part A: Axios (Cơ bản)

- [x] 01-intro (BÀI MẪU CHUẨN — đã xong nội dung .md và nối pipeline render Giai đoạn 2)
- [x] 02-http-methods
- [x] 03-request-options (params/headers/data/timeout)
- [x] 04-axios-create
- [x] 05-generic-response
- [x] 06-interceptor-request
- [x] 07-interceptor-response
- [x] 08-error-handling
- [x] 09-abort-request
- [x] 10-api-structure

## Part B: Zod (Cơ bản)

- [x] 11-zod-intro
- [x] 12-primitives
- [x] 13-object-array
- [x] 14-optional-default
- [x] 15-enum-union
- [x] 16-constraints
- [x] 17-parse-safeparse
- [x] 18-infer
- [x] 19-error-fields
- [x] 20-transform-coerce
- [x] 21-refine

## Part C: Kết hợp Axios + Zod (Cơ bản, trọng tâm production)

- [x] 22-validate-response
- [x] 23-request-helper
- [x] 24-error-classes
- [x] 25-user-service
- [x] 26-use-async
- [x] 27-form-validation
- [x] 28-project-structure
- [x] 29-production-checklist

## Part D: Nâng cao

- [x] 30-adv-axios-adapter-transform
- [x] 31-adv-axios-progress
- [x] 32-adv-axios-retry-cache
- [x] 33-adv-zod-preprocess-pipe
- [x] 34-adv-zod-brand
- [x] 35-adv-zod-recursive
- [x] 36-adv-zod-discriminated-union
- [x] 37-adv-zod-custom-error

# [Frontend / Programming Languages] COURSE: javascript

Nguồn chính chủ: developer.mozilla.org (MDN)

## Part A: Cơ bản

- [x] 01-intro-variables (let/const, kiểu dữ liệu)
- [x] 02-operators-conditions
- [x] 03-loops
- [x] 04-functions (khai báo, arrow, tham số mặc định)
- [x] 05-arrays (map/filter/find/reduce)
- [x] 06-objects (destructuring, spread, optional chaining)
- [x] 07-modules (import/export)
- [x] 08-this-scope-closure (mức cơ bản)
- [x] 09-async (Promise, async/await, try/catch)
- [x] 10-fetch-json
- [x] 11-dom-events (cơ bản)
- [x] 12-error-handling

## Part B: Nâng cao

- [x] 13-adv-prototype-class
- [x] 14-adv-event-loop
- [x] 15-adv-generators-iterators
- [x] 16-adv-proxy-reflect
- [x] 17-adv-closures-patterns

# [Frontend / Programming Languages] COURSE: typescript

Nguồn chính chủ: typescriptlang.org/docs

## Part A: Cơ bản

- [x] 01-intro (vì sao TS)
- [x] 02-basic-types
- [x] 03-interface-type
- [x] 04-functions-typing
- [x] 05-union-literal
- [x] 06-arrays-tuples-enums
- [x] 07-generics-basic
- [x] 08-optional-readonly
- [x] 09-type-narrowing
- [x] 10-utility-types (Partial/Pick/Omit/Record)
- [x] 11-modules-tsconfig
- [x] 12-typing-api-data (typing dữ liệu API)

## Part B: Nâng cao

- [x] 13-adv-generics-constraints
- [x] 14-adv-conditional-types
- [x] 15-adv-mapped-types
- [x] 16-adv-template-literal-types
- [x] 17-adv-infer-keyword
- [x] 18-adv-declaration-files

# [Frontend / Frameworks] COURSE: vue

Nguồn chính chủ: vuejs.org, router.vuejs.org, pinia.vuejs.org

## Part A: Vue cơ bản

- [x] 01-intro-setup
- [x] 02-template-syntax
- [x] 03-reactivity (ref/reactive)
- [x] 04-computed-watch
- [x] 05-conditional-list (v-if/v-for)
- [x] 06-events-forms (v-model)
- [x] 07-components-props-emit
- [x] 08-slots
- [x] 09-lifecycle
- [x] 10-composables
- [x] 11-provide-inject
- [x] 12-typing-vue-ts (defineProps/defineEmits với TS)

## Part B: Vue Router

- [x] 13-router-setup
- [x] 14-dynamic-routes
- [x] 15-nested-routes
- [x] 16-navigation (RouterLink, useRouter)
- [x] 17-navigation-guards
- [x] 18-lazy-loading-routes

## Part C: Pinia

- [x] 19-pinia-intro
- [x] 20-define-store (setup store)
- [x] 21-state-getters-actions
- [x] 22-pinia-ts
- [x] 23-storeToRefs
- [x] 24-pinia-with-axios (gọi API trong action)

## Part D: Nâng cao

- [x] 25-adv-custom-directives
- [x] 26-adv-teleport-suspense
- [x] 27-adv-render-functions
- [x] 28-adv-plugins
- [x] 29-adv-performance (shallowRef, v-memo)
- [x] 30-adv-pinia-plugins-persist

# [Frontend / Libraries & Tools] COURSE: tailwindcss

Nguồn chính chủ: tailwindcss.com/docs

## Part A: Cơ bản

- [x] 01-intro-setup
- [x] 02-utility-first
- [x] 03-spacing-sizing
- [x] 04-typography-colors
- [x] 05-flexbox-grid
- [x] 06-responsive
- [x] 07-states
- [x] 08-dark-mode
- [x] 09-borders-shadows
- [x] 10-component-patterns
- [x] 11-with-vue

## Part B: Nâng cao

- [x] 12-adv-customize-theme
- [x] 13-adv-custom-utilities-plugins
- [x] 14-adv-animation
- [x] 15-adv-arbitrary-values
- [x] 16-adv-group-peer-variants
- [x] 17-adv-design-tokens

# BACKEND (để trống, thêm sau)

- Ví dụ: [Backend / Programming Languages] nodejs, [Backend / Frameworks] nestjs, [Backend / Libraries & Tools] prisma
