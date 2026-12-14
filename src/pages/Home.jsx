import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge.jsx'
import Countdown from '../components/Countdown.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import LaptopPromo from '../components/LaptopPromo.jsx'
import { admission, events } from '../data/deadlines.js'
import { programs, common } from '../data/programs.js'
import { steps } from '../data/documents.js'
import { formatDate } from '../utils.js'

export default function Home() {
  const now = Date.now()
  const isOpen =
    now >= new Date(admission.opensAt).getTime() && now <= new Date(admission.closesAt).getTime()
  const target = isOpen ? admission.closesAt : admission.opensAt
  const nextEvents = events
    .filter((e) => new Date(e.date).getTime() >= now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <StatusBadge isOpen={isOpen} />
            <h1 className="hero__title">Поступай в Инженерный колледж</h1>
            <p className="hero__lead">
              Пять направлений, один список документов и онлайн-заявка, которую можно отправить с
              телефона за несколько минут.
            </p>
            <div className="hero__actions">
              <Link to="/apply" className="btn">Подать заявку</Link>
              <Link to="/programs" className="btn btn--ghost">Выбрать направление</Link>
            </div>
          </div>
          <Countdown
            target={target}
            label={isOpen ? 'До конца приёма документов' : 'До начала приёма документов'}
          />
        </div>
      </section>

      <section className="facts">
        <div className="container facts__row">
          <p><strong>{admission.seats}</strong> мест</p>
          <p><strong>{common.duration}</strong> обучения</p>
          <p><strong>{common.practice}</strong> практики</p>
          <p>Старт <strong>{formatDate(admission.startDate)}</strong></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Направления</h2>
          <div className="grid">
            {programs.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
          <p className="section__more">
            <Link to="/programs" className="btn btn--ghost">Сравнить направления</Link>
          </p>
        </div>
      </section>

      <LaptopPromo />

      <section className="section section--tint">
        <div className="container">
          <h2 className="section__title">Как поступить</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title} className="steps__item">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Ближайшие даты</h2>
          <ul className="datelist">
            {nextEvents.map((e) => (
              <li key={e.id} className="datelist__item">
                <span className="datelist__date">{formatDate(e.date)}</span>
                <span>{e.title}</span>
              </li>
            ))}
          </ul>
          <p className="section__more">
            <Link to="/calendar" className="card__link">Весь календарь приёма</Link>
          </p>
        </div>
      </section>
    </>
  )
}
