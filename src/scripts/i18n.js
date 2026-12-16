import idLocale from '@/data/locales/id.json'
import enLocale from '@/data/locales/en.json'

const LANG_KEY = 'portfolio-lang'

export const LOCALES = {
  id: idLocale,
  en: enLocale,
}

let currentLang = 'id'

const getNestedValue = (obj, path) => {
  return path.split('.').reduce((acc, part) => {
    if (acc === undefined || acc === null) return undefined
    const index = Number(part)
    return Array.isArray(acc) && !Number.isNaN(index) ? acc[index] : acc[part]
  }, obj)
}

export function getLanguage() {
  return currentLang
}

export function t(path, lang = currentLang) {
  const dict = LOCALES[lang] || LOCALES.id
  return getNestedValue(dict, path)
}

const setFormattedBoldText = (el, rawText) => {
  el.textContent = ''
  const parts = rawText.split(/(\*\*[^*]+\*\*)/g)
  parts.forEach((part) => {
    if (!part) return
    if (part.startsWith('**') && part.endsWith('**')) {
      const strong = document.createElement('strong')
      strong.className = 'font-semibold text-chalk'
      strong.textContent = part.slice(2, -2)
      el.appendChild(strong)
    } else {
      el.appendChild(document.createTextNode(part))
    }
  })
}

export function applyTranslations(lang = currentLang) {
  if (typeof document === 'undefined') return
  const dict = LOCALES[lang] || LOCALES.id

  document.documentElement.lang = lang

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')
    if (!key) return
    const value = getNestedValue(dict, key)
    if (typeof value === 'string') {
      el.textContent = value
    }
  })

  document.querySelectorAll('[data-i18n-rich]').forEach((el) => {
    const key = el.getAttribute('data-i18n-rich')
    if (!key) return
    const value = getNestedValue(dict, key)
    if (typeof value === 'string') {
      setFormattedBoldText(el, value)
    }
  })

  window.dispatchEvent(new CustomEvent('lang:change', { detail: { lang, dict } }))
}

export function setLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id'
  if (typeof window !== 'undefined') {
    localStorage.setItem(LANG_KEY, currentLang)
  }
  applyTranslations(currentLang)
}

export function toggleLanguage() {
  setLanguage(currentLang === 'id' ? 'en' : 'id')
}

export function initI18n() {
  if (typeof window === 'undefined') return
  const saved = localStorage.getItem(LANG_KEY)
  currentLang = saved === 'en' ? 'en' : 'id'
  applyTranslations(currentLang)
}
