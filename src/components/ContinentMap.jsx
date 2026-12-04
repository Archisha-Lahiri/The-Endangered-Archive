import { Link } from 'react-router-dom'
import { CONTINENTS } from '../data/languages'

// A stylised map: each continent is a tile placed roughly where it sits on a globe.
export default function ContinentMap({ languages }) {
  const count = (slug) => languages.filter((l) => l.continent === slug).length

  return (
    <div className="map-wrap">
      <div className="map">
        {CONTINENTS.map((c) => (
          <Link key={c.slug} to={`/explore/${c.slug}`} className={`land land-${c.slug}`}>
            <span className="land-name">{c.short}</span>
            <span className="land-count">{count(c.slug)} languages</span>
          </Link>
        ))}
      </div>
      <p className="hint">Hover a landmass, click to explore its countries</p>
    </div>
  )
}
