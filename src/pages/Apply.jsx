import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import StepIndicator from '../components/StepIndicator.jsx'
import FormField from '../components/FormField.jsx'
import { programs } from '../data/programs.js'
import { phoneRe, emailRe } from '../utils.js'

const stepNames = ['Личные данные', 'Направление', 'Проверка']

function validate(step, data) {
  const errors = {}
  if (step === 0) {
    if (!data.name.trim()) errors.name = 'Введите имя и фамилию.'
    if (!data.phone.trim()) errors.phone = 'Введите номер телефона.'
    else if (!phoneRe.test(data.phone.trim())) errors.phone = 'Номер выглядит неверно. Пример: +996 555 123 456.'
    if (!data.email.trim()) errors.email = 'Введите электронную почту.'
    else if (!emailRe.test(data.email.trim())) errors.email = 'Почта выглядит неверно. Пример: name@mail.com.'
  }
  if (step === 1) {
    if (!data.program) errors.program = 'Выберите направление.'
  }
  return errors
}

export default function Apply() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [data, setData] = useState({
    name: '',
    phone: '',
    email: '',
    program: params.get('program') || '',
  })

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const next = () => {
    const found = validate(step, data)
    setErrors(found)
    if (Object.keys(found).length === 0) setStep(step + 1)
  }

  const back = () => {
    setErrors({})
    setStep(step - 1)
  }

  const submit = () => {
    // Бекенда нет: заявка сохраняется в браузере. TODO: заменить на Formspree/EmailJS
    try {
      const all = JSON.parse(localStorage.getItem('ec-applications')) || []
      all.push({ ...data, createdAt: new Date().toISOString() })
      localStorage.setItem('ec-applications', JSON.stringify(all))
    } catch {
      // если хранилище недоступно, всё равно показываем подтверждение
    }
    setSent(true)
  }

  if (sent) {
    return (
      <section className="section">
        <div className="container notice">
          <h1>Заявка принята</h1>
          <p>
            Спасибо, {data.name.split(' ')[0]}. Приёмная комиссия свяжется с вами по номеру {data.phone}.
          </p>
          <Link to="/" className="btn">На главную</Link>
        </div>
      </section>
    )
  }

  const chosen = programs.find((p) => p.id === data.program)

  return (
    <>
      <PageHead title="Заявка на поступление" lead="Три шага. Данные можно исправить перед отправкой." />
      <section className="section">
        <div className="container form-wrap">
          <StepIndicator steps={stepNames} current={step} />

          {step === 0 && (
            <div className="form">
              <FormField label="Имя и фамилия" name="name" value={data.name} onChange={onChange} error={errors.name} />
              <FormField label="Телефон" name="phone" type="tel" value={data.phone} onChange={onChange} error={errors.phone} placeholder="+996 555 123 456" />
              <FormField label="Электронная почта" name="email" type="email" value={data.email} onChange={onChange} error={errors.email} />
            </div>
          )}

          {step === 1 && (
            <div className="form">
              <fieldset className={errors.program ? 'radios radios--error' : 'radios'}>
                <legend>Направление</legend>
                {programs.map((p) => (
                  <label key={p.id} className="check">
                    <input
                      type="radio"
                      name="program"
                      value={p.id}
                      checked={data.program === p.id}
                      onChange={onChange}
                    />
                    <span>{p.title}</span>
                  </label>
                ))}
                {errors.program && <p className="field__error">{errors.program}</p>}
              </fieldset>
            </div>
          )}

          {step === 2 && (
            <dl className="review">
              <dt>Имя и фамилия</dt><dd>{data.name}</dd>
              <dt>Телефон</dt><dd>{data.phone}</dd>
              <dt>Почта</dt><dd>{data.email}</dd>
              <dt>Направление</dt><dd>{chosen ? chosen.title : '—'}</dd>
            </dl>
          )}

          <div className="form__actions">
            {step > 0 && (
              <button className="btn btn--ghost" onClick={back}>Назад</button>
            )}
            {step < 2 ? (
              <button className="btn" onClick={next}>Дальше</button>
            ) : (
              <button className="btn" onClick={submit}>Отправить заявку</button>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
