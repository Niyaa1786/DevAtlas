import { useDark, useToggle } from '@vueuse/core'

function safeStorage() {
  try {
    const testKey = '__devatlas_storage_test__'
    window.localStorage.setItem(testKey, '1')
    window.localStorage.removeItem(testKey)
    return window.localStorage
  } catch {
    return undefined
  }
}

const storage = typeof window !== 'undefined' ? safeStorage() : undefined

export function useTheme() {
  // Chỉ lưu duy nhất lựa chọn theme sáng/tối (không lưu bất kỳ trạng thái học tập nào).
  const isDark = useDark({
    selector: 'html',
    attribute: 'class',
    valueDark: 'dark',
    valueLight: '',
    initialValue: 'light',
    storageKey: 'devatlas-theme',
    storage,
  })

  const toggleDark = useToggle(isDark)

  return {
    isDark,
    toggleDark,
  }
}
