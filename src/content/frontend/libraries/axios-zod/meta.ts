import type { CourseMeta } from '@/types/content'

const meta: CourseMeta = {
  slug: 'axios-zod',
  track: 'frontend',
  category: 'libraries',
  title: 'Axios + Zod',
  shortTitle: 'Axios + Zod',
  description:
    'Gọi API an toàn với Axios và kiểm tra dữ liệu runtime với Zod + TypeScript strict. Dữ liệu mẫu cho Giai đoạn 1.',
  icon: 'ShieldCheck',
  orderLabel: 'Bước 3',
  officialDocs: [
    { label: 'Axios Docs', url: 'https://axios-http.com/docs/intro' },
    { label: 'Zod Docs', url: 'https://zod.dev/' },
  ],
  parts: [
    {
      id: 'core',
      title: 'Part A: Axios (Cơ bản)',
      level: 'core',
      description: 'Cài đặt, gửi HTTP request, cấu hình instance và xử lý lỗi.',
      lessons: [
        {
          slug: '01-intro',
          title: 'Axios là gì? Khác gì fetch? Cài đặt và request đầu tiên',
          summary: 'Bài mẫu chuẩn sẽ được kết nối pipeline render Markdown ở Giai đoạn 2.',
          level: 'core',
          order: 1,
        },
        {
          slug: '02-http-methods',
          title: 'Các phương thức HTTP: GET, POST, PUT, PATCH, DELETE',
          summary: 'Dữ liệu mẫu kiểm thử khung giao diện (chưa viết nội dung bài).',
          level: 'core',
          order: 2,
        },
        {
          slug: '03-axios-create',
          title: 'Tạo instance với axios.create()',
          summary: 'Dữ liệu mẫu kiểm thử khung giao diện (chưa viết nội dung bài).',
          level: 'core',
          order: 3,
        },
      ],
    },
    {
      id: 'advanced',
      title: 'Part B: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
      lessons: [
        {
          slug: '04-adv-axios-retry-cache',
          title: 'Cơ chế retry và cache request với Axios',
          summary: 'Dữ liệu mẫu kiểm thử Part Nâng cao thu gọn mặc định.',
          level: 'advanced',
          order: 4,
        },
        {
          slug: '05-adv-zod-discriminated-union',
          title: 'Discriminated Union và xử lý lỗi tuỳ biến trong Zod',
          summary: 'Dữ liệu mẫu kiểm thử Part Nâng cao thu gọn mặc định.',
          level: 'advanced',
          order: 5,
        },
      ],
    },
  ],
}

export default meta
