import { Link } from 'react-router-dom'
import { contacts } from '../data/faq.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div>
          <p className="footer__title">Инженерный колледж</p>
          <p>{contacts.address}</p>
          {contacts.hours && <p>{contacts.hours}</p>}
        </div>
        <div>
          <p className="footer__title">Связаться</p>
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
          <p className="footer__title">Страницы</p>
          <p><Link to="/programs">Направления</Link></p>
          <p><Link to="/apply">Подать заявку</Link></p>
        </div>
      </div>
      <p className="container footer__note">
        Учебный проект. Данные взяты с college.edu.kg, часть информации ещё уточняется (TODO).
      </p>
    </footer>
  )
}
