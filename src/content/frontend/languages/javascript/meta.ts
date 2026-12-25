import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'javascript',
  track: 'frontend',
  category: 'languages',
  title: 'JavaScript',
  shortTitle: 'JavaScript',
  description:
    'Nền tảng ngôn ngữ của web hiện đại: biến, hàm, mảng, object, bất đồng bộ (async/await) và ES modules.',
  icon: 'FileCode2',
  order: 1,
  orderLabel: 'Bước 1',
  officialDocs: [
    { label: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
  ],
  parts: [
    {
      id: 'core',
      title: 'Part A: Cơ bản',
      level: 'core',
      description: 'Các khái niệm JavaScript dùng hằng ngày trong mọi dự án web.',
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
