import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'

// props: program — объект из data/programs.js (цвета направления берутся из него)
export default function ProgramCard({ program }) {
  const { t } = useLang()
  const { common } = useContent()
  // Цвета направления передаём переменными: так тёмная тема может менять их в CSS
  const colors = { '--tint': program.tint, '--tint-ink': program.ink, '--accent': program.color }

  return (
    <article className="card" style={colors}>
      <span className="card__dot" aria-hidden="true" />
      <h3 className="card__title">{program.title}</h3>
      <p className="card__text">{program.short}</p>
      <p className="card__meta">{t('card.duration', { value: common.duration })}</p>
      <Link to={`/programs/${program.id}`} className="card__link">
        {t('card.more')}
      </Link>
    </article>
  )
}
