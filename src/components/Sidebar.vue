<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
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
const partOpenState = ref<Record<string, boolean>>({})

async function ensureCoursesLoaded(trackId: string) {
  const list = await loadTrackCourses(trackId)
  const next = { ...coursesMap.value }
  for (const course of list) {
    next[`${course.track}/${course.category}/${course.slug}`] = course
  }
  coursesMap.value = next
  syncDefaultPartState(list)
}

function partKey(course: CourseMeta, partId: string) {
  return `${course.track}/${course.category}/${course.slug}/${partId}`
}

function syncDefaultPartState(list: CourseMeta[]) {
  const next = { ...partOpenState.value }
  for (const course of list) {
    for (const part of course.parts) {
      const key = partKey(course, part.id)
      const containsActiveLesson =
        route.params.course === course.slug &&
        part.lessons.some((l) => l.slug === route.params.lesson)

      if (containsActiveLesson) {
        next[key] = true
      } else if (!(key in next)) {
        // Part "Nâng cao" thu gọn mặc định (AGENT.md mục 3)
        next[key] = part.level !== 'advanced'
      }
    }
  }
  partOpenState.value = next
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

function isLessonActive(course: CourseMeta, lessonSlug: string): boolean {
  return isCourseActive(course) && route.params.lesson === lessonSlug
}

function getPartOpen(course: CourseMeta, partId: string): boolean {
  return partOpenState.value[partKey(course, partId)] ?? true
}

function setPartOpen(course: CourseMeta, partId: string, value: boolean) {
  partOpenState.value = {
    ...partOpenState.value,
    [partKey(course, partId)]: value,
  }
}

onMounted(() => {
  ensureCoursesLoaded(activeTrackId.value)
})

watch(activeTrackId, (id) => {
  ensureCoursesLoaded(id)
})

watch(
  () => [route.params.course, route.params.lesson],
  () => {
    const list = Object.values(coursesMap.value)
    if (list.length > 0) syncDefaultPartState(list)
  },
)
</script>

<template>
  <ScrollArea class="h-full">
    <nav class="space-y-6 px-3 py-5" aria-label="Cấu trúc khoá học">
      <!-- Track title -->
      <div v-if="activeTrack" class="px-2">
        <RouterLink
          :to="`/${activeTrack.id}`"
          class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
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
        <p class="px-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          {{ category.title }}
        </p>

        <div class="space-y-3">
          <div
            v-for="slug in category.courses"
            :key="slug"
            class="space-y-1"
          >
            <template v-if="getCourse(activeTrackId, category.id, slug)">
              <RouterLink
                :to="`/${activeTrackId}/${category.id}/${slug}`"
                class="flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-sm font-medium transition-colors duration-150"
                :class="
                  isCourseActive(getCourse(activeTrackId, category.id, slug)!) && !route.params.lesson
                    ? 'bg-brand-soft text-brand'
                    : 'text-foreground hover:bg-muted'
                "
                @click="emit('navigate')"
              >
                <component
                  :is="resolveCourseIcon(getCourse(activeTrackId, category.id, slug)!.icon)"
                  class="size-4 shrink-0 text-muted-foreground"
                />
                <span class="truncate">{{ getCourse(activeTrackId, category.id, slug)!.shortTitle }}</span>
              </RouterLink>

              <p
                v-if="getCourse(activeTrackId, category.id, slug)!.parts.length === 0"
                class="ml-2 px-2 py-1 text-xs text-muted-foreground"
              >
                Sắp ra mắt
              </p>

              <div v-else class="ml-2 space-y-1 border-l pl-2">
                <Collapsible
                  v-for="part in getCourse(activeTrackId, category.id, slug)!.parts"
                  :key="part.id"
                  :open="getPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id)"
                  @update:open="
                    (val) => setPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id, val)
                  "
                >
                  <CollapsibleTrigger
                    class="flex w-full items-center justify-between gap-1.5 rounded-[6px] px-2 py-1 text-left text-xs font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                  >
                    <span class="flex items-center gap-1 truncate">
                      <ChevronRight
                        class="size-3.5 shrink-0 transition-transform duration-150"
                        :class="
                          getPartOpen(getCourse(activeTrackId, category.id, slug)!, part.id)
                            ? 'rotate-90'
                            : ''
                        "
                      />
                      <span class="truncate">{{ part.title }}</span>
                    </span>
                    <Badge
                      v-if="part.level === 'advanced'"
                      variant="secondary"
                      class="h-4 shrink-0 rounded-[4px] px-1.5 text-[10px] font-medium"
                    >
                      Nâng cao
                    </Badge>
                  </CollapsibleTrigger>

                  <CollapsibleContent class="mt-0.5 space-y-0.5 pl-3">
                    <RouterLink
                      v-for="lesson in part.lessons"
                      :key="lesson.slug"
                      :to="`/${activeTrackId}/${category.id}/${slug}/${lesson.slug}`"
                      class="relative block rounded-[6px] py-1.5 pl-2.5 pr-2 text-[13px] leading-snug transition-colors duration-150"
                      :class="
                        isLessonActive(getCourse(activeTrackId, category.id, slug)!, lesson.slug)
                          ? 'border-l-2 border-brand bg-brand-soft font-medium text-brand'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      "
                      @click="emit('navigate')"
                    >
                      {{ lesson.title }}
                    </RouterLink>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </template>
          </div>
        </div>
      </div>
    </nav>
  </ScrollArea>
</template>
