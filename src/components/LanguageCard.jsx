import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CONTINENTS } from '../data/languages'
import StatusBadge from './StatusBadge'

export default function LanguageCard({ lang }) {
  const [flipped, setFlipped] = useState(false)
  const continent = CONTINENTS.find((c) => c.slug === lang.continent)?.name

  return (
    <div className={`flip ${flipped ? 'is-flipped' : ''}`}>
      <div className="flip-inner">
        <button className="flip-face card" onClick={() => setFlipped(true)} aria-label={`Flip ${lang.name}`}>
          <StatusBadge status={lang.status} />
          <h3>{lang.name}</h3>
          {lang.nativeName && <p className="native">{lang.nativeName}</p>}
          <p className="speakers">
            <strong>{lang.speakers.toLocaleString()}</strong> speakers
          </p>
          <p className="muted small">{lang.country} · {continent}</p>
          <span className="flip-hint">tap to turn ↻</span>
        </button>

        <div className="flip-face flip-back card">
          <p>{lang.blurb || 'No description yet.'}</p>
          <div className="card-actions">
            <Link to={`/language/${lang.slug}`} className="btn small">Open language page</Link>
            <button className="btn ghost small" onClick={() => setFlipped(false)}>Turn back</button>
          </div>
        </div>
      </div>
    </div>
  )
}
