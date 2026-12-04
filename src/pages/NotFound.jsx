import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container page center">
      <p className="kicker">404</p>
      <h1>This room is empty</h1>
      <p className="muted">The page you were looking for isn't in the archive.</p>
      <Link to="/" className="btn">Back to the entrance</Link>
    </div>
  )
}
