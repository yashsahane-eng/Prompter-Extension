import './TechStack.css'

const stack = [
  {
    category: 'Platform',
    items: [
      { name: 'Chrome / Brave Extension', detail: 'Manifest V3', icon: '🌐' },
      { name: 'JavaScript', detail: 'ES2022+', icon: '📜' },
    ],
  },
  {
    category: 'Detection',
    items: [
      { name: 'MutationObserver', detail: 'DOM change tracking', icon: '👁' },
      { name: 'Multi-selector strategy', detail: 'Resilient input detection', icon: '🎯' },
    ],
  },
  {
    category: 'Processing',
    items: [
      { name: 'AI-powered improvement', detail: 'OpenAI gpt-4o-mini via proxy', icon: '🤖' },
      { name: 'Local heuristic fallback', detail: 'Keyword-based template engine', icon: '⚙' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js + Express', detail: 'API proxy server', icon: '🔧' },
      { name: 'Secure architecture', detail: 'No API keys in extension', icon: '🔒' },
    ],
  },
]

export default function TechStack() {
  return (
    <section className="tech-stack section" id="tech-stack">
      <div className="container">
        <div className="tech-header">
          <span className="section-label">Technical Stack</span>
          <h2 className="section-title">Built with modern tooling.</h2>
          <p className="section-subtitle">
            Clean, modular architecture designed for reliability and extensibility.
          </p>
        </div>

        <div className="tech-grid">
          {stack.map((group, i) => (
            <div key={i} className="tech-group">
              <div className="tech-group-label">{group.category}</div>
              {group.items.map((item, j) => (
                <div key={j} className="tech-item glass-card">
                  <span className="tech-item-icon">{item.icon}</span>
                  <div className="tech-item-info">
                    <div className="tech-item-name">{item.name}</div>
                    <div className="tech-item-detail">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
