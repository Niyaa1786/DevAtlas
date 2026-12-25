<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, BookOpen } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  getCourseMetaList,
  getNonEmptyTracks,
  getRecommendedPath,
  getVisibleCategories,
  loadTrackCourses,
} from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CourseMeta } from '@/types/content'

const tracks = computed(() => getNonEmptyTracks())
const activeTrack = computed(() => tracks.value[0])
const visibleCategories = computed(() =>
  activeTrack.value ? getVisibleCategories(activeTrack.value) : [],
)
const recommendedPath = computed(() => getRecommendedPath(activeTrack.value?.id))
const orderedCourseSequence = computed(() =>
  getCourseMetaList(activeTrack.value?.id)
    .map((c) => c.shortTitle)
    .join(' → '),
)

const coursesMap = ref<Record<string, CourseMeta>>({})
const firstLessonLink = ref<{ to: string; label: string } | null>(null)

onMounted(async () => {
  if (!activeTrack.value) return
  const list = await loadTrackCourses(activeTrack.value.id)
  const map: Record<string, CourseMeta> = {}
  for (const course of list) {
    map[`${course.track}/${course.category}/${course.slug}`] = course
  }
  coursesMap.value = map

  for (const course of list) {
    const firstPart = course.parts[0]
    const firstLesson = firstPart?.lessons[0]
    if (firstLesson) {
      firstLessonLink.value = {
        to: `/${course.track}/${course.category}/${course.slug}/${firstLesson.slug}`,
        label: `Bắt đầu từ bài đầu: ${course.shortTitle}`,
      }
      break
    }
  }
})

function getCourse(trackId: string, categoryId: string, slug: string) {
  return coursesMap.value[`${trackId}/${categoryId}/${slug}`]
}

function totalLessons(course: CourseMeta) {
  return course.parts.reduce((sum, part) => sum + part.lessons.length, 0)
}
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
    <!-- Hero (gọn, sắc nét, content-first) -->
    <section class="max-w-2xl space-y-5 border-b pb-12">
      <Badge variant="secondary" class="rounded-[6px] px-2.5 py-1 text-xs font-medium">
        Code tiếng Anh · Giải thích tiếng Việt
      </Badge>
      <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-[42px] sm:leading-[1.15]">
        Học lập trình rõ ràng, đi từ nền tảng đến thực tế.
      </h1>
      <p class="text-base leading-relaxed text-muted-foreground sm:text-lg">
        Tài liệu học tập theo cấu trúc
        <strong class="font-medium text-foreground">Track → Category → Course → Lesson</strong>.
        Không đăng nhập, không theo dõi tiến độ — chỉ mở lên và đọc.
      </p>
      <div class="flex flex-wrap items-center gap-3 pt-1">
        <Button as-child class="rounded-[6px] bg-brand text-primary-foreground hover:bg-brand/90">
          <RouterLink v-if="activeTrack" :to="`/${activeTrack.id}`">
            Bắt đầu lộ trình Frontend
            <ArrowRight class="ml-1.5 size-4" />
          </RouterLink>
        </Button>
        <Button v-if="firstLessonLink" as-child variant="outline" class="rounded-[6px]">
          <RouterLink :to="firstLessonLink.to">
            <BookOpen class="mr-1.5 size-4" />
            {{ firstLessonLink.label }}
          </RouterLink>
        </Button>
      </div>
    </section>

    <!-- Lộ trình gợi ý -->
    <section class="border-b py-12" aria-labelledby="roadmap-heading">
      <div class="mb-6 flex flex-col gap-1">
        <h2 id="roadmap-heading" class="text-xl font-semibold tracking-tight">
          Lộ trình học gợi ý
        </h2>
        <p v-if="orderedCourseSequence" class="text-sm text-muted-foreground">
          Thứ tự đề xuất: {{ orderedCourseSequence }}.
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-3">
        <div
          v-for="item in recommendedPath"
          :key="item.step"
          class="rounded-[8px] border bg-surface p-5 transition-colors duration-150"
        >
          <div class="mb-2 flex items-center justify-between gap-2">
            <span class="font-mono text-xs text-muted-foreground">0{{ item.step }}</span>
            <Badge
              :variant="item.step === 1 ? 'default' : 'secondary'"
              class="rounded-[4px] px-2 py-0.5 text-[11px] font-medium"
              :class="item.step === 1 ? 'bg-brand text-primary-foreground' : ''"
            >
              {{ item.label }}
            </Badge>
          </div>
          <h3 class="text-base font-semibold tracking-tight text-foreground">
            {{ item.title }}
          </h3>
          <p class="mt-1 text-sm text-muted-foreground">
            {{ item.coursesText }}
          </p>
        </div>
      </div>
    </section>

    <!-- 3 khối Category theo Track -->
    <section v-if="activeTrack" class="space-y-12 pt-12" aria-labelledby="categories-heading">
      <div class="flex flex-col gap-1">
        <p class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          {{ activeTrack.title }}
        </p>
        <h2 id="categories-heading" class="text-2xl font-semibold tracking-tight">
          Danh mục khoá học
        </h2>
      </div>

      <div
        v-for="category in visibleCategories"
        :key="category.id"
        class="space-y-4"
      >
        <div class="border-b pb-3">
          <div class="flex flex-wrap items-baseline gap-2">
            <h3 class="text-lg font-semibold tracking-tight text-foreground">
              {{ category.title }}
            </h3>
            <span class="text-sm text-muted-foreground">— {{ category.subtitle }}</span>
          </div>
          <p class="mt-1 text-sm text-muted-foreground">
            {{ category.description }}
          </p>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <RouterLink
            v-for="slug in category.courses"
            :key="slug"
            :to="`/${activeTrack.id}/${category.id}/${slug}`"
            class="group block focus-visible:rounded-[8px]"
          >
            <Card
              class="h-full rounded-[8px] border bg-card transition-colors duration-150 group-hover:border-brand/50 group-hover:bg-surface"
            >
              <CardHeader class="space-y-3 pb-3">
                <div class="flex items-center justify-between gap-2">
                  <div
                    class="flex size-9 items-center justify-center rounded-[6px] border bg-background text-foreground transition-colors group-hover:border-brand/40 group-hover:text-brand"
                  >
                    <component
                      :is="
                        resolveCourseIcon(
                          getCourse(activeTrack.id, category.id, slug)?.icon ?? 'BookOpen',
                        )
                      "
                      class="size-4"
                    />
                  </div>
                  <Badge
                    v-if="getCourse(activeTrack.id, category.id, slug)?.orderLabel"
                    variant="secondary"
                    class="rounded-[4px] text-[11px] font-normal"
                  >
                    {{ getCourse(activeTrack.id, category.id, slug)?.orderLabel }}
                  </Badge>
                </div>
                <CardTitle class="text-base font-semibold tracking-tight">
                  {{ getCourse(activeTrack.id, category.id, slug)?.title ?? slug }}
                </CardTitle>
                <CardDescription class="line-clamp-3 text-sm leading-relaxed">
                  {{
                    getCourse(activeTrack.id, category.id, slug)?.description ??
                    'Đang tải thông tin khoá học...'
                  }}
                </CardDescription>
              </CardHeader>
              <CardContent
                v-if="getCourse(activeTrack.id, category.id, slug)"
                class="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground"
              >
                <span v-if="totalLessons(getCourse(activeTrack.id, category.id, slug)!) === 0">
                  Sắp ra mắt
                </span>
                <span v-else>
                  {{ getCourse(activeTrack.id, category.id, slug)!.parts.length }} Part ·
                  {{ totalLessons(getCourse(activeTrack.id, category.id, slug)!) }} bài
                </span>
                <span class="inline-flex items-center gap-1 font-medium text-brand">
                  Xem
                  <ArrowRight class="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </CardContent>
            </Card>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Footer note -->
    <footer class="mt-16 border-t pt-6 text-xs text-muted-foreground">
      <p>
        DevAtlas — Giai đoạn 1 (khung giao diện, dữ liệu khoá học mẫu để kiểm thử). Không lưu
        trạng thái hay tiến độ học của người dùng.
      </p>
    </footer>
  </div>
</template>
