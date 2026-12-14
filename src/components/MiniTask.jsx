import { useState } from 'react'

// props: task — задача из data/tasks.js; color, tint, ink — цвета направления
export default function MiniTask({ task, color, tint, ink }) {
  const [picked, setPicked] = useState(null)
  const answered = picked !== null
  const correct = picked === task.answer

  return (
    <div className="task" style={{ borderColor: color, background: tint, color: ink }}>
      <h3 className="task__title">{task.title}</h3>
      <p className="task__question">{task.question}</p>
      {task.code && (
        <pre className="task__code">
          <code>{task.code}</code>
        </pre>
      )}
      <ul className="task__options">
        {task.options.map((o) => (
          <li key={o.id}>
            <button
              type="button"
              className={
                'task__option' +
                (o.mono ? ' task__option--mono' : '') +
                (picked === o.id ? ' is-picked' : '')
              }
              style={o.sample}
              aria-pressed={picked === o.id}
              onClick={() => setPicked(o.id)}
            >
              {o.text}
            </button>
          </li>
        ))}
      </ul>
      <div className="task__result" role="status">
        {answered && correct && (
          <p>
            <strong>Верно!</strong> {task.explain}
          </p>
        )}
        {answered && !correct && (
          <>
            <p>
              <strong>Пока нет.</strong> Попробуйте другой вариант.
            </p>
            <button type="button" className="btn btn--ghost btn--small" onClick={() => setPicked(task.answer)}>
              Показать ответ
            </button>
          </>
        )}
      </div>
      <p className="task__note">Это знакомство с направлением, а не вступительный экзамен.</p>
    </div>
  )
}
