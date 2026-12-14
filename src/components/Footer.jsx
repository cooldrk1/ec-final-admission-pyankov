import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'

export default function Footer() {
  const { t } = useLang()
  const { contacts } = useContent()

  return (
    <footer className="footer">
      <div className="container footer__row">
        <div>
          <p className="footer__title">{t('footer.college')}</p>
          <p>{contacts.address}</p>
          {contacts.hours && <p>{contacts.hours}</p>}
        </div>
        <div>
          <p className="footer__title">{t('footer.contact')}</p>
          <p>
            <a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a>
          </p>
          {contacts.admissionPhones.map((p) => (
            <p key={p}>
              <a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
            </p>
          ))}
          {contacts.email && (
            <p>
              <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
            </p>
          )}
        </div>
        <div>
          <p className="footer__title">{t('footer.pages')}</p>
          <p><Link to="/programs">{t('nav.programs')}</Link></p>
          <p><Link to="/apply">{t('action.apply')}</Link></p>
        </div>
      </div>
      <p className="container footer__note">{t('footer.note')}</p>
    </footer>
  )
}
