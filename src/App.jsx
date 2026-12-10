import { useEffect, useState } from 'react'
import './App.css'

const pages = [
  { id: 'predstavitev', label: 'Predstavitev' },
  { id: 'dejavnost', label: 'Dejavnost' },
  { id: 'informacije', label: 'Informacije' },
  { id: 'kontakt', label: 'Kontakt' },
]

function getPageFromHash() {
  const hash = window.location.hash.slice(1)
  return pages.some((page) => page.id === hash) ? hash : 'predstavitev'
}

function Navigation({ page }) {
  return (
    <header className="site-header">
      {page === 'predstavitev' ? (
        <>
          <p className="greeting" aria-live="off">
            Osebni fotografski hobi
          </p>
          <h1>Fotografiranje avtomobilov</h1>
          <p className="intro">
            Osebni fotografski hobi, predstavljen pod imenom <strong>NoctsMedia</strong>.
          </p>
        </>
      ) : (
        <h1>
          {pages.find((item) => item.id === page)?.label}
        </h1>
      )}
      <nav aria-label="Glavna navigacija">
        <ul>
          {pages.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function HomePage() {
  return (
    <main className="home-grid">
      <section className="wide-section">
        <h2>Avtomobili skozi fotografski objektiv</h2>
        <p>
          Fotografiram predvsem predelane avtomobile, starodobnike in redke avtomobile.
          Fotografije nastajajo v prostem času in ob obiskih avtomobilskih srečanj
          oziroma avtošovov. Z njimi želim ujeti lepoto posameznega avtomobila.
        </p>
        <figure>
          <img
            src="/slike/avto-1.jpg"
            alt="Predelan, starodobni ali redek avtomobil na avtomobilskem dogodku"
            width="720"
            height="405"
          />
          <figcaption>Fotografija avtomobila iz osebnega fotografskega arhiva.</figcaption>
        </figure>
        <p className="cta-wrap">
          <a className="cta" href="#dejavnost">Oglej si, kaj fotografiram</a>
        </p>
      </section>

      <section>
        <h2>Komu je stran namenjena?</h2>
        <p>
          Stran je namenjena ljubiteljem avtomobilov, obiskovalcem avtošovov in vsem,
          ki jih zanima fotografiranje vozil. Predstavlja moj hobi in motive, ki jih rad
          iščem skozi objektiv.
        </p>
      </section>

      <section>
        <h2>Kaj lahko raziščeš?</h2>
        <ul>
          <li><a href="#dejavnost">Dejavnost</a> opisuje motive in fotografski pristop.</li>
          <li><a href="#informacije">Informacije</a> združujejo čas, lokacijo in dogovor.</li>
          <li><a href="#kontakt">Kontakt</a> vsebuje Instagram profil in obrazec.</li>
        </ul>
      </section>
    </main>
  )
}

function Footer({ page }) {
  return (
    <footer>
      {page === 'predstavitev' ? (
        <p>
          Osebni fotografski hobi · Instagram:{' '}
          <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>
        </p>
      ) : (
        <p>
          <a href="#predstavitev">Nazaj na predstavitev</a> · Instagram:{' '}
          <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>
        </p>
      )}
    </footer>
  )
}

function App() {
  const [page, setPage] = useState(getPageFromHash)

  useEffect(() => {
    const handleHashChange = () => setPage(getPageFromHash())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <>
      <Navigation page={page} />
      {page === 'predstavitev' && <HomePage />}
      <Footer page={page} />
    </>
  )
}

export default App
