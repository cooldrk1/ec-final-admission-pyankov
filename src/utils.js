// Локали для дат и чисел: русский, кыргызский, английский
const locales = { ru: 'ru-RU', ky: 'ky-KG', en: 'en-GB' }

// Названия месяцев по-кыргызски: стандартный формат браузера ставит год вперёд, это непривычно
const kyMonths = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']

export function formatDate(iso, lang = 'ru') {
  const date = new Date(iso)
  if (lang === 'ky') return `${date.getDate()}-${kyMonths[date.getMonth()]} ${date.getFullYear()}-ж.`
  return date.toLocaleDateString(locales[lang] ?? 'ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatPrice(n, lang = 'ru') {
  return n.toLocaleString(locales[lang] ?? 'ru-RU')
}

export const phoneRe = /^\+?[0-9\s()-]{9,16}$/
export const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
