import type { CourseMetaFile } from '@/types/content'

const meta: CourseMetaFile = {
  slug: 'vue',
  track: 'frontend',
  category: 'frameworks',
  title: 'Vue 3 (Router + Pinia)',
  shortTitle: 'Vue',
  description:
    'Xây dựng ứng dụng web theo Composition API, `<script setup>`, Vue Router và Pinia.',
  icon: 'Layers',
  order: 1,
  orderLabel: 'Bước 2',
  officialDocs: [
    { label: 'Vue.js Guide', url: 'https://vuejs.org/guide/introduction.html' },
    { label: 'Vue Router Docs', url: 'https://router.vuejs.org/' },
    { label: 'Pinia Docs', url: 'https://pinia.vuejs.org/' },
  ],
  parts: [
    {
      id: 'vue-core',
      title: 'Part A: Vue cơ bản',
      level: 'core',
      description: 'Reactivity, template, component và TypeScript với Vue 3.',
    },
    {
      id: 'vue-router',
      title: 'Part B: Vue Router',
      level: 'core',
      description: 'Định tuyến SPA: khai báo route, route động, route lồng nhau và điều hướng.',
    },
    {
      id: 'pinia',
      title: 'Part C: Pinia',
      level: 'core',
      description: 'Quản lý state dùng chung với Pinia, TypeScript và Axios.',
    },
    {
      id: 'vue-advanced',
      title: 'Part D: Nâng cao',
      level: 'advanced',
      description: 'Tuỳ chọn, học khi đã vững phần Cơ bản.',
    },
  ],
}

export default meta
