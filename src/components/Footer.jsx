import { Link, useLocation } from 'react-router-dom'

function Footer() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <footer>
      {isHome ? (
        <p>
          Osebni fotografski hobi · Instagram:{' '}
          <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>
        </p>
      ) : (
        <p>
          <Link to="/">Nazaj na predstavitev</Link> · Instagram:{' '}
          <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>
        </p>
      )}
    </footer>
  )
}

export default Footer
