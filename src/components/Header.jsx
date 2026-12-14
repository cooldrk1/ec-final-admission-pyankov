import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import LangSwitch from './LangSwitch.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

// label — ключ из словаря (src/i18n/ui.js), текст подставляется на текущем языке
const links = [
  { to: '/programs', label: 'nav.programs' },
  { to: '/how-to-apply', label: 'nav.how' },
  { to: '/tuition', label: 'nav.tuition' },
  { to: '/calendar', label: 'nav.calendar' },
  { to: '/faq', label: 'nav.faq' },
]

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header__row">
        <Link to="/" className="logo" onClick={close}>
          <span className="logo__mark">E|C</span>
          <span className="logo__text">{t('header.logo')}</span>
        </Link>

        <div className="header__tools">
          <LangSwitch />
          <ThemeToggle labelToLight={t('header.themeToLight')} labelToDark={t('header.themeToDark')} />
          <button
            className="burger"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? t('header.menuClose') : t('header.menuOpen')}
          </button>
        </div>

        <nav id="main-nav" className={open ? 'nav nav--open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav__link" onClick={close}>
              {t(l.label)}
            </NavLink>
          ))}
          <Link to="/apply" className="btn btn--small" onClick={close}>
            {t('action.apply')}
          </Link>
        </nav>
      </div>
    </header>
  )
}
