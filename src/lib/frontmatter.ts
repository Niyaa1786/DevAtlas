import type { DocLink, LessonFrontmatter, LessonLevel, QuizItem } from '@/types/content'

type Scalar = string | number | boolean
type YamlValue = Scalar | string[] | Record<string, Scalar | string[]>[]

function unquote(raw: string): string {
  const trimmed = raw.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    const inner = trimmed.slice(1, -1)
    return trimmed.startsWith('"')
      ? inner.replace(/\\"/g, '"').replace(/\\\\/g, '\\')
      : inner.replace(/\\'/g, "'")
  }
  return trimmed
}

function parseInlineArray(raw: string): string[] {
  const inner = raw.trim().slice(1, -1).trim()
  if (!inner) return []

  const items: string[] = []
  let current = ''
  let quote: '"' | "'" | null = null
  let escaped = false

  for (const ch of inner) {
    if (escaped) {
      current += ch
      escaped = false
      continue
    }
    if (ch === '\\' && quote === '"') {
      escaped = true
      current += ch
      continue
    }
    if ((ch === '"' || ch === "'") && !quote) {
      quote = ch
      current += ch
      continue
    }
    if (ch === quote) {
      quote = null
      current += ch
      continue
    }
    if (ch === ',' && !quote) {
      items.push(unquote(current))
      current = ''
      continue
    }
    current += ch
  }

  if (current.trim().length > 0) {
    items.push(unquote(current))
  }
  return items
}

function parseScalar(raw: string): Scalar {
  const trimmed = raw.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return unquote(trimmed)
  }
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed)
  return trimmed
}

function parseKeyValue(line: string): { key: string; value: string } | null {
  const colonIdx = line.indexOf(':')
  if (colonIdx === -1) return null
  const key = line.slice(0, colonIdx).trim()
  if (!/^[a-zA-Z0-9_-]+$/.test(key)) return null
  const value = line.slice(colonIdx + 1).trim()
  return { key, value }
}

function parseFrontmatterYaml(yaml: string): Record<string, YamlValue> {
  const lines = yaml.split('\n')
  const result: Record<string, YamlValue> = {}

  let i = 0
  while (i < lines.length) {
    const rawLine = lines[i] ?? ''
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith('#')) {
      i += 1
      continue
    }

    const kv = parseKeyValue(rawLine)
    if (!kv) {
      i += 1
      continue
    }

    if (kv.value !== '') {
      if (kv.value.startsWith('[') && kv.value.endsWith(']')) {
        result[kv.key] = parseInlineArray(kv.value)
      } else {
        result[kv.key] = parseScalar(kv.value)
      }
      i += 1
      continue
    }

    // Block list belonging to kv.key
    i += 1
    const blockLines: string[] = []
    while (i < lines.length) {
      const next = lines[i] ?? ''
      if (!next.trim() || next.trim().startsWith('#')) {
        i += 1
        continue
      }
      const indent = next.length - next.trimStart().length
      if (indent === 0 && !next.trimStart().startsWith('-')) {
        break
      }
      blockLines.push(next)
      i += 1
    }

    if (blockLines.length === 0) {
      result[kv.key] = []
      continue
    }

    const firstTrimmed = (blockLines[0] ?? '').trim()
    const afterDash = firstTrimmed.startsWith('-') ? firstTrimmed.slice(1).trim() : ''
    const isObjectList = parseKeyValue(afterDash) !== null

    if (!isObjectList) {
      result[kv.key] = blockLines
        .map((line) => line.trim())
        .filter((line) => line.startsWith('-'))
        .map((line) => unquote(line.slice(1).trim()))
    } else {
      const objects: Record<string, Scalar | string[]>[] = []
      let currentObj: Record<string, Scalar | string[]> | null = null

      for (const line of blockLines) {
        const lineTrimmed = line.trim()
        if (lineTrimmed.startsWith('- ')) {
          currentObj = {}
          objects.push(currentObj)
          const itemKv = parseKeyValue(lineTrimmed.slice(2))
          if (itemKv) {
            currentObj[itemKv.key] =
              itemKv.value.startsWith('[') && itemKv.value.endsWith(']')
                ? parseInlineArray(itemKv.value)
                : parseScalar(itemKv.value)
          }
        } else if (currentObj) {
          const itemKv = parseKeyValue(lineTrimmed)
          if (itemKv) {
            currentObj[itemKv.key] =
              itemKv.value.startsWith('[') && itemKv.value.endsWith(']')
                ? parseInlineArray(itemKv.value)
                : parseScalar(itemKv.value)
          }
        }
      }

      result[kv.key] = objects
    }
  }

  return result
}

function asString(value: YamlValue | undefined, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function asNumber(value: YamlValue | undefined, fallback = 0): number {
  return typeof value === 'number' ? value : fallback
}

function asLevel(value: YamlValue | undefined): LessonLevel {
  return value === 'advanced' ? 'advanced' : 'core'
}

function asStringArray(value: YamlValue | undefined): string[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is string => typeof item === 'string')
}

function asDocs(value: YamlValue | undefined): DocLink[] {
  if (!Array.isArray(value)) return []
  const docs: DocLink[] = []
  for (const item of value) {
    if (typeof item === 'object' && item !== null) {
      const label = typeof item.label === 'string' ? item.label : ''
      const url = typeof item.url === 'string' ? item.url : ''
      if (label && url) docs.push({ label, url })
    }
  }
  return docs
}

function asQuiz(value: YamlValue | undefined): QuizItem[] {
  if (!Array.isArray(value)) return []
  const items: QuizItem[] = []
  for (const item of value) {
    if (typeof item === 'object' && item !== null) {
      const question = typeof item.question === 'string' ? item.question : ''
      const options = Array.isArray(item.options)
        ? item.options.filter((o): o is string => typeof o === 'string')
        : []
      const answer = typeof item.answer === 'number' ? item.answer : 0
      const explanation = typeof item.explanation === 'string' ? item.explanation : ''
      if (question && options.length > 0) {
        items.push({ question, options, answer, explanation })
      }
    }
  }
  return items
}

/**
 * Tách và parse YAML frontmatter ở đầu file Markdown (hỗ trợ cả CRLF và LF).
 * Không dùng thư viện ngoài để tuân thủ danh sách thư viện cho phép trong AGENT.md.
 */
export function parseFrontmatter(raw: string): {
  frontmatter: LessonFrontmatter
  body: string
} {
  const normalized = raw.replace(/\r\n/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)

  if (!match) {
    return {
      frontmatter: {
        title: '',
        level: 'core',
        course: '',
        part: '',
        order: 0,
        goals: [],
        docs: [],
        quiz: [],
      },
      body: normalized,
    }
  }

  const data = parseFrontmatterYaml(match[1] ?? '')
  const body = match[2] ?? ''
  const navTitle = asString(data.navTitle).trim()

  return {
    frontmatter: {
      title: asString(data.title),
      ...(navTitle ? { navTitle } : {}),
      level: asLevel(data.level),
      course: asString(data.course),
      part: asString(data.part),
      order: asNumber(data.order),
      goals: asStringArray(data.goals),
      docs: asDocs(data.docs),
      quiz: asQuiz(data.quiz),
    },
    body,
  }
}
