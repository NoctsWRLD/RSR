import { Link } from 'react-router-dom'
import { formatDuration, formatPrice } from '../utils/format'

function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <Link to={`/storitve/${service.id}`} className="service-card-link">
        <img src={service.slika} alt={service.naziv} width="720" height="405" loading="lazy" />
        <div className="service-card-body">
          <span className="badge">{service.kategorija}</span>
          <h3>{service.naziv}</h3>
          <p className="service-desc">{service.opis}</p>
          <p className="service-meta">
            <span className="price">{formatPrice(service.cena)}</span>
            <span className={service.razpolozljivost ? 'avail yes' : 'avail no'}>
              {service.razpolozljivost ? 'Razpoložljivo' : 'Zasedeno'}
            </span>
            <span className="duration">{formatDuration(service.trajanjeMin)}</span>
          </p>
        </div>
      </Link>
    </article>
  )
}

export default ServiceCard
