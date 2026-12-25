import type { CourseCheatsheet } from '@/types/content'

// Tự động đăng ký mọi cheatsheet.ts trong src/content/<track>/<category>/<course>/
const rawCheatsheetModules = import.meta.glob<{ default: CourseCheatsheet }>(
  '../content/*/*/*/cheatsheet.ts',
  { eager: false },
)

const cheatsheetCache = new Map<string, CourseCheatsheet>()

function cheatsheetKey(track: string, category: string, course: string): string {
  return `${track}/${category}/${course}`
}

export async function loadCheatsheet(
  track: string,
  category: string,
  course: string,
): Promise<CourseCheatsheet | null> {
  const key = cheatsheetKey(track, category, course)
  const cached = cheatsheetCache.get(key)
  if (cached) return cached

  const modulePath = `../content/${track}/${category}/${course}/cheatsheet.ts`
  const loader = rawCheatsheetModules[modulePath]
  if (!loader) return null

  const mod = await loader()
  cheatsheetCache.set(key, mod.default)
  return mod.default
}

export function hasCheatsheet(track: string, category: string, course: string): boolean {
  const modulePath = `../content/${track}/${category}/${course}/cheatsheet.ts`
  return modulePath in rawCheatsheetModules
}
