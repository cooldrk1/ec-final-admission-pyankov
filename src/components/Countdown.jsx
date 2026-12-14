import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'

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
  const { t } = useLang()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const left = split(new Date(target).getTime() - now)
  const cells = [
    ['days', left.days],
    ['hours', left.hours],
    ['minutes', left.minutes],
    ['seconds', left.seconds],
  ]

  return (
    <div className="countdown" role="timer" aria-label={label}>
      <p className="countdown__label">{label}</p>
      <div className="countdown__row">
        {cells.map(([id, value]) => (
          <div key={id} className="countdown__cell">
            <span className="countdown__num">{String(value).padStart(2, '0')}</span>
            <span className="countdown__name">{t(`countdown.${id}`)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
