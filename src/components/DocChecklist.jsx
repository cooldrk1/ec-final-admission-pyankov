import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'

const KEY = 'ec-admission-docs'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export default function DocChecklist() {
  const { t } = useLang()
  const { documents } = useContent()
  const [done, setDone] = useState(load)

  // Сохраняем отметки при каждом изменении
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(done))
  }, [done])

  const toggle = (id) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return (
    <div className="checklist">
      <p className="checklist__count">{t('docs.progress', { done: done.length, total: documents.length })}</p>
      <ul className="checklist__list">
        {documents.map((d) => (
          <li key={d.id}>
            <label className="check">
              <input
                type="checkbox"
                checked={done.includes(d.id)}
                onChange={() => toggle(d.id)}
              />
              <span>{d.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
