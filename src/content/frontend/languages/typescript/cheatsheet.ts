import type { CourseCheatsheet } from '@/types/content'

const cheatsheet: CourseCheatsheet = {
  courseSlug: 'typescript',
  track: 'frontend',
  category: 'languages',
  title: 'TypeScript Cheatsheet',
  subtitle: 'Kiểu dữ liệu tĩnh, interface/type, generics, narrowing và utility types.',
  sections: [
    {
      id: 'core-types',
      title: 'Kiểu nền tảng',
      items: [
        {
          id: 'ts-interface-type',
          title: 'interface vs type',
          description: 'Dùng interface cho hình dạng object, type cho union/alias linh hoạt.',
          lang: 'ts',
          tags: ['interface', 'type', 'object'],
          lessonSlug: '03-interface-type',
          code: `interface User {
  readonly id: number
  name: string
  email?: string
}

type Role = 'admin' | 'editor' | 'viewer'
type Status = 'idle' | 'loading' | 'success' | 'error'`,
        },
        {
          id: 'ts-functions',
          title: 'Typing hàm & return type',
          description: 'Gõ kiểu rõ ràng cho tham số và giá trị trả về của hàm API.',
          lang: 'ts',
          tags: ['function', 'promise', 'typing'],
          lessonSlug: '04-functions-typing',
          code: `function getFullName(first: string, last?: string): string {
  return last ? \`\${first} \${last}\` : first
}

async function fetchUsers(): Promise<User[]> {
  const res = await fetch('/users')
  return res.json() as Promise<User[]>
}`,
        },
        {
          id: 'ts-narrowing',
          title: 'Type narrowing',
          description: 'Thu hẹp union type bằng typeof, in hoặc discriminated union.',
          lang: 'ts',
          tags: ['narrowing', 'typeof', 'union'],
          lessonSlug: '09-type-narrowing',
          code: `function formatError(err: unknown): string {
  if (err instanceof Error) return err.message
  if (typeof err === 'string') return err
  return 'Đã xảy ra lỗi không xác định'
}`,
        },
      ],
    },
    {
      id: 'generics-utils',
      title: 'Generics & Utility Types',
      items: [
        {
          id: 'ts-generic-fn',
          title: 'Generic interface & hàm',
          description: 'Tái sử dụng logic và giữ nguyên thông tin kiểu đầu ra.',
          lang: 'ts',
          tags: ['generics', 'T', 'reusable'],
          lessonSlug: '07-generics-basic',
          code: `interface ApiResponse<T> {
  data: T
  total: number
}

function firstItem<T>(items: T[]): T | undefined {
  return items[0]
}`,
        },
        {
          id: 'ts-utility-types',
          title: 'Partial / Pick / Omit / Record',
          description: 'Biến đổi kiểu có sẵn thay vì khai báo trùng lặp.',
          lang: 'ts',
          tags: ['utility', 'Partial', 'Pick', 'Omit', 'Record'],
          lessonSlug: '10-utility-types',
          code: `type UpdateUserDto = Partial<Pick<User, 'name' | 'email'>>
type CreateUserDto = Omit<User, 'id'>
type RoleLabels = Record<Role, string>

const labels: RoleLabels = {
  admin: 'Quản trị',
  editor: 'Biên tập',
  viewer: 'Người xem',
}`,
        },
        {
          id: 'ts-constraints',
          title: 'Generic constraint (extends)',
          description: 'Giới hạn kiểu truyền vào phải có các thuộc tính bắt buộc.',
          lang: 'ts',
          tags: ['extends', 'keyof', 'advanced'],
          lessonSlug: '13-adv-generics-constraints',
          code: `function getByKey<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const name = getByKey(user, 'name') // kiểu: string`,
        },
      ],
    },
  ],
}

export default cheatsheet
