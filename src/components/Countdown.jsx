import { useEffect, useState } from 'react'

function split(ms) {
  const total = Math.max(0, Math.floor(ms / 1000))
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

// props: target (ISO-строка), label (подпись)
export default function Countdown({ target, label }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const t = split(new Date(target).getTime() - now)
  const cells = [
    ['дней', t.days],
    ['часов', t.hours],
    ['минут', t.minutes],
    ['секунд', t.seconds],
  ]

  return (
    <div className="countdown" role="timer" aria-label={label}>
      <p className="countdown__label">{label}</p>
      <div className="countdown__row">
        {cells.map(([name, value]) => (
          <div key={name} className="countdown__cell">
            <span className="countdown__num">{String(value).padStart(2, '0')}</span>
            <span className="countdown__name">{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
