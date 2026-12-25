import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'typescript',
  track: 'frontend',
  category: 'languages',
  title: 'TypeScript',
  shortTitle: 'TypeScript',
  description:
    'JavaScript có kiểu tĩnh: mô tả dữ liệu, kiểm tra lỗi sớm và xây dựng ứng dụng dễ bảo trì.',
  icon: 'FileType',
  order: 2,
  orderLabel: 'Bước 1',
  officialDocs: [
    { label: 'TypeScript Documentation', url: 'https://www.typescriptlang.org/docs/' },
  ],
  parts: [
    {
      id: 'core',
      title: 'Part A: Cơ bản',
      level: 'core',
      description: 'Các kiểu và kỹ thuật TypeScript dùng hằng ngày trong dự án web.',
    },
    {
      id: 'advanced',
      title: 'Part B: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
    },
  ],
}

export default meta
