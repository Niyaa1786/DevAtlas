<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowRight, Inbox } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  getTrack,
  getVisibleCategories,
  loadTrackCourses,
} from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CourseMeta } from '@/types/content'

const route = useRoute()

const trackId = computed(() => String(route.params.track ?? 'frontend'))
const track = computed(() => getTrack(trackId.value))
const visibleCategories = computed(() =>
  track.value ? getVisibleCategories(track.value) : [],
)

const coursesMap = ref<Record<string, CourseMeta>>({})

watch(
  trackId,
  async (id) => {
    const list = await loadTrackCourses(id)
    const map: Record<string, CourseMeta> = {}
    for (const course of list) {
      map[`${course.track}/${course.category}/${course.slug}`] = course
    }
    coursesMap.value = map
  },
  { immediate: true },
)

function getCourse(categoryId: string, slug: string) {
  return coursesMap.value[`${trackId.value}/${categoryId}/${slug}`]
}

function totalLessons(course: CourseMeta) {
  return course.parts.reduce((sum, part) => sum + part.lessons.length, 0)
}
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <template v-if="track">
      <!-- Breadcrumb -->
      <div class="mb-6 flex items-center gap-2 text-xs text-muted-foreground">
        <RouterLink to="/" class="hover:text-foreground">Trang chủ</RouterLink>
        <span>/</span>
        <span class="font-medium text-foreground">{{ track.shortTitle }}</span>
      </div>

      <header class="space-y-3 border-b pb-8">
        <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">
          Track
        </p>
        <h1 class="text-foreground">{{ track.title }}</h1>
        <p class="text-base leading-relaxed text-muted-foreground">
          {{ track.description }}
        </p>
      </header>

      <!-- Visible Categories -->
      <div v-if="visibleCategories.length > 0" class="mt-10 space-y-10">
        <section
          v-for="category in visibleCategories"
          :key="category.id"
          class="space-y-4"
        >
          <div>
            <div class="flex flex-wrap items-baseline gap-2">
              <h2 class="text-xl font-semibold tracking-tight">{{ category.title }}</h2>
              <span class="text-sm text-muted-foreground">{{ category.subtitle }}</span>
            </div>
            <p class="mt-1 text-sm text-muted-foreground">{{ category.description }}</p>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <RouterLink
              v-for="slug in category.courses"
              :key="slug"
              :to="`/${track.id}/${category.id}/${slug}`"
              class="group block focus-visible:rounded-[8px]"
            >
              <Card
                class="h-full rounded-[8px] border bg-card transition-colors duration-150 group-hover:border-brand/50 group-hover:bg-surface"
              >
                <CardHeader class="space-y-2 pb-3">
                  <div class="flex items-center justify-between gap-2">
                    <div
                      class="flex size-8 items-center justify-center rounded-[6px] border bg-background text-foreground group-hover:text-brand"
                    >
                      <component
                        :is="resolveCourseIcon(getCourse(category.id, slug)?.icon ?? 'BookOpen')"
                        class="size-4"
                      />
                    </div>
                    <Badge
                      v-if="getCourse(category.id, slug)?.orderLabel"
                      variant="secondary"
                      class="rounded-[4px] text-[11px]"
                    >
                      {{ getCourse(category.id, slug)?.orderLabel }}
                    </Badge>
                  </div>
                  <CardTitle class="text-base font-semibold">
                    {{ getCourse(category.id, slug)?.title ?? slug }}
                  </CardTitle>
                  <CardDescription class="text-sm leading-relaxed">
                    {{ getCourse(category.id, slug)?.description }}
                  </CardDescription>
                </CardHeader>
                <CardContent
                  v-if="getCourse(category.id, slug)"
                  class="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground"
                >
                  <span v-if="totalLessons(getCourse(category.id, slug)!) === 0">
                    Sắp ra mắt
                  </span>
                  <span v-else>
                    {{ getCourse(category.id, slug)!.parts.length }} Part ·
                    {{ totalLessons(getCourse(category.id, slug)!) }} bài
                  </span>
                  <span class="inline-flex items-center gap-1 font-medium text-brand">
                    Mở khoá học
                    <ArrowRight class="size-3.5" />
                  </span>
                </CardContent>
              </Card>
            </RouterLink>
          </div>
        </section>
      </div>

      <!-- Empty track state -->
      <Alert v-else class="mt-8 rounded-[8px]">
        <Inbox class="size-4" />
        <AlertTitle>Track chưa có nội dung</AlertTitle>
        <AlertDescription>
          Các category trong {{ track.title }} hiện đang trống nên được ẩn tự động. Khi thêm khoá học
          vào <code>src/content/{{ track.id }}/</code> và đăng ký trong <code>tracks.ts</code>,
          chúng sẽ tự động hiển thị mà không cần sửa khung.
        </AlertDescription>
      </Alert>
    </template>

    <Alert v-else class="rounded-[8px]">
      <AlertTitle>Không tìm thấy Track</AlertTitle>
      <AlertDescription>
        Track <code>{{ trackId }}</code> chưa được khai báo trong <code>tracks.ts</code>.
        <RouterLink to="/" class="ml-1 font-medium text-brand hover:underline">
          Về trang chủ
        </RouterLink>
      </AlertDescription>
    </Alert>
  </div>
</template>
