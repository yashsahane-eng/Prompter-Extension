import { Link } from 'react-router-dom'
import './Download.css'

export default function Download() {
  return (
    <section className="download section" id="download">
      <div className="container">
        <div className="download-card">
          <div className="download-glow" />
          <div className="download-content">
            <span className="section-label">Get Started</span>
            <h2 className="download-title">Add Prompter To Your Browser.</h2>
            <p className="download-subtitle">
              Install in seconds. Currently available as an unpacked developer preview.
            </p>
            <Link to="/docs/installation" className="btn btn-primary btn-lg download-btn">
              <span>⬇</span> Install Beta Extension
            </Link>
            <Link to="/docs/installation" className="btn btn-secondary download-guide-btn">
              View Installation Guide
            </Link>
            <div className="download-browsers">
              <span className="download-browser">
                <span className="download-browser-icon">🌐</span> Chrome
              </span>
              <span className="download-divider">·</span>
              <span className="download-browser">
                <span className="download-browser-icon">🦁</span> Brave
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
