import { parseLessonMarkdown } from '@/lib/markdown'
import type { LoadedLesson } from '@/types/content'

// Lazy-load mọi file bài học Markdown dạng raw text để tránh nhồi toàn bộ nội dung vào bundle chính.
const lessonModules = import.meta.glob<string>(
  '../content/*/*/*/lessons/*.md',
  {
    query: '?raw',
    import: 'default',
    eager: false,
  },
)

const lessonCache = new Map<string, LoadedLesson>()

export function hasLessonFile(track: string, category: string, course: string, slug: string): boolean {
  const path = `../content/${track}/${category}/${course}/lessons/${slug}.md`
  return path in lessonModules
}

export async function loadLessonContent(
  track: string,
  category: string,
  course: string,
  slug: string,
): Promise<LoadedLesson | null> {
  const key = `${track}/${category}/${course}/${slug}`
  const cached = lessonCache.get(key)
  if (cached) return cached

  const modulePath = `../content/${track}/${category}/${course}/lessons/${slug}.md`
  const loader = lessonModules[modulePath]
  if (!loader) return null

  const raw = await loader()
  const parsed = parseLessonMarkdown(raw)
  lessonCache.set(key, parsed)
  return parsed
}
