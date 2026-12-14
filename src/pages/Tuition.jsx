import PageHead from '../components/PageHead.jsx'
import { initialFee } from '../data/tuition.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { useContent } from '../i18n/content.js'
import { formatPrice } from '../utils.js'

export default function Tuition() {
  const { t, lang } = useLang()
  const { discounts } = useContent()

  return (
    <>
      <PageHead title={t('tuition.title')} lead={t('tuition.lead')} />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section__title">{t('tuition.fee')}</h2>
            <p className="bigprice">
              {formatPrice(initialFee.amount, lang)} {initialFee.currency}
            </p>
            <p>{t('tuition.feeNote')}</p>
          </div>
          <div>
            <h2 className="section__title">{t('tuition.discounts')}</h2>
            <p>{t('tuition.discountsNote')}</p>
            <ul className="datelist">
              {discounts.map((d) => (
                <li key={d.id} className="datelist__item">
                  <span>{d.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
