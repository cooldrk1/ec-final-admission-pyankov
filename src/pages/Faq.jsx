import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import Accordion from '../components/Accordion.jsx'
import FormField from '../components/FormField.jsx'
import { faq, contacts } from '../data/faq.js'
import { emailRe } from '../utils.js'

export default function Faq() {
  const [data, setData] = useState({ name: '', email: '', question: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const found = {}
    if (!data.name.trim()) found.name = 'Введите имя.'
    if (!data.email.trim()) found.email = 'Введите электронную почту.'
    else if (!emailRe.test(data.email.trim())) found.email = 'Почта выглядит неверно. Пример: name@mail.com.'
    if (!data.question.trim()) found.question = 'Напишите ваш вопрос.'
    setErrors(found)
    if (Object.keys(found).length === 0) setSent(true) // TODO: отправка через Formspree/EmailJS
  }

  return (
    <>
      <PageHead title="Вопросы и контакты" lead="Ответы на частые вопросы и способы связаться с приёмной комиссией." />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section__title">Частые вопросы</h2>
            <Accordion items={faq} />
          </div>
          <div>
            <h2 className="section__title">Контакты</h2>
            <p>{contacts.address}</p>
            {contacts.hours && <p>{contacts.hours}</p>}
            <p><a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a></p>
            {contacts.admissionPhones.map((p) => (
              <p key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></p>
            ))}
            {contacts.email && <p><a href={`mailto:${contacts.email}`}>{contacts.email}</a></p>}

            <h2 className="section__title">Задать вопрос</h2>
            {sent ? (
              <p className="notice__ok">Вопрос отправлен. Мы ответим на указанную почту.</p>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <FormField label="Имя" name="name" value={data.name} onChange={onChange} error={errors.name} />
                <FormField label="Электронная почта" name="email" type="email" value={data.email} onChange={onChange} error={errors.email} />
                <FormField label="Вопрос" name="question" as="textarea" value={data.question} onChange={onChange} error={errors.question} />
                <button type="submit" className="btn">Отправить вопрос</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
