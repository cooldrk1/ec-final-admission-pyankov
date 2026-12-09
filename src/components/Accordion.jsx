import { useState } from 'react'

// props: items — массив { id, question, answer }
export default function Accordion({ items }) {
  const [openId, setOpenId] = useState(null)

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className="accordion__item">
            <button
              className="accordion__q"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <p className="accordion__a">{item.answer}</p>}
          </div>
        )
      })}
    </div>
  )
}
