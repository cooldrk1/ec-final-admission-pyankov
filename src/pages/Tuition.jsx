import PageHead from '../components/PageHead.jsx'
import { contract, initialSharePercent } from '../data/tuition.js'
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
            <h2 className="section__title">{t('tuition.contract')}</h2>
            <p className="bigprice">
              {t('tuition.contractPrice', { price: `${formatPrice(contract.from, lang)} ${contract.currency}` })}
            </p>
            <p>{t('tuition.contractNote')}</p>
            <h2 className="section__title" style={{ marginTop: '2rem' }}>{t('tuition.fee')}</h2>
            <p className="bigprice">{initialSharePercent}%</p>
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
