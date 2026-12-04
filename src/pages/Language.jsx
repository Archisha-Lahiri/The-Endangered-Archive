import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'
import WordCard from '../components/WordCard'
import { CONTINENTS } from '../data/languages'
import { useStore, allLanguages, addItem, deleteItem } from '../lib/store'
import NotFound from './NotFound'

export default function Language() {
  const { slug } = useParams()
  const store = useStore()
  const lang = allLanguages(store).find((l) => l.slug === slug)
  const [text, setText] = useState('')
  const [type, setType] = useState('comment')
  const [author, setAuthor] = useState('')

  if (!lang) return <NotFound />
  const continent = CONTINENTS.find((c) => c.slug === lang.continent)
  const comments = store.comments.filter((c) => c.language === slug)

  function post(e) {
    e.preventDefault()
    if (!text.trim()) return
    addItem('comment', { language: slug, languageName: lang.name, type, text: text.trim(), author: author.trim() })
    setText('')
  }

  return (
    <div className="container page language">
      <p className="crumb">
        <Link to={`/explore/${lang.continent}`}>{continent?.name}</Link> / {lang.country}
      </p>
      <StatusBadge status={lang.status} />
      <h1>{lang.name}</h1>
      {lang.nativeName && <p className="native big">{lang.nativeName}</p>}
      <p className="muted">{lang.region}</p>
      {lang.community && (
        <p className="small muted">Added by {lang.contributor || 'a visitor'} · community entry</p>
      )}

      <div className="stats inline">
        <div className="stat"><strong>{lang.speakers.toLocaleString()}</strong><span>speakers remaining</span></div>
        <div className="stat"><strong>{lang.words?.length || 0}</strong><span>words archived</span></div>
        <div className="stat"><strong className="status-text">{lang.status}</strong><span>status</span></div>
      </div>

      {lang.blurb && <p className="lede dark">{lang.blurb}</p>}

      {lang.history && (
        <section className="section">
          <h2>History</h2>
          <p>{lang.history}</p>
        </section>
      )}
      {lang.culture && (
        <section className="section">
          <h2>Culture</h2>
          <p>{lang.culture}</p>
        </section>
      )}

      <section className="section">
        <h2>Words to keep</h2>
        {lang.words?.length ? (
          <div className="word-grid">
            {lang.words.map((w) => <WordCard key={w.word} word={w} />)}
          </div>
        ) : (
          <p className="muted">No words archived yet. If you know one, leave it below as a correction.</p>
        )}
      </section>

      <section className="section">
        <h2>Comments & corrections</h2>
        <form className="comment-form" onSubmit={post}>
          <div className="tabs">
            <button type="button" className={type === 'comment' ? 'on' : ''} onClick={() => setType('comment')}>Comment</button>
            <button type="button" className={type === 'correction' ? 'on' : ''} onClick={() => setType('correction')}>Correction</button>
          </div>
          <textarea
            rows="3"
            placeholder={type === 'comment' ? 'Share a memory, a story, a question…' : 'What should be fixed? A word, a number, a spelling…'}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="actions">
            <input placeholder="Your name (optional)" value={author} onChange={(e) => setAuthor(e.target.value)} />
            <button className="btn">Post</button>
          </div>
        </form>

        <ul className="comments">
          {comments.map((c) => (
            <li key={c.id}>
              <span className={`tag tag-${c.type}`}>{c.type}</span>
              <p>{c.text}</p>
              <p className="small muted">
                {c.author || 'Anonymous'} · {new Date(c.createdAt).toLocaleDateString()}
                <button className="link-btn" onClick={() => deleteItem('comment', c.id)}>delete</button>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
