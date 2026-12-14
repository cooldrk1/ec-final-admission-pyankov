import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'
import { formatDate } from '../utils.js'

// id фильтров не зависят от языка, подписи берём из словаря
const filters = [
  { id: 'all', label: 'action.all' },
  { id: 'upcoming', label: 'calendar.upcoming' },
  { id: 'past', label: 'calendar.past' },
]

export default function Calendar() {
  const { t, lang } = useLang()
  const { events } = useContent()
  const [filter, setFilter] = useState('upcoming')
  const now = Date.now()

  const shown = events
    .filter((e) => {
      const isPast = new Date(e.date).getTime() < now
      if (filter === 'upcoming') return !isPast
      if (filter === 'past') return isPast
      return true
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))

  return (
    <>
      <PageHead title={t('calendar.title')} lead={t('calendar.lead')} />
      <section className="section">
        <div className="container">
          <div className="chips" role="group" aria-label={t('calendar.filter')}>
            {filters.map((f) => (
              <button
                key={f.id}
                className={filter === f.id ? 'chip chip--on' : 'chip'}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {t(f.label)}
              </button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p>{t('calendar.empty')}</p>
          ) : (
            <ul className="datelist">
              {shown.map((e) => (
                <li key={e.id} className="datelist__item">
                  <span className="datelist__date">{formatDate(e.date, lang)}</span>
                  <span>{e.title}</span>
                  <span className="tag">{e.type}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
