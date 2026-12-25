import type { CourseMetaFile, TrackDefinition, TrackMeta } from '@/types/content'

/**
 * Khai báo Track và Category của toàn bộ nền tảng.
 * Danh sách `courses` KHÔNG khai báo thủ công mà được tự sinh từ
 * `src/content/<track>/<category>/<course>/meta.ts`.
 * - Thêm khoá học mới: chỉ cần tạo thư mục `src/content/<track>/<category>/<course>/`
 *   gồm `meta.ts` và `lessons/*.md`.
 * - Khoá có `draft: true` sẽ bị ẩn khỏi giao diện công khai.
 * - Category không có khoá nào sẽ tự động ẩn trên giao diện.
 */
export const trackDefinitions: TrackDefinition[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    description:
      'Lộ trình xây dựng giao diện web hiện đại: từ ngôn ngữ nền tảng (JS/TS), framework (Vue) đến thư viện làm việc thực tế (Tailwind, Axios + Zod).',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Ngôn ngữ lập trình',
        description: 'Thứ bạn VIẾT BẰNG — nền tảng cú pháp, kiểu dữ liệu và tư duy logic.',
      },
      {
        id: 'frameworks',
        title: 'Frameworks',
        subtitle: 'Framework ứng dụng',
        description: 'Thứ DỰNG ỨNG DỤNG TRÊN — định tuyến, quản lý state và cấu trúc dự án.',
      },
      {
        id: 'libraries',
        title: 'Libraries & Tools',
        subtitle: 'Thư viện & Công cụ',
        description: 'Thứ BẠN GỌI KHI CẦN — styling, HTTP client, kiểm tra dữ liệu runtime.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend',
    description: 'Lộ trình Backend sẽ được bổ sung sau. Toàn bộ khung không cần sửa code.',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Ngôn ngữ lập trình',
        description: 'Ngôn ngữ phía server.',
      },
      {
        id: 'frameworks',
        title: 'Frameworks',
        subtitle: 'Framework ứng dụng',
        description: 'Framework xây dựng API và dịch vụ backend.',
      },
      {
        id: 'libraries',
        title: 'Libraries & Tools',
        subtitle: 'Thư viện & Công cụ',
        description: 'ORM, validation và công cụ backend.',
      },
    ],
  },
]

// Glob DUY NHẤT cho mọi meta.ts — useContent.ts dùng chung registry này.
const rawMetaModules = import.meta.glob<{ default: CourseMetaFile }>('./*/*/*/meta.ts', {
  eager: true,
})

function courseKey(track: string, category: string, slug: string): string {
  return `${track}/${category}/${slug}`
}

function buildCourseRegistry(): {
  courseMetaMap: Map<string, CourseMetaFile>
  courseMetaList: CourseMetaFile[]
  tracks: TrackMeta[]
} {
  const trackMap = new Map(trackDefinitions.map((t) => [t.id, t]))
  const collected: CourseMetaFile[] = []
  const courseMetaMap = new Map<string, CourseMetaFile>()
  const orderTracker = new Map<string, Map<number, string>>()

  for (const [modulePath, mod] of Object.entries(rawMetaModules)) {
    const match = modulePath.match(/^\.\/([^/]+)\/([^/]+)\/([^/]+)\/meta\.ts$/)
    if (!match) continue

    const [, folderTrack = '', folderCategory = '', folderSlug = ''] = match
    const meta = mod.default

    if (import.meta.env.DEV) {
      if (meta.track !== folderTrack) {
        console.warn(
          `[content] ${modulePath}: track "${meta.track}" không khớp thư mục "${folderTrack}"`,
        )
      }
      if (meta.category !== folderCategory) {
        console.warn(
          `[content] ${modulePath}: category "${meta.category}" không khớp thư mục "${folderCategory}"`,
        )
      }
      if (meta.slug !== folderSlug) {
        console.warn(
          `[content] ${modulePath}: slug "${meta.slug}" không khớp thư mục "${folderSlug}"`,
        )
      }

      const trackDef = trackMap.get(folderTrack)
      if (!trackDef) {
        console.warn(
          `[content] ${modulePath}: track "${folderTrack}" chưa được khai báo trong trackDefinitions`,
        )
      } else if (!trackDef.categories.some((c) => c.id === folderCategory)) {
        console.warn(
          `[content] ${modulePath}: category "${folderCategory}" không tồn tại trong track "${folderTrack}"`,
        )
      }
    }

    if (meta.draft) {
      continue
    }

    const groupKey = `${folderTrack}/${folderCategory}`
    let seenOrders = orderTracker.get(groupKey)
    if (!seenOrders) {
      seenOrders = new Map()
      orderTracker.set(groupKey, seenOrders)
    }

    if (import.meta.env.DEV) {
      const existingSlug = seenOrders.get(meta.order)
      if (existingSlug) {
        console.warn(
          `[content] Trùng order ${meta.order} trong "${groupKey}": "${existingSlug}" và "${folderSlug}"`,
        )
      }
    }
    seenOrders.set(meta.order, folderSlug)

    const key = courseKey(folderTrack, folderCategory, folderSlug)
    courseMetaMap.set(key, meta)
    collected.push(meta)
  }

  // Sắp xếp nhất quán theo thứ tự track → category → order → slug.
  const trackOrder = new Map(trackDefinitions.map((t, i) => [t.id, i]))
  const categoryOrder = new Map<string, number>()
  for (const t of trackDefinitions) {
    t.categories.forEach((c, i) => categoryOrder.set(`${t.id}/${c.id}`, i))
  }

  collected.sort((a, b) => {
    const tDiff = (trackOrder.get(a.track) ?? 999) - (trackOrder.get(b.track) ?? 999)
    if (tDiff !== 0) return tDiff
    const cDiff =
      (categoryOrder.get(`${a.track}/${a.category}`) ?? 999) -
      (categoryOrder.get(`${b.track}/${b.category}`) ?? 999)
    if (cDiff !== 0) return cDiff
    return a.order - b.order || a.slug.localeCompare(b.slug)
  })

  const builtTracks: TrackMeta[] = trackDefinitions.map((track) => ({
    ...track,
    categories: track.categories.map((category) => {
      const courses = collected
        .filter((c) => c.track === track.id && c.category === category.id)
        .map((c) => c.slug)
      return {
        ...category,
        courses,
      }
    }),
  }))

  return { courseMetaMap, courseMetaList: collected, tracks: builtTracks }
}

const registry = buildCourseRegistry()

export const courseMetaMap = registry.courseMetaMap
export const courseMetaList = registry.courseMetaList
export const tracks: TrackMeta[] = registry.tracks

export interface RecommendedPathStep {
  step: number
  category: string
  label: string
  title: string
  coursesText: string
}

/** Sinh lộ trình gợi ý tự động từ tracks và meta.ts của từng khoá học. */
export function getRecommendedPath(trackId?: string): RecommendedPathStep[] {
  const targetTrack =
    (trackId ? tracks.find((t) => t.id === trackId) : undefined) ??
    tracks.find((t) => t.categories.some((c) => c.courses.length > 0))
  if (!targetTrack) return []

  const nonEmptyCategories = targetTrack.categories.filter((c) => c.courses.length > 0)
  return nonEmptyCategories.map((category, index) => {
    const step = index + 1
    const label =
      index === 0 ? 'Học trước' : index === nonEmptyCategories.length - 1 ? 'Học sau' : 'Học tiếp'
    const coursesText = category.courses
      .map((slug) => courseMetaMap.get(courseKey(targetTrack.id, category.id, slug))?.shortTitle ?? slug)
      .join(' → ')
    return {
      step,
      category: category.id,
      label,
      title: category.title,
      coursesText,
    }
  })
}
