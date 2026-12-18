import { useState, useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import AddLanguageModal from './AddLanguageModal'

export default function Layout() {
  const [adding, setAdding] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="site">
      <header className="nav">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden>◈</span>
          <span>
            <strong>The Endangered Archive</strong>
            <small>endangered languages</small>
          </span>
        </Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/community">Community</NavLink>
          <NavLink to="/history">History</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main>
        <Outlet context={{ openAdd: () => setAdding(true) }} />
      </main>

      <footer className="footer">
        <p>The Endangered Archive — a community museum of languages the world nearly lost.</p>
        <p className="footer-credit">Created by <Link to="/about">Archisha Lahiri</Link></p>
      </footer>

      {adding && <AddLanguageModal onClose={() => setAdding(false)} />}
    </div>
  )
}
