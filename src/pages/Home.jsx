import { useEffect, useRef, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import hero from '../assets/hero-archive.jpg'
import ContinentMap from '../components/ContinentMap'
import LanguageCard from '../components/LanguageCard'
import { useStore, allLanguages } from '../lib/store'
import { speak } from '../lib/speak'

export default function Home() {
  const { openAdd } = useOutletContext()
  const heroImage = useRef(null)
  const store = useStore()
  const languages = allLanguages(store)

  const words = languages.flatMap((l) => (l.words || []).map((w) => ({ ...w, lang: l })))
  // Word of the day: the same word for everyone on a given date.
  const [index, setIndex] = useState(() => Math.floor(Date.now() / 86400000))
  const wotd = words[index % Math.max(words.length, 1)]

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    let frame = 0
    const moveImage = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (heroImage.current) {
          heroImage.current.style.setProperty('--parallax-y', `${Math.min(window.scrollY * 0.035, 18)}px`)
        }
      })
    }

    window.addEventListener('scroll', moveImage, { passive: true })
    return () => {
      window.removeEventListener('scroll', moveImage)
      cancelAnimationFrame(frame)
    }
  }, [])

  const stats = [
    [languages.length, 'Languages archived'],
    [languages.reduce((n, l) => n + (l.speakers || 0), 0), 'Speakers remaining'],
    [languages.filter((l) => ['Critically endangered', 'Extinct'].includes(l.status)).length, 'Critical or silent'],
    [words.length, 'Words preserved'],
  ]

  return (
    <>
      <section className="hero">
        <img ref={heroImage} src={hero} alt="Woven textiles, carved figures and manuscripts of endangered language cultures" />
        <div className="hero-shade" />
        <div className="hero-text">
          <p className="kicker">every 14 days a language dies</p>
          <h1>The Endangered Archive</h1>
          <p className="lede">
            A museum you can add to. Wander the world's endangered and sleeping languages, hear their
            words spoken, and leave something behind for the next visitor.
          </p>
          <div className="actions">
            <Link to="/explore" className="btn">Start exploring</Link>
            <button className="btn ghost light" onClick={openAdd}>Add a language</button>
          </div>
        </div>
        <span className="scroll-cue">scroll ↓</span>
      </section>

      <section className="stats container">
        {stats.map(([n, label]) => (
          <div key={label} className="stat">
            <strong>{n.toLocaleString()}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="container section">
        <h2>Walk the map</h2>
        <p className="muted">Six continents. Choose a landmass to browse its languages by country.</p>
        <ContinentMap languages={languages} />
      </section>

      {wotd && (
        <section className="container section">
          <div className="wotd">
            <p className="kicker">Word of the day</p>
            <p className="wotd-word">{wotd.word}</p>
            <p className="wotd-meaning">“{wotd.meaning}”</p>
            <p className="ipa">/{wotd.pronunciation || '—'}/</p>
            <div className="actions center">
              <button className="btn" onClick={() => speak(wotd.word)}>▶ Hear it</button>
              <button
                className="btn ghost"
                onClick={() => setIndex((i) => (i + 1 + Math.floor(Math.random() * (words.length - 1))) % words.length)}
              >
                Another word
              </button>
            </div>
            <Link to={`/language/${wotd.lang.slug}`} className="muted small">from {wotd.lang.name}</Link>
          </div>
        </section>
      )}

      <section className="container section">
        <h2>Featured languages</h2>
        <p className="muted">Turn a card to see what is at stake, then open the full room.</p>
        <div className="card-grid">
          {languages.slice(0, 6).map((l) => <LanguageCard key={l.slug} lang={l} />)}
        </div>
      </section>

      <section className="container section cta">
        <h2>Know a word nobody wrote down?</h2>
        <p className="muted">Add a language, a phrase, a recording or a correction.</p>
        <div className="actions center">
          <button className="btn" onClick={openAdd}>Add a language</button>
          <Link to="/community" className="btn ghost">Visit the community</Link>
        </div>
      </section>
    </>
  )
}
