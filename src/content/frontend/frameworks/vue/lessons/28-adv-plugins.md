---
title: "Plugins: đóng gói tính năng dùng chung cho cả ứng dụng Vue"
navTitle: "Plugins"
level: advanced
course: vue
part: "Part D: Nâng cao"
order: 28
goals:
  - "Hiểu plugin là gì, khi nào nên đóng gói thành plugin và cách cài bằng `app.use()`."
  - "Tự viết được plugin có hàm `install(app, options)` để đăng ký directive, component, `provide` tài nguyên hoặc thêm `globalProperties` có gõ kiểu."
  - "Biết vì sao nên ưu tiên `provide`/`inject` kèm `InjectionKey` hơn `globalProperties`, và bọc `inject` trong composable an toàn kiểu."
docs:
  - label: "Vue: Plugins"
    url: "https://vuejs.org/guide/reusability/plugins"
  - label: "Vue: Augmenting Global Properties"
    url: "https://vuejs.org/guide/typescript/options-api#augmenting-global-properties"
quiz:
  - question: "Plugin trong Vue được định nghĩa như thế nào?"
    options: ["Một file .vue có thẻ <plugin>", "Một object có phương thức `install()`, hoặc một hàm đóng vai trò chính hàm install", "Một class kế thừa từ Vue", "Một mảng các directive"]
    answer: 1
    explanation: "Theo tài liệu Vue, plugin là object có phương thức install(), hoặc đơn giản là một hàm đóng vai trò hàm install. Hàm này nhận app và các options truyền vào app.use()."
  - question: "Trong `<script setup>`, vì sao `$translate` gắn bằng `app.config.globalProperties` không dùng trực tiếp được?"
    options: ["Vì globalProperties bị cấm trong Vue 3", "Vì globalProperties chủ yếu dành cho template và this, còn trong setup không có this nên nên dùng provide/inject (qua composable)", "Vì tên phải bắt đầu bằng chữ v", "Vì chỉ dùng được với Options API trong file .ts"]
    answer: 1
    explanation: "Thuộc tính trong globalProperties dùng được trong template (và this của Options API). Trong <script setup> không có this, nên cách gọn là provide tài nguyên trong plugin rồi lấy ra bằng inject, thường bọc thành composable useXxx()."
  - question: "Cách cài plugin có options đúng là gì?"
    options: ["app.use(myPlugin(options))", "app.use(myPlugin, options)", "app.install(myPlugin, options)", "createApp(myPlugin, options)"]
    answer: 1
    explanation: "app.use(plugin, options) truyền options làm tham số thứ hai của install(app, options). Viết app.use(myPlugin(options)) là gọi plugin như hàm thường, thường không đúng ý."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** plugin là gì, khi nào nên đóng gói thành plugin và cách cài bằng `app.use()`.
- **Tự viết được** plugin có hàm `install(app, options)` để đăng ký directive, component, `provide` tài nguyên hoặc thêm `globalProperties` có gõ kiểu.
- **Biết** vì sao nên ưu tiên `provide`/`inject` kèm `InjectionKey` hơn `globalProperties`, và bọc `inject` trong composable an toàn kiểu.

## 2. Giải thích

### Plugin là gì?

Có những tính năng không thuộc về một component riêng lẻ mà thuộc về **cả ứng dụng**: hệ thống thông báo, đa ngôn ngữ, một bộ directive dùng chung, một bộ component nền tảng. **Plugin** là đoạn code tự đóng gói, thường dùng để thêm tính năng ở **cấp ứng dụng**. Bạn cài nó **một lần** ở `main.ts` bằng `app.use()`, sau đó mọi component đều dùng được.

Bạn đã dùng plugin từ đầu khoá học mà có thể chưa để ý: `app.use(router)` và `app.use(pinia)` chính là cài hai plugin. Bài này dạy bạn tự viết plugin của riêng mình.

Hãy tưởng tượng **lắp wifi cho cả khách sạn**. Nhà cung cấp đến lắp một lần ở phòng kỹ thuật (`app.use(plugin, options)`). Sau đó mọi phòng (component) đều bắt được sóng. Mật khẩu wifi đặt riêng cho khách sạn này chính là `options`. Còn việc "phát" mật khẩu cho từng phòng cần dùng (`provide`) giống như treo bảng hướng dẫn trong phòng, ai cần thì đọc (`inject`).

### Plugin được định nghĩa thế nào?

Theo tài liệu, plugin là **một object có phương thức `install()`**, hoặc **một hàm** đóng vai trò chính hàm install. Hàm này nhận **instance của ứng dụng** (`app`) cùng các `options` truyền vào `app.use()`, nếu có.

### Plugin thường làm gì?

Không có giới hạn cứng, nhưng các tình huống phổ biến theo tài liệu là:

| Việc | API dùng |
| --- | --- |
| Đăng ký component hoặc directive toàn cục | `app.component()`, `app.directive()` |
| Làm tài nguyên có thể `inject` ở mọi nơi | `app.provide()` |
| Thêm thuộc tính hoặc phương thức toàn cục cho instance | `app.config.globalProperties` |
| Kết hợp nhiều việc trên (như `vue-router`) | tất cả cách trên |

### Cài đặt

Không cần cài gì thêm. Plugin tự viết chỉ là code TypeScript trong dự án, ví dụ đặt ở thư mục `src/plugins/`.

## 3. Cú pháp

### 3.1. Khung plugin và cách cài

**Lớp 1. Cú pháp tổng quát**

```ts
import type { App } from 'vue'

export const <pluginName> = {
  install(app: App, <options>: <OptionsType>): void {
    // cấu hình app tại đây
  },
}
```

```ts
app.use(<pluginName>, <optionsValue>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<pluginName>` | Tên plugin, nên đặt ở file riêng rồi export | Có | tên biến |
| `install` | Phương thức Vue sẽ gọi khi bạn `app.use(...)` | Có | hàm |
| `app: App` | Instance ứng dụng, dùng để `component`, `directive`, `provide`, `config`... | Có | `App` |
| `<options>: <OptionsType>` | Cấu hình do người dùng plugin truyền vào | Tuỳ chọn | kiểu bạn định nghĩa |
| `app.use(<pluginName>, <optionsValue>)` | Cài plugin. `<optionsValue>` thành tham số thứ hai của `install` | Có | phương thức |

**Đọc từ trái sang phải**

```
app.use(i18nPlugin, { messages: { 'greetings.hello': 'Xin chào' } })
│   │   │           └─ options: trở thành tham số thứ hai của install(app, options)
│   │   └─ plugin: object có install()
│   └─ cài plugin vào ứng dụng
└─ instance ứng dụng tạo bởi createApp()
```

**Lớp 3a. Ví dụ tối thiểu**

```ts
// plugins/logger.ts
import type { App } from 'vue'

export const loggerPlugin = {
  install(app: App): void {
    console.info('Plugin đã được cài vào app', app.version)
  },
}
```

```ts
// main.ts
app.use(loggerPlugin)
```

**Lớp 3b. Ví dụ thực tế** (plugin nhận options và đăng ký directive từ bài 25)

```ts
// plugins/ui.ts
import type { App } from 'vue'
import { vFocus } from '@/directives/vFocus'

export interface UiPluginOptions {
  autoFocusFirstInput: boolean
}

export const uiPlugin = {
  install(app: App, options: UiPluginOptions): void {
    app.directive('focus', vFocus) // v-focus dùng được ở mọi nơi
    if (options.autoFocusFirstInput) {
      console.info('Bật tự động focus ô input đầu tiên')
    }
  },
}
```

```ts
app.use(uiPlugin, { autoFocusFirstInput: true })
```

> Tài liệu khuyên đặt plugin ở file riêng và export ra, để giữ logic gọn và tách biệt.

### 3.2. `globalProperties`: thêm hàm dùng trong template

**Lớp 1. Cú pháp tổng quát**

```ts
app.config.globalProperties.$<propertyName> = <valueOrFunction>
```

```ts
declare module 'vue' {
  interface ComponentCustomProperties {
    $<propertyName>: <PropertyType>
  }
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `app.config.globalProperties` | Nơi gắn thuộc tính hoặc hàm dùng được trong **mọi template** | Có | object |
| `$<propertyName>` | Tên bắt đầu bằng `$` theo quy ước, để phân biệt với state của component | Có | tên thuộc tính |
| `declare module 'vue'` | Mở rộng kiểu có sẵn của Vue (gọi là *module augmentation*) để TypeScript biết `$<propertyName>` tồn tại | Có (nếu dùng TS) | khai báo kiểu |
| `ComponentCustomProperties` | Interface của Vue chứa các thuộc tính tuỳ chỉnh của instance | Có | interface |

> **Lưu ý của tài liệu gốc:** hãy dùng global property **tiết kiệm**. Nhiều plugin cùng gắn thuộc tính toàn cục sẽ khiến code nhanh chóng khó hiểu. Khai báo `declare module 'vue'` cần nằm trong file có `import` hoặc `export` (file là *module*).

**Lớp 3a. Ví dụ tối thiểu**

```ts
export const hello = {
  install(app: App): void {
    app.config.globalProperties.$hello = (name: string): string => `Xin chào ${name}`
  },
}
```

```vue
<template>
  <p>{{ $hello('Lan') }}</p>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hàm dịch `$translate` có gõ kiểu)

```ts
// plugins/i18n.ts
import type { App } from 'vue'

export interface I18nOptions {
  messages: Record<string, string>
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $translate: (key: string) => string
  }
}

export const i18nPlugin = {
  install(app: App, options: I18nOptions): void {
    app.config.globalProperties.$translate = (key: string): string =>
      options.messages[key] ?? key // không có bản dịch thì trả lại chính key
  },
}
```

```vue
<template>
  <h1>{{ $translate('greetings.hello') }}</h1>
</template>
```

> Tài liệu gốc dùng key dạng lồng nhau (`greetings.hello`) và tách theo dấu chấm. Bài này đơn giản hoá thành bản đồ phẳng để dễ đọc.

### 3.3. `provide` / `inject` trong plugin, kèm `InjectionKey`

**Lớp 1. Cú pháp tổng quát**

```ts
export const <injectionKey>: InjectionKey<<ValueType>> = Symbol('<keyDescription>')

app.provide(<injectionKey>, <value>)

const <name> = inject(<injectionKey>)
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<injectionKey>` | Khoá định danh tài nguyên. Dùng `InjectionKey` để TypeScript biết kiểu giá trị | Nên có | `InjectionKey<<ValueType>>` |
| `Symbol('<keyDescription>')` | Tạo khoá duy nhất, tránh trùng tên với plugin khác | Có | `symbol` |
| `app.provide(key, value)` | Cung cấp tài nguyên cho **toàn bộ ứng dụng** (khác `provide()` trong component chỉ cho cây con) | Có | phương thức |
| `inject(<injectionKey>)` | Lấy tài nguyên ra. Kiểu trả về là `<ValueType> \| undefined` vì có thể chưa được provide | Có | hàm |

**Lớp 3a. Ví dụ tối thiểu**

```ts
// plugins/appInfo.ts
import type { App, InjectionKey } from 'vue'

export const appNameKey: InjectionKey<string> = Symbol('appName')

export const appInfoPlugin = {
  install(app: App): void {
    app.provide(appNameKey, 'Learn Vue')
  },
}
```

```vue
<script setup lang="ts">
import { inject } from 'vue'
import { appNameKey } from '@/plugins/appInfo'

const appName = inject(appNameKey) // string | undefined
</script>
```

**Lớp 3b. Ví dụ thực tế** (plugin thông báo + composable `useNotifier()` an toàn kiểu)

```ts
// plugins/notifier.ts
import { inject } from 'vue'
import type { App, InjectionKey } from 'vue'

export interface Notifier {
  success: (message: string) => void
  error: (message: string) => void
}

export const notifierKey: InjectionKey<Notifier> = Symbol('notifier')

export const notifierPlugin = {
  install(app: App): void {
    const notifier: Notifier = {
      success: (message) => console.info(`[OK] ${message}`),
      error: (message) => console.error(`[LỖI] ${message}`),
    }
    app.provide(notifierKey, notifier)
  },
}

export function useNotifier(): Notifier {
  const notifier = inject(notifierKey)
  if (!notifier) throw new Error('Chưa cài notifierPlugin bằng app.use()')
  return notifier
}
```

```vue
<script setup lang="ts">
import { useNotifier } from '@/plugins/notifier'

const notifier = useNotifier()
notifier.success('Đã lưu user')
</script>
```

> Cách này dùng được trong `<script setup>`, có gõ kiểu đầy đủ và báo lỗi rõ ràng nếu quên cài plugin. Đó là lý do nên **ưu tiên `provide`/`inject`** hơn `globalProperties` cho phần lớn trường hợp. Trong dự án thật, bạn có thể thay `console` bằng thư viện toast.

### 3.4. Plugin tổng hợp: component, directive và options

**Lớp 1. Cú pháp tổng quát**

```ts
export const <pluginName> = {
  install(app: App, <options>: <OptionsType>): void {
    app.component('<ComponentName>', <componentDefinition>)
    app.directive('<directiveName>', <directiveDefinition>)
    app.provide(<injectionKey>, <options>)
  },
}
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `app.component('<ComponentName>', ...)` | Đăng ký component toàn cục, dùng được ở mọi template mà không cần import | Tuỳ chọn | phương thức |
| `app.directive('<directiveName>', ...)` | Đăng ký directive toàn cục (xem bài 25) | Tuỳ chọn | phương thức |
| `app.provide(key, <options>)` | Cho các component đọc lại cấu hình bằng `inject` | Tuỳ chọn | phương thức |

**Lớp 3a. Ví dụ tối thiểu**

```ts
import type { App } from 'vue'
import BaseSpinner from '@/components/BaseSpinner.vue'

export const baseComponentsPlugin = {
  install(app: App): void {
    app.component('BaseSpinner', BaseSpinner)
  },
}
```

**Lớp 3b. Ví dụ thực tế** (bộ UI nền tảng: component, directive và cấu hình)

```ts
// plugins/baseUi.ts
import type { App, InjectionKey } from 'vue'
import BaseSpinner from '@/components/BaseSpinner.vue'
import { vFocus } from '@/directives/vFocus'

export interface BaseUiOptions {
  defaultPageSize: number
}

export const baseUiOptionsKey: InjectionKey<BaseUiOptions> = Symbol('baseUiOptions')

export const baseUiPlugin = {
  install(app: App, options: BaseUiOptions): void {
    app.component('BaseSpinner', BaseSpinner)
    app.directive('focus', vFocus)
    app.provide(baseUiOptionsKey, options)
  },
}
```

```ts
// main.ts
app.use(baseUiPlugin, { defaultPageSize: 20 })
```

> Nếu muốn đóng gói plugin thành thư viện để người khác cài từ npm, tài liệu Vue gợi ý xem phần Library Mode của Vite. Phần này ngoài phạm vi bài.

## 4. Lỗi thường gặp

### Lỗi 1. Gọi plugin như hàm thay vì truyền vào `app.use()`

```ts
// ❌ Sai: gọi plugin (một object) như hàm, hoặc gộp options vào trong lời gọi
app.use(i18nPlugin({ messages }))

// ✅ Đúng: truyền plugin, options là tham số thứ hai
app.use(i18nPlugin, { messages })
```

**Vì sao:** `app.use(plugin, options)` sẽ gọi `plugin.install(app, options)` cho bạn. Plugin dạng object không gọi trực tiếp như hàm được.

### Lỗi 2. Dùng `globalProperties` mà không khai báo kiểu

```ts
// ❌ Sai: TypeScript báo "Property '$translate' does not exist"
// (trong template hoặc code dùng this)

// ✅ Đúng: mở rộng ComponentCustomProperties trong file có import/export
declare module 'vue' {
  interface ComponentCustomProperties {
    $translate: (key: string) => string
  }
}
```

**Vì sao:** `globalProperties` thêm thuộc tính lúc chạy, TypeScript không tự biết. Bạn phải khai báo bằng module augmentation.

### Lỗi 3. Gọi `$translate` trong `<script setup>`

```vue
<script setup lang="ts">
// ❌ Sai: globalProperties dành cho template / this, không có sẵn như biến trong setup
const text = $translate('greetings.hello')
</script>

<!-- ✅ Đúng: provide trong plugin, lấy ra bằng composable useI18n() dùng inject -->
<script setup lang="ts">
import { useI18n } from '@/plugins/i18n'

const { translate } = useI18n()
const text = translate('greetings.hello')
</script>
```

**Vì sao:** trong `<script setup>` không có `this`, nên thuộc tính trong `globalProperties` không là biến tự do. `provide`/`inject` kèm composable dùng được ở mọi nơi và có gõ kiểu rõ ràng. (Hàm `useI18n` ở ví dụ đúng là minh hoạ, bạn tự viết theo mẫu `useNotifier()` ở mục 3.3.)

### Lỗi 4. Dùng `inject` mà không xử lý trường hợp `undefined`

```ts
// ❌ Sai: notifier có thể là undefined nếu quên cài plugin, gọi .success sẽ lỗi
const notifier = inject(notifierKey)
notifier.success('Xong')

// ✅ Đúng: bọc trong composable, kiểm tra và báo lỗi rõ ràng
const notifier = useNotifier()
notifier.success('Xong')
```

**Vì sao:** `inject()` trả về `<ValueType> | undefined`. Kiểm tra một lần trong composable giúp mọi chỗ dùng an toàn và dễ hiểu.

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- Plugin là object có `install(app, options)` (hoặc một hàm làm việc đó), dùng để thêm tính năng ở **cấp ứng dụng**. Cài bằng `app.use(plugin, options)`.
- Plugin thường: đăng ký `app.component()` / `app.directive()`, `app.provide()` tài nguyên, hoặc gắn `app.config.globalProperties`.
- `globalProperties` dùng được trong template nhưng cần khai báo kiểu bằng `declare module 'vue'`, và nên dùng tiết kiệm.
- Ưu tiên `app.provide()` + `InjectionKey` + composable `useXxx()`: dùng được trong `<script setup>`, an toàn kiểu, báo lỗi rõ khi quên cài.
- Đặt plugin ở file riêng trong `src/plugins/`, cài ở `main.ts` trước khi mount ứng dụng.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue: Plugins](https://vuejs.org/guide/reusability/plugins): đối chiếu mục 2 và 3.1 (định nghĩa plugin, `install(app, options)`, `app.use()`, các tình huống dùng), mục 3.2 (`globalProperties`, lời khuyên dùng tiết kiệm), mục 3.3 (`app.provide()` và `inject` trong plugin), phần Bundle for NPM ở cuối mục 3.4.
- [Vue: Augmenting Global Properties](https://vuejs.org/guide/typescript/options-api#augmenting-global-properties): đối chiếu cách gõ kiểu cho `globalProperties` ở mục 3.2.

Trang Plugins gốc dùng ví dụ JavaScript. Các ví dụ TypeScript trong bài (kiểu `App`, `InjectionKey`, `declare module 'vue'` với `ComponentCustomProperties`, composable `useNotifier`, plugin `baseUi`) được viết theo hiểu biết sẵn có, **cần kiểm tra lại** với tài liệu TypeScript của Vue. Kiểu chung `Plugin` của Vue (dùng để gõ kiểu plugin) bài cố ý không dùng, vì chữ ký của nó thay đổi theo phiên bản, **cần kiểm tra lại** trước khi dùng.

Bài tiếp theo: **29. Tối ưu hiệu năng**.
