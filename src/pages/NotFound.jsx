import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container notice">
        <h1>Страница не найдена</h1>
        <p>Такой страницы нет. Возможно, ссылка устарела или в адресе опечатка.</p>
        <Link to="/" className="btn">На главную</Link>
      </div>
    </section>
  )
}
