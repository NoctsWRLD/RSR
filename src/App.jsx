import { useEffect, useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage'
import ActivityPage from './pages/ActivityPage'
import InformationPage from './pages/InformationPage'
import ContactPage from './pages/ContactPage'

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
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    function updateGreeting() {
      const now = new Date()
      const hour = now.getHours()
      const text = hour < 12 ? 'Dobro jutro' : hour < 18 ? 'Dober dan' : 'Dober večer'
      setGreeting(`${text} - ${now.toLocaleTimeString('sl-SI')}`)
    }

    updateGreeting()
    const timer = window.setInterval(updateGreeting, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header className="site-header">
      {page === 'predstavitev' ? (
        <>
          <p className="greeting" aria-live="off">
            {greeting}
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

  useEffect(() => {
    const label = pages.find((item) => item.id === page)?.label ?? 'Predstavitev'
    document.title =
      page === 'predstavitev'
        ? 'Fotografiranje avtomobilov | NoctsMedia'
        : `${label} | Fotografiranje avtomobilov`
  }, [page])

  return (
    <>
      <Navigation page={page} />
      {page === 'predstavitev' && <HomePage />}
      {page === 'dejavnost' && <ActivityPage />}
      {page === 'informacije' && <InformationPage />}
      {page === 'kontakt' && <ContactPage />}
      <Footer page={page} />
    </>
  )
}

export default App
