import { Link } from 'react-router-dom'
import './DocsPreview.css'

const docs = [
  {
    icon: '📖',
    title: 'How To Use',
    desc: 'Step-by-step guide to using Prompter with ChatGPT, Claude, and Gemini.',
  },
  {
    icon: '⬇',
    title: 'Installation Guide',
    desc: 'Install on Chrome or Brave in under 30 seconds. No configuration needed.',
  },
  {
    icon: '💡',
    title: 'Prompt Best Practices',
    desc: 'Learn patterns that consistently produce better AI responses across all models.',
  },
]

export default function DocsPreview() {
  return (
    <section className="docs-preview section" id="docs">
      <div className="container">
        <div className="docs-header">
          <span className="section-label">Documentation</span>
          <h2 className="section-title">Learn the fundamentals.</h2>
          <p className="section-subtitle">
            Everything you need to get started and master prompt engineering with Prompter.
          </p>
        </div>

        <div className="docs-grid">
          {docs.map((doc, i) => (
            <div key={i} className="doc-card glass-card">
              <div className="doc-icon">{doc.icon}</div>
              <h3 className="doc-title">{doc.title}</h3>
              <p className="doc-desc">{doc.desc}</p>
              <span className="doc-link">Read more →</span>
            </div>
          ))}
        </div>

        <div className="docs-cta">
          <Link to="/docs" className="btn btn-secondary">
            View Full Docs
          </Link>
        </div>
      </div>
    </section>
  )
}
