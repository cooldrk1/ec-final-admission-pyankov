import { Link, useParams } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import MiniTask from '../components/MiniTask.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'

export default function ProgramDetail() {
  const { id } = useParams()
  const { t } = useLang()
  const { programs, common, tasks } = useContent()
  const program = programs.find((p) => p.id === id)

  if (!program) {
    return (
      <section className="section">
        <div className="container">
          <h1>{t('detail.notFoundTitle')}</h1>
          <p>{t('detail.notFoundText')}</p>
          <Link to="/programs" className="btn">{t('detail.toList')}</Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <PageHead title={program.title} lead={program.short} tint={program.tint} ink={program.ink} />
      <section className="section">
        <div className="container">
          <div className="detail">
            <div>
              <p>{program.description}</p>

              <h2 className="section__title">{t('detail.learn')}</h2>
              <ul className="highlights">
                {program.highlights.map((h) => (
                  <li key={h.title}>
                    <strong>{h.title}.</strong> {h.text}
                  </li>
                ))}
              </ul>

              {tasks[program.id] && (
                <>
                  <h2 className="section__title">{t('detail.try')}</h2>
                  <MiniTask
                    key={program.id}
                    task={tasks[program.id]}
                    color={program.color}
                    tint={program.tint}
                    ink={program.ink}
                  />
                </>
              )}
            </div>
            <aside className="detail__aside" style={{ borderColor: program.color }}>
              <p className="detail__row"><span>{t('detail.term')}</span>{common.duration}</p>
              <p className="detail__row"><span>{t('detail.practice')}</span>{t('detail.practiceValue', { value: common.practice })}</p>
              <p className="detail__row"><span>{t('detail.format')}</span>{common.format}</p>
              <p className="detail__row"><span>{t('detail.diploma')}</span>{common.diploma}</p>
              <Link to={`/apply?program=${program.id}`} className="btn">
                {t('action.applyHere')}
              </Link>
            </aside>
          </div>

          <h2 className="section__title">{t('detail.plan')}</h2>
          <div className="curriculum">
            {program.curriculum.map((sem) => (
              <div key={sem.name} className="curriculum__sem" style={{ borderTopColor: program.color }}>
                <p className="curriculum__name">{sem.name}: {sem.title}</p>
                <ul>
                  {sem.subjects.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="section__title">{t('detail.careers')}</h2>
          <ul className="tags">
            {program.careers.map((c) => (
              <li key={c} className="tag" style={{ background: program.tint, color: program.ink }}>{c}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
