import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/programs', label: 'Направления' },
  { to: '/how-to-apply', label: 'Как поступить' },
  { to: '/tuition', label: 'Стоимость' },
  { to: '/calendar', label: 'Календарь' },
  { to: '/faq', label: 'Вопросы и контакты' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header__row">
        <Link to="/" className="logo" onClick={close}>
          <span className="logo__mark">E|C</span>
          <span className="logo__text">Приёмная комиссия</span>
        </Link>

        <button
          className="burger"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Закрыть' : 'Меню'}
        </button>

        <nav id="main-nav" className={open ? 'nav nav--open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav__link" onClick={close}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/apply" className="btn btn--small" onClick={close}>
            Подать заявку
          </Link>
        </nav>
      </div>
    </header>
  )
}
