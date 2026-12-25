<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { BookMarked, Search, X } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import CheatsheetCard from '@/components/CheatsheetCard.vue'
import { getCourseMetaList } from '@/composables/useContent'
import { loadCheatsheet } from '@/composables/useCheatsheets'
import type { CourseCheatsheet, CourseMetaFile } from '@/types/content'

const route = useRoute()
const router = useRouter()

const courses = computed<CourseMetaFile[]>(() => getCourseMetaList())
const selectedSlug = ref<string>(
  typeof route.query.course === 'string'
    ? route.query.course
    : courses.value[0]?.slug ?? '',
)
const query = ref('')
const activeCheatsheet = ref<CourseCheatsheet | null>(null)
const isLoading = ref(false)
const loadError = ref<string | null>(null)

const selectedCourse = computed(
  () => courses.value.find((c) => c.slug === selectedSlug.value) ?? courses.value[0] ?? null,
)

async function fetchCheatsheet(course: CourseMetaFile | null) {
  if (!course) {
    activeCheatsheet.value = null
    return
  }
  isLoading.value = true
  loadError.value = null
  try {
    activeCheatsheet.value = await loadCheatsheet(course.track, course.category, course.slug)
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Không thể tải cheatsheet.'
    activeCheatsheet.value = null
  } finally {
    isLoading.value = false
  }
}

function selectCourse(slug: string) {
  selectedSlug.value = slug
  router.replace({ query: { ...route.query, course: slug } })
}

watch(selectedCourse, (course) => {
  fetchCheatsheet(course)
})

onMounted(() => {
  if (selectedCourse.value) {
    selectedSlug.value = selectedCourse.value.slug
    fetchCheatsheet(selectedCourse.value)
  }
})

const filteredSections = computed(() => {
  const sheet = activeCheatsheet.value
  if (!sheet) return []
  const keyword = query.value.trim().toLowerCase()
  if (!keyword) return sheet.sections

  return sheet.sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        const haystack = [
          section.title,
          item.title,
          item.description,
          item.code,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(keyword)
      }),
    }))
    .filter((section) => section.items.length > 0)
})

const totalMatched = computed(() =>
  filteredSections.value.reduce((sum, section) => sum + section.items.length, 0),
)
</script>

<template>
  <div class="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
    <header class="space-y-2 border-b pb-6">
      <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">Tra cứu nhanh</p>
      <h1 class="text-foreground">Cheatsheet</h1>
      <p class="max-w-[680px] text-base text-muted-foreground">
        Tổng hợp cú pháp ngắn gọn dùng hằng ngày cho từng khoá học. Lọc theo từ khoá và copy nhanh từng snippet.
      </p>
    </header>

    <!-- Course selector + Search bar -->
    <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-wrap gap-2" role="tablist" aria-label="Chọn khoá học">
        <button
          v-for="course in courses"
          :key="`${course.track}/${course.category}/${course.slug}`"
          type="button"
          role="tab"
          :aria-selected="selectedCourse?.slug === course.slug"
          class="rounded-[6px] border px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          :class="
            selectedCourse?.slug === course.slug
              ? 'border-brand bg-brand/10 text-brand'
              : 'bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
          "
          @click="selectCourse(course.slug)"
        >
          {{ course.shortTitle }}
        </button>
      </div>

      <div class="relative w-full sm:w-72">
        <Search class="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          v-model="query"
          type="search"
          placeholder="Lọc cú pháp, tag, hàm..."
          aria-label="Lọc snippet trong cheatsheet"
          class="h-9 w-full rounded-[6px] border bg-background pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button
          v-if="query"
          type="button"
          variant="ghost"
          size="icon"
          class="absolute right-1 top-1/2 size-7 -translate-y-1/2 text-muted-foreground"
          aria-label="Xoá từ khoá lọc"
          @click="query = ''"
        >
          <X class="size-3.5" />
        </Button>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="isLoading" class="mt-8 grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div v-for="i in 4" :key="i" class="h-56 animate-pulse rounded-[8px] border bg-muted/40" />
    </div>

    <!-- Error state -->
    <Alert v-else-if="loadError" variant="destructive" class="mt-8 rounded-[8px]">
      <BookMarked class="size-4" />
      <AlertTitle>Không tải được cheatsheet</AlertTitle>
      <AlertDescription>{{ loadError }}</AlertDescription>
    </Alert>

    <!-- Empty course cheatsheet -->
    <Alert v-else-if="!activeCheatsheet" class="mt-8 rounded-[8px]">
      <BookMarked class="size-4" />
      <AlertTitle>Chưa có cheatsheet cho khoá này</AlertTitle>
      <AlertDescription>
        Thêm file <code>cheatsheet.ts</code> vào thư mục khoá học để hiển thị tự động tại đây.
      </AlertDescription>
    </Alert>

    <!-- Content -->
    <div v-else class="mt-8 space-y-10">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 class="text-xl font-semibold tracking-tight text-foreground">
            {{ activeCheatsheet.title }}
          </h2>
          <p class="mt-1 text-sm text-muted-foreground">{{ activeCheatsheet.subtitle }}</p>
        </div>
        <Badge variant="outline" class="font-normal text-muted-foreground">
          {{ totalMatched }} snippet
        </Badge>
      </div>

      <Alert v-if="filteredSections.length === 0" class="rounded-[8px]">
        <Search class="size-4" />
        <AlertTitle>Không tìm thấy snippet phù hợp</AlertTitle>
        <AlertDescription>
          Không có kết quả cho từ khoá "<strong>{{ query }}</strong>". Thử xoá bộ lọc hoặc đổi khoá học.
        </AlertDescription>
      </Alert>

      <section
        v-for="section in filteredSections"
        :key="section.id"
        class="space-y-4"
      >
        <h3 class="border-b pb-2 text-base font-semibold text-foreground">
          {{ section.title }}
        </h3>
        <div class="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <CheatsheetCard
            v-for="item in section.items"
            :key="item.id"
            :item="item"
            :track="activeCheatsheet.track"
            :category="activeCheatsheet.category"
            :course-slug="activeCheatsheet.courseSlug"
          />
        </div>
      </section>
    </div>
  </div>
</template>
