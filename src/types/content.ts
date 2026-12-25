export type CategoryId = 'languages' | 'frameworks' | 'libraries'

export type LessonLevel = 'core' | 'advanced'

export interface LessonMeta {
  slug: string
  title: string
  navTitle?: string
  summary?: string
  level: LessonLevel
  order: number
}

/** Part khai trong meta.ts: thứ tự và tên, không kèm danh sách bài. */
export interface CoursePartDefinition {
  id: string
  title: string
  level: LessonLevel
  description?: string
}

/** Part sau khi đã gắn bài sinh từ lessons/*.md. */
export interface CoursePart extends CoursePartDefinition {
  lessons: LessonMeta[]
}

export interface DocLink {
  label: string
  url: string
}

export interface QuizItem {
  question: string
  options: string[]
  answer: number
  explanation: string
}

export interface LessonFrontmatter {
  title: string
  navTitle?: string
  level: LessonLevel
  course: string
  part: string
  order: number
  goals: string[]
  docs: DocLink[]
  quiz: QuizItem[]
}

export interface TocItem {
  id: string
  label: string
  level: 2 | 3
}

export interface TableData {
  headers: string[]
  rows: string[][]
}

export interface BreakdownRow {
  part: string
  meaning: string
  required: string
  type: string
}

export type LessonBlock =
  | { type: 'html'; html: string }
  | { type: 'heading'; level: 2 | 3; id: string; text: string; html: string }
  | {
      type: 'code'
      code: string
      lang: string
      title?: string
      highlightPlaceholders?: boolean
      isDiagram?: boolean
    }
  | { type: 'breakdown'; headers: string[]; rows: BreakdownRow[]; rawRows: string[][] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; variant: 'info' | 'warning' | 'error' | 'success'; html: string }
  | { type: 'quiz-slot' }

export interface LoadedLesson {
  frontmatter: LessonFrontmatter
  blocks: LessonBlock[]
  toc: TocItem[]
  rawMarkdown: string
}

interface CourseMetaBase {
  slug: string
  track: string
  category: CategoryId
  title: string
  shortTitle: string
  description: string
  icon: string
  order: number
  draft?: boolean
  orderLabel?: string
  officialDocs?: DocLink[]
}

/** Nội dung file meta.ts: chỉ mô tả course và các Part, không có mảng lessons. */
export interface CourseMetaFile extends CourseMetaBase {
  parts: CoursePartDefinition[]
}

/** Course đã gắn bài, dùng cho Sidebar, CourseHome và điều hướng trước/sau. */
export interface CourseMeta extends CourseMetaBase {
  parts: CoursePart[]
}

export interface CategoryDefinition {
  id: CategoryId
  title: string
  subtitle: string
  description: string
}

export interface CategoryMeta extends CategoryDefinition {
  courses: string[]
}

export interface TrackDefinition {
  id: string
  title: string
  shortTitle: string
  description: string
  categories: CategoryDefinition[]
}

export interface TrackMeta extends Omit<TrackDefinition, 'categories'> {
  categories: CategoryMeta[]
}

export interface CheatsheetItem {
  id: string
  title: string
  description: string
  code: string
  lang: string
  tags: string[]
  lessonSlug?: string
}

export interface CheatsheetSection {
  id: string
  title: string
  items: CheatsheetItem[]
}

export interface CourseCheatsheet {
  courseSlug: string
  track: string
  category: CategoryId
  title: string
  subtitle: string
  sections: CheatsheetSection[]
}
