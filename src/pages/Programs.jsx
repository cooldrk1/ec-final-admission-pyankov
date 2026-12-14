import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'

export default function Programs() {
  const { t } = useLang()
  const { programs, interests } = useContent()
  const [selected, setSelected] = useState(null)

  const shown = selected ? programs.filter((p) => p.tags.includes(selected)) : programs

  return (
    <>
      <PageHead title={t('nav.programs')} lead={t('programs.lead')} />
      <section className="section">
        <div className="container">
          <div className="chips" role="group" aria-label={t('programs.filter')}>
            <button
              className={selected === null ? 'chip chip--on' : 'chip'}
              onClick={() => setSelected(null)}
            >
              {t('action.all')}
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
