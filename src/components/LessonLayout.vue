<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, ArrowRight } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import type { LessonLevel, LessonMeta, TocItem } from '@/types/content'

const props = withDefaults(
  defineProps<{
    title: string
    level?: LessonLevel
    courseTitle?: string
    partTitle?: string
    toc?: TocItem[]
    prev?: LessonMeta | null
    next?: LessonMeta | null
    basePath?: string
  }>(),
  {
    level: 'core',
    courseTitle: undefined,
    partTitle: undefined,
    toc: () => [],
    prev: null,
    next: null,
    basePath: '',
  },
)

const activeId = ref<string>('')
let observer: IntersectionObserver | null = null

function setupScrollSpy() {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (typeof window === 'undefined' || props.toc.length === 0) return

  activeId.value = props.toc[0]?.id ?? ''

  const elements = props.toc
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => el !== null)

  if (elements.length === 0) return

  const visible = new Set<string>()

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visible.add(entry.target.id)
        } else {
          visible.delete(entry.target.id)
        }
      }

      if (visible.size > 0) {
        const firstVisible = props.toc.find((item) => visible.has(item.id))
        if (firstVisible) activeId.value = firstVisible.id
      } else {
        // Fallback: heading cuối cùng nằm phía trên viewport
        const scrollTop = window.scrollY + 120
        let lastPassed = props.toc[0]?.id ?? ''
        for (const item of props.toc) {
          const el = document.getElementById(item.id)
          if (el && el.offsetTop <= scrollTop) {
            lastPassed = item.id
          }
        }
        activeId.value = lastPassed
      }
    },
    {
      rootMargin: '-72px 0px -65% 0px',
      threshold: 0,
    },
  )

  for (const el of elements) {
    observer.observe(el)
  }
}

watch(
  () => props.toc,
  async () => {
    await nextTick()
    setupScrollSpy()
  },
  { immediate: true },
)

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
 <div class="mx-auto flex max-w-[1320px] gap-12 px-4 py-10 sm:px-8 lg:px-10">
    <!-- Center Content (max 720px) -->
    <article class="min-w-0 max-w-[1000px] flex-1">
      <!-- Breadcrumb slot -->
      <slot name="breadcrumb" />

      <!-- Title & badges -->
      <header class="space-y-3 border-b pb-6">
        <div class="flex flex-wrap items-center gap-2">
          <Badge v-if="courseTitle" variant="secondary" class="rounded-[4px] text-[11px]">
            {{ courseTitle }}
          </Badge>
          <Badge
            v-if="partTitle"
            variant="outline"
            class="rounded-[4px] text-[11px] font-normal text-muted-foreground"
          >
            {{ partTitle }}
          </Badge>
          <Badge
            v-if="level === 'advanced'"
            variant="outline"
            class="rounded-[4px] border-brand/40 text-[11px] text-brand"
          >
            Nâng cao
          </Badge>
        </div>
        <h1 class="text-foreground">{{ title }}</h1>
        <p
          v-if="level === 'advanced'"
          class="rounded-[6px] border-l-[3px] border-l-brand bg-brand-soft px-3.5 py-2 text-sm text-foreground"
        >
          Bài này tuỳ chọn, học khi đã vững phần Cơ bản.
        </p>
      </header>

      <!-- Main lesson content -->
      <div class="mt-8">
        <slot />
      </div>

      <!-- Docs reference card slot -->
      <slot name="docs" />

      <!-- Prev / Next Navigation -->
      <nav
        v-if="prev || next"
        class="mt-10 grid gap-4 border-t pt-6 sm:grid-cols-2"
        aria-label="Điều hướng bài trước và bài tiếp theo"
      >
        <RouterLink
          v-if="prev"
          :to="`${basePath}/${prev.slug}`"
          class="group flex flex-col gap-1 rounded-[8px] border p-4 transition-colors duration-150 hover:border-brand/50 hover:bg-surface"
        >
          <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ArrowLeft class="size-3.5" />
            Bài trước
          </span>
          <span class="text-sm font-medium text-foreground group-hover:text-brand">
            {{ prev.title }}
          </span>
        </RouterLink>
        <div v-else />

        <RouterLink
          v-if="next"
          :to="`${basePath}/${next.slug}`"
          class="group flex flex-col items-end gap-1 rounded-[8px] border p-4 text-right transition-colors duration-150 hover:border-brand/50 hover:bg-surface"
        >
          <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
            Bài tiếp theo
            <ArrowRight class="size-3.5" />
          </span>
          <span class="text-sm font-medium text-foreground group-hover:text-brand">
            {{ next.title }}
          </span>
        </RouterLink>
      </nav>
    </article>

    <!-- Right TOC (Desktop xl: 200px sticky) -->
    <aside
      v-if="toc.length > 0"
      class="hidden w-[200px] shrink-0 xl:block"
      aria-label="Trên trang này"
    >
      <div class="sticky top-24 space-y-3">
        <p class="text-xs font-semibold tracking-tight text-foreground">
          Trên trang này
        </p>
        <ul class="space-y-1.5 border-l text-xs">
          <li v-for="item in toc" :key="item.id">
            <a
              :href="`#${item.id}`"
              class="-ml-px block border-l-2 py-0.5 leading-snug transition-colors duration-150"
              :class="[
                item.level === 3 ? 'pl-5' : 'pl-3',
                activeId === item.id
                  ? 'border-brand font-medium text-brand'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              ]"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  </div>
</template>
