// props: title, lead (необязательно)
export default function PageHead({ title, lead }) {
  return (
    <section className="pagehead">
      <div className="container">
        <h1 className="pagehead__title">{title}</h1>
        {lead && <p className="pagehead__lead">{lead}</p>}
      </div>
    </section>
  )
}
