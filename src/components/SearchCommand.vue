<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { BookOpen, FileCode2, FolderGit2 } from '@lucide/vue'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { loadAllCourses } from '@/composables/useContent'
import type { CourseMeta } from '@/types/content'

const open = defineModel<boolean>('open', { default: false })

const router = useRouter()
const courses = ref<CourseMeta[]>([])

onMounted(async () => {
  courses.value = await loadAllCourses()
})

watch(open, async (isOpen) => {
  if (isOpen && courses.value.length === 0) {
    courses.value = await loadAllCourses()
  }
})

function navigate(path: string) {
  open.value = false
  router.push(path)
}
</script>

<template>
  <CommandDialog
    v-model:open="open"
    title="Tìm kiếm"
    description="Tìm nhanh khoá học hoặc bài học trên DevAtlas"
  >
    <CommandInput placeholder="Tìm khoá học, bài học..." />
    <CommandList>
      <CommandEmpty>Không tìm thấy kết quả phù hợp.</CommandEmpty>

      <CommandGroup heading="Khoá học">
        <CommandItem
          v-for="course in courses"
          :key="`${course.track}/${course.category}/${course.slug}`"
          :value="`course ${course.title} ${course.category} ${course.description}`"
          @select="navigate(`/${course.track}/${course.category}/${course.slug}`)"
        >
          <FolderGit2 class="mr-2 size-4 text-muted-foreground" />
          <span class="font-medium">{{ course.title }}</span>
          <span class="ml-auto text-xs text-muted-foreground capitalize">{{ course.category }}</span>
        </CommandItem>
      </CommandGroup>

      <CommandSeparator />

      <CommandGroup heading="Bài học">
        <template v-for="course in courses" :key="`lessons-${course.slug}`">
          <template v-for="part in course.parts" :key="`${course.slug}-${part.id}`">
            <CommandItem
              v-for="lesson in part.lessons"
              :key="`${course.slug}-${lesson.slug}`"
              :value="`${course.shortTitle} ${part.title} ${lesson.title} ${lesson.navTitle ?? ''} ${lesson.slug}`"
              @select="navigate(`/${course.track}/${course.category}/${course.slug}/${lesson.slug}`)"
            >
              <FileCode2 class="mr-2 size-4 text-muted-foreground" />
              <span class="truncate">{{ lesson.title }}</span>
              <span class="ml-auto shrink-0 text-xs text-muted-foreground">{{ course.shortTitle }}</span>
            </CommandItem>
          </template>
        </template>
      </CommandGroup>

      <CommandSeparator />

      <CommandGroup heading="Trang khác">
        <CommandItem value="cheatsheet tra cuu nhanh" @select="navigate('/cheatsheet')">
          <BookOpen class="mr-2 size-4 text-muted-foreground" />
          <span>Cheatsheet</span>
        </CommandItem>
        <CommandItem value="playground thu nghiem api axios zod" @select="navigate('/playground')">
          <FileCode2 class="mr-2 size-4 text-muted-foreground" />
          <span>Playground</span>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </CommandDialog>
</template>
