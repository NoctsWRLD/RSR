import { useEffect, useMemo, useState } from 'react'
import { getStoritve } from '../api'
import ServiceCard from '../components/ServiceCard'

const defaultFilters = {
  iskanje: '',
  kategorija: 'vse',
  cena: 'vse',
  razpolozljivost: 'vse',
  sortiranje: 'naziv-asc',
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function matchesPrice(cena, filter) {
  if (filter === 'do50') return cena <= 50
  if (filter === '50-100') return cena > 50 && cena <= 100
  if (filter === 'nad100') return cena > 100
  return true
}

function StoritvePage() {
  const [storitve, setStoritve] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState(defaultFilters)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let active = true

    async function loadStoritve() {
      try {
        const data = await getStoritve()
        if (!active) return
        setStoritve(Array.isArray(data) ? data : [])
        setError(null)
      } catch (err) {
        if (active) setError(err.message || 'Neznana napaka')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadStoritve()
    return () => {
      active = false
    }
  }, [reload])

  function retryLoad() {
    setLoading(true)
    setError(null)
    setReload((count) => count + 1)
  }

  const kategorije = useMemo(
    () => [...new Set(storitve.map((item) => item.kategorija))].sort((a, b) => a.localeCompare(b, 'sl')),
    [storitve],
  )

  const filtrirane = useMemo(() => {
    const query = normalizeText(filters.iskanje.trim())
    const result = storitve.filter((item) => {
      const matchesSearch = normalizeText(item.naziv).includes(query)
      const matchesCategory = filters.kategorija === 'vse' || item.kategorija === filters.kategorija
      const matchesAvailability =
        filters.razpolozljivost === 'vse' ||
        (filters.razpolozljivost === 'proste' && item.razpolozljivost) ||
        (filters.razpolozljivost === 'zasedene' && !item.razpolozljivost)
      return matchesSearch && matchesCategory && matchesPrice(item.cena, filters.cena) && matchesAvailability
    })

    return result.sort((a, b) => {
      if (filters.sortiranje === 'naziv-desc') return b.naziv.localeCompare(a.naziv, 'sl')
      if (filters.sortiranje === 'cena-asc') return a.cena - b.cena
      if (filters.sortiranje === 'cena-desc') return b.cena - a.cena
      return a.naziv.localeCompare(b.naziv, 'sl')
    })
  }, [storitve, filters])

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function resetFilters() {
    setFilters(defaultFilters)
  }

  return (
    <main className="services-page">
      <section className="wide-section">
        <h2>Storitve in aktivnosti</h2>
        <p>
          Izberi med fotografskimi storitvami na avtomobilskih dogodkih, studijskim fotografiranjem,
          urejanjem fotografij in izdelki. Podatki se nalagajo iz lastnega API-ja.
        </p>
      </section>

      {loading && (
        <p className="state loading" role="status">
          Nalagam storitve …
        </p>
      )}

      {!loading && error && (
        <div className="state error" role="alert">
          <p>Napaka pri pridobivanju storitev: {error}</p>
          <button type="button" className="btn-secondary" onClick={retryLoad}>
            Poskusi znova
          </button>
        </div>
      )}

      {!loading && !error && storitve.length === 0 && (
        <p className="state empty" role="status">
          Trenutno ni objavljenih storitev.
        </p>
      )}

      {!loading && !error && storitve.length > 0 && (
        <>
          <section className="filters-section" aria-label="Iskanje in filtri">
            <div className="filters">
              <label className="filter-field filter-search">
                Iskanje po nazivu
                <input
                  type="search"
                  value={filters.iskanje}
                  onChange={(event) => updateFilter('iskanje', event.target.value)}
                  placeholder="Npr. avtošov, studij, retuširanje"
                />
              </label>

              <label className="filter-field">
                Kategorija
                <select value={filters.kategorija} onChange={(event) => updateFilter('kategorija', event.target.value)}>
                  <option value="vse">Vse kategorije</option>
                  {kategorije.map((kategorija) => (
                    <option key={kategorija} value={kategorija}>
                      {kategorija}
                    </option>
                  ))}
                </select>
              </label>

              <label className="filter-field">
                Cena
                <select value={filters.cena} onChange={(event) => updateFilter('cena', event.target.value)}>
                  <option value="vse">Vse cene</option>
                  <option value="do50">Do 50 €</option>
                  <option value="50-100">50–100 €</option>
                  <option value="nad100">Nad 100 €</option>
                </select>
              </label>

              <label className="filter-field">
                Razpoložljivost
                <select
                  value={filters.razpolozljivost}
                  onChange={(event) => updateFilter('razpolozljivost', event.target.value)}
                >
                  <option value="vse">Vse</option>
                  <option value="proste">Razpoložljivo</option>
                  <option value="zasedene">Zasedeno</option>
                </select>
              </label>

              <label className="filter-field">
                Razvrsti po
                <select
                  value={filters.sortiranje}
                  onChange={(event) => updateFilter('sortiranje', event.target.value)}
                >
                  <option value="naziv-asc">Naziv (A–Ž)</option>
                  <option value="naziv-desc">Naziv (Ž–A)</option>
                  <option value="cena-asc">Cena (naraščajoče)</option>
                  <option value="cena-desc">Cena (padajoče)</option>
                </select>
              </label>

              <button type="button" className="btn-secondary reset-btn" onClick={resetFilters}>
                Ponastavi filtre
              </button>
            </div>

            <p className="result-count" role="status" aria-live="polite">
              Najdenih storitev: {filtrirane.length} od {storitve.length}
            </p>
          </section>

          {filtrirane.length === 0 ? (
            <div className="state empty" role="status">
              <p>Za izbrane filtre ni rezultatov.</p>
              <button type="button" className="btn-secondary" onClick={resetFilters}>
                Ponastavi filtre
              </button>
            </div>
          ) : (
            <div className="service-grid">
              {filtrirane.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  )
}

export default StoritvePage
