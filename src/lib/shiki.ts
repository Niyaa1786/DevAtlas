import type { HighlighterCore } from 'shiki/core'

const LANG_ALIASES: Record<string, string> = {
  typescript: 'ts',
  javascript: 'js',
  shell: 'bash',
  sh: 'bash',
  zsh: 'bash',
}

let highlighterPromise: Promise<HighlighterCore> | null = null

async function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
        import('shiki/core'),
        import('shiki/engine/javascript'),
      ])

      return createHighlighterCore({
        themes: [import('@shikijs/themes/github-dark-default')],
        langs: [
          import('@shikijs/langs/typescript'),
          import('@shikijs/langs/tsx'),
          import('@shikijs/langs/javascript'),
          import('@shikijs/langs/jsx'),
          import('@shikijs/langs/vue'),
          import('@shikijs/langs/html'),
          import('@shikijs/langs/css'),
          import('@shikijs/langs/json'),
          import('@shikijs/langs/bash'),
        ],
        engine: createJavaScriptRegexEngine(),
      })
    })()
  }
  return highlighterPromise
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Thay thế tạm các placeholder `<placeholderName>` bằng sentinel an toàn trước khi
 * đưa vào Shiki (để kể cả `axios.get<<DataType>>` cũng được highlight đúng cú pháp TS),
 * sau đó gắn lại `<span class="code-placeholder">&lt;placeholderName&gt;</span>`.
 */
function preparePlaceholders(code: string): {
  transformed: string
  placeholders: string[]
} {
  const placeholders: string[] = []
  const transformed = code.replace(/<([a-zA-Z][a-zA-Z0-9]*)>/g, (_match, name: string) => {
    const token = `__DEVATLAS_PH_${placeholders.length}__`
    placeholders.push(`<${name}>`)
    return token
  })
  return { transformed, placeholders }
}

function restorePlaceholders(html: string, placeholders: string[]): string {
  let out = html
  placeholders.forEach((raw, idx) => {
    const token = `__DEVATLAS_PH_${idx}__`
    out = out.replaceAll(
      token,
      `<span class="code-placeholder">${escapeHtml(raw)}</span>`,
    )
  })
  return out
}

export function normalizeLang(lang: string): string {
  const clean = lang.trim().toLowerCase()
  if (!clean) return 'text'
  return LANG_ALIASES[clean] ?? clean
}

export function getLangLabel(lang: string, isDiagram?: boolean): string {
  if (isDiagram) return 'Sơ đồ'
  const clean = lang.trim().toLowerCase()
  const labels: Record<string, string> = {
    ts: 'TypeScript',
    typescript: 'TypeScript',
    tsx: 'TSX',
    js: 'JavaScript',
    javascript: 'JavaScript',
    jsx: 'JSX',
    vue: 'Vue',
    html: 'HTML',
    css: 'CSS',
    json: 'JSON',
    bash: 'Terminal',
    sh: 'Terminal',
    shell: 'Terminal',
    text: 'Text',
    plaintext: 'Text',
  }
  return labels[clean] ?? (clean ? clean.toUpperCase() : 'Code')
}

export async function highlightCode(
  code: string,
  lang: string,
  options?: { highlightPlaceholders?: boolean },
): Promise<string> {
  const trimmed = code.replace(/\n$/, '')
  const normalized = normalizeLang(lang)

  if (normalized === 'text' || normalized === 'plaintext') {
    const escaped = escapeHtml(trimmed)
    return `<pre class="shiki"><code>${escaped}</code></pre>`
  }

  const highlighter = await getHighlighter()
  const loaded = highlighter.getLoadedLanguages()
  const targetLang = loaded.includes(normalized) ? normalized : 'text'

  if (options?.highlightPlaceholders && targetLang !== 'text') {
    const { transformed, placeholders } = preparePlaceholders(trimmed)
    if (placeholders.length > 0) {
      const html = highlighter.codeToHtml(transformed, {
        lang: targetLang,
        theme: 'github-dark-default',
      })
      return restorePlaceholders(html, placeholders)
    }
  }

  return highlighter.codeToHtml(trimmed, {
    lang: targetLang,
    theme: 'github-dark-default',
  })
}
