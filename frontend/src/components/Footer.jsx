import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-brand-link">
            <span className="footer-logo">Prompter</span>
            <span className="footer-sub">by Build Engine</span>
          </Link>
        </div>

        <div className="footer-links">
          <a href="/#docs" className="footer-link">Docs</a>
          <Link to="/docs/installation" className="footer-link">Install</Link>
          <a href="/#contact" className="footer-link">Contact</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
        </div>

        <div className="footer-copy">
          © {new Date().getFullYear()} Prompter. Built with precision.
        </div>
      </div>
    </footer>
  )
}
