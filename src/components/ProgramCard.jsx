import { Link } from 'react-router-dom'

// props: program — объект из data/programs.js (цвета направления берутся из него)
export default function ProgramCard({ program }) {
  const colors = { '--tint': program.tint, '--ink': program.ink, '--accent': program.color }

  return (
    <article className="card" style={colors}>
      <span className="card__dot" aria-hidden="true" />
      <h3 className="card__title">{program.title}</h3>
      <p className="card__text">{program.short}</p>
      <p className="card__meta">Срок обучения: {program.duration}</p>
      <Link to={`/programs/${program.id}`} className="card__link">
        Подробнее о направлении
      </Link>
    </article>
  )
}
