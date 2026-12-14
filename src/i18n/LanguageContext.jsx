import { createContext, useContext, useEffect, useState } from 'react'
import { ui, languages } from './ui.js'

const KEY = 'ec-lang'
const LanguageContext = createContext(null)

// Какой язык показать первым: сохранённый выбор, иначе русский
function loadLanguage() {
  try {
    const saved = localStorage.getItem(KEY)
    if (languages.some((l) => l.code === saved)) return saved
  } catch {
    // хранилище недоступно: остаёмся на русском
  }
  return 'ru'
}

// Оборачивает приложение: даёт текущий язык и функцию t() для перевода по ключу
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(loadLanguage)

  // t('docs.progress', { done: 2, total: 6 }) подставляет значения вместо {done} и {total}
  const t = (key, vars) => {
    let text = ui[lang][key] ?? ui.ru[key] ?? key
    if (vars) {
      for (const name of Object.keys(vars)) {
        text = text.replaceAll(`{${name}}`, vars[name])
      }
    }
    return text
  }

  const choose = (code) => {
    setLang(code)
    try {
      localStorage.setItem(KEY, code)
    } catch {
      // выбор просто не запомнится
    }
  }

  // Язык страницы, заголовок вкладки и описание меняются вместе с языком
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui[lang]['meta.title']
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang]['meta.description'])
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang: choose, t }}>{children}</LanguageContext.Provider>
}

export function useLang() {
  return useContext(LanguageContext)
}
