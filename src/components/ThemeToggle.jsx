import { useEffect, useState } from 'react'

const KEY = 'ec-theme'

// Тема лежит в атрибуте data-theme на <html>: его ставит скрипт в index.html до отрисовки
function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  )
}

// props: labelToLight, labelToDark — подписи кнопки для экранных читалок и подсказки
export default function ThemeToggle({
  labelToLight = 'Включить светлую тему',
  labelToDark = 'Включить тёмную тему',
}) {
  const [theme, setTheme] = useState(currentTheme)
  const isDark = theme === 'dark'

  // Применяем тему к странице
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = () => {
    const next = isDark ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(KEY, next) // запоминаем только выбор человека
    } catch {
      // хранилище недоступно: тема просто не запомнится
    }
  }

  const label = isDark ? labelToLight : labelToDark

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
