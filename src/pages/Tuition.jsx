import PageHead from '../components/PageHead.jsx'
import { initialFee, discounts } from '../data/tuition.js'
import { formatPrice } from '../utils.js'

export default function Tuition() {
  return (
    <>
      <PageHead
        title="Стоимость и скидки"
        lead="Первоначальный взнос и список скидок. Полную стоимость уточняйте в приёмной комиссии."
      />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section__title">Первоначальный взнос</h2>
            <p className="bigprice">
              {formatPrice(initialFee.amount)} {initialFee.currency}
            </p>
            <p>Оплата вносится после зачисления, при подписании договора.</p>
          </div>
          <div>
            <h2 className="section__title">Скидки</h2>
            <p>Размер скидки уточняйте в приёмной комиссии.</p>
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
