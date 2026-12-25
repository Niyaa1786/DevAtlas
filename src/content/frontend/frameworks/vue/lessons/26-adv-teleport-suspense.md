---
title: "Teleport và Suspense: đặt nội dung ra ngoài cây DOM và chờ dữ liệu bất đồng bộ"
navTitle: "Teleport and Suspense"
level: advanced
course: vue
part: "Part D: Nâng cao"
order: 26
goals:
  - "Hiểu `<Teleport>` chỉ đổi vị trí phần tử trong DOM chứ không đổi quan hệ cha con giữa các component, và biết vì sao modal nên dùng nó."
  - "Tự viết được modal dùng `<Teleport>` với prop `to`, biết thêm các prop `disabled` và `defer`."
  - "Hiểu `<Suspense>` chờ những phụ thuộc bất đồng bộ nào, dùng slot `#fallback` để hiện trạng thái tải và biết cách bắt lỗi ở component cha."
docs:
  - label: "Vue: Teleport"
    url: "https://vuejs.org/guide/built-ins/teleport"
  - label: "Vue: Suspense"
    url: "https://vuejs.org/guide/built-ins/suspense"
  - label: "Vue: Built-in Components (API)"
    url: "https://vuejs.org/api/built-in-components"
quiz:
  - question: "`<Teleport to='body'>` thay đổi điều gì?"
    options: ["Quan hệ cha con giữa các component, nên props và emit không còn hoạt động", "Chỉ vị trí phần tử trong cây DOM thật, còn quan hệ cha con, props và emit giữa các component vẫn giữ nguyên", "Chỉ kiểu CSS của phần tử", "Thứ tự chạy các hook vòng đời"]
    answer: 1
    explanation: "Tài liệu Vue nói rõ: Teleport chỉ đổi cấu trúc DOM được render, không đổi cây component logic. Component bên trong Teleport vẫn là con của component cha chứa Teleport, nên props, emit và inject hoạt động như bình thường."
  - question: "`<Suspense>` chờ những loại phụ thuộc bất đồng bộ nào?"
    options: ["Mọi lời gọi fetch trong bất kỳ hàm nào", "Component có `async setup()` (gồm `<script setup>` có `await` ở cấp cao nhất) và async component", "Chỉ route được lazy load bằng import động", "Chỉ lỗi do component con ném ra"]
    answer: 1
    explanation: "Suspense chỉ nhận biết hai loại: component có setup bất đồng bộ (kể cả top-level await trong <script setup>) và async component. Route lazy load bằng import động của Vue Router không kích hoạt Suspense."
  - question: "Muốn bắt lỗi khi một component con của `<Suspense>` bị lỗi bất đồng bộ, nên làm gì?"
    options: ["Suspense tự hiện nội dung lỗi, không cần làm gì", "Dùng `onErrorCaptured()` ở component cha của Suspense", "Đặt try/catch quanh thẻ <Suspense> trong template", "Thêm slot #error vào Suspense"]
    answer: 1
    explanation: "Suspense hiện chưa có xử lý lỗi riêng. Tài liệu hướng dẫn dùng hook onErrorCaptured() (hoặc tuỳ chọn errorCaptured) ở component cha của Suspense để bắt lỗi bất đồng bộ."
---

> Bài này tuỳ chọn, học khi đã vững phần Cơ bản.

## 1. Mục tiêu bài học

- **Hiểu** `<Teleport>` chỉ đổi vị trí phần tử trong DOM chứ không đổi quan hệ cha con giữa các component, và biết vì sao modal nên dùng nó.
- **Tự viết được** modal dùng `<Teleport to="...">`, biết các prop `disabled` và `defer`.
- **Hiểu** `<Suspense>` chờ những phụ thuộc bất đồng bộ nào, dùng slot `#fallback` để hiện trạng thái tải và biết cách bắt lỗi ở component cha.

## 2. Giải thích

### Teleport: viết ở đây, hiện ở kia

Có những phần giao diện **thuộc về** một component về mặt logic, nhưng về mặt hiển thị lại nên nằm ở chỗ khác trong DOM. Ví dụ điển hình là **modal toàn màn hình**. Bạn muốn nút mở modal và chính modal nằm chung một file `.vue` vì chúng cùng dùng trạng thái đóng/mở. Nhưng nếu để modal nằm lồng sâu trong DOM, CSS dễ gặp rắc rối:

- `position: fixed` chỉ định vị theo khung nhìn khi không có phần tử tổ tiên nào có `transform`, `perspective` hoặc `filter`. Nếu một tổ tiên có `transform` (ví dụ để làm animation), modal bị lệch.
- `z-index` của modal bị giới hạn bởi các phần tử chứa nó. Một phần tử khác có `z-index` cao hơn có thể che mất modal.

`<Teleport>` giải quyết bằng cách **dịch chuyển** một đoạn template sang vị trí khác trong DOM, ví dụ ngay dưới thẻ `<body>`, trong khi code vẫn nằm đúng chỗ.

Hãy tưởng tượng **cánh cửa thần kỳ** của Doraemon. Bạn mở cửa ở phòng khách (vị trí viết code) nhưng bước ra lại thấy mình đứng ở một nơi khác hẳn (vị trí trong DOM). Người đi cùng bạn vẫn là người nhà (quan hệ cha con của component không đổi), chỉ có địa điểm là khác.

### Suspense: chờ đủ món rồi mới dọn tiệc

Một màn hình thường có nhiều phần tự đi lấy dữ liệu. Nếu mỗi phần tự hiện vòng xoay tải, trang có thể có ba spinner, và nội dung hiện lúc trước lúc sau. `<Suspense>` cho phép bạn đặt **một** trạng thái chờ chung ở trên cùng, rồi chỉ hiện nội dung khi **mọi** phụ thuộc bất đồng bộ bên dưới đã xong.

Hãy nghĩ đến **bàn tiệc**: bồi bàn chỉ bưng đồ ra khi đủ món. Trong lúc chờ, trên bàn đặt tấm biển "Đang chuẩn bị" (`#fallback`). Khi món cuối lên, biển được gỡ và cả bàn tiệc hiện ra cùng lúc.

> **Cảnh báo của tài liệu gốc:** `<Suspense>` là tính năng **thử nghiệm** (experimental). Tài liệu Vue không đảm bảo nó sẽ lên trạng thái ổn định và API có thể thay đổi. Hãy kiểm tra lại tài liệu của phiên bản Vue bạn cài trước khi dùng trong dự án thật.

### Hai loại phụ thuộc mà Suspense chờ

| Loại | Ví dụ |
| --- | --- |
| Component có `async setup()` | `<script setup>` có `await` ở cấp cao nhất (top-level await) |
| Async component | `defineAsyncComponent(() => import('./Foo.vue'))` |

Lưu ý: async component mặc định là **suspensible** (cho phép Suspense điều khiển). Khi có `<Suspense>` ở trên, trạng thái tải do Suspense lo, các tuỳ chọn loading/error/delay/timeout riêng của async component bị bỏ qua.

### Cài đặt

Không cần cài gì thêm, `<Teleport>` và `<Suspense>` là component có sẵn, dùng trực tiếp trong template mà không cần đăng ký.

## 3. Cú pháp

### 3.1. `<Teleport>`: dịch chuyển nội dung ra chỗ khác

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <Teleport to="<targetSelector>">
    <!-- nội dung cần dịch chuyển -->
  </Teleport>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<Teleport>` | Component có sẵn, không cần import hay đăng ký | Có | component |
| `to="<targetSelector>"` | Đích đến: CSS selector hoặc phần tử DOM thật | Có | `string` hoặc `HTMLElement` |
| Nội dung bên trong | Đoạn template sẽ xuất hiện ở đích thay vì tại chỗ | Có | template |

> **Điều kiện của tài liệu gốc:** phần tử đích phải **đã có sẵn trong DOM** khi `<Teleport>` được mount. Lý tưởng nhất là một phần tử nằm hẳn ngoài ứng dụng Vue (như `body` hoặc `<div id="modals">` đặt cạnh `<div id="app">` trong `index.html`).

**Đọc từ trái sang phải**

```
<Teleport to="#modals" :disabled="isMobile">
│         │  │        │         └─ true: không dịch chuyển, nội dung ở lại chỗ cũ
│         │  │        └─ prop disabled: bật tắt việc dịch chuyển, đổi được lúc chạy
│         │  └─ đích đến: phần tử có id="modals" nằm ngoài #app
│         └─ prop to: chỉ ra đích đến
└─ component có sẵn của Vue
```

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)
</script>

<template>
  <button @click="isOpen = true">Mở modal</button>

  <Teleport to="body">
    <div v-if="isOpen" class="modal">
      <p>Xin chào từ modal!</p>
      <button @click="isOpen = false">Đóng</button>
    </div>
  </Teleport>
</template>
```

**Lớp 3b. Ví dụ thực tế** (hộp thoại xác nhận xoá user, gửi `close` / `confirm` lên cha)

```vue
<script setup lang="ts">
defineProps<{ open: boolean; userName: string }>()
const emit = defineEmits<{ close: []; confirm: [] }>()
</script>

<template>
  <Teleport to="#modals">
    <div v-if="open" class="dialog" role="dialog" aria-modal="true">
      <p>Xoá user {{ userName }}?</p>
      <button @click="emit('confirm')">Xoá</button>
      <button @click="emit('close')">Huỷ</button>
    </div>
  </Teleport>
</template>
```

```html
<!-- index.html: đích đến nằm ngoài ứng dụng Vue -->
<div id="app"></div>
<div id="modals"></div>
```

> Component bên trong `<Teleport>` vẫn là con logic của component cha. Props, `emit` và `inject` hoạt động như bình thường, và trong Vue Devtools nó vẫn nằm dưới component cha chứ không nằm ở chỗ DOM mới.

### 3.2. `disabled`, `defer` và nhiều Teleport cùng đích

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <Teleport to="<targetSelector>" :disabled="<isDisabled>" defer>
    <!-- nội dung -->
  </Teleport>
</template>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `:disabled="<isDisabled>"` | `true` thì giữ nội dung tại chỗ. Ví dụ: modal nổi trên desktop, nhưng nằm trong luồng trang trên mobile | Tuỳ chọn | `boolean` |
| `defer` | Từ Vue 3.5: hoãn việc tìm đích cho tới khi phần còn lại của ứng dụng đã mount. Cho phép đích là phần tử do Vue render ở phía sau trong cùng cây | Tuỳ chọn | `boolean` |
| Nhiều `<Teleport>` cùng `to` | Nội dung được **nối thêm** vào đích theo thứ tự mount, cái mount sau nằm sau | Tuỳ chọn | không có |

**Lớp 3a. Ví dụ tối thiểu**

```vue
<template>
  <!-- Mobile: modal nằm tại chỗ. Desktop: modal nhảy ra body -->
  <Teleport to="body" :disabled="isMobile">
    <div class="modal">...</div>
  </Teleport>
</template>
```

**Lớp 3b. Ví dụ thực tế** (đích do chính Vue render ở phía sau, cần `defer`)

```vue
<template>
  <Teleport defer to="#late-slot">
    <p>Thông báo hiện ở thanh trạng thái bên dưới</p>
  </Teleport>

  <!-- ... nội dung khác ... -->

  <footer id="late-slot"></footer>
</template>
```

> **Lưu ý của tài liệu gốc:** với `defer`, phần tử đích vẫn phải được render **trong cùng lượt mount/cập nhật** với Teleport. Nếu `<footer>` chỉ xuất hiện sau đó một lúc, Teleport vẫn báo lỗi. `defer` hoạt động tương tự hook `mounted`.

### 3.3. `<Suspense>` với `#fallback`

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <Suspense>
    <<AsyncComponent> />

    <template #fallback>
      <<LoadingContent> />
    </template>
  </Suspense>
</template>
```

```vue
<!-- Component bất đồng bộ bên trong -->
<script setup lang="ts">
const <dataName> = await <asyncCall>()
</script>
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `<Suspense>` | Ranh giới chờ: chờ mọi phụ thuộc bất đồng bộ bên dưới | Có | component |
| Slot mặc định (`#default`) | Nội dung thật. Chỉ cho phép **một** nút con trực tiếp | Có | một component hoặc phần tử |
| `#fallback` | Nội dung hiện trong lúc đang chờ. Cũng chỉ **một** nút con trực tiếp | Nên có | một component hoặc phần tử |
| `await` ở cấp cao nhất | Trong `<script setup>`, biến component thành phụ thuộc bất đồng bộ | Có (ở component con) | từ khoá |

Cách hoạt động: lần render đầu, Suspense render slot mặc định **trong bộ nhớ**. Nếu gặp phụ thuộc bất đồng bộ, nó vào trạng thái **pending** và hiện `#fallback`. Khi mọi thứ xong, nó vào trạng thái **resolved** và hiện nội dung thật. Nếu không gặp phụ thuộc nào, nó vào thẳng resolved.

**Lớp 3a. Ví dụ tối thiểu**

```vue
<!-- UserProfile.vue -->
<script setup lang="ts">
interface User {
  id: number
  name: string
}

const response = await fetch('https://jsonplaceholder.typicode.com/users/1')
const user: User = await response.json()
</script>

<template>
  <h2>{{ user.name }}</h2>
</template>
```

```vue
<!-- UserPage.vue -->
<script setup lang="ts">
import UserProfile from './UserProfile.vue'
</script>

<template>
  <Suspense>
    <UserProfile />
    <template #fallback>Đang tải...</template>
  </Suspense>
</template>
```

**Lớp 3b. Ví dụ thực tế** (trang user với nhiều khối bất đồng bộ, chỉ một chỗ chờ chung)

```vue
<script setup lang="ts">
import UserProfile from './UserProfile.vue'
import UserPosts from './UserPosts.vue' // cũng dùng top-level await
</script>

<template>
  <Suspense>
    <div>
      <UserProfile />
      <UserPosts />
    </div>

    <template #fallback>
      <p>Đang tải trang user...</p>
    </template>
  </Suspense>
</template>
```

> Hai khối `UserProfile` và `UserPosts` cùng nằm dưới một `<div>` (một nút con trực tiếp). Suspense chờ **cả hai** xong mới hiện, thay vì hiện từng khối với hai spinner riêng.

### 3.4. Sự kiện, `timeout` và bắt lỗi

**Lớp 1. Cú pháp tổng quát**

```vue
<template>
  <Suspense
    :timeout="<timeoutMs>"
    @pending="<onPending>"
    @resolve="<onResolve>"
    @fallback="<onFallback>"
  >
    <!-- nội dung + #fallback -->
  </Suspense>
</template>
```

```ts
onErrorCaptured((<error>: unknown) => {
  // xử lý lỗi bất đồng bộ từ component con
  return false
})
```

**Lớp 2. Giải phẫu**

| Phần | Ý nghĩa | Bắt buộc? | Kiểu |
| --- | --- | --- | --- |
| `@pending` | Phát ra khi bước vào trạng thái pending | Tuỳ chọn | hàm |
| `@resolve` | Phát ra khi nội dung mới ở slot mặc định đã xong | Tuỳ chọn | hàm |
| `@fallback` | Phát ra khi nội dung `#fallback` được hiện | Tuỳ chọn | hàm |
| `:timeout="<timeoutMs>"` | Khi **đã resolved** rồi mà nội dung gốc slot mặc định bị thay, Suspense giữ nội dung cũ trong lúc chờ. Quá `timeoutMs` mới chuyển sang fallback. Giá trị `0` hiện fallback ngay | Tuỳ chọn | `number` (ms) |
| `onErrorCaptured(...)` | Hook ở component **cha** của Suspense để bắt lỗi bất đồng bộ. Suspense tự nó chưa có xử lý lỗi | Nên có | hàm |

**Lớp 3a. Ví dụ tối thiểu**

```vue
<script setup lang="ts">
function onResolve(): void {
  console.log('Đã tải xong')
}
</script>

<template>
  <Suspense @resolve="onResolve">
    <UserProfile />
    <template #fallback>Đang tải...</template>
  </Suspense>
</template>
```

**Lớp 3b. Ví dụ thực tế** (bắt lỗi ở component cha, hiện thông báo lỗi thay cho nội dung)

```vue
<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue'
import UserProfile from './UserProfile.vue'

const errorMessage = ref<string | null>(null)

onErrorCaptured((error: unknown) => {
  errorMessage.value = error instanceof Error ? error.message : 'Lỗi không xác định'
  return false // chặn không cho lỗi lan lên các component cha cao hơn
})
</script>

<template>
  <p v-if="errorMessage">{{ errorMessage }}</p>
  <Suspense v-else>
    <UserProfile />
    <template #fallback>Đang tải...</template>
  </Suspense>
</template>
```

> **Ký hiệu lạ:** `error instanceof Error` kiểm tra `error` có phải một đối tượng lỗi chuẩn không, giúp TypeScript hiểu `error.message` an toàn. Việc `return false` trong `onErrorCaptured` để chặn lỗi lan tiếp lên trên được viết theo hiểu biết sẵn có, cần kiểm tra lại với tài liệu API của hook này.

## 4. Lỗi thường gặp

### Lỗi 1. Dùng component có top-level `await` mà không bọc trong `<Suspense>`

```vue
<!-- ❌ Sai: UserProfile có await ở cấp cao nhất nhưng không có Suspense ở trên -->
<template>
  <UserProfile />
</template>

<!-- ✅ Đúng: bọc trong Suspense và có #fallback -->
<template>
  <Suspense>
    <UserProfile />
    <template #fallback>Đang tải...</template>
  </Suspense>
</template>
```

**Vì sao:** component có `async setup()` cần một ranh giới `<Suspense>` để Vue biết cách chờ và hiện gì trong lúc chờ. Thiếu nó, Vue cảnh báo trong console và component không hiển thị như mong đợi.

### Lỗi 2. Teleport tới đích chưa tồn tại trong DOM

```vue
<!-- ❌ Sai: #late-slot chỉ được Vue render ở phía sau, không có defer -->
<Teleport to="#late-slot"><p>Thông báo</p></Teleport>
<footer id="late-slot"></footer>

<!-- ✅ Đúng: thêm defer (Vue 3.5+), hoặc đặt đích ngoài ứng dụng -->
<Teleport defer to="#late-slot"><p>Thông báo</p></Teleport>
<footer id="late-slot"></footer>
```

**Vì sao:** đích phải có trong DOM khi Teleport mount. `defer` hoãn việc tìm đích cho đến khi phần còn lại đã mount. Cách đơn giản nhất vẫn là đặt đích bên ngoài ứng dụng, như `body` hoặc `#modals` trong `index.html`.

### Lỗi 3. Đặt nhiều nút con trực tiếp trong slot của Suspense

```vue
<!-- ❌ Sai: slot mặc định có hai nút con trực tiếp -->
<Suspense>
  <UserProfile />
  <UserPosts />
  <template #fallback>Đang tải...</template>
</Suspense>

<!-- ✅ Đúng: bọc chung trong một phần tử -->
<Suspense>
  <div>
    <UserProfile />
    <UserPosts />
  </div>
  <template #fallback>Đang tải...</template>
</Suspense>
```

**Vì sao:** cả hai slot `#default` và `#fallback` chỉ cho phép **một** nút con trực tiếp.

### Lỗi 4. Mong Suspense tự hiện lỗi khi request thất bại

```vue
<!-- ❌ Sai: không có chỗ nào bắt lỗi, người dùng thấy trống hoặc fallback mãi -->
<Suspense>
  <UserProfile />
  <template #fallback>Đang tải...</template>
</Suspense>

<!-- ✅ Đúng: component cha dùng onErrorCaptured để lưu lỗi và hiện thông báo -->
<script setup lang="ts">
onErrorCaptured((error: unknown) => {
  errorMessage.value = error instanceof Error ? error.message : 'Lỗi không xác định'
  return false
})
</script>
```

**Vì sao:** theo tài liệu, `<Suspense>` hiện chưa cung cấp xử lý lỗi qua chính nó. Bạn phải tự bắt lỗi ở component cha (xem ví dụ đầy đủ ở mục 3.4).

## 5. Quiz

Quiz nằm trong frontmatter ở đầu file (3 câu, có giải thích). Giao diện tự hiển thị ở cuối bài, chấm tại chỗ và không lưu điểm.

## 6. Tóm tắt

- `<Teleport to="...">` đưa một đoạn template ra vị trí khác trong **DOM** (thường là `body` hoặc `#modals`), còn quan hệ cha con giữa các component, props và emit **không đổi**. Rất hợp cho modal, toast.
- Phần tử đích phải có sẵn khi Teleport mount. Dùng `disabled` để tắt tạm, dùng `defer` (Vue 3.5+) khi đích do Vue render ở phía sau.
- `<Suspense>` (tính năng thử nghiệm) chờ component có `async setup()` / top-level `await` và async component. Hiện `#fallback` khi pending, hiện nội dung thật khi resolved.
- Cả `#default` và `#fallback` chỉ nhận **một** nút con trực tiếp.
- Suspense không tự bắt lỗi. Dùng `onErrorCaptured()` ở component cha. Route lazy load bằng import động của Vue Router **không** kích hoạt Suspense.

## 7. Đối chiếu tài liệu chính chủ

Bài này viết lại bằng lời riêng, bám theo tài liệu gốc của Vue. Bạn nên mở các trang dưới đây để đối chiếu:

- [Vue: Teleport](https://vuejs.org/guide/built-ins/teleport): đối chiếu mục 2 và 3.1 (vấn đề `position: fixed` / `z-index`, đích phải có sẵn, quan hệ component không đổi), mục 3.2 (`disabled`, nhiều Teleport cùng đích, `defer` từ Vue 3.5). Phần xử lý Teleport khi SSR (render phía server) không dạy trong bài này.
- [Vue: Suspense](https://vuejs.org/guide/built-ins/suspense): đối chiếu mục 2 và 3.3 (hai loại phụ thuộc, `#fallback`, pending / resolved), mục 3.4 (sự kiện, `timeout`, bắt lỗi). Các phần ít dùng chỉ nhắc ở đây: kết hợp `<Suspense>` với `<Transition>`, `<KeepAlive>`, `<RouterView>` (thứ tự lồng nhau quan trọng) và Suspense lồng nhau với `suspensible` (từ Vue 3.3).
- [Vue: Built-in Components (API)](https://vuejs.org/api/built-in-components): đối chiếu kiểu `props` của `<Teleport>` (`to`, `disabled`, `defer`) và `<Suspense>` (`timeout`, `suspensible`).

Việc `return false` trong `onErrorCaptured` (mục 3.4), và cảnh báo của Vue khi dùng component có top-level `await` mà thiếu `<Suspense>` (lỗi 1) được viết theo hiểu biết sẵn có, **cần kiểm tra lại** với tài liệu API lifecycle của Vue. Vì `<Suspense>` đang là tính năng thử nghiệm, hãy đối chiếu trạng thái mới nhất ở trang tài liệu.

Xem thêm: lazy loading route cho trang không cần Suspense ở bài [18. Lazy loading routes](/frontend/frameworks/vue/18-lazy-loading-routes).

Bài tiếp theo: **27. Render functions**.
