<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ChevronRight } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  getNonEmptyTracks,
  getVisibleCategories,
  loadTrackCourses,
} from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CourseMeta } from '@/types/content'

const emit = defineEmits<{
  navigate: []
}>()

const route = useRoute()
const router = useRouter()

const tracks = computed(() => getNonEmptyTracks())

const activeTrackId = computed(() => {
  const param = route.params.track
  if (typeof param === 'string' && tracks.value.some((t) => t.id === param)) {
    return param
  }
  return tracks.value[0]?.id ?? 'frontend'
})

const activeTrack = computed(() => tracks.value.find((t) => t.id === activeTrackId.value))
const visibleCategories = computed(() =>
  activeTrack.value ? getVisibleCategories(activeTrack.value) : [],
)

const coursesMap = ref<Record<string, CourseMeta>>({})
const courseOpenState = ref<Record<string, boolean>>({})
const partOpenState = ref<Record<string, boolean>>({})

async function ensureCoursesLoaded(trackId: string) {
  const list = await loadTrackCourses(trackId)
  const next = { ...coursesMap.value }
  for (const course of list) {
    next[courseKey(course)] = course
  }
  coursesMap.value = next
  syncDefaultPartState(list)
}

function courseKey(course: CourseMeta) {
  return `${course.track}/${course.category}/${course.slug}`
}

function partKey(course: CourseMeta, partId: string) {
  return `${courseKey(course)}/${partId}`
}

function syncDefaultPartState(list: CourseMeta[]) {
  const nextCourse = { ...courseOpenState.value }
  const nextPart = { ...partOpenState.value }

  for (const course of list) {
    const cKey = courseKey(course)
    const onCourseRoute = isCourseActive(course)

    // Mở khoá học khi vào thẳng URL khoá học hoặc bài học thuộc khoá đó; mặc định thu gọn.
    if (onCourseRoute) {
      nextCourse[cKey] = true
    } else if (!(cKey in nextCourse)) {
      nextCourse[cKey] = false
    }

    for (const part of course.parts) {
      const pKey = partKey(course, part.id)
      const containsActiveLesson =
        onCourseRoute && part.lessons.some((l) => l.slug === route.params.lesson)

      // Chỉ tự mở Part chứa bài học đang xem; mọi Part khác mặc định thu gọn.
      if (containsActiveLesson) {
        nextPart[pKey] = true
      } else if (!(pKey in nextPart)) {
        nextPart[pKey] = false
      }
    }
  }

  courseOpenState.value = nextCourse
  partOpenState.value = nextPart
}

function getCourse(trackId: string, categoryId: string, slug: string): CourseMeta | undefined {
  return coursesMap.value[`${trackId}/${categoryId}/${slug}`]
}

function isCourseActive(course: CourseMeta): boolean {
  return (
    route.params.track === course.track &&
    route.params.category === course.category &&
    route.params.course === course.slug
  )
}

function isCoursePageActive(course: CourseMeta): boolean {
  return isCourseActive(course) && !route.params.lesson
}

function isLessonActive(course: CourseMeta, lessonSlug: string): boolean {
  return isCourseActive(course) && route.params.lesson === lessonSlug
}

function getCourseOpen(course: CourseMeta): boolean {
  return courseOpenState.value[courseKey(course)] ?? false
}

function setCourseOpen(course: CourseMeta, value: boolean) {
  courseOpenState.value = {
    ...courseOpenState.value,
    [courseKey(course)]: value,
  }
}

function getPartOpen(course: CourseMeta, partId: string): boolean {
  return partOpenState.value[partKey(course, partId)] ?? false
}

function setPartOpen(course: CourseMeta, partId: string, value: boolean) {
  partOpenState.value = {
    ...partOpenState.value,
    [partKey(course, partId)]: value,
  }
}

function handleCourseTrigger(course: CourseMeta) {
  if (isCoursePageActive(course)) {
    // Đang ở trang khoá học: click lại để thu gọn / mở lại.
    setCourseOpen(course, !getCourseOpen(course))
    return
  }

  // Chưa ở trang khoá học: mở khoá học (các Part giữ nguyên/đóng) và chuyển trang.
  setCourseOpen(course, true)
  router.push(`/${course.track}/${course.category}/${course.slug}`)
  emit('navigate')
}

onMounted(() => {
  ensureCoursesLoaded(activeTrackId.value)
})

watch(activeTrackId, (id) => {
  ensureCoursesLoaded(id)
})

watch(
  () => [route.params.track, route.params.category, route.params.course, route.params.lesson],
  () => {
    const list = Object.values(coursesMap.value)
    if (list.length > 0) syncDefaultPartState(list)
  },
)
</script>

<template>
  <ScrollArea class="h-full bg-card">
    <nav class="space-y-6 px-4 py-5" aria-label="Cấu trúc khoá học">
      <!-- Track title -->
      <div v-if="activeTrack">
        <RouterLink
          :to="`/${activeTrack.id}`"
          class="inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-150 hover:text-foreground motion-reduce:transition-none"
          @click="emit('navigate')"
        >
          <span>{{ activeTrack.shortTitle }} Track</span>
        </RouterLink>
      </div>

      <!-- Categories (empty categories are hidden) -->
      <div
        v-for="category in visibleCategories"
        :key="category.id"
        class="space-y-2"
      >
        <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          {{ category.title }}
        </p>

        <div class="space-y-1">
          <template v-for="slug in category.courses" :key="slug">
            <Collapsible
              v-if="getCourse(activeTrackId, category.id, slug)"
              :open="getCourseOpen(getCourse(activeTrackId, category.id, slug)!)"
              @update:open="() => handleCourseTrigger(getCourse(activeTrackId, category.id, slug)!)"
            >
              <CollapsibleTrigger
                class="group flex w-full items-center justify-between gap-2 py-1.5 text-left text-[14px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                :class="
                  isCoursePageActive(getCourse(activeTrackId, category.id, slug)!)
                    ? 'font-semibold text-brand'
                    : isCourseActive(getCourse(activeTrackId, category.id, slug)!)
                      ? 'font-semibold text-foreground hover:text-brand'
                      : 'font-medium text-foreground hover:text-brand'
                "
              >
                <span class="flex min-w-0 items-center gap-2">
                  <component
                    :is="resolveCourseIcon(getCourse(activeTrackId, category.id, slug)!.icon)"
                    class="size-4 shrink-0 transition-colors duration-150 motion-reduce:transition-none"
                    :class="
                      isCoursePageActive(getCourse(activeTrackId, category.id, slug)!)
                        ? 'text-brand'
                        : 'text-muted-foreground group-hover:text-brand'
                    "
                  />
                  <span class="leading-snug">{{ getCourse(activeTrackId, category.id, slug)!.shortTitle }}</span>
                </span>
                <ChevronRight
                  class="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ease-out motion-reduce:transition-none"
                  :class="
                    getCourseOpen(getCourse(activeTrackId, category.id, slug)!)
                      ? 'rotate-90 text-foreground'
                      : ''
                  "
                />
              </CollapsibleTrigger>

              <CollapsibleContent class="mt-0.5 space-y-0.5 pl-4">
                <p
                  v-if="getCourse(activeTrackId, category.id, slug)!.parts.length === 0"
                  class="py-1.5 pl-4 text-[13px] text-muted-foreground"
                >
                  Sắp ra mắt
                </p>

                <template v-else>
                  <Collapsible
                    v-for="part in getCourse(activeTrackId, category.id, slug)!.parts"
                    :key="part.id"
                    :open="getPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id)"
                    @update:open="
                      (val) => setPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id, val)
                    "
                  >
                    <CollapsibleTrigger
                      class="group flex w-full items-center justify-between gap-2 py-1.5 text-left text-[13px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                      :class="
                        getPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id)
                          ? 'font-medium text-foreground'
                          : 'font-normal text-muted-foreground hover:text-foreground'
                      "
                    >
                      <span class="flex min-w-0 items-center gap-1.5">
                        <ChevronRight
                          class="size-3.5 shrink-0 text-muted-foreground/80 transition-transform duration-150 ease-out motion-reduce:transition-none"
                          :class="
                            getPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id)
                              ? 'rotate-90 text-foreground'
                              : ''
                          "
                        />
                        <span class="leading-snug">{{ part.title }}</span>
                      </span>
                      <Badge
                        v-if="part.level === 'advanced'"
                        variant="secondary"
                        class="h-4 shrink-0 rounded-[4px] px-1.5 text-[10px] font-medium"
                      >
                        Nâng cao
                      </Badge>
                    </CollapsibleTrigger>

                    <CollapsibleContent class="space-y-0.5 pl-5 pb-1">
                      <RouterLink
                        v-for="lesson in part.lessons"
                        :key="lesson.slug"
                        :to="`/${activeTrackId}/${category.id}/${slug}/${lesson.slug}`"
                        class="block py-1.5 text-[13px] leading-[1.45] break-words transition-colors duration-150 motion-reduce:transition-none"
                        :class="
                          isLessonActive(getCourse(activeTrackId, category.id, slug)!, lesson.slug)
                            ? 'font-semibold text-brand'
                            : 'font-normal text-muted-foreground hover:text-foreground'
                        "
                        @click="emit('navigate')"
                      >
                        {{ lesson.navTitle ?? lesson.title }}
                      </RouterLink>
                    </CollapsibleContent>
                  </Collapsible>
                </template>
              </CollapsibleContent>
            </Collapsible>
          </template>
        </div>
      </div>
    </nav>
  </ScrollArea>
</template>
