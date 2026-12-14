import { useLang } from '../i18n/LanguageContext.jsx'

// props: steps — массив названий, current — номер текущего шага (с 0)
export default function StepIndicator({ steps, current }) {
  const { t } = useLang()
  return (
    <ol className="stepper" aria-label={t('apply.stepsLabel')}>
      {steps.map((name, i) => (
        <li
          key={name}
          className={
            i === current ? 'stepper__item stepper__item--current' : i < current ? 'stepper__item stepper__item--done' : 'stepper__item'
          }
          aria-current={i === current ? 'step' : undefined}
        >
          <span className="stepper__num">{i + 1}</span>
          <span className="stepper__name">{name}</span>
        </li>
      ))}
    </ol>
  )
}
