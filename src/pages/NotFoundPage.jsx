import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main>
      <section className="not-found">
        <p className="eyebrow">404</p>
        <h2>Stran ne obstaja</h2>
        <p>Iskana pot v aplikaciji ni definirana. Preveri povezavo ali se vrni na začetno stran.</p>
        <Link to="/" className="cta">
          Nazaj na predstavitev
        </Link>
      </section>
    </main>
  )
}

export default NotFoundPage
