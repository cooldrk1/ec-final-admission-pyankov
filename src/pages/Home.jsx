import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge.jsx'
import Countdown from '../components/Countdown.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import LaptopPromo from '../components/LaptopPromo.jsx'
import { admission } from '../data/deadlines.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'
import { formatDate } from '../utils.js'

export default function Home() {
  const { t, lang } = useLang()
  const { programs, common, steps, events } = useContent()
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
            <h1 className="hero__title">{t('home.title')}</h1>
            <p className="hero__lead">{t('home.lead')}</p>
            <div className="hero__actions">
              <Link to="/apply" className="btn">{t('action.apply')}</Link>
              <Link to="/programs" className="btn btn--ghost">{t('home.choose')}</Link>
            </div>
          </div>
          <Countdown
            target={target}
            label={isOpen ? t('countdown.untilClose') : t('countdown.untilOpen')}
          />
        </div>
      </section>

      <section className="facts">
        <div className="container facts__row">
          <p><strong>{admission.seats}</strong> {t('facts.seats')}</p>
          <p><strong>{common.duration}</strong> {t('facts.study')}</p>
          <p><strong>{common.practice}</strong> {t('facts.practice')}</p>
          <p>{t('facts.start')} <strong>{formatDate(admission.startDate, lang)}</strong></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">{t('home.programs')}</h2>
          <div className="grid">
            {programs.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
          <p className="section__more">
            <Link to="/programs" className="btn btn--ghost">{t('home.compare')}</Link>
          </p>
        </div>
      </section>

      <LaptopPromo />

      <section className="section section--tint">
        <div className="container">
          <h2 className="section__title">{t('home.how')}</h2>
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
          <h2 className="section__title">{t('home.dates')}</h2>
          <ul className="datelist">
            {nextEvents.map((e) => (
              <li key={e.id} className="datelist__item">
                <span className="datelist__date">{formatDate(e.date, lang)}</span>
                <span>{e.title}</span>
              </li>
            ))}
          </ul>
          <p className="section__more">
            <Link to="/calendar" className="card__link">{t('home.allDates')}</Link>
          </p>
        </div>
      </section>
    </>
  )
}
