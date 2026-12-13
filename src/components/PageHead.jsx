// props: title, lead (необязательно), tint и ink (цвета направления, необязательно)
export default function PageHead({ title, lead, tint, ink }) {
  const style = tint ? { '--head-bg': tint, '--head-ink': ink } : undefined
  return (
    <section className="pagehead" style={style}>
      <div className="container">
        <h1 className="pagehead__title">{title}</h1>
        {lead && <p className="pagehead__lead">{lead}</p>}
      </div>
    </section>
  )
}
