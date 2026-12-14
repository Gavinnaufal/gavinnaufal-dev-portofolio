import { ref } from 'vue'

const THEME_KEY = 'portfolio-theme'

const isDark = ref(false)

/**
 * Initialize theme state from localStorage and sync the root `dark` class.
 */
export function initTheme() {
  if (typeof window === 'undefined') return
  const saved = localStorage.getItem(THEME_KEY)
  const dark = saved === 'dark'
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
}

/**
 * Explicitly set the active theme (`true` for dark, `false` for light).
 */
export function setTheme(dark) {
  if (typeof window === 'undefined') return
  isDark.value = Boolean(dark)
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem(THEME_KEY, isDark.value ? 'dark' : 'light')
}

/**
 * Toggle between light and dark themes.
 */
export function toggleTheme() {
  setTheme(!isDark.value)
}

export { isDark }

/**
 * Composable for managing application light/dark theme state.
 */
export function useTheme() {
  return {
    isDark,
    initTheme,
    setTheme,
    toggleTheme,
  }
}
