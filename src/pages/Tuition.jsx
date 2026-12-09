import PageHead from '../components/PageHead.jsx'
import { programs } from '../data/programs.js'
import { pricePerYear, currency, discounts } from '../data/tuition.js'
import { formatPrice } from '../utils.js'

export default function Tuition() {
  return (
    <>
      <PageHead
        title="Стоимость и скидки"
        lead="Суммы на странице условные (TODO): актуальные цены уточняйте в приёмной комиссии."
      />
      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section__title">Стоимость обучения в год</h2>
            <table className="table">
              <tbody>
                {programs.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.title}</th>
                    <td>
                      {formatPrice(pricePerYear[p.id])} {currency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="section__title">Скидки</h2>
            <ul className="datelist">
              {discounts.map((d) => (
                <li key={d.id} className="datelist__item">
                  <span className="datelist__date">{d.value}</span>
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
