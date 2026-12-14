import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="section">
      <div className="container notice">
        <h1>{t('notfound.title')}</h1>
        <p>{t('notfound.text')}</p>
        <Link to="/" className="btn">{t('action.toHome')}</Link>
      </div>
    </section>
  )
}
