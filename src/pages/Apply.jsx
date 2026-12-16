import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import StepIndicator from '../components/StepIndicator.jsx'
import FormField from '../components/FormField.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'
import { phoneRe, emailRe } from '../utils.js'

// Возвращает ключи словаря с ошибками: текст подставляется при показе, на текущем языке
function validate(step, data) {
  const errors = {}
  if (step === 0) {
    if (!data.name.trim()) errors.name = 'apply.errName'
    if (!data.phone.trim()) errors.phone = 'apply.errPhone'
    else if (!phoneRe.test(data.phone.trim())) errors.phone = 'apply.errPhoneFormat'
    if (!data.email.trim()) errors.email = 'form.errEmail'
    else if (!emailRe.test(data.email.trim())) errors.email = 'form.errEmailFormat'
  }
  if (step === 1) {
    if (!data.program) errors.program = 'apply.errProgram'
  }
  return errors
}

export default function Apply() {
  const { t } = useLang()
  const { programs } = useContent()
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

  const stepNames = [t('apply.step1'), t('apply.step2'), t('apply.step3')]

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
          <h1>{t('apply.doneTitle')}</h1>
          <p>{t('apply.doneText', { name: data.name.split(' ')[0] })}</p>
          <Link to="/" className="btn">{t('action.toHome')}</Link>
        </div>
      </section>
    )
  }

  const chosen = programs.find((p) => p.id === data.program)

  return (
    <>
      <PageHead title={t('apply.title')} lead={t('apply.lead')} />
      <section className="section">
        <div className="container form-wrap">
          <StepIndicator steps={stepNames} current={step} />

          {step === 0 && (
            <div className="form">
              <FormField label={t('apply.name')} name="name" value={data.name} onChange={onChange} error={errors.name && t(errors.name)} />
              <FormField label={t('apply.phone')} name="phone" type="tel" value={data.phone} onChange={onChange} error={errors.phone && t(errors.phone)} placeholder="+996 555 123 456" />
              <FormField label={t('form.email')} name="email" type="email" value={data.email} onChange={onChange} error={errors.email && t(errors.email)} />
            </div>
          )}

          {step === 1 && (
            <div className="form">
              <fieldset className={errors.program ? 'radios radios--error' : 'radios'}>
                <legend>{t('apply.program')}</legend>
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
                {errors.program && <p className="field__error">{t(errors.program)}</p>}
              </fieldset>
            </div>
          )}

          {step === 2 && (
            <dl className="review">
              <dt>{t('apply.name')}</dt><dd>{data.name}</dd>
              <dt>{t('apply.phone')}</dt><dd>{data.phone}</dd>
              <dt>{t('apply.emailShort')}</dt><dd>{data.email}</dd>
              <dt>{t('apply.program')}</dt><dd>{chosen ? chosen.title : '—'}</dd>
            </dl>
          )}

          <div className="form__actions">
            {step > 0 && (
              <button className="btn btn--ghost" onClick={back}>{t('apply.back')}</button>
            )}
            {step < 2 ? (
              <button className="btn" onClick={next}>{t('apply.next')}</button>
            ) : (
              <button className="btn" onClick={submit}>{t('apply.submit')}</button>
            )}
          </div>
          <p className="form__note">{t('form.demo')}</p>
        </div>
      </section>
    </>
  )
}
