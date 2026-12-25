import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'tailwindcss',
  track: 'frontend',
  category: 'libraries',
  title: 'Tailwind CSS',
  shortTitle: 'Tailwind CSS',
  description:
    'Xây dựng giao diện bằng utility classes, responsive design và các pattern component.',
  icon: 'PanelsTopLeft',
  order: 1,
  orderLabel: 'Bước 3',
  officialDocs: [
    { label: 'Tailwind CSS Documentation', url: 'https://tailwindcss.com/docs' },
  ],
  parts: [
    {
      id: 'core',
      title: 'Part A: Cơ bản',
      level: 'core',
      description: 'Các utility và pattern Tailwind CSS dùng thường xuyên.',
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
