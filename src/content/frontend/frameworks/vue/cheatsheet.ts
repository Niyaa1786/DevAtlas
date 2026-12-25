import type { CourseCheatsheet } from '@/types/content'

const cheatsheet: CourseCheatsheet = {
  courseSlug: 'vue',
  track: 'frontend',
  category: 'frameworks',
  title: 'Vue 3 Cheatsheet',
  subtitle: 'Composition API (<script setup lang="ts">), Vue Router 4 và Pinia setup store.',
  sections: [
    {
      id: 'vue-core',
      title: 'Vue 3 Core',
      items: [
        {
          id: 'vue-reactivity',
          title: 'ref, computed & watch',
          description: 'Trạng thái phản ứng, dữ liệu dẫn xuất và theo dõi thay đổi.',
          lang: 'ts',
          tags: ['ref', 'computed', 'watch'],
          lessonSlug: '04-computed-watch',
          code: `const count = ref(0)
const doubled = computed(() => count.value * 2)

watch(count, (next, prev) => {
  console.log(\`Đổi từ \${prev} → \${next}\`)
})`,
        },
        {
          id: 'vue-props-emits',
          title: 'defineProps & defineEmits (TS)',
          description: 'Khai báo props và sự kiện có kiểu chặt chẽ trong <script setup>.',
          lang: 'ts',
          tags: ['props', 'emit', 'typescript'],
          lessonSlug: '12-typing-vue-ts',
          code: `const props = defineProps<{
  title: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  save: [payload: { id: number; title: string }]
  cancel: []
}>()`,
        },
        {
          id: 'vue-directives',
          title: 'v-if, v-for & v-model',
          description: 'Luôn gắn :key duy nhất khi lặp v-for; tránh đặt chung v-if và v-for.',
          lang: 'vue',
          tags: ['template', 'v-for', 'v-model'],
          lessonSlug: '05-conditional-list',
          code: `<template>
  <input v-model="keyword" placeholder="Tìm todo..." />
  <p v-if="filteredTodos.length === 0">Không có kết quả.</p>
  <ul v-else>
    <li v-for="todo in filteredTodos" :key="todo.id">
      {{ todo.title }}
    </li>
  </ul>
</template>`,
        },
      ],
    },
    {
      id: 'vue-router',
      title: 'Vue Router 4',
      items: [
        {
          id: 'router-setup',
          title: 'Dynamic & lazy route',
          description: 'Tham số động :id và tải tách chunk khi người dùng truy cập.',
          lang: 'ts',
          tags: ['router', 'lazy', 'dynamic'],
          lessonSlug: '18-lazy-loading-routes',
          code: `const routes = [
  {
    path: '/users/:id',
    name: 'user-detail',
    component: () => import('@/views/UserDetail.vue'),
  },
]`,
        },
        {
          id: 'router-navigation',
          title: 'useRoute & useRouter',
          description: 'Đọc tham số URL và điều hướng bằng code.',
          lang: 'ts',
          tags: ['useRoute', 'useRouter', 'push'],
          lessonSlug: '16-navigation',
          code: `const route = useRoute()
const router = useRouter()

const userId = computed(() => route.params.id as string)
const goHome = () => router.push({ name: 'home' })`,
        },
      ],
    },
    {
      id: 'pinia',
      title: 'Pinia',
      items: [
        {
          id: 'pinia-setup-store',
          title: 'Setup store & storeToRefs',
          description: 'Dùng storeToRefs để destructure state/getter mà không mất reactivity.',
          lang: 'ts',
          tags: ['pinia', 'defineStore', 'storeToRefs'],
          lessonSlug: '23-store-to-refs',
          code: `export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([])
  const doneCount = computed(() => todos.value.filter((t) => t.completed).length)
  function addTodo(todo: Todo) { todos.value.push(todo) }
  return { todos, doneCount, addTodo }
})

// Trong component
const store = useTodoStore()
const { todos, doneCount } = storeToRefs(store)
const { addTodo } = store`,
        },
      ],
    },
  ],
}

export default cheatsheet
