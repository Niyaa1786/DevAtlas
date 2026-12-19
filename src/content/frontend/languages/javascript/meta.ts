import type { CourseMeta } from '@/types/content'

const meta: CourseMeta = {
  slug: 'javascript',
  track: 'frontend',
  category: 'languages',
  title: 'JavaScript',
  shortTitle: 'JavaScript',
  description:
    'Nền tảng ngôn ngữ của web hiện đại: biến, hàm, mảng, object, bất đồng bộ (async/await) và ES modules. Dữ liệu mẫu cho Giai đoạn 1.',
  icon: 'FileCode2',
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
      lessons: [
        {
          slug: '01-intro-variables',
          title: 'Giới thiệu, biến (let/const) và kiểu dữ liệu',
          summary: 'Dữ liệu mẫu kiểm thử khung giao diện (chưa viết nội dung bài).',
          level: 'core',
          order: 1,
        },
        {
          slug: '02-operators-conditions',
          title: 'Toán tử và câu lệnh điều kiện',
          summary: 'Dữ liệu mẫu kiểm thử khung giao diện (chưa viết nội dung bài).',
          level: 'core',
          order: 2,
        },
        {
          slug: '03-functions',
          title: 'Hàm, arrow function và tham số mặc định',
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
          slug: '04-adv-event-loop',
          title: 'Event Loop và cơ chế bất đồng bộ',
          summary: 'Dữ liệu mẫu kiểm thử Part Nâng cao thu gọn mặc định.',
          level: 'advanced',
          order: 4,
        },
        {
          slug: '05-adv-closures-patterns',
          title: 'Closures và các mẫu thiết kế thường gặp',
          summary: 'Dữ liệu mẫu kiểm thử Part Nâng cao thu gọn mặc định.',
          level: 'advanced',
          order: 5,
        },
      ],
    },
  ],
}

export default meta
