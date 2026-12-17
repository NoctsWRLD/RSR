import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Predstavitev' },
  { path: '/storitve', label: 'Storitve' },
  { path: '/dejavnost', label: 'Dejavnost' },
  { path: '/informacije', label: 'Informacije' },
  { path: '/kontakt', label: 'Kontakt' },
]

function Navigation() {
  const { pathname } = useLocation()
  const [greeting, setGreeting] = useState('')
  const isHome = pathname === '/'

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

  const currentLabel =
    navItems.find((item) => item.path === pathname)?.label ??
    (pathname.startsWith('/storitve/') ? 'Storitev' : 'Stran ne obstaja')

  return (
    <header className="site-header">
      {isHome ? (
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
        <h1>{currentLabel}</h1>
      )}
      <nav aria-label="Glavna navigacija">
        <ul>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} end={item.path === '/'}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navigation
