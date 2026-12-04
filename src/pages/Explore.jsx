import { useState } from 'react'
import { Link } from 'react-router-dom'
import ContinentMap from '../components/ContinentMap'
import StatusBadge from '../components/StatusBadge'
import { CONTINENTS } from '../data/languages'
import { useStore, allLanguages } from '../lib/store'

export default function Explore() {
  const languages = allLanguages(useStore())
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const results = query
    ? languages.filter((l) =>
        [l.name, l.nativeName, l.country].some((f) => f?.toLowerCase().includes(query)),
      )
    : []

  return (
    <div className="container page">
      <h1>Explore the archive</h1>
      <p className="muted">Choose a continent on the map, or search for a language or country.</p>

      <input
        className="search"
        type="search"
        placeholder="Search a language or country…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {query && (
        <ul className="list">
          {results.length === 0 && <li className="muted">Nothing found for “{q}”.</li>}
          {results.map((l) => (
            <li key={l.slug}>
              <Link to={`/language/${l.slug}`}>{l.name}</Link>
              <span className="muted small"> · {l.country}</span>
              <StatusBadge status={l.status} />
            </li>
          ))}
        </ul>
      )}

      <ContinentMap languages={languages} />

      <div className="continent-grid">
        {CONTINENTS.map((c) => (
          <Link key={c.slug} to={`/explore/${c.slug}`} className="card continent-card">
            <h2>{c.name}</h2>
            <p className="muted">{languages.filter((l) => l.continent === c.slug).length} languages</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
