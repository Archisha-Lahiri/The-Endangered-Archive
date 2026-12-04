import { useState } from 'react'
import { useStore, restore } from '../lib/store'

const label = { language: 'Language', comment: 'Comment', note: 'Guestbook note' }

function title(snap) {
  const it = snap.item
  if (snap.kind === 'language') return it.name
  if (snap.kind === 'comment') return `${it.type} on ${it.languageName}`
  return `from ${it.name || 'a visitor'}`
}

export default function History() {
  const store = useStore()
  const [deletedOnly, setDeletedOnly] = useState(false)
  const list = deletedOnly ? store.history.filter((h) => h.action === 'deleted') : store.history
  const current = (snap) =>
    ({ language: store.languages, comment: store.comments, note: store.guestbook })[snap.kind].some(
      (x) => x.id === snap.item.id,
    )

  return (
    <div className="container page">
      <p className="kicker">The vault</p>
      <h1>Archive history</h1>
      <p className="muted">Every addition and deletion is stored as a snapshot. Restore a deleted entry to bring it back.</p>

      <div className="tabs">
        <button className={!deletedOnly ? 'on' : ''} onClick={() => setDeletedOnly(false)}>All changes</button>
        <button className={deletedOnly ? 'on' : ''} onClick={() => setDeletedOnly(true)}>Deleted only</button>
      </div>

      {list.length === 0 && <p className="muted">The vault is empty. Changes will appear here.</p>}

      <ul className="timeline">
        {list.map((h) => (
          <li key={h.id}>
            <span className={`tag tag-${h.action}`}>{h.action}</span>
            <div>
              <strong>{label[h.kind]}</strong> — {title(h)}
              <p className="small muted">{new Date(h.at).toLocaleString()}</p>
            </div>
            {h.action === 'deleted' && !current(h) && (
              <button className="btn small" onClick={() => restore(h)}>Restore</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
