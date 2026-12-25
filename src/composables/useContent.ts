import { computed } from 'vue'
import { tracks } from '@/content/tracks'
import { parseFrontmatter } from '@/lib/frontmatter'
import type {
  CategoryId,
  CategoryMeta,
  CourseMeta,
  CourseMetaFile,
  CoursePart,
  CoursePartDefinition,
  LessonLevel,
  LessonMeta,
  TrackMeta,
} from '@/types/content'

// Lazy-load mọi file meta.ts trong src/content/<track>/<category>/<course>/meta.ts
// Thêm course/track mới chỉ cần thêm thư mục + đăng ký trong tracks.ts.
const metaModules = import.meta.glob<{ default: CourseMetaFile }>(
  '../content/*/*/*/meta.ts',
  { eager: false },
)

// Chỉ đọc frontmatter để lập mục lục. Thân bài không được giữ trong cache sidebar.
const lessonRawModules = import.meta.glob<string>(
  '../content/*/*/*/lessons/*.md',
  {
    query: '?raw',
    import: 'default',
    eager: false,
  },
)

interface LessonFileSummary {
  slug: string
  title: string
  navTitle?: string
  level: LessonLevel
  part: string
  order: number
}

const courseCache = new Map<string, Promise<CourseMeta | null>>()
const lessonIndexCache = new Map<string, Promise<LessonFileSummary[]>>()

function courseKey(track: string, category: string, course: string): string {
  return `${track}/${category}/${course}`
}

function findModulePath(track: string, category: string, course: string): string | undefined {
  return `../content/${track}/${category}/${course}/meta.ts`
}

function isAdvancedPart(part: CoursePartDefinition): boolean {
  return part.level === 'advanced' || part.title.toLowerCase().includes('nâng cao')
}

function lessonSlugFromPath(path: string): string | null {
  const match = path.match(/\/lessons\/([^/]+)\.md$/)
  return match?.[1] ?? null
}

async function loadLessonIndex(
  track: string,
  category: string,
  course: string,
): Promise<LessonFileSummary[]> {
  const key = courseKey(track, category, course)
  const cached = lessonIndexCache.get(key)
  if (cached) return cached

  const task = (async () => {
    const prefix = `../content/${track}/${category}/${course}/lessons/`
    const entries = Object.entries(lessonRawModules).filter(([path]) => path.startsWith(prefix))
    const lessons = await Promise.all(
      entries.map(async ([path, loader]) => {
        const slug = lessonSlugFromPath(path)
        if (!slug) return null
        const raw = await loader()
        const { frontmatter } = parseFrontmatter(raw)
        return {
          slug,
          title: frontmatter.title || slug,
          ...(frontmatter.navTitle ? { navTitle: frontmatter.navTitle } : {}),
          level: frontmatter.level,
          part: frontmatter.part,
          order: frontmatter.order,
        } satisfies LessonFileSummary
      }),
    )
    return lessons.filter((item): item is LessonFileSummary => item !== null)
  })()

  lessonIndexCache.set(key, task)
  return task
}

function placeLesson(parts: CoursePart[], lesson: LessonFileSummary): CoursePart | undefined {
  const byTitle = parts.find((part) => part.title === lesson.part)
  if (lesson.level === 'advanced') {
    if (byTitle && isAdvancedPart(byTitle)) return byTitle
    return parts.find(isAdvancedPart) ?? byTitle
  }
  return byTitle
}

function attachLessons(source: CourseMetaFile, indexed: LessonFileSummary[]): CourseMeta {
  const parts: CoursePart[] = source.parts.map((part) => ({ ...part, lessons: [] }))

  for (const item of indexed) {
    const target = placeLesson(parts, item)
    if (!target) {
      if (import.meta.env.DEV) {
        console.warn(
          `[content] Bài ${source.slug}/${item.slug} có part "${item.part}" không khớp title nào trong meta.ts`,
        )
      }
      continue
    }
    const lesson: LessonMeta = {
      slug: item.slug,
      title: item.title,
      ...(item.navTitle ? { navTitle: item.navTitle } : {}),
      level: item.level,
      order: item.order,
    }
    target.lessons.push(lesson)
  }

  for (const part of parts) {
    part.lessons.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
  }

  return {
    ...source,
    parts: parts.filter((part) => part.lessons.length > 0),
  }
}

async function hydrateCourse(
  track: string,
  category: string,
  course: string,
): Promise<CourseMeta | null> {
  const modulePath = findModulePath(track, category, course)
  const loader = modulePath ? metaModules[modulePath] : undefined
  if (!loader) return null

  const [mod, indexed] = await Promise.all([
    loader(),
    loadLessonIndex(track, category, course),
  ])
  return attachLessons(mod.default, indexed)
}

export async function loadCourseMeta(
  track: string,
  category: string,
  course: string,
): Promise<CourseMeta | null> {
  const key = courseKey(track, category, course)
  const cached = courseCache.get(key)
  if (cached) return cached

  const task = hydrateCourse(track, category, course)
  courseCache.set(key, task)
  const result = await task
  if (!result) courseCache.delete(key)
  return result
}

export async function loadTrackCourses(trackId: string): Promise<CourseMeta[]> {
  const track = tracks.find((t) => t.id === trackId)
  if (!track) return []

  const results: CourseMeta[] = []
  for (const cat of track.categories) {
    for (const slug of cat.courses) {
      const meta = await loadCourseMeta(track.id, cat.id, slug)
      if (meta) results.push(meta)
    }
  }
  return results
}

export async function loadAllCourses(): Promise<CourseMeta[]> {
  const results: CourseMeta[] = []
  for (const track of tracks) {
    const items = await loadTrackCourses(track.id)
    results.push(...items)
  }
  return results
}

export function getTracks(): TrackMeta[] {
  return tracks
}

export function getNonEmptyTracks(): TrackMeta[] {
  return tracks.filter((t) => t.categories.some((c) => c.courses.length > 0))
}

export function getTrack(trackId: string): TrackMeta | undefined {
  return tracks.find((t) => t.id === trackId)
}

/** Chỉ trả về các category có ít nhất 1 course (category rỗng sẽ bị ẩn). */
export function getVisibleCategories(track: TrackMeta): CategoryMeta[] {
  return track.categories.filter((cat) => cat.courses.length > 0)
}

export function getCategory(trackId: string, categoryId: CategoryId): CategoryMeta | undefined {
  const track = getTrack(trackId)
  return track?.categories.find((c) => c.id === categoryId)
}

export function flattenLessons(course: CourseMeta): { partTitle: string; lesson: LessonMeta }[] {
  return course.parts.flatMap((part) =>
    part.lessons.map((lesson) => ({ partTitle: part.title, lesson })),
  )
}

export function getLessonNeighbors(
  course: CourseMeta,
  lessonSlug: string,
): { prev: LessonMeta | null; next: LessonMeta | null; current: LessonMeta | null } {
  const flat = flattenLessons(course).map((item) => item.lesson)
  const index = flat.findIndex((item) => item.slug === lessonSlug)
  if (index === -1) {
    return { prev: null, next: null, current: null }
  }
  return {
    prev: index > 0 ? flat[index - 1] ?? null : null,
    next: index < flat.length - 1 ? flat[index + 1] ?? null : null,
    current: flat[index] ?? null,
  }
}

export function useVisibleTracks() {
  return computed(() => getNonEmptyTracks())
}
