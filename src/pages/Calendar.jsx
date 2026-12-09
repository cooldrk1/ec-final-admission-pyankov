import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import { events } from '../data/deadlines.js'
import { formatDate } from '../utils.js'

const filters = [
  { id: 'all', label: 'Все' },
  { id: 'upcoming', label: 'Будущие' },
  { id: 'past', label: 'Прошедшие' },
]

export default function Calendar() {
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
      <PageHead title="Календарь приёма" lead="Дедлайны, экзамены и дни открытых дверей." />
      <section className="section">
        <div className="container">
          <div className="chips" role="group" aria-label="Фильтр событий">
            {filters.map((f) => (
              <button
                key={f.id}
                className={filter === f.id ? 'chip chip--on' : 'chip'}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p>В этой категории пока нет событий.</p>
          ) : (
            <ul className="datelist">
              {shown.map((e) => (
                <li key={e.id} className="datelist__item">
                  <span className="datelist__date">{formatDate(e.date)}</span>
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
