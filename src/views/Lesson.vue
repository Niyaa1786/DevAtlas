<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { CircleCheck, Info, OctagonX, TriangleAlert } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import CodeBlock from '@/components/CodeBlock.vue'
import DocsReference from '@/components/DocsReference.vue'
import LessonLayout from '@/components/LessonLayout.vue'
import Quiz from '@/components/Quiz.vue'
import SyntaxBreakdown from '@/components/SyntaxBreakdown.vue'
import {
  getCategory,
  getLessonNeighbors,
  getTrack,
  loadCourseMeta,
} from '@/composables/useContent'
import { loadLessonContent } from '@/composables/useLessons'
import type { CategoryId, CourseMeta, LoadedLesson } from '@/types/content'

const route = useRoute()

const trackId = computed(() => String(route.params.track ?? ''))
const categoryId = computed(() => String(route.params.category ?? '') as CategoryId)
const courseSlug = computed(() => String(route.params.course ?? ''))
const lessonSlug = computed(() => String(route.params.lesson ?? ''))

const track = computed(() => getTrack(trackId.value))
const category = computed(() => getCategory(trackId.value, categoryId.value))
const basePath = computed(() => `/${trackId.value}/${categoryId.value}/${courseSlug.value}`)

const course = ref<CourseMeta | null>(null)
const lesson = ref<LoadedLesson | null>(null)
const loading = ref(true)

watch(
  [trackId, categoryId, courseSlug, lessonSlug],
  async ([t, c, s, l]) => {
    loading.value = true
    const [courseMeta, lessonData] = await Promise.all([
      loadCourseMeta(t, c, s),
      loadLessonContent(t, c, s, l),
    ])
    course.value = courseMeta
    lesson.value = lessonData
    loading.value = false
  },
  { immediate: true },
)

const neighbors = computed(() =>
  course.value
    ? getLessonNeighbors(course.value, lessonSlug.value)
    : { prev: null, next: null, current: null },
)

const resolvedTitle = computed(
  () => lesson.value?.frontmatter.title || neighbors.value.current?.title || lessonSlug.value,
)

const resolvedLevel = computed(
  () => lesson.value?.frontmatter.level ?? neighbors.value.current?.level ?? 'core',
)

const resolvedPartTitle = computed(() => lesson.value?.frontmatter.part || undefined)

function calloutClasses(variant: 'info' | 'warning' | 'error' | 'success'): string {
  switch (variant) {
    case 'warning':
      return 'border-l-warning bg-warning-bg'
    case 'error':
      return 'border-l-error bg-error-bg'
    case 'success':
      return 'border-l-success bg-success-bg'
    default:
      return 'border-l-info bg-info-bg'
  }
}

function calloutIcon(variant: 'info' | 'warning' | 'error' | 'success') {
  switch (variant) {
    case 'warning':
      return TriangleAlert
    case 'error':
      return OctagonX
    case 'success':
      return CircleCheck
    default:
      return Info
  }
}

function calloutIconClass(variant: 'info' | 'warning' | 'error' | 'success'): string {
  switch (variant) {
    case 'warning':
      return 'text-warning'
    case 'error':
      return 'text-error'
    case 'success':
      return 'text-success'
    default:
      return 'text-info'
  }
}
</script>

<template>
  <div v-if="loading" class="mx-auto max-w-[720px] px-4 py-12 text-sm text-muted-foreground sm:px-6">
    Đang tải bài học...
  </div>

  <!-- Real rendered Markdown lesson -->
  <LessonLayout
    v-else-if="course && (lesson || neighbors.current)"
    :title="resolvedTitle"
    :level="resolvedLevel"
    :course-title="course.shortTitle"
    :part-title="resolvedPartTitle"
    :toc="lesson?.toc ?? []"
    :prev="neighbors.prev"
    :next="neighbors.next"
    :base-path="basePath"
  >
    <template #breadcrumb>
      <nav
        class="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
        aria-label="Breadcrumb"
      >
        <RouterLink to="/" class="hover:text-foreground">Trang chủ</RouterLink>
        <span>/</span>
        <RouterLink :to="`/${trackId}`" class="hover:text-foreground">
          {{ track?.shortTitle ?? trackId }}
        </RouterLink>
        <span>/</span>
        <span>{{ category?.title ?? categoryId }}</span>
        <span>/</span>
        <RouterLink :to="basePath" class="hover:text-foreground">
          {{ course.shortTitle }}
        </RouterLink>
        <span>/</span>
        <span class="font-medium text-foreground">{{ lessonSlug }}</span>
      </nav>
    </template>

    <!-- Rendered lesson blocks -->
    <div v-if="lesson" class="lesson-prose">
      <template v-for="(block, idx) in lesson.blocks" :key="idx">
        <!-- Heading h2 / h3 -->
        <h2
          v-if="block.type === 'heading' && block.level === 2"
          :id="block.id"
          class="group mt-10 mb-4 scroll-mt-24 border-b pb-2 text-[26px] font-semibold tracking-tight text-foreground first:mt-0"
        >
          <a
            :href="`#${block.id}`"
            class="no-underline! text-foreground! hover:text-brand!"
            v-html="block.html"
          />
        </h2>

        <h3
          v-else-if="block.type === 'heading' && block.level === 3"
          :id="block.id"
          class="mt-7 mb-3 scroll-mt-24 text-[20px] font-semibold tracking-tight text-foreground"
          v-html="block.html"
        />

        <!-- Code block (Shiki + Copy + Layer 1 placeholders) -->
        <CodeBlock
          v-else-if="block.type === 'code'"
          :code="block.code"
          :lang="block.lang"
          :title="block.title"
          :highlight-placeholders="block.highlightPlaceholders"
          :is-diagram="block.isDiagram"
        />

        <!-- Layer 2 Syntax Breakdown Table -->
        <SyntaxBreakdown
          v-else-if="block.type === 'breakdown'"
          :headers="block.headers"
          :rows="block.rows"
        />

        <!-- Regular Markdown Table (using shadcn-vue Table) -->
        <div
          v-else-if="block.type === 'table'"
          class="my-5 overflow-hidden rounded-[8px] border bg-card"
        >
          <Table>
            <TableHeader class="bg-surface">
              <TableRow class="hover:bg-surface">
                <TableHead
                  v-for="(header, hIdx) in block.headers"
                  :key="hIdx"
                  class="h-10 px-4 text-xs font-semibold tracking-wide text-muted-foreground"
                  v-html="header"
                />
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow
                v-for="(row, rIdx) in block.rows"
                :key="rIdx"
                class="align-top transition-colors hover:bg-surface/60"
              >
                <TableCell
                  v-for="(cell, cIdx) in row"
                  :key="cIdx"
                  class="px-4 py-3 text-sm leading-relaxed text-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
                  v-html="cell"
                />
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <!-- Stripe-style Callout -->
        <div
          v-else-if="block.type === 'callout'"
          class="lesson-callout my-5 flex items-start gap-3 rounded-[8px] border border-l-[3px] px-4 py-3.5"
          :class="calloutClasses(block.variant)"
        >
          <component
            :is="calloutIcon(block.variant)"
            class="mt-0.5 size-4 shrink-0"
            :class="calloutIconClass(block.variant)"
          />
          <div class="min-w-0 flex-1 text-foreground" v-html="block.html" />
        </div>

        <!-- Interactive Quiz Slot (reads frontmatter quiz, no persistence) -->
        <Quiz
          v-else-if="block.type === 'quiz-slot'"
          :items="lesson.frontmatter.quiz"
        />

        <!-- Standard Markdown HTML block -->
        <div v-else-if="block.type === 'html'" v-html="block.html" />
      </template>
    </div>

    <!-- Placeholder for Stage 1 sample lessons without .md file yet -->
    <Alert v-else class="rounded-[8px] border-l-[3px] border-l-info bg-info-bg">
      <Info class="size-4 text-info" />
      <AlertTitle>Bài học chưa có nội dung</AlertTitle>
      <AlertDescription class="mt-1 text-sm leading-relaxed">
        File Markdown cho bài <code>{{ lessonSlug }}.md</code> chưa được viết (sẽ bổ sung ở
        <strong>Giai đoạn 3</strong>). Bạn có thể xem bài mẫu đã render hoàn chỉnh tại
        <RouterLink
          to="/frontend/libraries/axios-zod/01-intro"
          class="font-medium text-brand hover:underline"
        >
          Axios + Zod — 01. Giới thiệu
        </RouterLink>.
      </AlertDescription>
    </Alert>

    <!-- DocsReference card at the bottom of the lesson -->
    <template #docs>
      <DocsReference
        v-if="lesson && lesson.frontmatter.docs.length > 0"
        :docs="lesson.frontmatter.docs"
      />
    </template>
  </LessonLayout>

  <!-- Not found -->
  <div v-else class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <Alert class="rounded-[8px]">
      <AlertTitle>Không tìm thấy bài học</AlertTitle>
      <AlertDescription>
        Bài học <code>{{ lessonSlug }}</code> không tồn tại trong khoá học này.
        <RouterLink :to="basePath" class="ml-1 font-medium text-brand hover:underline">
          Quay về trang khoá học
        </RouterLink>
      </AlertDescription>
    </Alert>
  </div>
</template>
