import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import DocChecklist from '../components/DocChecklist.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'

export default function HowToApply() {
  const { t } = useLang()
  const { steps } = useContent()

  return (
    <>
      <PageHead title={t('nav.how')} lead={t('how.lead')} />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section__title">{t('how.steps')}</h2>
            <ol className="steps steps--col">
              {steps.map((s) => (
                <li key={s.title} className="steps__item">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="section__title">{t('how.docs')}</h2>
            <p>{t('how.docsHint')}</p>
            <DocChecklist />
            <Link to="/apply" className="btn">{t('how.toApply')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
