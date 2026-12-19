export type CategoryId = 'languages' | 'frameworks' | 'libraries'

export type LessonLevel = 'core' | 'advanced'

export interface LessonMeta {
  slug: string
  title: string
  summary?: string
  level: LessonLevel
  order: number
}

export interface CoursePart {
  id: string
  title: string
  level: LessonLevel
  description?: string
  lessons: LessonMeta[]
}

export interface CourseMeta {
  slug: string
  track: string
  category: CategoryId
  title: string
  shortTitle: string
  description: string
  icon: string
  orderLabel?: string
  officialDocs?: { label: string; url: string }[]
  parts: CoursePart[]
}

export interface CategoryMeta {
  id: CategoryId
  title: string
  subtitle: string
  description: string
  courses: string[]
}

export interface TrackMeta {
  id: string
  title: string
  shortTitle: string
  description: string
  categories: CategoryMeta[]
}
