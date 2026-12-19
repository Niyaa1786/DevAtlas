import { computed } from 'vue'
import { tracks } from '@/content/tracks'
import type { CategoryId, CategoryMeta, CourseMeta, LessonMeta, TrackMeta } from '@/types/content'

// Lazy-load mọi file meta.ts trong src/content/<track>/<category>/<course>/meta.ts
// Thêm course/track mới chỉ cần thêm thư mục + đăng ký trong tracks.ts.
const metaModules = import.meta.glob<{ default: CourseMeta }>(
  '../content/*/*/*/meta.ts',
  { eager: false },
)

const courseCache = new Map<string, CourseMeta>()

function courseKey(track: string, category: string, course: string): string {
  return `${track}/${category}/${course}`
}

function findModulePath(track: string, category: string, course: string): string | undefined {
  return `../content/${track}/${category}/${course}/meta.ts`
}

export async function loadCourseMeta(
  track: string,
  category: string,
  course: string,
): Promise<CourseMeta | null> {
  const key = courseKey(track, category, course)
  const cached = courseCache.get(key)
  if (cached) return cached

  const modulePath = findModulePath(track, category, course)
  const loader = modulePath ? metaModules[modulePath] : undefined
  if (!loader) return null

  const mod = await loader()
  courseCache.set(key, mod.default)
  return mod.default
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
