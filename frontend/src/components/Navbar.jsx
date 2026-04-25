import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handle)
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo">Prompter</span>
          <span className="navbar-sub">by Build Engine</span>
        </Link>

        <div className="navbar-links">
          {isHome ? (
            <>
              <a href="#features" className="navbar-link">Features</a>
              <a href="#docs" className="navbar-link">Docs</a>
              <a href="#contact" className="navbar-link">Contact</a>
            </>
          ) : (
            <>
              <Link to="/#features" className="navbar-link">Features</Link>
              <Link to="/#docs" className="navbar-link">Docs</Link>
              <Link to="/#contact" className="navbar-link">Contact</Link>
            </>
          )}
        </div>

        <Link to="/docs/installation" className="btn btn-primary navbar-cta">
          Install Beta Extension
        </Link>
      </div>
    </nav>
  )
}
