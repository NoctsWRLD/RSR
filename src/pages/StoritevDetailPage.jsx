import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getStoritev } from '../api'
import { formatDuration, formatPrice } from '../utils/format'

function StoritevDetailPage() {
  const { id } = useParams()
  const [storitev, setStoritev] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true

    async function loadStoritev() {
      setLoading(true)
      setError(null)
      setNotFound(false)
      try {
        const data = await getStoritev(id)
        if (active) setStoritev(data)
      } catch (err) {
        if (!active) return
        setStoritev(null)
        if (err.response?.status === 404) {
          setNotFound(true)
        } else {
          setError(err.message || 'Neznana napaka')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadStoritev()
    return () => {
      active = false
    }
  }, [id, retry])

  return (
    <main className="service-detail-page">
      <p className="back-link">
        <Link to="/storitve">← Nazaj na storitve</Link>
      </p>

      {loading && (
        <p className="state loading" role="status">
          Nalagam podrobnosti storitve …
        </p>
      )}

      {!loading && notFound && (
        <section className="state empty">
          <h2>Storitev ne obstaja</h2>
          <p>Storitev s številko {id} ni bila najdena.</p>
          <Link to="/storitve" className="cta">
            Poglej vse storitve
          </Link>
        </section>
      )}

      {!loading && !notFound && error && (
        <div className="state error" role="alert">
          <p>Napaka pri pridobivanju storitve: {error}</p>
          <button type="button" className="btn-secondary" onClick={() => setRetry((count) => count + 1)}>
            Poskusi znova
          </button>
        </div>
      )}

      {!loading && !notFound && !error && storitev && (
        <article className="service-detail">
          <img src={storitev.slika} alt={storitev.naziv} width="720" height="405" />
          <div>
            <span className="badge">{storitev.kategorija}</span>
            <h2>{storitev.naziv}</h2>
            <p className="article-lead">{storitev.opis}</p>

            <dl className="detail-list">
              <div>
                <dt>Šifra</dt>
                <dd>{storitev.id}</dd>
              </div>
              <div>
                <dt>Kategorija</dt>
                <dd>{storitev.kategorija}</dd>
              </div>
              <div>
                <dt>Cena</dt>
                <dd>{formatPrice(storitev.cena)}</dd>
              </div>
              <div>
                <dt>Razpoložljivost</dt>
                <dd className={storitev.razpolozljivost ? 'avail yes' : 'avail no'}>
                  {storitev.razpolozljivost ? 'Razpoložljivo' : 'Zasedeno'}
                </dd>
              </div>
              <div>
                <dt>Trajanje</dt>
                <dd>{formatDuration(storitev.trajanjeMin)}</dd>
              </div>
            </dl>

            <Link to="/kontakt" className="cta">
              Povprašaj za termin
            </Link>
          </div>
        </article>
      )}
    </main>
  )
}

export default StoritevDetailPage
