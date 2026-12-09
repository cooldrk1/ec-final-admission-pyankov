import { Link } from 'react-router-dom'

// props: program — объект из data/programs.js
export default function ProgramCard({ program }) {
  return (
    <article className="card">
      <h3 className="card__title">{program.title}</h3>
      <p className="card__text">{program.short}</p>
      <p className="card__meta">Срок обучения: {program.duration}</p>
      <Link to={`/programs/${program.id}`} className="card__link">
        Подробнее о направлении
      </Link>
    </article>
  )
}
