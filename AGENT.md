# DỰ ÁN: NỀN TẢNG HỌC TẬP LẬP TRÌNH (tiếng Việt)

Web học tập (KHÔNG phải project thực hành), deploy Vercel, 1 project duy nhất.
Web chỉ hiển thị nội dung: KHÔNG có đăng nhập, KHÔNG theo dõi tiến độ học,
KHÔNG lưu trạng thái người học.

Cấu trúc nội dung 4 tầng: Track → Category → Course → Lesson.

- Track: Frontend, Backend (Backend để trống, thêm sau, khung KHÔNG được phải sửa code)
- Category (3 loại cố định cho mỗi track):
  - `languages`  = Programming Languages (JavaScript, TypeScript)
  - `frameworks` = Frameworks (Vue, gồm Vue Router + Pinia)
  - `libraries`  = Libraries & Tools (Tailwind CSS, Axios + Zod)
- Category rỗng thì ẩn trên giao diện.
- Mẹo phân biệt: Language là thứ bạn VIẾT BẰNG; Framework là thứ DỰNG ỨNG DỤNG TRÊN
  (nó gọi code của bạn); Library là thứ BẠN GỌI khi cần.

## 1. STACK CỦA WEBSITE

- Vue 3 (`<script setup lang="ts">`), TypeScript `strict: true`, Vite, Vue Router 4
- Tailwind CSS + shadcn-vue (thêm bằng CLI vào `src/components/ui/`, nền Reka UI)
- Icon: lucide-vue-next. Toast: Sonner
- Thư viện phụ cho phép: Shiki, VueUse (clipboard, dark mode), Fuse.js, markdown-it hoặc unplugin-vue-markdown
- KHÔNG: Pinia trong website (Pinia chỉ là NỘI DUNG của course Vue), UI library nặng
  (Vuetify, Element Plus...), thư viện khác khi chưa hỏi.
- KHÔNG lưu tiến độ học. Chỉ được lưu duy nhất theme sáng/tối (VueUse useDark, bọc try/catch).
- Luôn dùng bản stable mới nhất và TRA TÀI LIỆU CHÍNH THỨC trước khi viết cú pháp
  (đặc biệt Zod, Tailwind, shadcn-vue, Pinia). Ghi phiên bản vào PROGRESS.md.
- Dùng component shadcn có sẵn trước khi tự viết. Tự viết chỉ phần đặc thù:
  LessonLayout, CodeBlock, Quiz, SyntaxBreakdown, CheatsheetCard, Sidebar, DocsReference.

## 2. CẤU TRÚC THƯ MỤC

```
src/
├─ components/ui/       (shadcn-vue, do CLI sinh)
├─ components/          (CodeBlock, LessonLayout, Quiz, SyntaxBreakdown, CheatsheetCard, Sidebar, DocsReference)
├─ composables/
├─ content/
│  ├─ tracks.ts                       (chỉ khai báo Track & Category; tự glob meta.ts để sinh danh sách khoá học)
│  └─ <track>/<category>/<course>/
│     ├─ meta.ts                      (tên, mô tả, icon, order, draft?, danh sách Part — KHÔNG có mảng lessons)
│     ├─ cheatsheet.ts
│     └─ lessons/NN-ten-bai.md        (frontmatter: title, navTitle, level, part, order, goals, quiz, docs; slug = tên file bỏ .md)
├─ views/               (Home, TrackHome, CourseHome, Lesson, Cheatsheet, Playground)
├─ router/              (route: /:track/:category/:course/:lesson)
├─ api/ schemas/        (chỉ cho Playground demo)
└─ styles/tokens.css    (design tokens, MỘT file duy nhất)
```

Ví dụ: src/content/frontend/libraries/axios-zod/lessons/01-intro.md

- Nội dung tách khỏi giao diện. Mỗi course lazy-load bằng `import()`.
- Danh sách bài của mỗi course tự sinh từ `lessons/*.md` (chỉ parse frontmatter: `title`, `navTitle`, `level`, `part`, `order`). Slug = tên file bỏ đuôi `.md`. Bài gom theo `part` khớp `title` của Part trong `meta.ts`, sắp theo `order`. Bài `level: advanced` vào Part Nâng cao.
- Quy tắc đặt `navTitle` (tên ngắn hiển thị trên sidebar; thiếu thì dùng `title`):
  - Viết HOÀN TOÀN bằng tiếng Anh, không dùng tiếng Việt (kể cả một từ).
  - 1–4 từ, tối đa khoảng 28 ký tự để nằm gọn trên một dòng.
  - Phong cách docs chính thức: sentence case, dùng đúng thuật ngữ của thư viện, bỏ ngoặc đơn và danh sách cú pháp.
  - Không trùng nhau trong cùng một khoá.
  - Chỉ áp dụng cho `navTitle`; `title` và nội dung bài giữ nguyên tiếng Việt.
  - Trang bài học, breadcrumb, nút Trước/Sau và search vẫn hiển thị `title` đầy đủ; search tìm được cả `title` và `navTitle`.
  - Ví dụ: `"Introduction"`, `"Variables and types"`, `"Operators and conditionals"`, `"Loops"`, `"Functions"`, `"Arrays"`, `"Objects"`, `"ES modules"`, `"Scope and closures"`, `"Async/await"`, `"Fetch and JSON"`, `"DOM and events"`.
- Thêm bài mới chỉ cần tạo file `.md`, KHÔNG sửa `meta.ts`.
- Thêm khoá học mới: KHÔNG cần sửa `tracks.ts` hay bất kỳ file nào ngoài thư mục của khoá đó.
  1. Tạo thư mục `src/content/<track>/<category>/<course>/` (ví dụ `src/content/frontend/libraries/vitest/`).
  2. Tạo file `meta.ts` với `track`, `category`, `slug` khớp đúng tên 3 thư mục, kèm `order` (số thứ tự không trùng trong cùng `track/category`) và tuỳ chọn `draft: true` nếu muốn ẩn khi đang viết dở.
  3. Tạo các file bài học trong `src/content/<track>/<category>/<course>/lessons/NN-ten-bai.md` có `part` khớp đúng `title` của một Part trong `meta.ts`.
  4. Chạy `npm run dev` — hệ thống tự đăng ký khoá học, tự dựng `recommendedPath`, search, Cheatsheet và Home; nếu sai thư mục, trùng `order`, hoặc lệch `part` sẽ có cảnh báo trong console dev.

Mẫu `meta.ts`:

```ts
import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: '<course-slug>',
  track: 'frontend', // khớp thư mục <track>
  category: 'libraries', // khớp thư mục <category>
  title: 'Course Full Name',
  shortTitle: 'Course Name',
  description: 'Mô tả ngắn gọn khoá học.',
  icon: 'BookOpen', // tên icon lucide trong src/lib/icons.ts
  order: 3, // số thứ tự trong cùng track/category
  // draft: true, // bật để ẩn khoá học đang viết dở
  orderLabel: 'Bước 3',
  officialDocs: [
    { label: 'Official Docs', url: 'https://example.com/docs' },
  ],
  parts: [
    {
      id: 'core',
      title: 'Part A: Cơ bản',
      level: 'core',
      description: 'Các khái niệm dùng hằng ngày.',
    },
    {
      id: 'advanced',
      title: 'Part B: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
    },
  ],
}

export default meta
```

Mẫu frontmatter bài học (`lessons/01-intro.md`):

```yaml
---
title: "Giới thiệu <Tên công nghệ> và ví dụ đầu tiên"
navTitle: "Introduction"
level: core
course: <course-slug>
part: "Part A: Cơ bản"
order: 1
goals:
  - "Hiểu ..."
  - "Biết ..."
docs:
  - label: "Official Docs"
    url: "https://example.com/docs"
quiz:
  - question: "Câu hỏi?"
    options: ["A", "B", "C", "D"]
    answer: 0
    explanation: "Giải thích đáp án."
---
```
- Mỗi course chia thành các **Part** (ví dụ course Vue: Cơ bản, Vue Router, Pinia, Nâng cao).
- Mỗi course có Part cuối tên **"Nâng cao"** (xem mục 6).

## 3. DESIGN (tham chiếu: Stripe Docs, Vercel, Scalar)

Cảm giác mong muốn: hiện đại, tối giản, sắc nét, đọc lâu không mỏi, content-first.

**Lấy gì từ đâu**

- **Stripe Docs**: bố cục 3 cột, typography tinh tế, khoảng trắng rộng rãi, callout gọn,
  bảng và code block trình bày sạch, cảm giác "chỉn chu".
- **Vercel (Geist)**: bảng màu đơn sắc (đen/trắng/xám), viền hairline 1px thay cho shadow,
  khoảng cách chặt và đều, dark mode đẹp, font Geist.

**Bố cục**

- Navbar cao 56px, sticky, nền mờ (backdrop-blur) + viền dưới hairline: logo, link, ô tìm kiếm Ctrl+K, nút theme.
- Sidebar trái 260px, nền phẳng đặc, viền phải mảnh (Track → Category nhãn nhỏ viết hoa → Course → Part → Lesson).
  Mặc định thu gọn 2 cấp: ban đầu chỉ hiện tiêu đề category và tên khoá học (không hiện Part hay bài học).
  Click vào khoá học: xổ ra danh sách Part (các Part vẫn đóng) và chuyển đến trang khoá học; click lại khi đang ở trang đó thì thu gọn.
  Click vào Part: xổ ra danh sách bài học. Part cuối có badge "Nâng cao".
  Ngoại lệ: vào thẳng URL bài học hoặc chuyển bài bằng nút Trước/Sau thì tự mở đúng khoá học và Part chứa bài đó; vào URL trang khoá học thì mở khoá học đó.
  Phân cấp bằng cỡ chữ, độ đậm và thụt lề; mục đang chọn chữ màu brand đậm hơn, hover đổi màu chữ nhẹ; tên bài dài được xuống dòng.
- Nội dung giữa tối đa 720px. Mục lục phải 200px ("Trên trang này", highlight heading đang cuộn).
- Cuối bài: thẻ "Đối chiếu tài liệu chính chủ" và hai nút "← Bài trước" / "Bài tiếp theo →".
- Mobile: sidebar thành Sheet, mục lục ẩn, code block cuộn ngang.

**Design tokens** (khai báo CSS variables trong styles/tokens.css, MỘT nơi duy nhất)

- Light: nền #FFFFFF, nền phụ #FAFAFA, viền #EAEAEA, chữ chính #0A0A0A, chữ phụ #666666
- Dark: nền #0A0A0A, nền phụ #111111, viền #262626, chữ chính #EDEDED, chữ phụ #A1A1A1
- Accent duy nhất: indigo #4F46E5 (light) / #818CF8 (dark). Dùng tiết kiệm: link, vạch active, nút chính.
- Ngữ nghĩa cho callout: info #2563EB, warning #D97706, error #DC2626, success #16A34A
  (callout: nền rất nhạt + vạch trái 3px + icon, kiểu Stripe).
- Font: Geist Sans (nội dung/UI), Geist Mono (code); fallback Inter, system-ui, ui-monospace.
  Cỡ chữ 16px, line-height 1.7; H1 36px, H2 26px, H3 20px, letter-spacing hơi âm ở tiêu đề.
- Bo góc: 8px (thẻ, code block), 6px (nút, input). Spacing bội số của 4px.
- Hầu như không dùng shadow; chỉ dùng cho phần tử nổi (modal Ctrl+K, dropdown).
- Code block: nền tối mềm cả hai theme (#0F0F10), viền hairline, thanh tiêu đề nhỏ có tên ngôn ngữ
  và nút Copy; highlight bằng Shiki. Placeholder `<...>` ở Lớp 1 tô màu riêng để nổi bật.
- Chuyển động: 150ms ease, chỉ cho hover/focus/mở-đóng. Không animation lòe loẹt.
- Bắt buộc: tương phản AA, focus ring rõ, điều hướng bàn phím, tôn trọng prefers-reduced-motion.
- Nút Copy đổi sang "Đã copy!" kèm icon check trong ~1.5 giây.

**Trang cần có**: Home (hero gọn, lộ trình gợi ý, 3 khối Category với thẻ Course), TrackHome,
CourseHome (mô tả + danh sách bài theo Part), Lesson, Cheatsheet, Playground. Tìm kiếm Ctrl+K
(Command + Fuse.js) xuyên mọi course. Lộ trình gợi ý Languages → Frameworks → Libraries
(nhãn "Học trước/Học sau"), thứ tự course: JavaScript → TypeScript → Vue → Tailwind → Axios + Zod.

## 4. KHUÔN BÀI HỌC (bắt buộc, đúng thứ tự, áp dụng cho CẢ bài cơ bản và nâng cao)

1. **Mục tiêu**: 2-3 gạch đầu dòng, mỗi dòng bắt đầu bằng động từ
   (Hiểu.../Biết.../Tự viết được...), nói rõ học xong làm được gì.
2. **Giải thích**: tối thiểu 3 đoạn, có 1 ví von đời thường, nói VÌ SAO cần cái này.
3. **Cú pháp**: lặp lại khuôn 3 LỚP (mục 5) cho MỖI API/hàm/khái niệm mới.
4. **Lỗi thường gặp**: tối thiểu 3 lỗi, mỗi lỗi có code Sai và code Đúng + 1 câu giải thích vì sao.
5. **Quiz**: 3 câu trắc nghiệm, có giải thích đáp án (trong frontmatter). Chấm tại chỗ, không lưu điểm.
6. **Tóm tắt** 3-5 ý chính.
7. **Đối chiếu tài liệu chính chủ** (MỤC CUỐI CÙNG, bắt buộc): xem mục 7.

## 5. KHUÔN GIẢI THÍCH CÚ PHÁP: 3 LỚP (quy tắc quan trọng nhất)

Trước khi cho code thật, MỖI API/hàm/khái niệm mới phải đi đủ 3 lớp, theo thứ tự
**tổng quát → giải phẫu → ví dụ đơn giản → ví dụ thực tế**:

| Lớp | Là gì | Mục đích |
| --- | --- | --- |
| 1. Cú pháp tổng quát (template) | Khung code với chỗ trống đặt tên rõ, dạng `<placeholderName>`, CHƯA dùng dữ liệu thật | Thấy "hình dạng" của câu lệnh |
| 2. Giải phẫu từng phần | Bảng `Phần \| Ý nghĩa \| Bắt buộc/Tuỳ chọn \| Kiểu` | Hiểu từng mảnh |
| 3. Ví dụ cụ thể | Điền chỗ trống bằng dữ liệu thật: ví dụ tối thiểu → ví dụ thực tế (domain User/Post/Todo) | Thấy cách dùng thực tế |

Với dòng code dài, có generic hoặc nhiều tham số: thêm sơ đồ **"Đọc từ trái sang phải"**
(dùng │ └─, mỗi token một dòng chú thích).

### Quy ước ngôn ngữ trong code

- Mọi code (tên biến, hàm, kiểu, key, URL, chuỗi demo) viết bằng TIẾNG ANH.
- Placeholder ở Lớp 1 viết bằng tiếng Anh, camelCase, trong dấu `<...>`:
  `<instanceName>`, `<baseUrl>`, `<timeoutMs>`, `<DataType>`, `<headerName>`, `<headerValue>`.
- Khi dòng code có generic (`axios.get<...>`), viết placeholder kiểu là `<DataType>` bên trong
  dấu generic và ghi chú ngay bên dưới: "`<DataType>` là chỗ trống, thay bằng kiểu thật, ví dụ `User[]`".
- Bảng giải phẫu: cột "Phần" dùng đúng tên placeholder tiếng Anh; các cột còn lại viết tiếng Việt.
- Sơ đồ "Đọc từ trái sang phải": code giữ tiếng Anh, chú thích bên cạnh bằng tiếng Việt.
- Comment trong code: tiếng Việt, ngắn gọn.
- Thuật ngữ kỹ thuật (generic, interceptor, destructuring...) giữ nguyên tiếng Anh,
  giải thích nghĩa bằng tiếng Việt ở lần đầu xuất hiện.

### Ví dụ chuẩn (bám đúng hình thức này)

**1. Cú pháp tổng quát**

```ts
const <instanceName> = axios.create({
  baseURL: '<baseUrl>',
  timeout: <timeoutMs>,
  headers: { '<headerName>': '<headerValue>' },
})
```

**2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<instanceName>` | Tên bạn đặt cho instance, dùng để gọi API ở mọi nơi | Có | tên biến |
| `<baseUrl>` | Phần đầu chung của mọi URL, các request sau chỉ cần viết đường dẫn ngắn | Nên có | `string` |
| `<timeoutMs>` | Quá thời gian này thì huỷ và báo lỗi | Nên có | `number` (ms) |
| `<headerName>` / `<headerValue>` | Header gửi kèm mọi request | Tuỳ chọn | `string` |

**3. Ví dụ cụ thể**

```ts
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000, // 10 giây
})
api.get('/users') // thực chất gọi https://jsonplaceholder.typicode.com/users
```

**Đọc từ trái sang phải**

```
axios.get<User[]>('/users', { params: { page: 1 } })
│     │   │       │         └─ tuỳ chọn: params, headers, timeout...
│     │   │       └─ đường dẫn (ghép với baseURL)
│     │   └─ kiểu dữ liệu TS kỳ vọng trả về
│     └─ phương thức HTTP
└─ thư viện
```

Quy tắc đi kèm: mọi ký hiệu lạ (`<T>`, `?`, `!`, `as const`, `typeof`, `v-model`, `$`...)
phải được giải thích ở lần đầu xuất hiện. Không được nhảy thẳng vào ví dụ phức tạp.
Course không phải TS (JS, Tailwind, Vue template) vẫn dùng đủ 3 lớp, thay "kiểu" bằng
"giá trị cho phép" khi phù hợp (ví dụ class Tailwind, directive Vue).

## 6. PHÂN CHIA CƠ BẢN / NÂNG CAO

- **Cơ bản** (`level: core`): chỉ phần dùng hằng ngày, đủ để làm dự án thật. Học theo thứ tự.
- **Nâng cao** (`level: advanced`): Part cuối của mỗi course, ít dùng nhưng đáng biết.
  Vẫn dùng ĐỦ khuôn bài (mục 4, 5, 7), chỉ khác là nằm riêng, có badge, mở đầu bằng dòng
  "Bài này tuỳ chọn, học khi đã vững phần Cơ bản".
- Không trộn kiến thức nâng cao vào bài cơ bản. Bài cơ bản gặp khái niệm nâng cao thì
  chỉ ghi 1 dòng "xem thêm: <link nội bộ tới bài nâng cao>".
- Meta mỗi bài khai báo `level`, sidebar tự nhóm theo Part và level.

## 7. QUY TẮC NỘI DUNG VÀ TÀI LIỆU CHÍNH CHỦ

- Câu ngắn, từ đơn giản, NHƯNG không bỏ bước. Thà dài mà rõ còn hơn ngắn mà thiếu.
  "Dễ hiểu" là về cách diễn đạt, không phải độ dài.
- Bám tài liệu gốc về độ chính xác (cú pháp, tên hàm, hành vi). Diễn đạt lại bằng lời riêng,
  KHÔNG chép hay dịch sát từng câu (tránh vi phạm bản quyền, giữ giọng văn thống nhất).
- Trước khi viết mỗi bài: liệt kê ý chính của tài liệu gốc, đánh dấu [dùng hằng ngày]/[ít dùng].
  Bài Cơ bản chỉ dạy nhóm [dùng hằng ngày]; nhóm [ít dùng] đưa vào bài Nâng cao hoặc phần đối chiếu.
- Giữ lại cảnh báo/lưu ý quan trọng của tài liệu gốc (diễn đạt lại).
- Không chắc điều gì thì ghi "cần kiểm tra lại", không tự bịa.

### Mục cuối bài: "Đối chiếu tài liệu chính chủ" (bắt buộc ở MỌI bài)

- Là mục cuối cùng của bài. Mục đích: người học đối chiếu nội dung bài với tài liệu gốc.
- Khai báo trong frontmatter dạng danh sách `docs:` (mỗi phần tử gồm `label` và `url`);
  giao diện hiển thị thành thẻ "Đối chiếu tài liệu chính chủ" ở cuối bài.
- Trong thân bài, mục này liệt kê mỗi link kèm 1 dòng nói trang đó đối chiếu với phần nào của bài.
- Tối thiểu 1 link, nên 2-4 link, trỏ đúng trang docs của chủ đề bài (không chỉ trang chủ, nếu có trang cụ thể).
- Nguồn chính chủ theo course:

  | Course | Nguồn |
  | --- | --- |
  | Axios | axios-http.com |
  | Zod | zod.dev |
  | Vue | vuejs.org |
  | Vue Router | router.vuejs.org |
  | Pinia | pinia.vuejs.org |
  | Tailwind CSS | tailwindcss.com/docs |
  | TypeScript | typescriptlang.org/docs |
  | JavaScript | developer.mozilla.org (MDN) |

- CHỈ dùng URL đã được cung cấp hoặc đã thực sự đọc được. KHÔNG tự đoán đường dẫn.
  Không chắc URL con thì dùng link trang chủ docs của thư viện và ghi "cần kiểm tra lại".
- Có thể kèm 1 dòng "Bài tiếp theo" và (nếu có) link nội bộ tới bài Nâng cao liên quan.

## 8. QUY TẮC CODE MẪU

- TS strict, không `any`, đặt tên rõ nghĩa bằng tiếng Anh. (Course JS: JS thuần, ES modules.)
- Mỗi snippet tối đa ~25 dòng, chạy được, đúng cú pháp phiên bản đã cài.
- Nhất quán một domain: User / Post / Todo. API demo: JSONPlaceholder hoặc DummyJSON.
- Luôn xử lý loading / error / empty state trong UI demo.
- Schema tách khỏi component, service tách khỏi component.
- Vue: dùng Composition API + `<script setup lang="ts">`, không dạy Options API ở phần Cơ bản.
- Tailwind: dùng cú pháp đúng phiên bản đã cài (v3 và v4 khác nhau), kiểm tra tài liệu trước khi viết.

## 9. QUY TRÌNH LÀM VIỆC (quan trọng)

- MỘT lượt MỘT bài (hoặc một component). Không gen nhiều bài trong một lượt.
- Chỉ sửa/tạo file được chỉ định. Không quét cả repo khi không cần.
- Bài mẫu chuẩn (làm khuôn): `src/content/frontend/libraries/axios-zod/lessons/01-intro.md`.
  Bài mới phải có độ dài và độ sâu tương đương bài mẫu.
- Trước khi kết thúc mỗi bài: tự đối chiếu mục 4, 5, 7 (đặc biệt mục "Đối chiếu tài liệu chính chủ"),
  mục nào thiếu thì bổ sung ngay, không hỏi lại.
- Sửa bài cụt: chỉ bổ sung đúng mục thiếu theo khuôn, không viết lại cả bài.
- SAU MỖI BÀI: tick ROADMAP.md, cập nhật PROGRESS.md, commit. Làm ngay, đừng đợi cuối phiên.
  (PROGRESS.md là nhật ký công việc của DỰ ÁN, không liên quan tính năng của website.)
- Lỗi lặp lại ở nhiều bài → sửa quy ước trong file này, không sửa từng bài.
- Làm từng course một, theo thứ tự trong ROADMAP. Chưa xong course trước thì không sang course sau.
- Khi sắp hết token: dừng ở ranh giới sạch, ghi rõ chỗ dở vào PROGRESS.md, commit.
