import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'axios-zod',
  track: 'frontend',
  category: 'libraries',
  title: 'Axios + Zod',
  shortTitle: 'Axios + Zod',
  description: 'Gọi API an toàn với Axios và kiểm tra dữ liệu runtime với Zod + TypeScript strict.',
  icon: 'ShieldCheck',
  order: 2,
  orderLabel: 'Bước 3',
  officialDocs: [
    { label: 'Axios Docs', url: 'https://axios-http.com/docs/intro' },
    { label: 'Zod Docs', url: 'https://zod.dev/' },
  ],
  parts: [
    {
      id: 'axios',
      title: 'Part A: Axios',
      level: 'core',
      description: 'Cài đặt, gửi HTTP request, cấu hình instance và xử lý lỗi.',
    },
    {
      id: 'zod',
      title: 'Part B: Zod',
      level: 'core',
      description: 'Kiểm tra dữ liệu runtime, suy luận kiểu và xử lý lỗi validation.',
    },
    {
      id: 'axios-zod',
      title: 'Part C: Kết hợp Axios + Zod',
      level: 'core',
      description: 'Kết hợp request HTTP với validation dữ liệu trong ứng dụng thực tế.',
    },
    {
      id: 'advanced',
      title: 'Part D: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
    },
  ],
}

export default meta
