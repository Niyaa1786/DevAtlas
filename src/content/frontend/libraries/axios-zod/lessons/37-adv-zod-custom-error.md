---
title: "Tuỳ chỉnh thông báo lỗi toàn cục trong Zod v4: z.config({ customError })"
navTitle: "Custom error messages"
level: advanced
course: axios-zod
part: "Part D: Nâng cao"
order: 37
goals:
  - "Hiểu thứ tự ưu tiên 5 cấp của thông báo lỗi trong Zod v4 (check → schema → per-parse → global → locale)."
  - "Biết cấu hình z.config({ customError }) một lần duy nhất để Việt hoá thông báo lỗi mặc định cho cả dự án."
  - "Biết truyền custom error map riêng cho một lần .parse() / .safeParse() khi cần."
docs:
  - label: "Zod: Error Customization"
    url: "https://zod.dev/error-customization"
  - label: "Zod: Error Formatting"
    url: "https://zod.dev/error-formatting"
quiz:
  - question: "Trong Zod v4, hàm nào dùng để cấu hình customError toàn cục (ví dụ Việt hoá lỗi mặc định cho mọi schema)?"
    options: ["z.setErrorMap() (cũ)", "z.config({ customError: (issue) => ... })", "z.globalError()", "z.locale.set()"]
    answer: 1
    explanation: "Zod v4 hợp nhất cấu hình lỗi toàn cục vào hàm z.config({ customError })."
  - question: "Theo thứ tự ưu tiên trong Zod v4, thông báo nào sẽ THẮNG nếu cả 2 đều được khai báo?"
    options: ["customError toàn cục thắng thông báo viết ngay trên .min(5, 'Quá ngắn')", "Thông báo viết trực tiếp ở cấp check (.min(5, 'Quá ngắn')) thắng customError toàn cục", "Cả hai nối lại thành 1 chuỗi", "Luôn hiện lỗi tiếng Anh mặc định"]
    answer: 1
    explanation: "Ưu tiên từ cao xuống thấp: check-level → schema-level → per-parse → global customError → locale mặc định."
  - question: "Vì sao bạn nên đặt z.config({ customError }) trong file khởi động (ví dụ src/main.ts)?"
    options: ["Để áp dụng thống nhất ngay từ đầu cho mọi schema trong toàn ứng dụng trước khi người dùng tương tác", "Để Vite build nhanh hơn", "Vì Zod bắt buộc gọi trong main.ts", "Để tắt kiểm tra TypeScript"]
    answer: 0
    explanation: "Gọi 1 lần ở entry point đảm bảo mọi lần parse() / safeParse() sau đó đều dùng chung bộ thông báo tiếng Việt nhất quán."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** thứ tự ưu tiên 5 cấp của thông báo lỗi trong **Zod v4**.
- **Biết** dùng **`z.config({ customError })`** để tự động Việt hoá các lỗi phổ biến (`invalid_type`, `too_small`, `too_big`) cho **toàn bộ dự án** chỉ tại 1 file.
- **Biết** ghi đè thông báo riêng cho từng lần gọi `.safeParse(data, { error: ... })` và khép lại trọn bộ **37/37 bài course `axios-zod`**.

## 2. Giải thích

### Vì sao cần cấu hình lỗi toàn cục (`customError`)?

Từ bài 12 đến 27, mỗi khi muốn báo lỗi tiếng Việt, chúng ta phải gõ tay `{ error: 'Tên tối thiểu 2 ký tự.' }` lặp đi lặp lại trên hàng chục field. Nếu bạn quên gắn ở một field nào đó, người dùng sẽ đột ngột thấy câu tiếng Anh kiểu `Invalid input: expected string, received number` lẫn lộn giữa giao diện tiếng Việt. **`z.config({ customError })`** giúp bạn đặt một "bộ từ điển lỗi mặc định" bằng tiếng Việt chạy cho **mọi** schema trong ứng dụng.

Hãy tưởng tượng một **tổng đài hỗ trợ khách hàng có kịch bản chuẩn**. Các nhân viên ở từng phòng ban (`.min(3, { error: 'Tên tối thiểu 3 ký tự.' })`) có quyền trả lời chi tiết riêng theo đúng tình huống của mình. Nhưng nếu họ chưa có câu riêng, tổng đài tự động dùng **kịch bản tiếng Việt chung** do bạn cài sẵn ở **`z.config({ customError })`** — khách hàng sẽ không bao giờ bị nghe câu tiếng Anh khó hiểu rơi ra ngoài kịch bản!

### Thứ tự ưu tiên 5 cấp trong Zod v4 (từ cao → thấp)

| Cấp ưu tiên | Nơi khai báo | Ví dụ |
| --- | --- | --- |
| **1 (Cao nhất)** | Check-level | `z.string().min(5, { error: 'Quá ngắn!' })` |
| **2** | Schema-level | `z.string({ error: 'Phải là chuỗi!' })` |
| **3** | Per-parse | `Schema.safeParse(data, { error: (iss) => '...' })` |
| **4** | Global `customError` | `z.config({ customError: (iss) => '...' })` |
| **5 (Thấp nhất)** | Locale mặc định | Thông báo tiếng Anh / locale built-in của Zod |

## 3. Cú pháp

### 3.1. Cấu hình lỗi toàn cục với `z.config({ customError })`

**Lớp 1. Cú pháp tổng quát**

```ts
import * as z from 'zod'

z.config({
  customError: (issue) => {
    if (issue.code === '<issueCode>') {
      return '<vietnameseMessage>'
    }
    return undefined // Rơi về thông báo mặc định tiếp theo
  },
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `z.config({ customError })` | Thiết lập cấu hình lỗi toàn cục chuẩn **Zod v4** | Có | hàm |
| `issue` | Thông tin chi tiết lỗi hiện tại (`code`, `expected`, `minimum`, `path`...) | Có | raw issue object |
| `return '<vietnameseMessage>'` | Ghi đè bằng chuỗi thông báo tiếng Việt | Khi xử lý mã đó | `string` |
| `return undefined` | Nhường lại cho thông báo mặc định của Zod nếu không muốn ghi đè | Nên có | `undefined` |

**Đọc từ trái sang phải**

```
z.config({ customError: (issue) => issue.code === 'invalid_type' ? 'Sai kiểu dữ liệu.' : undefined })
│ │        │            │                                          │                     └─ để Zod tự xử lý mã khác
│ │        │            │                                          └─ thông báo tiếng Việt chung
│ │        │            └─ nhận metadata của issue đang phát sinh
│ │        └─ hàm dịch lỗi toàn cục của Zod v4
│ └─ hàm cấu hình global (gọi 1 lần ở src/main.ts)
└─ namespace Zod
```

**Lớp 3a. Ví dụ tối thiểu** (`src/schemas/config.ts`)

```ts
// src/schemas/config.ts
import * as z from 'zod'

export function setupZodLocale() {
  z.config({
    customError: (issue) => {
      if (issue.code === 'invalid_type') {
        return `Dữ liệu không đúng kiểu (cần ${issue.expected}).`
      }
      return undefined
    },
  })
}
```

**Lớp 3b. Ví dụ thực tế** (Việt hoá `invalid_type`, `too_small`, `too_big`, `invalid_format`)

```ts
// src/schemas/config.ts
import * as z from 'zod'

export function setupZodLocale() {
  z.config({
    customError: (issue) => {
      if (issue.code === 'invalid_type') {
        return `Dữ liệu không hợp lệ (cần kiểu ${issue.expected}).`
      }
      if (issue.code === 'too_small') {
        return `Giá trị tối thiểu là ${String(issue.minimum)}.`
      }
      if (issue.code === 'too_big') {
        return `Giá trị tối đa là ${String(issue.maximum)}.`
      }
      if (issue.code === 'invalid_format') {
        return 'Định dạng không hợp lệ.'
      }
      return undefined
    },
  })
}
```

Sau đó gọi `setupZodLocale()` **1 lần** ngay đầu `src/main.ts` trước khi gọi `createApp(App).mount('#app')`.

### 3.2. Truyền error map riêng cho một lần `.safeParse()` (Per-parse)

Khi chỉ muốn tuỳ chỉnh câu lỗi tạm thời cho đúng 1 chỗ gọi mà không đổi cấu hình toàn cục:

**Lớp 1. Cú pháp tổng quát**

```ts
const result = <SchemaName>.safeParse(<data>, {
  error: (issue) => '<customPerParseMessage>',
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `{ error: (issue) => ... }` | Hàm ghi đè thông báo chỉ có hiệu lực cho riêng lần parse này | Có | option object |

**Lớp 3. Ví dụ cụ thể**

```ts
import * as z from 'zod'

const CodeSchema = z.string().min(6)

const result = CodeSchema.safeParse('123', {
  error: () => 'Mã xác nhận phải đủ 6 ký tự.',
})
if (!result.success) console.log(result.error.issues[0]?.message)
```

### 3.3. Gợi ý mở rộng: Kiểm tra lại `setupZodLocale()` với bài 19 (`z.flattenError`)

Nhờ thứ tự ưu tiên, `customError` tự động chảy qua `z.flattenError(result.error)`, `z.treeifyError(result.error)` lẫn `z.prettifyError(result.error)` mà bạn không phải sửa bất kỳ component form nào!

### 3.4. Ví dụ hoàn chỉnh: Thứ tự ưu tiên hoạt động ra sao?

```ts
import * as z from 'zod'
import { setupZodLocale } from '@/schemas/config'

setupZodLocale()
const UserSchema = z.object({
  name: z.string().min(2), // Dùng customError toàn cục ("Giá trị tối thiểu là 2.")
  email: z.email({ error: 'Vui lòng nhập email hợp lệ.' }), // Ưu tiên schema-level
})
const res = UserSchema.safeParse({ name: 'A', email: 'bad' })
if (!res.success) console.log(z.flattenError(res.error).fieldErrors)
```

## 4. Lỗi thường gặp

### Lỗi 1. Gọi `setupZodLocale()` quá muộn (sau khi đã parse `env.ts`)

```ts
// ❌ Sai: EnvSchema.parse() đã chạy trước khi z.config() kịp đăng ký
import { env } from '@/api/env'
setupZodLocale()

// ✅ Đúng: gọi setupZodLocale() ngay dòng đầu tiên của src/main.ts
setupZodLocale()
```

**Vì sao:** `z.config()` chỉ ảnh hưởng tới các lần `.parse()` / `.safeParse()` chạy sau khi nó được gọi.

### Lỗi 2. Luôn trả chuỗi cứng mà quên `return undefined` cho các mã không xử lý

```ts
// ❌ Sai: mọi loại lỗi đều biến thành 1 câu vô nghĩa duy nhất!
z.config({
  customError: () => 'Dữ liệu lỗi',
})

// ✅ Đúng: chỉ trả string cho issue.code bạn biết, còn lại return undefined
return undefined
```

**Vì sao:** Trả `undefined` giúp Zod fallback về thông báo gốc chính xác hơn cho các trường hợp đặc biệt khác.

### Lỗi 3. Tưởng `z.config({ customError })` ghi đè được lỗi viết tay ở `.min(5, { error: '...' })`

```ts
// Lưu ý: Check-level LUÔN thắng global customError (ưu tiên số 1 vs số 4)!
const NameSchema = z.string().min(5, { error: 'Tên phải >= 5 ký tự' })
```

**Vì sao:** Thiết kế này rất hợp lý: câu lỗi cụ thể cho từng ô luôn được ưu tiên hơn câu lỗi chung toàn app.

### Lỗi 4. Sao chép code `z.setErrorMap()` của Zod v3 cũ

```ts
// ❌ API cũ của Zod v3 (không còn khuyến nghị ở Zod v4):
// z.setErrorMap((issue, ctx) => ...)

// ✅ Chuẩn Zod v4:
z.config({ customError: (issue) => ... })
```

**Vì sao:** Zod v4 đã thống nhất lại toàn bộ cơ chế lỗi qua `z.config({ customError })` và thuộc tính `{ error }`.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Dùng **`z.config({ customError })`** (chuẩn Zod v4) gọi 1 lần ở `src/main.ts` để Việt hoá thông báo lỗi toàn cục.
- Nắm thứ tự ưu tiên 5 cấp: **check-level → schema-level → per-parse → global `customError` → locale**.
- Trong `customError`, luôn **`return undefined`** cho các mã lỗi bạn chưa xử lý để Zod fallback chính xác.
- **Chúc mừng bạn đã hoàn thành trọn bộ 37/37 bài course `axios-zod`!** (Part A: Axios, Part B: Zod, Part C: Kết hợp production, Part D: Nâng cao).

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Zod v4 (`zod.dev`). Bạn nên mở các trang dưới đây để đối chiếu:

- [Zod: Error Customization](https://zod.dev/error-customization): đối chiếu `z.config({ customError })` và thứ tự ưu tiên 5 cấp ở mục 2–4.
- [Zod: Error Formatting](https://zod.dev/error-formatting): đối chiếu cách `customError` phối hợp với `z.flattenError()` và `z.prettifyError()`.

Course tiếp theo theo lộ trình: **`javascript` (MDN)** — bắt đầu từ `01-intro-variables`.
