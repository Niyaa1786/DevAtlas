import MarkdownIt from 'markdown-it'
import type { Token } from 'markdown-it'
import { parseFrontmatter } from '@/lib/frontmatter'
import { createUniqueSlugger } from '@/lib/slugify'
import type { BreakdownRow, LessonBlock, LoadedLesson, TocItem } from '@/types/content'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: false,
})

// Mở link ngoài ở tab mới an toàn
const defaultLinkOpen =
  md.renderer.rules.link_open ??
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  if (token) {
    const href = String(token.attrGet('href') ?? '')
    if (/^https?:\/\//i.test(href)) {
      token.attrSet('target', '_blank')
      token.attrSet('rel', 'noopener noreferrer')
    }
  }
  return defaultLinkOpen(tokens, idx, options, env, self)
}

function renderTokens(tokens: Token[]): string {
  return md.renderer.render(tokens, md.options, {})
}

function stripPlainText(tokens: Token[]): string {
  let out = ''
  for (const t of tokens) {
    if (t.type === 'text' || t.type === 'code_inline') {
      out += t.content
    } else if (t.children) {
      out += stripPlainText(t.children)
    }
  }
  return out.trim()
}

function isLayer1Label(text: string): boolean {
  const normalized = text.toLowerCase()
  return (
    (normalized.includes('lớp 1') || normalized.startsWith('1.')) &&
    normalized.includes('cú pháp tổng quát')
  )
}

function isDiagramLabel(text: string): boolean {
  return text.toLowerCase().includes('đọc từ trái sang phải')
}

function isBreakdownTable(headers: string[]): boolean {
  if (headers.length < 3) return false
  const h0 = (headers[0] ?? '').toLowerCase()
  const h1 = (headers[1] ?? '').toLowerCase()
  const isPart = h0.includes('phần') || h0.includes('thuộc tính') || h0.includes('tham số')
  const isMeaning = h1.includes('ý nghĩa')
  return isPart && isMeaning
}

function detectCalloutVariant(text: string): 'info' | 'warning' | 'error' | 'success' {
  const lower = text.toLowerCase()
  if (lower.includes('cảnh báo') || lower.includes('lưu ý quan trọng') || lower.includes('chú ý')) {
    return 'warning'
  }
  if (lower.includes('sai') || lower.includes('lỗi') || lower.includes('không được')) {
    return 'error'
  }
  if (lower.includes('mẹo') || lower.includes('tốt nhất')) {
    return 'success'
  }
  return 'info'
}

function parseTableTokens(tokens: Token[], startIdx: number): {
  headers: string[]
  rows: string[][]
  headerHtml: string[]
  rowHtml: string[][]
  endIdx: number
} {
  const headers: string[] = []
  const headerHtml: string[] = []
  const rows: string[][] = []
  const rowHtml: string[][] = []

  let i = startIdx + 1
  let inHead = false
  let currentRow: string[] = []
  let currentRowHtml: string[] = []

  while (i < tokens.length) {
    const token = tokens[i]
    if (!token) break

    if (token.type === 'table_close') {
      break
    }
    if (token.type === 'thead_open') {
      inHead = true
    } else if (token.type === 'thead_close') {
      inHead = false
    } else if (token.type === 'tr_open') {
      currentRow = []
      currentRowHtml = []
    } else if (token.type === 'tr_close') {
      if (!inHead && currentRow.length > 0) {
        rows.push(currentRow)
        rowHtml.push(currentRowHtml)
      }
    } else if (token.type === 'th_open' || token.type === 'td_open') {
      const inlineToken = tokens[i + 1]
      const plain = inlineToken?.type === 'inline' ? stripPlainText([inlineToken]) : ''
      const html = inlineToken?.type === 'inline' ? renderTokens([inlineToken]) : ''
      if (inHead) {
        headers.push(plain)
        headerHtml.push(html)
      } else {
        currentRow.push(plain)
        currentRowHtml.push(html)
      }
      i += 2 // skip inline + close
    }

    i += 1
  }

  return { headers, rows, headerHtml, rowHtml, endIdx: i }
}

function looksLikeTreeDiagram(code: string): boolean {
  return /[│└├┌─]/.test(code)
}

export function parseLessonMarkdown(rawMarkdown: string): LoadedLesson {
  const { frontmatter, body } = parseFrontmatter(rawMarkdown)
  const tokens = md.parse(body, {})
  const slugger = createUniqueSlugger()

  const blocks: LessonBlock[] = []
  const toc: TocItem[] = []
  let htmlBuffer: Token[] = []

  let pendingLayer1 = false
  let pendingDiagram = false
  let inQuizSection = false
  let quizSlotInserted = false

  function flushHtml() {
    if (htmlBuffer.length === 0) return
    const html = renderTokens(htmlBuffer).trim()
    if (html) {
      blocks.push({ type: 'html', html })
    }
    htmlBuffer = []
  }

  let i = 0
  while (i < tokens.length) {
    const token = tokens[i]
    if (!token) {
      i += 1
      continue
    }

    // Headings h2 / h3 → extract TOC & anchor id
    if (token.type === 'heading_open' && (token.tag === 'h2' || token.tag === 'h3')) {
      flushHtml()
      const level = token.tag === 'h2' ? 2 : 3
      const inlineToken = tokens[i + 1]
      const text = inlineToken?.type === 'inline' ? stripPlainText([inlineToken]) : ''
      const html = inlineToken?.type === 'inline' ? renderTokens([inlineToken]) : ''
      const id = slugger(text)

      // Check if we're entering/exiting the Quiz section
      if (level === 2) {
        if (inQuizSection && !quizSlotInserted && frontmatter.quiz.length > 0) {
          blocks.push({ type: 'quiz-slot' })
          quizSlotInserted = true
        }
        inQuizSection = /\bquiz\b/i.test(text)
      }

      blocks.push({ type: 'heading', level, id, text, html })
      toc.push({ id, label: text, level })

      pendingLayer1 = false
      pendingDiagram = false

      i += 3 // skip inline + heading_close
      continue
    }

    // Replace boilerplate paragraph inside Quiz section with interactive Quiz component
    if (inQuizSection && token.type === 'paragraph_open') {
      const inlineToken = tokens[i + 1]
      const text = inlineToken?.type === 'inline' ? stripPlainText([inlineToken]) : ''
      if (frontmatter.quiz.length > 0 && /frontmatter|giao diện tự hiển thị/i.test(text)) {
        flushHtml()
        if (!quizSlotInserted) {
          blocks.push({ type: 'quiz-slot' })
          quizSlotInserted = true
        }
        i += 3 // skip inline + paragraph_close
        continue
      }
    }

    // Track labels right before code blocks (Lớp 1 / Đọc từ trái sang phải)
    if (token.type === 'paragraph_open') {
      const inlineToken = tokens[i + 1]
      if (inlineToken?.type === 'inline') {
        const text = stripPlainText([inlineToken])
        if (isLayer1Label(text)) {
          pendingLayer1 = true
          pendingDiagram = false
        } else if (isDiagramLabel(text)) {
          pendingDiagram = true
          pendingLayer1 = false
        }
      }
    }

    // Fenced code blocks → CodeBlock component
    if (token.type === 'fence') {
      flushHtml()
      const lang = (token.info ?? '').trim().split(/\s+/)[0] ?? ''
      const isDiagram = pendingDiagram || (!lang && looksLikeTreeDiagram(token.content))
      const highlightPlaceholders = pendingLayer1 && !isDiagram

      blocks.push({
        type: 'code',
        code: token.content.replace(/\n$/, ''),
        lang: isDiagram ? 'text' : lang || 'text',
        highlightPlaceholders,
        isDiagram,
      })

      pendingLayer1 = false
      pendingDiagram = false
      i += 1
      continue
    }

    // Blockquotes → Stripe-style Callout
    if (token.type === 'blockquote_open') {
      flushHtml()
      const inner: Token[] = []
      i += 1
      let depth = 1
      while (i < tokens.length && depth > 0) {
        const innerToken = tokens[i]
        if (!innerToken) break
        if (innerToken.type === 'blockquote_open') depth += 1
        if (innerToken.type === 'blockquote_close') {
          depth -= 1
          if (depth === 0) break
        }
        inner.push(innerToken)
        i += 1
      }
      const plain = inner
        .filter((t) => t.type === 'inline')
        .map((t) => stripPlainText([t]))
        .join(' ')
      const variant = detectCalloutVariant(plain)
      blocks.push({
        type: 'callout',
        variant,
        html: renderTokens(inner),
      })
      i += 1 // past blockquote_close
      continue
    }

    // Tables → SyntaxBreakdown (for Layer 2 anatomy tables) or styled Table
    if (token.type === 'table_open') {
      flushHtml()
      const parsed = parseTableTokens(tokens, i)
      if (isBreakdownTable(parsed.headers)) {
        const breakdownRows: BreakdownRow[] = parsed.rowHtml.map((row) => ({
          part: row[0] ?? '',
          meaning: row[1] ?? '',
          required: row[2] ?? '',
          type: row[3] ?? '',
        }))
        blocks.push({
          type: 'breakdown',
          headers: parsed.headers,
          rows: breakdownRows,
          rawRows: parsed.rows,
        })
      } else {
        blocks.push({
          type: 'table',
          headers: parsed.headerHtml,
          rows: parsed.rowHtml,
        })
      }
      i = parsed.endIdx + 1
      continue
    }

    htmlBuffer.push(token)
    i += 1
  }

  flushHtml()

  // Fallback: if frontmatter has quiz items but no Quiz heading slot was placed
  if (!quizSlotInserted && frontmatter.quiz.length > 0) {
    blocks.push({ type: 'quiz-slot' })
  }

  return {
    frontmatter,
    blocks,
    toc,
    rawMarkdown,
  }
}
