<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowRight, ExternalLink, FileText } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getCategory, getTrack, loadCourseMeta } from '@/composables/useContent'
import { resolveCourseIcon } from '@/lib/icons'
import type { CategoryId, CourseMeta } from '@/types/content'

const route = useRoute()

const trackId = computed(() => String(route.params.track ?? ''))
const categoryId = computed(() => String(route.params.category ?? '') as CategoryId)
const courseSlug = computed(() => String(route.params.course ?? ''))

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

const firstLesson = computed(() => course.value?.parts[0]?.lessons[0] ?? null)
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <div v-if="loading" class="space-y-4 py-6 text-sm text-muted-foreground">
      Đang tải thông tin khoá học...
    </div>

    <template v-else-if="course">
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
        <span class="font-medium text-foreground">{{ course.shortTitle }}</span>
      </nav>

      <!-- Header -->
      <header class="space-y-4 border-b pb-8">
        <div class="flex items-center gap-3">
          <div class="flex size-10 items-center justify-center rounded-[8px] border bg-surface text-brand">
            <component :is="resolveCourseIcon(course.icon)" class="size-5" />
          </div>
          <Badge variant="secondary" class="rounded-[4px] text-xs font-normal">
            {{ category?.title ?? categoryId }}
          </Badge>
        </div>
        <h1 class="text-foreground">{{ course.title }}</h1>
        <p class="text-base leading-relaxed text-muted-foreground">
          {{ course.description }}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <Button
            v-if="firstLesson"
            as-child
            class="rounded-[6px] bg-brand text-primary-foreground hover:bg-brand/90"
          >
            <RouterLink :to="`/${trackId}/${categoryId}/${courseSlug}/${firstLesson.slug}`">
              Bắt đầu từ bài 1
              <ArrowRight class="ml-1.5 size-4" />
            </RouterLink>
          </Button>

          <a
            v-for="doc in course.officialDocs"
            :key="doc.url"
            :href="doc.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 items-center gap-1.5 rounded-[6px] border px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span>{{ doc.label }}</span>
            <ExternalLink class="size-3" />
          </a>
        </div>
      </header>

      <p
        v-if="course.parts.length === 0"
        class="mt-10 rounded-[8px] border border-dashed px-4 py-8 text-sm text-muted-foreground"
      >
        Sắp ra mắt
      </p>

      <div v-else class="mt-10 space-y-10">
        <section
          v-for="part in course.parts"
          :key="part.id"
          class="space-y-3"
        >
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="text-xl font-semibold tracking-tight">{{ part.title }}</h2>
            <Badge
              v-if="part.level === 'advanced'"
              variant="secondary"
              class="rounded-[4px] text-[11px] font-medium"
            >
              Nâng cao
            </Badge>
          </div>
          <p v-if="part.description" class="text-sm text-muted-foreground">
            {{ part.description }}
          </p>

          <div class="divide-y overflow-hidden rounded-[8px] border">
            <RouterLink
              v-for="lesson in part.lessons"
              :key="lesson.slug"
              :to="`/${trackId}/${categoryId}/${courseSlug}/${lesson.slug}`"
              class="group flex items-start justify-between gap-4 bg-card px-4 py-3.5 transition-colors duration-150 hover:bg-surface"
            >
              <div class="flex items-start gap-3">
                <FileText class="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-brand" />
                <div class="space-y-0.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-sm font-medium text-foreground group-hover:text-brand">
                      {{ lesson.title }}
                    </span>
                    <Badge
                      v-if="lesson.level === 'advanced'"
                      variant="outline"
                      class="h-4 rounded-[4px] px-1.5 text-[10px]"
                    >
                      Nâng cao
                    </Badge>
                  </div>
                  <p v-if="lesson.summary" class="text-xs text-muted-foreground">
                    {{ lesson.summary }}
                  </p>
                </div>
              </div>
              <ArrowRight
                class="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand"
              />
            </RouterLink>
          </div>
        </section>
      </div>
    </template>

    <Alert v-else class="rounded-[8px]">
      <AlertTitle>Không tìm thấy khoá học</AlertTitle>
      <AlertDescription>
        Khoá học <code>{{ trackId }}/{{ categoryId }}/{{ courseSlug }}</code> chưa được đăng ký.
        <RouterLink to="/" class="ml-1 font-medium text-brand hover:underline">
          Về trang chủ
        </RouterLink>
      </AlertDescription>
    </Alert>
  </div>
</template>
