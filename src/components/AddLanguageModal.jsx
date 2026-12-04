import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CONTINENTS, STATUSES } from '../data/languages'
import { addItem, slugify } from '../lib/store'

const blank = {
  name: '',
  nativeName: '',
  country: '',
  continent: 'asia',
  status: 'Critically endangered',
  speakers: '',
  blurb: '',
  word: '',
  meaning: '',
  pronunciation: '',
  contributor: '',
}

export default function AddLanguageModal({ onClose }) {
  const [form, setForm] = useState(blank)
  const navigate = useNavigate()
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function submit(e) {
    e.preventDefault()
    const { word, meaning, pronunciation, ...rest } = form
    const item = addItem('language', {
      ...rest,
      slug: `${slugify(form.name)}-${Date.now().toString(36).slice(-4)}`,
      speakers: Number(form.speakers) || 0,
      region: form.country,
      words: word ? [{ word, meaning, pronunciation }] : [],
    })
    onClose()
    navigate(`/language/${item.slug}`)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>Add a language</h2>
        <p className="muted">It will be saved in this browser and shown in the community room.</p>

        <div className="grid-2">
          <label>Name*<input required value={form.name} onChange={set('name')} /></label>
          <label>Native name<input value={form.nativeName} onChange={set('nativeName')} /></label>
          <label>Country*<input required value={form.country} onChange={set('country')} /></label>
          <label>
            Continent
            <select value={form.continent} onChange={set('continent')}>
              {CONTINENTS.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
          <label>
            Status
            <select value={form.status} onChange={set('status')}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Speakers remaining<input type="number" min="0" value={form.speakers} onChange={set('speakers')} /></label>
        </div>

        <label>What should visitors know?<textarea rows="3" value={form.blurb} onChange={set('blurb')} /></label>

        <fieldset>
          <legend>A first word (optional)</legend>
          <div className="grid-3">
            <label>Word<input value={form.word} onChange={set('word')} /></label>
            <label>Meaning<input value={form.meaning} onChange={set('meaning')} /></label>
            <label>Sounds like<input value={form.pronunciation} onChange={set('pronunciation')} /></label>
          </div>
        </fieldset>

        <label>Your name<input value={form.contributor} onChange={set('contributor')} /></label>

        <div className="actions">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn">Add to the archive</button>
        </div>
      </form>
    </div>
  )
}
