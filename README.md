# Nền tảng học tập lập trình (tiếng Việt): Sổ tay prompt

File này là **sổ tay prompt** để điều khiển AI (Antigravity, AGENT Code, Cursor...) làm việc trên dự án.
Copy prompt cần dùng, thay phần trong `[ngoặc vuông]`, rồi dán vào AI.

> Nguyên tắc vàng: **Repo là bộ nhớ, không phải chat.** Mọi quy ước nằm trong file, nên đổi chat hay đổi account chỉ cần bảo AI đọc lại các file đó.

---

## 0. Tổng quan nhanh

**Dự án:** web học tập (không phải project thực hành), deploy Vercel, 1 project duy nhất.
Không đăng nhập, không theo dõi tiến độ học.

**Cấu trúc nội dung 4 tầng:** `Track → Category → Course → Lesson`

| Tầng | Ví dụ |
| --- | --- |
| Track | Frontend, Backend |
| Category | `languages`, `frameworks`, `libraries` |
| Course | javascript, typescript, vue, tailwindcss, axios-zod |
| Lesson | `01-intro.md`, `02-http-methods.md`... |

**Mẹo phân biệt Category:** Language là thứ bạn *viết bằng*; Framework là thứ *dựng ứng dụng trên* (nó gọi code của bạn); Library là thứ *bạn gọi* khi cần.

**Đường dẫn bài:** `src/content/<track>/<category>/<course>/lessons/NN-ten-bai.md`
**Route:** `/:track/:category/:course/:lesson`

**Thêm bài mới chỉ cần tạo file `.md`, KHÔNG sửa `meta.ts`.** Slug là tên file bỏ đuôi `.md`. Frontmatter `part` phải khớp `title` của Part đã khai trong `meta.ts`. `meta.ts` chỉ giữ tên course và danh sách Part (`id`, `title`, `level`, `description`), không khai từng bài.

**Bộ file ở thư mục gốc (AI phải đọc đầu mỗi phiên):**

| File | Vai trò |
| --- | --- |
| `AGENT.md` | Quy ước cố định: stack, design, khuôn bài, quy tắc nội dung |
| `ROADMAP.md` | Danh sách bài/tính năng, tick `[x]` khi xong |
| `PROGRESS.md` | Nhật ký công việc: đã xong, đang dở, bước tiếp theo |
| `README.md` | Sổ tay prompt này |

**Khuôn bài học (6 mục + mục cuối bắt buộc):** Mục tiêu → Giải thích → Cú pháp (3 lớp) → Lỗi thường gặp → Quiz → Tóm tắt → **Đối chiếu tài liệu chính chủ**.

**Khuôn 3 lớp cho mỗi API/hàm mới:** Cú pháp tổng quát (placeholder) → Giải phẫu (bảng) → Ví dụ tối thiểu → Ví dụ thực tế.

**Quy ước ngôn ngữ:** code (tên biến, placeholder, chuỗi demo) viết tiếng Anh; giải thích và comment viết tiếng Việt.

---

## 1. Lộ trình làm việc (thứ tự khuyến nghị)

| Giai đoạn | Việc | Prompt ở mục |
| --- | --- | --- |
| 0 | Tạo `AGENT.md`, `ROADMAP.md`, `PROGRESS.md` | 2.1 |
| 1 | Dựng khung (layout, router, tokens, sidebar) | 2.2 |
| 2 | Component đặc thù + pipeline render + bài mẫu | 2.3 |
| 3 | Viết từng bài, từng course một | 4 |
| 4 | Cheatsheet, Playground, tìm kiếm Ctrl+K, deploy | 5 |
| Về sau | Thêm course, thêm Backend, nâng cấp phiên bản | 6, 7, 8 |

---

## 2. Khởi động dự án

### 2.1. Giai đoạn 0: Tạo 3 file quy ước

> Chỉ dùng khi repo còn trống và bạn có sẵn nội dung `AGENT.md`, `ROADMAP.md`, `PROGRESS.md`.

```
Bạn là Senior Frontend Engineer kiêm người hướng dẫn kỹ thuật.
Tôi xây dựng web học tập lập trình tiếng Việt, cấu trúc Track → Category → Course → Lesson.
Category gồm Programming Languages (JS, TS), Frameworks (Vue + Router + Pinia),
Libraries & Tools (Tailwind, Axios + Zod). Mỗi course có Part Nâng cao riêng.
Code trong bài viết bằng tiếng Anh, giải thích bằng tiếng Việt.
Website KHÔNG có tracking tiến độ học, KHÔNG đăng nhập.
Mỗi bài có mục cuối "Đối chiếu tài liệu chính chủ".
Giao diện tham chiếu Stripe Docs, Vercel (Geist), Scalar (xem AGENT.md mục 3).
Làm theo các giai đoạn, DỪNG ở cuối mỗi giai đoạn để tôi duyệt.

GIAI ĐOẠN 0: Tạo AGENT.md, ROADMAP.md, PROGRESS.md ở thư mục gốc với nội dung tôi dán
bên dưới (nguyên văn, không sửa). Nếu thấy mâu thuẫn hay chỗ không hợp lý, báo tôi,
đừng tự sửa.
[DÁN NỘI DUNG 3 FILE VÀO ĐÂY]
```

### 2.2. Giai đoạn 1: Dựng khung

```
Đọc AGENT.md, ROADMAP.md, PROGRESS.md.

GIAI ĐOẠN 1: Dựng khung (một lượt riêng).
Theo AGENT.md mục 1-3: Vite + Vue 3 + TS strict, Tailwind, shadcn-vue
(chỉ add: button, tabs, accordion, alert, command, tooltip, sonner, sheet,
table, radio-group, card, scroll-area, collapsible, badge).
Router /:track/:category/:course/:lesson; tracks.ts và meta.ts mẫu phải có đủ 3 category
(languages, frameworks, libraries), mỗi category 1 course giả (có Part Cơ bản và Part Nâng cao)
để kiểm thử sidebar và trang chủ. Category rỗng thì ẩn.
tokens.css theo đúng token ở mục 3, font Geist, dark mode, layout 3 cột,
trang Home/TrackHome/CourseHome. Không làm bất kỳ tính năng tracking tiến độ nào.
Chưa viết nội dung bài. Tra tài liệu chính thức để cài đúng phiên bản.
Cuối giai đoạn: build, sửa lỗi TS, cập nhật PROGRESS.md (ghi phiên bản đã cài), commit. Rồi dừng.
```

### 2.3. Giai đoạn 2: Component đặc thù + bài mẫu

```
Đọc AGENT.md, PROGRESS.md, ROADMAP.md.

GIAI ĐOẠN 2: Làm các component đặc thù: CodeBlock, Quiz, SyntaxBreakdown, LessonLayout,
DocsReference, cùng pipeline render .md (frontmatter, mục mục lục phải, Shiki,
thẻ DocsReference đọc từ frontmatter `docs`).
Sau đó tạo bài mẫu src/content/frontend/libraries/axios-zod/lessons/01-intro.md
theo đúng khuôn trong AGENT.md mục 4, 5, 7 (hoặc dùng nội dung bài mẫu tôi dán bên dưới).
Dùng component shadcn có sẵn trước khi tự viết. Không dùng thư viện ngoài danh sách cho phép.
Cuối giai đoạn: chạy build, mở thử bài mẫu, sửa lỗi, cập nhật PROGRESS.md, commit. Rồi dừng.
[DÁN BÀI MẪU Ở ĐÂY NẾU CÓ]
```

---

## 3. Prompt dùng mỗi phiên

### 3.1. Mở phiên (mỗi lần đổi chat/account)

```
Đọc AGENT.md, PROGRESS.md, ROADMAP.md ở thư mục gốc.
Tóm tắt trong 5 dòng dự án đang ở đâu, rồi làm bước tiếp theo trong PROGRESS.md.
Chỉ sửa file liên quan. Sau mỗi bài: tick ROADMAP, cập nhật PROGRESS, commit.
Sắp hết token thì dừng ở ranh giới sạch và ghi rõ chỗ dở vào PROGRESS.md.
```

### 3.2. Kiểm tra AI đã hiểu dự án chưa

```
Không viết code. Trả lời ngắn: (1) cấu trúc 4 tầng của dự án, (2) khuôn bài học gồm
những mục nào, (3) khuôn 3 lớp là gì, (4) bài mẫu chuẩn nằm ở đâu, (5) việc nào nên làm tiếp.
```

### 3.3. Sắp hết token / kết thúc phiên

```
Dừng ở ranh giới sạch. Cập nhật PROGRESS.md: đã xong gì, đang dở chỗ nào (nêu đường dẫn
file và mục còn thiếu), bước tiếp theo. Tick ROADMAP.md các bài đã xong. Rồi commit.
```

### 3.4. Khi AI quên quy ước giữa chừng

```
Dừng lại. Đọc lại AGENT.md mục [số mục] và ROADMAP.md. Chỉ ra chỗ bạn vừa làm sai so với
quy ước, rồi sửa đúng chỗ đó. Không viết lại phần khác.
```

---

## 4. Viết bài (Giai đoạn 3)

> Quy tắc: **một lượt một bài**. Làm từng course một, theo thứ tự trong `ROADMAP.md`.

### 4.1. Viết một bài Cơ bản

```
Viết bài [course]/[NN-ten-bai] (level: core).
Nguồn chính: [URL docs hoặc dán nội dung trang].
Làm theo AGENT.md mục 4, 5, 7; lấy axios-zod/01-intro.md làm khuôn độ dài và độ sâu.
Mỗi API mới phải đủ 3 lớp: cú pháp tổng quát → giải phẫu → ví dụ đơn giản → ví dụ thực tế.
Code (tên biến, placeholder, chuỗi demo) tiếng Anh; comment và giải thích tiếng Việt.
Trước khi viết: liệt kê ý chính của tài liệu, đánh dấu [dùng hằng ngày]/[ít dùng].
Chỉ dạy nhóm [dùng hằng ngày].
Mục cuối "Đối chiếu tài liệu chính chủ" bắt buộc: khai báo `docs:` trong frontmatter
và liệt kê link trong thân bài, kèm 1 dòng nói link đối chiếu phần nào của bài.
Chỉ dùng URL tôi cung cấp hoặc bạn đã đọc được; không chắc thì dùng trang chủ docs
và ghi "cần kiểm tra lại".
Chỉ tạo file src/content/[track]/[category]/[course]/lessons/[NN-ten-bai].md.
Cuối cùng tự đối chiếu khuôn bài và bổ sung chỗ thiếu. Rồi tick ROADMAP, cập nhật PROGRESS, commit.
```

### 4.2. Viết một bài Nâng cao

```
Viết bài [course]/[NN-adv-ten-bai] (level: advanced).
Dùng đúng khuôn như bài cơ bản (AGENT.md mục 4, 5, 7), mở đầu bằng dòng
"Bài này tuỳ chọn, học khi đã vững phần Cơ bản". Nguồn chính: [URL/nội dung].
Code tiếng Anh, giải thích tiếng Việt. Có đủ mục "Đối chiếu tài liệu chính chủ".
Chỉ tạo file này. Xong thì tick ROADMAP, cập nhật PROGRESS, commit.
```

### 4.3. Viết bài khi AI không mở được link

```
Dưới đây là nội dung trang tài liệu gốc [URL]. Dùng nó làm nguồn chính để viết bài
[course]/[NN-ten-bai] theo AGENT.md. Không chép hay dịch sát; diễn đạt lại bằng lời riêng.
[DÁN NỘI DUNG TRANG]
```

### 4.4. Bổ sung bài bị cụt

```
Bài [đường dẫn] đang thiếu mục [tên mục]. Chỉ bổ sung đúng mục đó theo
AGENT.md mục 4, 5, 7, giữ độ sâu như bài mẫu. Không viết lại phần khác.
```

### 4.5. Rà soát một bài theo khuôn (checklist)

```
Mở bài [đường dẫn]. Đối chiếu với AGENT.md mục 4, 5, 7 và bài mẫu. Trả về checklist:
- Mục tiêu 2-3 dòng bắt đầu bằng động từ?
- Giải thích tối thiểu 3 đoạn, có ví von đời thường, có nói VÌ SAO?
- Mỗi API mới đủ 3 lớp (tổng quát, giải phẫu, ví dụ tối thiểu + thực tế)?
- Có sơ đồ "Đọc từ trái sang phải" cho dòng code dài/generic?
- Lỗi thường gặp tối thiểu 3, mỗi lỗi có code Sai/Đúng + giải thích?
- Quiz 3 câu có giải thích?
- Tóm tắt 3-5 ý?
- Mục cuối "Đối chiếu tài liệu chính chủ" có `docs:` trong frontmatter và link hợp lệ?
- Ký hiệu lạ đã được giải thích lần đầu xuất hiện?
- Code đúng quy ước ngôn ngữ (code tiếng Anh, comment tiếng Việt)?
Chỉ liệt kê mục thiếu, rồi sửa đúng các mục đó.
```

### 4.6. Kiểm tra link tài liệu của một bài

```
Mở bài [đường dẫn]. Với mỗi URL trong `docs:` và mục "Đối chiếu tài liệu chính chủ",
kiểm tra trang còn tồn tại và nội dung bài có khớp trang đó không. Liệt kê link hỏng
hoặc chỗ bài lệch tài liệu, rồi sửa đúng chỗ đó.
```

### 4.7. Kiểm tra code mẫu trong bài chạy được

```
Mở bài [đường dẫn]. Với từng snippet, kiểm tra: đúng cú pháp phiên bản đã cài (xem PROGRESS.md),
không dùng `any`, chạy được. Với snippet cần chạy thử, tạo file tạm ngoài thư mục content,
chạy kiểm tra type (tsc) rồi xoá file tạm. Báo snippet nào sai và sửa đúng chỗ đó.
```

### 4.8. Viết nhiều bài liên tiếp (khi còn nhiều token)

```
Làm lần lượt các bài [NN] đến [MM] của course [course] trong ROADMAP.md.
Mỗi bài làm XONG hoàn toàn (đủ khuôn, tick ROADMAP, cập nhật PROGRESS, commit) rồi mới sang bài kế.
Nếu sắp hết token, dừng sau khi commit bài đang làm và ghi bài kế tiếp vào PROGRESS.md.
Nguồn chính từng bài: [URL docs chung hoặc "tự tra tài liệu chính chủ"].
```

---

## 5. Tính năng còn lại (Giai đoạn 4)

### 5.1. Cheatsheet cho một course

```
Tạo cheatsheet cho course [course] tại src/content/[track]/[category]/[course]/cheatsheet.ts.
Chia nhóm theo chủ đề (ví dụ Axios: Request, Interceptor, Lỗi). Mỗi snippet gồm:
title, description (tiếng Việt, 1 dòng), code (tiếng Anh, tối đa 8 dòng), link nội bộ
tới bài chi tiết. Chỉ lấy nội dung đã có trong các bài đã viết, không thêm kiến thức mới.
Trang Cheatsheet có tab theo course, ô tìm kiếm, nút Copy "Đã copy!". Không sửa file khác.
```

### 5.2. Trang Playground (Axios + Zod)

```
Làm trang Playground: chọn method và endpoint (JSONPlaceholder: /users, /users/1, /posts, /todos),
bấm "Gửi request", hiển thị loading / data / lỗi (mạng, timeout, 4xx, 5xx) và kết quả
validate Zod bằng safeParse (hợp lệ hoặc lỗi theo từng field). Có khối hiển thị code đang chạy
kèm nút Copy. Schema nằm ở src/schemas/, service ở src/api/services/, tách khỏi component.
Dùng đúng cú pháp phiên bản Axios/Zod đã cài (xem PROGRESS.md).
```

### 5.3. Tìm kiếm Ctrl+K

```
Làm tìm kiếm Ctrl+K bằng component Command (shadcn-vue) + Fuse.js, tìm xuyên mọi course.
Nhóm kết quả: Bài học, Cheatsheet, Khoá học. Highlight từ khớp. Chỉ mục (index) sinh từ
meta.ts và frontmatter các bài (title, goals), không tải toàn bộ nội dung bài.
Hỗ trợ bàn phím (↑↓ chọn, Enter mở, Esc đóng). Có trạng thái "Không tìm thấy".
```

### 5.4. Deploy Vercel

```
Chuẩn bị deploy Vercel: kiểm tra `npm run build` sạch lỗi, thêm vercel.json với rewrite
về index.html cho SPA (để reload ở route con không bị 404), kiểm tra route
/:track/:category/:course/:lesson chạy sau build. Cập nhật PROGRESS.md.
Hướng dẫn tôi từng bước kết nối repo GitHub với Vercel.
```

---

## 6. Mở rộng nội dung Frontend

### 6.1. Thêm một course Frontend mới (ví dụ React, Pinia riêng, Vite, Vitest...)

```
Thêm course mới: [tên course] vào Track Frontend, Category [languages | frameworks | libraries].

Bước 1: Hỏi tôi 3 điều nếu chưa rõ: phạm vi (core gồm gì, advanced gồm gì), nguồn tài liệu
chính chủ, tiền đề cần biết trước. Nếu tôi đã nêu đủ thì bỏ qua bước này.
Bước 2: Chỉ thiết kế, CHƯA viết bài. Đề xuất danh sách bài dạng ROADMAP (Part Cơ bản,
Part Nâng cao, mỗi bài 1 dòng kèm ghi chú nội dung chính). Chỉ đưa vào Cơ bản phần dùng
hằng ngày; phần ít dùng đưa vào Nâng cao. Mỗi bài nhỏ vừa một lượt viết.
Bước 3: Sau khi tôi duyệt: (a) thêm mục course vào ROADMAP.md kèm "Nguồn chính chủ",
(b) tạo thư mục src/content/frontend/[category]/[course-id]/ với meta.ts và cheatsheet.ts rỗng,
(c) đăng ký vào tracks.ts, (d) kiểm tra site build được và course hiện đúng ở sidebar/trang chủ.
KHÔNG sửa code khung (layout, router, component). Nếu bắt buộc phải sửa, dừng lại và báo tôi.
Chưa viết nội dung bài. Cập nhật PROGRESS.md, commit.
```

### 6.2. Thêm một Part mới vào course có sẵn

```
Thêm Part "[tên Part]" vào course [course] (vị trí: [trước Part Nâng cao | cuối]).
Đề xuất danh sách bài cho Part này (mỗi bài 1 dòng), chờ tôi duyệt. Sau đó thêm vào
ROADMAP.md và meta.ts của course. Part Nâng cao luôn là Part cuối. Chưa viết nội dung bài.
```

### 6.3. Thêm bài lẻ vào course có sẵn

```
Thêm bài "[tên bài]" vào course [course], Part [tên Part], level [core | advanced],
đặt sau bài [NN-ten-bai]. Đánh số lại tên file các bài phía sau nếu cần và cập nhật
mọi link nội bộ bị ảnh hưởng và ROADMAP.md. Thêm bài mới chỉ cần tạo file .md,
KHÔNG sửa meta.ts. Frontmatter `part` phải khớp title của Part trong meta.ts;
slug = tên file bỏ đuôi .md. Chưa viết nội dung bài, chỉ tạo mục trong ROADMAP (chưa tick).
```

### 6.4. Tách một course thành hai

```
Tách course [course] thành hai course: [course-a] (gồm các bài [..]) và [course-b]
(gồm các bài [..]). Di chuyển file, đổi số thứ tự bài, cập nhật meta.ts, tracks.ts,
ROADMAP.md và mọi link nội bộ. Chạy build để chắc không còn link hỏng. Commit.
```

### 6.5. Gộp hoặc đổi tên course

```
Đổi tên/gộp course [course cũ] thành [course mới]. Cập nhật tên thư mục, id trong meta.ts,
tracks.ts, ROADMAP.md, các link nội bộ và route. Tìm toàn repo để chắc không còn chuỗi
tên cũ. Chạy build rồi commit.
```

---

## 7. Mở rộng sang Backend (kích hoạt Track Backend lần đầu)

> Track Backend đã được dự trù trong khung (Category rỗng thì ẩn). Khi thêm course đầu tiên, Track Backend sẽ tự hiện.

### 7.1. Kích hoạt Track Backend và thêm course đầu tiên

```
Kích hoạt Track Backend và thêm course đầu tiên: [ví dụ: Node.js cơ bản | Express | NestJS | SQL | Prisma | Python].

Bước 1: Xác định Category đúng cho course này
(languages = ngôn ngữ/runtime, frameworks = NestJS/Express..., libraries = Prisma/Zod server/JWT...).
Bước 2: Cập nhật AGENT.md, thêm mục "Quy ước riêng cho Track Backend":
- Domain demo vẫn User / Post / Todo để nhất quán toàn dự án.
- Code demo chạy được bằng [Node.js version X / Python Y], ghi rõ lệnh chạy.
- Bài có phần chạy lệnh terminal thì trình bày dạng khối ```bash, kèm kết quả mong đợi.
- Khuôn bài 6 mục + 3 lớp + mục cuối "Đối chiếu tài liệu chính chủ" áp dụng y như Frontend.
- Nguồn chính chủ của course: [liệt kê].
Bước 3: Đề xuất danh sách bài (Part Cơ bản, Part Nâng cao), chờ tôi duyệt.
Bước 4: Sau khi duyệt: thêm vào ROADMAP.md (mục "# BACKEND"), tạo thư mục
src/content/backend/[category]/[course-id]/ (meta.ts, cheatsheet.ts, lessons/), đăng ký
trong tracks.ts. Website chỉ HIỂN THỊ nội dung, KHÔNG chạy server thật.
Không sửa code khung. Chưa viết nội dung bài. Cập nhật PROGRESS.md, commit.
```

### 7.2. Thêm course Backend tiếp theo (khi Track Backend đã có)

```
Thêm course Backend mới: [tên course], Category [languages | frameworks | libraries].
Làm đúng quy trình mục 6.1 (thiết kế trước, duyệt, rồi đăng ký). Áp dụng "Quy ước riêng
cho Track Backend" trong AGENT.md. Đề xuất thứ tự học so với các course Backend hiện có.
```

### 7.3. Gợi ý bộ course Backend (tham khảo để lập ROADMAP)

| Category | Course gợi ý | Nguồn chính chủ gợi ý |
| --- | --- | --- |
| Programming Languages | Node.js (runtime + module + fs/http cơ bản), Python | nodejs.org/docs, docs.python.org |
| Frameworks | Express, NestJS | expressjs.com, docs.nestjs.com |
| Libraries & Tools | Prisma, JWT/Auth, Zod phía server, SQL cơ bản | prisma.io/docs, zod.dev |

Gợi ý thứ tự: Node.js → Express → SQL → Prisma → Auth → NestJS. Bạn tự điều chỉnh theo nhu cầu.

### 7.4. Thêm Track hoàn toàn mới (ví dụ DevOps, Mobile)

```
Thêm Track mới: [tên track, id dạng chữ thường]. Vẫn dùng 3 Category cố định
(languages, frameworks, libraries); Category rỗng thì ẩn. Đăng ký trong tracks.ts,
tạo thư mục src/content/[track]/, thêm mục vào Navbar và trang Home nếu khung chưa tự sinh
từ tracks.ts (nếu phải sửa khung, báo tôi trước). Chưa thêm course nào. Cập nhật AGENT.md
phần mô tả Track và ROADMAP.md. Chạy build, commit.
```

### 7.5. Thêm Category thứ 4 (chỉ khi thật sự cần)

```
Đề xuất xem có cần thêm Category mới ngoài languages/frameworks/libraries không.
Nếu cần (ví dụ "databases" hay "tools"), nêu lý do và phương án cập nhật AGENT.md,
tracks.ts, sidebar, trang Home. Chờ tôi duyệt trước khi sửa bất cứ thứ gì.
```

---

## 8. Bảo trì, nâng cấp, sửa lỗi

### 8.1. Nâng cấp phiên bản thư viện và kiểm tra bài lỗi thời

```
Thư viện [tên] đã lên bản [số phiên bản]. Làm lần lượt:
1. Đọc changelog/migration guide chính chủ, liệt kê thay đổi ảnh hưởng đến nội dung bài học
   (cú pháp đổi, API bị deprecated, API mới nên dạy).
2. Quét các bài trong course [course], liệt kê bài nào có code/giải thích cần sửa
   (đường dẫn + dòng + sửa thành gì). CHƯA sửa.
3. Sau khi tôi duyệt danh sách, sửa từng bài một, cập nhật link tài liệu nếu đổi, cập nhật PROGRESS.md
   (phiên bản mới) và AGENT.md nếu quy ước cú pháp đổi.
```

### 8.2. Sửa quy ước khi lỗi lặp lại ở nhiều bài

```
Tôi thấy lỗi lặp lại: [mô tả, ví dụ "bài nào cũng thiếu sơ đồ Đọc từ trái sang phải"].
Đừng sửa từng bài vội. (1) Tìm nguyên nhân trong AGENT.md/bài mẫu (quy ước mơ hồ? thiếu ví dụ?).
(2) Đề xuất đoạn sửa AGENT.md để lỗi này không lặp lại. (3) Sau khi tôi duyệt và bạn sửa
AGENT.md, quét các bài đã viết, liệt kê bài bị ảnh hưởng và sửa theo từng bài (mỗi lượt một bài).
```

### 8.3. Đổi design token / giao diện

```
Đổi giao diện: [mô tả, ví dụ "accent đổi từ indigo sang emerald", "đổi font sang Inter"].
Chỉ sửa src/styles/tokens.css (và font import nếu cần). Không hardcode màu trong component.
Nếu component nào hardcode màu/font, liệt kê và chuyển sang dùng token. Kiểm tra cả light và dark,
tương phản AA. Cập nhật AGENT.md mục 3 cho khớp, commit.
```

### 8.4. Sửa lỗi build / lỗi TypeScript

```
`npm run build` đang lỗi: [dán log lỗi].
Tìm nguyên nhân gốc, sửa tối thiểu, không đổi quy ước dự án, không thêm thư viện mới.
Giải thích ngắn nguyên nhân. Chạy lại build để xác nhận sạch lỗi rồi commit.
```

### 8.5. Sửa bug giao diện

```
Bug: [mô tả hiện tượng, trang nào, thiết bị/trình duyệt nào, cách tái hiện].
Mong đợi: [mô tả đúng]. Tìm nguyên nhân, sửa tối thiểu trong file liên quan, không refactor
rộng. Với bug hiển thị bài học, kiểm tra thêm ở mobile (390px) và dark mode.
```

### 8.6. Rà soát toàn course trước khi coi là hoàn thành

```
Rà soát course [course]: (1) tất cả bài trong ROADMAP đã có file và đã tick?
(2) mỗi bài có frontmatter đủ (title, level, goals, quiz 3 câu, docs)? (3) link nội bộ
"bài tiếp theo"/"xem thêm" đều trỏ đúng? (4) thuật ngữ nhất quán giữa các bài?
(5) mỗi khái niệm được giải thích trước khi bài khác dùng nó? Chỉ liệt kê vấn đề,
chưa sửa. Sau khi tôi duyệt mới sửa.
```

### 8.7. Tối ưu hiệu năng trước khi ra mắt

```
Kiểm tra hiệu năng: course có lazy-load bằng import() không, bundle chính nặng bao nhiêu,
Shiki chỉ nạp các ngôn ngữ cần dùng (ts, js, vue, bash, json, css, html), ảnh/ font có tối ưu không.
Đề xuất các thay đổi theo thứ tự ưu tiên, chờ tôi duyệt rồi mới sửa.
```

---

## 9. Quy tắc dùng AI hiệu quả (nhắc nhanh)

1. **Một lượt một bài.** Gen nhiều bài một lúc thì bài sau sẽ cụt.
2. **Bài mẫu + checklist** hiệu quả hơn mô tả bằng lời. Luôn tham chiếu `axios-zod/01-intro.md`.
3. **Thiết kế trước, viết sau**: với course/Part mới, bắt AI đề xuất danh sách bài, bạn duyệt rồi mới viết.
4. **Chỉ định file cần sửa** để AI không quét cả repo (tốn token).
5. **Lỗi lặp lại thì sửa `AGENT.md`**, không sửa từng bài.
6. **Commit sau mỗi bài** và cập nhật `PROGRESS.md` ngay, đừng đợi cuối phiên.
7. **Link docs do AI viết có thể sai**: thỉnh thoảng bấm thử, hoặc dùng prompt 4.6.
8. **Đổi account/chat**: dán prompt 3.1, mọi thứ còn lại nằm trong repo. Nhớ push GitHub sau mỗi phiên.
9. **Dùng model mạnh** cho thiết kế kiến trúc (Giai đoạn 1, 2, thêm Track mới), **model rẻ hơn** cho việc viết bài lặp lại theo khuôn.

---

## 10. Checklist hoàn thành một bài

- [ ] File đúng đường dẫn, tên `NN-ten-bai.md`
- [ ] Frontmatter đủ: `title`, `level`, `goals`, `quiz` (3 câu), `docs`
- [ ] Mục tiêu 2-3 dòng, bắt đầu bằng động từ
- [ ] Giải thích ≥ 3 đoạn, có ví von đời thường, nói VÌ SAO
- [ ] Mỗi API mới đủ khuôn 3 lớp (+ sơ đồ "Đọc từ trái sang phải" nếu dòng code dài/generic)
- [ ] Lỗi thường gặp ≥ 3, có code Sai/Đúng + giải thích
- [ ] Tóm tắt 3-5 ý
- [ ] Mục cuối "Đối chiếu tài liệu chính chủ" có link hợp lệ, mỗi link có 1 dòng nói đối chiếu phần nào
- [ ] Code tiếng Anh, comment/giải thích tiếng Việt, không dùng `any`, snippet ≤ ~25 dòng
- [ ] Đã tick `ROADMAP.md`, cập nhật `PROGRESS.md`, commit
