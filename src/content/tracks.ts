import type { TrackMeta } from '@/types/content'

/**
 * Danh sách Track → Category → Course của toàn bộ nền tảng.
 * - Thêm course mới: tạo thư mục src/content/<track>/<category>/<course>/meta.ts
 *   và thêm slug vào mảng `courses` của category tương ứng.
 * - Category có `courses: []` sẽ tự động ẩn trên giao diện.
 */
export const tracks: TrackMeta[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    description:
      'Lộ trình xây dựng giao diện web hiện đại: từ ngôn ngữ nền tảng (JS/TS), framework (Vue) đến thư viện làm việc thực tế (Tailwind, Axios + Zod).',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Ngôn ngữ lập trình',
        description: 'Thứ bạn VIẾT BẰNG — nền tảng cú pháp, kiểu dữ liệu và tư duy logic.',
        courses: ['javascript'],
      },
      {
        id: 'frameworks',
        title: 'Frameworks',
        subtitle: 'Framework ứng dụng',
        description: 'Thứ DỰNG ỨNG DỤNG TRÊN — định tuyến, quản lý state và cấu trúc dự án.',
        courses: ['vue'],
      },
      {
        id: 'libraries',
        title: 'Libraries & Tools',
        subtitle: 'Thư viện & Công cụ',
        description: 'Thứ BẠN GỌI KHI CẦN — styling, HTTP client, kiểm tra dữ liệu runtime.',
        courses: ['axios-zod'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend',
    description: 'Lộ trình Backend sẽ được bổ sung sau. Toàn bộ khung không cần sửa code.',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Ngôn ngữ lập trình',
        description: 'Ngôn ngữ phía server.',
        courses: [],
      },
      {
        id: 'frameworks',
        title: 'Frameworks',
        subtitle: 'Framework ứng dụng',
        description: 'Framework xây dựng API và dịch vụ backend.',
        courses: [],
      },
      {
        id: 'libraries',
        title: 'Libraries & Tools',
        subtitle: 'Thư viện & Công cụ',
        description: 'ORM, validation và công cụ backend.',
        courses: [],
      },
    ],
  },
]

export const recommendedPath = [
  {
    step: 1,
    category: 'languages' as const,
    label: 'Học trước',
    title: 'Programming Languages',
    coursesText: 'JavaScript → TypeScript',
  },
  {
    step: 2,
    category: 'frameworks' as const,
    label: 'Học tiếp',
    title: 'Frameworks',
    coursesText: 'Vue (+ Router + Pinia)',
  },
  {
    step: 3,
    category: 'libraries' as const,
    label: 'Học sau',
    title: 'Libraries & Tools',
    coursesText: 'Tailwind CSS → Axios + Zod',
  },
]
