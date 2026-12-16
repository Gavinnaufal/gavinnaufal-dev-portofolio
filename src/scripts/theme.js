const THEME_KEY = 'portfolio-theme'

let currentDark = false

const notifyThemeChange = () => {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('theme:change', { detail: { isDark: currentDark } }))
}

export function isDarkMode() {
  return currentDark
}

export function initTheme() {
  if (typeof window === 'undefined') return
  const saved = localStorage.getItem(THEME_KEY)
  currentDark = saved === 'dark'
  document.documentElement.classList.toggle('dark', currentDark)
  notifyThemeChange()
}

export function setTheme(dark) {
  if (typeof window === 'undefined') return
  currentDark = Boolean(dark)
  document.documentElement.classList.toggle('dark', currentDark)
  localStorage.setItem(THEME_KEY, currentDark ? 'dark' : 'light')
  notifyThemeChange()
}

export function toggleTheme() {
  setTheme(!currentDark)
}
