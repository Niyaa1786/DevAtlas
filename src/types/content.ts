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

export interface CourseMeta {
  slug: string
  track: string
  category: CategoryId
  title: string
  shortTitle: string
  description: string
  icon: string
  orderLabel?: string
  officialDocs?: DocLink[]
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
