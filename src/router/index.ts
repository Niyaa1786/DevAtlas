import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/cheatsheet',
      name: 'cheatsheet',
      component: () => import('@/views/Cheatsheet.vue'),
    },
    {
      path: '/playground',
      name: 'playground',
      component: () => import('@/views/Playground.vue'),
    },
    {
      path: '/:track',
      name: 'track-home',
      component: () => import('@/views/TrackHome.vue'),
    },
    {
      path: '/:track/:category/:course',
      name: 'course-home',
      component: () => import('@/views/CourseHome.vue'),
    },
    {
      path: '/:track/:category/:course/:lesson',
      name: 'lesson',
      component: () => import('@/views/Lesson.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
