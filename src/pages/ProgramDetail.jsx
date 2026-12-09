import { Link, useParams } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import { programs } from '../data/programs.js'
import { pricePerYear, currency } from '../data/tuition.js'
import { formatPrice } from '../utils.js'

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
      <PageHead title={program.title} lead={program.short} />
      <section className="section">
        <div className="container detail">
          <div>
            <p>{program.description}</p>
            <h2 className="section__title">Чему научитесь</h2>
            <ul className="list">
              {program.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <h2 className="section__title">Кем можно работать</h2>
            <ul className="list">
              {program.careers.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <aside className="detail__aside">
            <p className="detail__row"><span>Срок обучения</span>{program.duration}</p>
            <p className="detail__row">
              <span>Стоимость в год</span>
              {formatPrice(pricePerYear[program.id])} {currency}
            </p>
            <Link to={`/apply?program=${program.id}`} className="btn">
              Подать заявку на это направление
            </Link>
          </aside>
        </div>
      </section>
    </>
  )
}
