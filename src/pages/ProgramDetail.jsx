import { Link, useParams } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import { programs, common } from '../data/programs.js'
import { tasks } from '../data/tasks.js'
import MiniTask from '../components/MiniTask.jsx'

export default function ProgramDetail() {
  const { id } = useParams()
  const program = programs.find((p) => p.id === id)

  if (!program) {
    return (
      <section className="section">
        <div className="container">
          <h1>Направление не найдено</h1>
          <p>Такого направления нет. Выберите одно из списка.</p>
          <Link to="/programs" className="btn">К списку направлений</Link>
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

            <h2 className="section__title">Чему научитесь</h2>
            <ul className="highlights">
              {program.highlights.map((h) => (
                <li key={h.title}>
                  <strong>{h.title}.</strong> {h.text}
                </li>
              ))}
            </ul>

            {tasks[program.id] && (
              <>
                <h2 className="section__title">Попробуйте сами</h2>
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
            <p className="detail__row"><span>Срок обучения</span>{common.duration}</p>
            <p className="detail__row"><span>Практика</span>{common.practice} программы</p>
            <p className="detail__row"><span>Формат</span>{common.format}</p>
            <p className="detail__row"><span>Диплом</span>{common.diploma}</p>
            <Link to={`/apply?program=${program.id}`} className="btn">
              Подать заявку на это направление
            </Link>
          </aside>
          </div>

          <h2 className="section__title">Учебный план</h2>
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

          <h2 className="section__title">Кем можно работать</h2>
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
