import { Link, useParams, useOutletContext } from 'react-router-dom'
import LanguageCard from '../components/LanguageCard'
import { CONTINENTS } from '../data/languages'
import { useStore, allLanguages } from '../lib/store'
import NotFound from './NotFound'

export default function Continent() {
  const { slug } = useParams()
  const { openAdd } = useOutletContext()
  const languages = allLanguages(useStore()).filter((l) => l.continent === slug)
  const continent = CONTINENTS.find((c) => c.slug === slug)
  if (!continent) return <NotFound />

  const byCountry = Object.groupBy
    ? Object.groupBy(languages, (l) => l.country)
    : languages.reduce((acc, l) => ({ ...acc, [l.country]: [...(acc[l.country] || []), l] }), {})

  return (
    <div className="container page">
      <p className="crumb"><Link to="/explore">Explore</Link> / {continent.name}</p>
      <h1>{continent.name}</h1>
      <p className="muted">{languages.length} languages in the archive, grouped by country.</p>

      {languages.length === 0 && (
        <div className="empty">
          <p>No languages from {continent.name} yet.</p>
          <button className="btn" onClick={openAdd}>Add the first one</button>
        </div>
      )}

      {Object.entries(byCountry)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([country, langs]) => (
          <section key={country} className="section">
            <h2 className="country">{country}</h2>
            <div className="card-grid">
              {langs.map((l) => <LanguageCard key={l.slug} lang={l} />)}
            </div>
          </section>
        ))}
    </div>
  )
}
