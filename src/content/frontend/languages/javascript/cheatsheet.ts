import type { CourseCheatsheet } from '@/types/content'

const cheatsheet: CourseCheatsheet = {
  courseSlug: 'javascript',
  track: 'frontend',
  category: 'languages',
  title: 'JavaScript Cheatsheet',
  subtitle: 'Cú pháp ES6+ dùng hằng ngày: biến, hàm, mảng, object, async/await và modules.',
  sections: [
    {
      id: 'basics',
      title: 'Cơ bản & Hàm',
      items: [
        {
          id: 'js-variables',
          title: 'let / const & Template literal',
          description: 'Ưu tiên const; chỉ dùng let khi cần gán lại giá trị.',
          lang: 'ts',
          tags: ['variables', 'const', 'let'],
          lessonSlug: '01-intro-variables',
          code: `const userName = 'An'
let retryCount = 0
retryCount += 1

const greeting = \`Xin chào, \${userName} (lần \${retryCount})\``,
        },
        {
          id: 'js-arrow-fn',
          title: 'Arrow function & tham số mặc định',
          description: 'Viết hàm ngắn gọn, đặt giá trị mặc định cho tham số tuỳ chọn.',
          lang: 'ts',
          tags: ['function', 'arrow', 'default'],
          lessonSlug: '04-functions',
          code: `const formatUser = (name = 'Guest', active = true) => ({
  name,
  status: active ? 'Online' : 'Offline',
})`,
        },
        {
          id: 'js-nullish',
          title: 'Optional chaining & Nullish coalescing',
          description: 'Truy cập an toàn thuộc tính lồng nhau và chỉ fallback khi null/undefined.',
          lang: 'ts',
          tags: ['optional-chaining', 'nullish', '?.', '??'],
          lessonSlug: '06-objects',
          code: `const city = user?.address?.city ?? 'Chưa cập nhật'
const firstTag = post?.tags?.[0] ?? 'general'`,
        },
      ],
    },
    {
      id: 'collections',
      title: 'Mảng & Object',
      items: [
        {
          id: 'js-array-methods',
          title: 'map / filter / find / reduce',
          description: 'Xử lý danh sách bất biến, không làm thay đổi mảng gốc.',
          lang: 'ts',
          tags: ['array', 'map', 'filter', 'reduce'],
          lessonSlug: '05-arrays',
          code: `const activeUsers = users.filter((u) => u.active)
const names = activeUsers.map((u) => u.name)
const admin = users.find((u) => u.role === 'admin')
const completedCount = todos.reduce(
  (sum, todo) => sum + (todo.completed ? 1 : 0),
  0,
)`,
        },
        {
          id: 'js-destructuring-spread',
          title: 'Destructuring & Spread',
          description: 'Tách nhanh thuộc tính hoặc tạo bản sao cập nhật bất biến.',
          lang: 'ts',
          tags: ['object', 'destructuring', 'spread'],
          lessonSlug: '06-objects',
          code: `const { id, name, ...rest } = user
const updatedUser = { ...user, name: 'Bình', updatedAt: Date.now() }
const mergedTodos = [...localTodos, ...serverTodos]`,
        },
        {
          id: 'js-modules',
          title: 'ES Modules (import / export)',
          description: 'Tách code theo file với named export và default export.',
          lang: 'ts',
          tags: ['modules', 'import', 'export'],
          lessonSlug: '07-modules',
          code: `// userService.js
export const API_URL = 'https://jsonplaceholder.typicode.com'
export function getUserById(id) { return fetch(\`\${API_URL}/users/\${id}\`) }

// main.js
import { API_URL, getUserById } from './userService.js'`,
        },
      ],
    },
    {
      id: 'async',
      title: 'Bất đồng bộ & Lỗi',
      items: [
        {
          id: 'js-async-await',
          title: 'async / await & try / catch',
          description: 'Xử lý Promise tuần tự và bắt lỗi rõ ràng.',
          lang: 'ts',
          tags: ['async', 'await', 'try-catch'],
          lessonSlug: '09-async',
          code: `async function loadTodos() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos')
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
    return await res.json()
  } catch (err) {
    console.error('Lỗi tải todos:', err)
    return []
  }
}`,
        },
        {
          id: 'js-promise-all',
          title: 'Promise.all (gọi song song)',
          description: 'Chạy nhiều tác vụ độc lập cùng lúc để giảm thời gian chờ.',
          lang: 'ts',
          tags: ['promise', 'parallel', 'fetch'],
          lessonSlug: '10-fetch-json',
          code: `const [users, posts] = await Promise.all([
  fetch('/api/users').then((r) => r.json()),
  fetch('/api/posts').then((r) => r.json()),
])`,
        },
      ],
    },
  ],
}

export default cheatsheet
