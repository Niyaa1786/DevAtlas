import type { CourseCheatsheet } from '@/types/content'

const cheatsheet: CourseCheatsheet = {
  courseSlug: 'axios-zod',
  track: 'frontend',
  category: 'libraries',
  title: 'Axios + Zod Cheatsheet',
  subtitle: 'Cấu hình Axios instance, interceptor, AbortController và kiểm tra dữ liệu với Zod v4.',
  sections: [
    {
      id: 'axios',
      title: 'Axios',
      items: [
        {
          id: 'axios-create',
          title: 'axios.create() instance',
          description: 'Tập trung baseURL, timeout và headers dùng chung cho toàn ứng dụng.',
          lang: 'ts',
          tags: ['axios', 'create', 'instance'],
          lessonSlug: '04-axios-create',
          code: `import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})`,
        },
        {
          id: 'axios-error',
          title: 'Xử lý lỗi với axios.isAxiosError',
          description: 'Phân biệt lỗi mạng/HTTP với lỗi code thông thường.',
          lang: 'ts',
          tags: ['axios', 'error', 'http'],
          lessonSlug: '08-error-handling',
          code: `try {
  const { data } = await api.get('/users')
  return data
} catch (err) {
  if (axios.isAxiosError(err)) {
    const status = err.response?.status
    throw new Error(status ? \`HTTP \${status}\` : 'Lỗi kết nối mạng')
  }
  throw err
}`,
        },
        {
          id: 'axios-abort',
          title: 'Huỷ request với AbortController',
          description: 'Tránh race condition khi người dùng gõ tìm kiếm hoặc rời trang.',
          lang: 'ts',
          tags: ['axios', 'abort', 'signal'],
          lessonSlug: '09-abort-request',
          code: `const controller = new AbortController()

const res = await api.get('/posts', {
  params: { userId: 1 },
  signal: controller.signal,
})

// Gọi khi huỷ
controller.abort()`,
        },
      ],
    },
    {
      id: 'zod',
      title: 'Zod v4',
      items: [
        {
          id: 'zod-object-infer',
          title: 'Schema & z.infer',
          description: 'Định nghĩa schema một lần, tự suy ra kiểu TypeScript từ schema.',
          lang: 'ts',
          tags: ['zod', 'object', 'infer'],
          lessonSlug: '18-infer',
          code: `import { z } from 'zod'

export const UserSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  email: z.email(),
})

export type User = z.infer<typeof UserSchema>`,
        },
        {
          id: 'zod-safeparse',
          title: 'safeParse (không throw lỗi)',
          description: 'Kiểm tra dữ liệu an toàn và đọc chi tiết lỗi theo từng field.',
          lang: 'ts',
          tags: ['zod', 'safeParse', 'validation'],
          lessonSlug: '17-parse-safeparse',
          code: `const result = UserSchema.safeParse(rawPayload)

if (!result.success) {
  console.error(z.treeifyError(result.error))
  return null
}

return result.data // kiểu: User`,
        },
        {
          id: 'zod-axios-combo',
          title: 'Kết hợp Axios + Zod helper',
          description: 'Tạo hàm helper vừa gọi API vừa xác thực dữ liệu trả về ở runtime.',
          lang: 'ts',
          tags: ['axios', 'zod', 'helper'],
          lessonSlug: '23-request-helper',
          code: `async function getValidated<T>(
  url: string,
  schema: z.ZodType<T>,
  signal?: AbortSignal,
): Promise<T> {
  const { data } = await api.get<unknown>(url, { signal })
  return schema.parse(data)
}`,
        },
      ],
    },
  ],
}

export default cheatsheet
