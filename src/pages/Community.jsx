import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'
import { useStore, addItem, deleteItem } from '../lib/store'

export default function Community() {
  const { openAdd } = useOutletContext()
  const store = useStore()
  const [note, setNote] = useState({ name: '', tongue: '', text: '' })
  const [writing, setWriting] = useState(false)

  function sign(e) {
    e.preventDefault()
    if (!note.text.trim()) return
    addItem('note', note)
    setNote({ name: '', tongue: '', text: '' })
    setWriting(false)
  }

  return (
    <div className="container page">
      <h1>The community room</h1>
      <p className="muted">
        Every entry here was left by a visitor. Add a language, correct a detail, or say which tongue you carry.
      </p>
      <button className="btn" onClick={openAdd}>Add a language</button>

      <section className="section">
        <h2>Contributed languages</h2>
        {store.languages.length === 0 ? (
          <p className="muted">No community languages yet. Yours could be the first.</p>
        ) : (
          <ul className="list">
            {store.languages.map((l) => (
              <li key={l.id}>
                <Link to={`/language/${l.slug}`}>{l.name}</Link>
                <span className="muted small"> · {l.country} · by {l.contributor || 'a visitor'}</span>
                <StatusBadge status={l.status} />
                <button className="link-btn" onClick={() => deleteItem('language', l.id)}>delete</button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="section">
        <h2>Comments & corrections</h2>
        {store.comments.length === 0 ? (
          <p className="muted">Nothing yet — open a language page to leave the first note.</p>
        ) : (
          <ul className="comments">
            {store.comments.map((c) => (
              <li key={c.id}>
                <span className={`tag tag-${c.type}`}>{c.type}</span>
                <p>{c.text}</p>
                <p className="small muted">
                  {c.author || 'Anonymous'} on <Link to={`/language/${c.language}`}>{c.languageName}</Link>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="section">
        <h2>Guestbook</h2>
        {!writing && <button className="btn ghost" onClick={() => setWriting(true)}>Leave a note</button>}
        {writing && (
          <form className="comment-form" onSubmit={sign}>
            <div className="grid-2">
              <input placeholder="Your name" value={note.name} onChange={(e) => setNote({ ...note, name: e.target.value })} />
              <input placeholder="Languages you carry" value={note.tongue} onChange={(e) => setNote({ ...note, tongue: e.target.value })} />
            </div>
            <textarea rows="3" placeholder="Leave something for the next visitor…" value={note.text} onChange={(e) => setNote({ ...note, text: e.target.value })} />
            <div className="actions">
              <button type="button" className="btn ghost" onClick={() => setWriting(false)}>Cancel</button>
              <button className="btn">Sign the guestbook</button>
            </div>
          </form>
        )}
        <ul className="guestbook">
          {store.guestbook.map((n) => (
            <li key={n.id}>
              <p>“{n.text}”</p>
              <p className="small muted">
                — {n.name || 'A visitor'}{n.tongue && `, who carries ${n.tongue}`}
                <button className="link-btn" onClick={() => deleteItem('note', n.id)}>delete</button>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
