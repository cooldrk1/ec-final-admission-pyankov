import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import { programs, interests } from '../data/programs.js'

export default function Programs() {
  const [selected, setSelected] = useState(null)

  const shown = selected ? programs.filter((p) => p.tags.includes(selected)) : programs

  return (
    <>
      <PageHead
        title="Направления"
        lead="Выберите, что вам интересно, и мы покажем подходящие направления."
      />
      <section className="section">
        <div className="container">
          <div className="chips" role="group" aria-label="Фильтр по интересам">
            <button
              className={selected === null ? 'chip chip--on' : 'chip'}
              onClick={() => setSelected(null)}
            >
              Все
            </button>
            {interests.map((i) => (
              <button
                key={i.id}
                className={selected === i.id ? 'chip chip--on' : 'chip'}
                aria-pressed={selected === i.id}
                onClick={() => setSelected(i.id)}
              >
                {i.label}
              </button>
            ))}
          </div>
          <div className="grid">
            {shown.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
