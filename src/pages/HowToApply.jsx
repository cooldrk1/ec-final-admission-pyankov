import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import DocChecklist from '../components/DocChecklist.jsx'
import { steps } from '../data/documents.js'

export default function HowToApply() {
  return (
    <>
      <PageHead
        title="Как поступить"
        lead="Пять шагов от выбора направления до результата."
      />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section__title">Шаги</h2>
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
            <h2 className="section__title">Документы</h2>
            <p>Отмечайте, что уже собрали. Отметки сохраняются в этом браузере.</p>
            <DocChecklist />
            <Link to="/apply" className="btn">Перейти к заявке</Link>
          </div>
        </div>
      </section>
    </>
  )
}
