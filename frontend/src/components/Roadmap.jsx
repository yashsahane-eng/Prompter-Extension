import './Roadmap.css'

const milestones = [
  {
    status: 'done',
    title: 'ChatGPT Support',
    desc: 'Full prompt detection, improvement, and insertion for ChatGPT.',
  },
  {
    status: 'progress',
    title: 'Claude Support',
    desc: 'Extend prompt detection and insertion to Anthropic Claude.',
  },
  {
    status: 'planned',
    title: 'Gemini Support',
    desc: 'Bring prompt improvement to Google Gemini interface.',
  },
  {
    status: 'planned',
    title: 'GitHub Open Source',
    desc: 'Open source the extension and backend for community contributions.',
  },
  {
    status: 'planned',
    title: 'Advanced Prompt Intelligence',
    desc: 'Context-aware improvements, multi-turn prompt chaining, and template library.',
  },
]

const statusConfig = {
  done:     { label: 'Shipped', color: '#10b981' },
  progress: { label: 'In Progress', color: '#f59e0b' },
  planned:  { label: 'Planned', color: '#6366f1' },
}

export default function Roadmap() {
  return (
    <section className="roadmap section" id="roadmap">
      <div className="container">
        <div className="roadmap-header">
          <span className="section-label">Roadmap</span>
          <h2 className="section-title">What's coming next.</h2>
          <p className="section-subtitle">
            Prompter is actively evolving. Here's a look at what's shipping and what's planned.
          </p>
        </div>

        <div className="roadmap-timeline">
          {milestones.map((m, i) => {
            const cfg = statusConfig[m.status]
            return (
              <div key={i} className="roadmap-item" style={{ '--rm-color': cfg.color }}>
                <div className="roadmap-dot-col">
                  <div className={`roadmap-dot ${m.status === 'done' ? 'roadmap-dot-done' : ''}`} />
                  {i < milestones.length - 1 && <div className="roadmap-line" />}
                </div>
                <div className="roadmap-content glass-card">
                  <div className="roadmap-content-top">
                    <h4 className="roadmap-title">{m.title}</h4>
                    <span className="roadmap-badge" style={{ '--badge-color': cfg.color }}>
                      {cfg.label}
                    </span>
                  </div>
                  <p className="roadmap-desc">{m.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
