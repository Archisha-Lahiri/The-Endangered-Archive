import { useState } from 'react'
import { speak } from '../lib/speak'

export default function WordCard({ word }) {
  const [shown, setShown] = useState(false)

  return (
    <div className={`word-card ${shown ? 'shown' : ''}`}>
      <button className="word-main" onClick={() => setShown(!shown)}>
        <span className="word">{word.word}</span>
        {shown ? (
          <span className="meaning">
            {word.meaning}
            {word.note && <small>{word.note}</small>}
          </span>
        ) : (
          <span className="muted small">tap to reveal meaning</span>
        )}
      </button>
      <div className="word-foot">
        <span className="ipa">/{word.pronunciation || '—'}/</span>
        <button className="link-btn" onClick={() => speak(word.word)}>▶ hear it</button>
      </div>
    </div>
  )
}
