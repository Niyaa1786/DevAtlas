import type { CourseMeta } from '@/types/content'

const meta: CourseMeta = {
  slug: 'vue',
  track: 'frontend',
  category: 'frameworks',
  title: 'Vue 3 (Router + Pinia)',
  shortTitle: 'Vue',
  description:
    'Xây dựng ứng dụng web theo Composition API, `<script setup>`, Vue Router và Pinia. Dữ liệu mẫu cho Giai đoạn 1.',
  icon: 'Layers',
  orderLabel: 'Bước 2',
  officialDocs: [
    { label: 'Vue.js Guide', url: 'https://vuejs.org/guide/introduction.html' },
    { label: 'Vue Router Docs', url: 'https://router.vuejs.org/' },
    { label: 'Pinia Docs', url: 'https://pinia.vuejs.org/' },
  ],
  parts: [
    {
      id: 'core',
      title: 'Part A: Vue cơ bản',
      level: 'core',
      description: 'Reactivity, template, component và TypeScript với Vue 3.',
      lessons: [
        {
          slug: '01-intro-setup',
          title: 'Giới thiệu Vue 3 và <script setup>',
          summary: 'Dữ liệu mẫu kiểm thử khung giao diện (chưa viết nội dung bài).',
          level: 'core',
          order: 1,
        },
        {
          slug: '02-reactivity',
          title: 'Reactivity với ref và reactive',
          summary: 'Dữ liệu mẫu kiểm thử khung giao diện (chưa viết nội dung bài).',
          level: 'core',
          order: 2,
        },
        {
          slug: '03-components-props-emit',
          title: 'Component, props và emit',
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
          slug: '04-adv-teleport-suspense',
          title: 'Teleport và Suspense',
          summary: 'Dữ liệu mẫu kiểm thử Part Nâng cao thu gọn mặc định.',
          level: 'advanced',
          order: 4,
        },
        {
          slug: '05-adv-performance',
          title: 'Tối ưu hiệu năng với shallowRef và v-memo',
          summary: 'Dữ liệu mẫu kiểm thử Part Nâng cao thu gọn mặc định.',
          level: 'advanced',
          order: 5,
        },
      ],
    },
  ],
}

export default meta
