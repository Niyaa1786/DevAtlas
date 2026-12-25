<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Fuse from 'fuse.js'
import { BookOpen, CornerDownLeft, FileCode2, FlaskConical, FolderGit2, Search, X } from '@lucide/vue'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { loadAllCourses } from '@/composables/useContent'
import type { CourseMeta } from '@/types/content'

interface SearchItem {
  id: string
  kind: 'course' | 'lesson' | 'page'
  title: string
  navTitle?: string
  subtitle: string
  courseTitle?: string
  partTitle?: string
  slug?: string
  keywords?: string
  to: string
}

const open = defineModel<boolean>('open', { default: false })

const router = useRouter()
const courses = ref<CourseMeta[]>([])
const query = ref('')
const activeIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

async function ensureLoaded() {
  if (courses.value.length === 0) {
    courses.value = await loadAllCourses()
  }
}

onMounted(() => {
  ensureLoaded()
})

watch(open, async (isOpen) => {
  if (isOpen) {
    query.value = ''
    activeIndex.value = 0
    await ensureLoaded()
    await nextTick()
    inputRef.value?.focus()
  }
})

const allItems = computed<SearchItem[]>(() => {
  const items: SearchItem[] = []

  for (const course of courses.value) {
    items.push({
      id: `course:${course.track}/${course.category}/${course.slug}`,
      kind: 'course',
      title: course.title,
      subtitle: course.description,
      courseTitle: course.shortTitle,
      slug: course.slug,
      keywords: `${course.category} ${course.shortTitle}`,
      to: `/${course.track}/${course.category}/${course.slug}`,
    })
  }

  for (const course of courses.value) {
    for (const part of course.parts) {
      for (const lesson of part.lessons) {
        items.push({
          id: `lesson:${course.slug}/${lesson.slug}`,
          kind: 'lesson',
          title: lesson.title,
          ...(lesson.navTitle ? { navTitle: lesson.navTitle } : {}),
          subtitle: `${course.shortTitle} · ${part.title}`,
          courseTitle: course.shortTitle,
          partTitle: part.title,
          slug: lesson.slug,
          to: `/${course.track}/${course.category}/${course.slug}/${lesson.slug}`,
        })
      }
    }
  }

  items.push(
    {
      id: 'page:cheatsheet',
      kind: 'page',
      title: 'Cheatsheet',
      subtitle: 'Tổng hợp cú pháp nhanh cho cả 5 khoá học',
      keywords: 'tra cuu nhanh snippet copy',
      to: '/cheatsheet',
    },
    {
      id: 'page:playground',
      kind: 'page',
      title: 'Playground',
      subtitle: 'Thử nghiệm gọi API thật với Axios + Zod',
      keywords: 'api demo jsonplaceholder validate',
      to: '/playground',
    },
  )

  return items
})

const fuse = computed(
  () =>
    new Fuse(allItems.value, {
      threshold: 0.35,
      ignoreLocation: true,
      includeScore: true,
      keys: [
        { name: 'title', weight: 0.4 },
        { name: 'navTitle', weight: 0.25 },
        { name: 'courseTitle', weight: 0.15 },
        { name: 'partTitle', weight: 0.1 },
        { name: 'slug', weight: 0.05 },
        { name: 'keywords', weight: 0.05 },
      ],
    }),
)

const matchedItems = computed<SearchItem[]>(() => {
  const trimmed = query.value.trim()
  if (!trimmed) {
    // Mặc định hiển thị các khoá học, trang khác và một vài bài đầu tiên để gọn gàng.
    const coursesOnly = allItems.value.filter((i) => i.kind === 'course')
    const pagesOnly = allItems.value.filter((i) => i.kind === 'page')
    const firstLessons = allItems.value.filter((i) => i.kind === 'lesson').slice(0, 6)
    return [...coursesOnly, ...firstLessons, ...pagesOnly]
  }
  return fuse.value.search(trimmed, { limit: 20 }).map((res) => res.item)
})

const groupedResults = computed(() => {
  const groups: { key: SearchItem['kind']; label: string; items: { item: SearchItem; flatIndex: number }[] }[] = [
    { key: 'course', label: 'Khoá học', items: [] },
    { key: 'lesson', label: 'Bài học', items: [] },
    { key: 'page', label: 'Trang khác', items: [] },
  ]
  const map = new Map(groups.map((g) => [g.key, g]))
  matchedItems.value.forEach((item, flatIndex) => {
    map.get(item.kind)?.items.push({ item, flatIndex })
  })
  return groups.filter((g) => g.items.length > 0)
})

watch(matchedItems, () => {
  activeIndex.value = 0
})

function navigate(path: string) {
  open.value = false
  router.push(path)
}

function handleKeydown(event: KeyboardEvent) {
  const total = matchedItems.value.length
  if (total === 0) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % total
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + total) % total
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const target = matchedItems.value[activeIndex.value]
    if (target) navigate(target.to)
  }
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="max-w-xl gap-0 overflow-hidden p-0">
      <DialogHeader class="sr-only">
        <DialogTitle>Tìm kiếm</DialogTitle>
        <DialogDescription>Tìm nhanh khoá học hoặc bài học trên DevAtlas bằng Fuse.js</DialogDescription>
      </DialogHeader>

      <!-- Search input -->
      <div class="flex h-12 items-center gap-2.5 border-b px-3.5">
        <Search class="size-4 shrink-0 text-muted-foreground" />
        <input
          ref="inputRef"
          v-model="query"
          type="text"
          placeholder="Tìm khoá học, bài học (tiếng Việt hoặc English)..."
          aria-label="Tìm khoá học hoặc bài học"
          class="h-full w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          @keydown="handleKeydown"
        />
        <button
          v-if="query"
          type="button"
          class="rounded-[4px] p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Xoá từ khoá tìm kiếm"
          @click="query = ''"
        >
          <X class="size-3.5" />
        </button>
      </div>

      <!-- Results -->
      <div class="max-h-[380px] overflow-y-auto p-2" role="listbox" aria-label="Kết quả tìm kiếm">
        <div
          v-if="matchedItems.length === 0"
          class="px-4 py-10 text-center text-sm text-muted-foreground"
        >
          Không tìm thấy kết quả phù hợp cho "<strong>{{ query }}</strong>".
        </div>

        <div v-for="group in groupedResults" :key="group.key" class="mb-2 last:mb-0">
          <p class="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-muted-foreground">
            {{ group.label }}
          </p>
          <button
            v-for="entry in group.items"
            :key="entry.item.id"
            type="button"
            role="option"
            :aria-selected="activeIndex === entry.flatIndex"
            class="flex w-full items-center gap-3 rounded-[6px] px-2.5 py-2 text-left transition-colors"
            :class="
              activeIndex === entry.flatIndex
                ? 'bg-muted text-foreground'
                : 'text-foreground/90 hover:bg-muted/70'
            "
            @mouseenter="activeIndex = entry.flatIndex"
            @click="navigate(entry.item.to)"
          >
            <FolderGit2 v-if="entry.item.kind === 'course'" class="size-4 shrink-0 text-brand" />
            <BookOpen v-else-if="entry.item.id === 'page:cheatsheet'" class="size-4 shrink-0 text-muted-foreground" />
            <FlaskConical v-else-if="entry.item.id === 'page:playground'" class="size-4 shrink-0 text-muted-foreground" />
            <FileCode2 v-else class="size-4 shrink-0 text-muted-foreground" />

            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <span class="truncate text-sm font-medium">{{ entry.item.title }}</span>
                <span
                  v-if="entry.item.navTitle"
                  class="hidden shrink-0 rounded-[4px] bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline"
                >
                  {{ entry.item.navTitle }}
                </span>
              </div>
              <p class="truncate text-xs text-muted-foreground">
                {{ entry.item.subtitle }}
              </p>
            </div>

            <CornerDownLeft
              v-if="activeIndex === entry.flatIndex"
              class="size-3.5 shrink-0 text-muted-foreground"
            />
          </button>
        </div>
      </div>

      <!-- Footer hints -->
      <div class="flex items-center justify-between border-t bg-muted/30 px-3.5 py-2 text-[11px] text-muted-foreground">
        <div class="flex items-center gap-3">
          <span><kbd class="rounded border bg-background px-1 font-mono text-[10px]">↑↓</kbd> chọn</span>
          <span><kbd class="rounded border bg-background px-1 font-mono text-[10px]">Enter</kbd> mở</span>
          <span><kbd class="rounded border bg-background px-1 font-mono text-[10px]">Esc</kbd> đóng</span>
        </div>
        <span>Fuse.js</span>
      </div>
    </DialogContent>
  </Dialog>
</template>
