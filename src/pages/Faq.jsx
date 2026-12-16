import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import Accordion from '../components/Accordion.jsx'
import FormField from '../components/FormField.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'
import { emailRe } from '../utils.js'

export default function Faq() {
  const { t } = useLang()
  const { faq, contacts } = useContent()
  const [data, setData] = useState({ name: '', email: '', question: '' })
  // В errors лежат ключи словаря, а не готовый текст: при смене языка ошибка переведётся сама
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const found = {}
    if (!data.name.trim()) found.name = 'faq.errName'
    if (!data.email.trim()) found.email = 'form.errEmail'
    else if (!emailRe.test(data.email.trim())) found.email = 'form.errEmailFormat'
    if (!data.question.trim()) found.question = 'faq.errQuestion'
    setErrors(found)
    if (Object.keys(found).length === 0) setSent(true) // TODO: отправка через Formspree/EmailJS
  }

  return (
    <>
      <PageHead title={t('nav.faq')} lead={t('faq.lead')} />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section__title">{t('faq.questions')}</h2>
            <Accordion items={faq} />
          </div>
          <div>
            <h2 className="section__title">{t('faq.contacts')}</h2>
            <p>{contacts.address}</p>
            {contacts.hours && <p>{contacts.hours}</p>}
            <p><a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a></p>
            {contacts.admissionPhones.map((p) => (
              <p key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></p>
            ))}
            {contacts.email && <p><a href={`mailto:${contacts.email}`}>{contacts.email}</a></p>}

            <h2 className="section__title">{t('faq.ask')}</h2>
            {sent ? (
              <p className="notice__ok">{t('faq.sent')}</p>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <FormField label={t('faq.name')} name="name" value={data.name} onChange={onChange} error={errors.name && t(errors.name)} />
                <FormField label={t('form.email')} name="email" type="email" value={data.email} onChange={onChange} error={errors.email && t(errors.email)} />
                <FormField label={t('faq.question')} name="question" as="textarea" value={data.question} onChange={onChange} error={errors.question && t(errors.question)} />
                <button type="submit" className="btn">{t('faq.send')}</button>
                <p className="form__note">{t('form.demo')}</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
