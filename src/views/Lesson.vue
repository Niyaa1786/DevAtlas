<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight, Info } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import {
  getCategory,
  getLessonNeighbors,
  getTrack,
  loadCourseMeta,
} from '@/composables/useContent'
import type { CategoryId, CourseMeta } from '@/types/content'

const route = useRoute()

const trackId = computed(() => String(route.params.track ?? ''))
const categoryId = computed(() => String(route.params.category ?? '') as CategoryId)
const courseSlug = computed(() => String(route.params.course ?? ''))
const lessonSlug = computed(() => String(route.params.lesson ?? ''))

const track = computed(() => getTrack(trackId.value))
const category = computed(() => getCategory(trackId.value, categoryId.value))

const course = ref<CourseMeta | null>(null)
const loading = ref(true)

watch(
  [trackId, categoryId, courseSlug],
  async ([t, c, s]) => {
    loading.value = true
    course.value = await loadCourseMeta(t, c, s)
    loading.value = false
  },
  { immediate: true },
)

const neighbors = computed(() =>
  course.value
    ? getLessonNeighbors(course.value, lessonSlug.value)
    : { prev: null, next: null, current: null },
)

const sampleToc = [
  { id: 'muc-tieu', label: '1. Mục tiêu bài học' },
  { id: 'giai-thich', label: '2. Giải thích' },
  { id: 'cu-phap', label: '3. Cú pháp (3 lớp)' },
  { id: 'loi-thuong-gap', label: '4. Lỗi thường gặp' },
  { id: 'quiz', label: '5. Quiz' },
  { id: 'tom-tat', label: '6. Tóm tắt' },
  { id: 'doi-chieu-tai-lieu', label: '7. Đối chiếu tài liệu chính chủ' },
]
</script>

<template>
  <div class="mx-auto flex max-w-[1180px] gap-10 px-4 py-10 sm:px-6">
    <!-- Center Content (max 720px) -->
    <article class="min-w-0 max-w-[720px] flex-1">
      <div v-if="loading" class="py-8 text-sm text-muted-foreground">
        Đang tải bài học...
      </div>

      <template v-else-if="course && neighbors.current">
        <!-- Breadcrumb -->
        <nav class="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <RouterLink to="/" class="hover:text-foreground">Trang chủ</RouterLink>
          <span>/</span>
          <RouterLink :to="`/${trackId}`" class="hover:text-foreground">
            {{ track?.shortTitle ?? trackId }}
          </RouterLink>
          <span>/</span>
          <span>{{ category?.title ?? categoryId }}</span>
          <span>/</span>
          <RouterLink
            :to="`/${trackId}/${categoryId}/${courseSlug}`"
            class="hover:text-foreground"
          >
            {{ course.shortTitle }}
          </RouterLink>
          <span>/</span>
          <span class="font-medium text-foreground">{{ neighbors.current.slug }}</span>
        </nav>

        <!-- Title & badges -->
        <header class="space-y-3 border-b pb-6">
          <div class="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" class="rounded-[4px] text-[11px]">
              {{ course.shortTitle }}
            </Badge>
            <Badge
              v-if="neighbors.current.level === 'advanced'"
              variant="outline"
              class="rounded-[4px] text-[11px]"
            >
              Nâng cao
            </Badge>
          </div>
          <h1 class="text-foreground">{{ neighbors.current.title }}</h1>
          <p v-if="neighbors.current.level === 'advanced'" class="text-sm text-muted-foreground">
            Bài này tuỳ chọn, học khi đã vững phần Cơ bản.
          </p>
        </header>

        <!-- Stage 1 placeholder alert -->
        <Alert class="mt-8 rounded-[8px] border-l-[3px] border-l-info bg-info-bg">
          <Info class="size-4 text-info" />
          <AlertTitle>Khung bài học — Giai đoạn 1</AlertTitle>
          <AlertDescription class="mt-1 text-sm leading-relaxed">
            Trang này chỉ kiểm thử bố cục 3 cột, sidebar, dark mode và điều hướng
            <code>/:track/:category/:course/:lesson</code>. Pipeline render Markdown cùng các
            component <code>CodeBlock</code>, <code>Quiz</code>, <code>SyntaxBreakdown</code>,
            <code>LessonLayout</code>, <code>DocsReference</code> sẽ được triển khai ở
            <strong>Giai đoạn 2</strong>.
          </AlertDescription>
        </Alert>

        <!-- Structural placeholder sections matching AGENT.md mục 4 -->
        <div class="mt-10 space-y-8 text-muted-foreground">
          <section v-for="section in sampleToc" :id="section.id" :key="section.id" class="space-y-2">
            <h2 class="text-xl font-semibold tracking-tight text-foreground">
              {{ section.label }}
            </h2>
            <p class="text-sm leading-relaxed">
              Vị trí hiển thị nội dung cho mục <em>{{ section.label }}</em> theo khuôn bài học bắt
              buộc (AGENT.md mục 4–7).
            </p>
          </section>
        </div>

        <!-- Prev / Next Navigation -->
        <nav
          class="mt-12 grid gap-4 border-t pt-6 sm:grid-cols-2"
          aria-label="Điều hướng bài trước và bài tiếp theo"
        >
          <RouterLink
            v-if="neighbors.prev"
            :to="`/${trackId}/${categoryId}/${courseSlug}/${neighbors.prev.slug}`"
            class="group flex flex-col gap-1 rounded-[8px] border p-4 transition-colors duration-150 hover:border-brand/50 hover:bg-surface"
          >
            <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowLeft class="size-3.5" />
              Bài trước
            </span>
            <span class="text-sm font-medium text-foreground group-hover:text-brand">
              {{ neighbors.prev.title }}
            </span>
          </RouterLink>
          <div v-else />

          <RouterLink
            v-if="neighbors.next"
            :to="`/${trackId}/${categoryId}/${courseSlug}/${neighbors.next.slug}`"
            class="group flex flex-col items-end gap-1 rounded-[8px] border p-4 text-right transition-colors duration-150 hover:border-brand/50 hover:bg-surface"
          >
            <span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
              Bài tiếp theo
              <ArrowRight class="size-3.5" />
            </span>
            <span class="text-sm font-medium text-foreground group-hover:text-brand">
              {{ neighbors.next.title }}
            </span>
          </RouterLink>
        </nav>
      </template>

      <Alert v-else class="rounded-[8px]">
        <AlertTitle>Không tìm thấy bài học</AlertTitle>
        <AlertDescription>
          Bài học <code>{{ lessonSlug }}</code> không tồn tại trong khoá học này.
          <RouterLink
            :to="`/${trackId}/${categoryId}/${courseSlug}`"
            class="ml-1 font-medium text-brand hover:underline"
          >
            Quay về trang khoá học
          </RouterLink>
        </AlertDescription>
      </Alert>
    </article>

    <!-- Right TOC (Desktop xl: 200px sticky) -->
    <aside
      v-if="course && neighbors.current"
      class="hidden w-[200px] shrink-0 xl:block"
      aria-label="Trên trang này"
    >
      <div class="sticky top-24 space-y-3">
        <p class="text-xs font-semibold tracking-tight text-foreground">
          Trên trang này
        </p>
        <ul class="space-y-2 border-l pl-3 text-xs">
          <li v-for="item in sampleToc" :key="item.id">
            <a
              :href="`#${item.id}`"
              class="block leading-snug text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  </div>
</template>
