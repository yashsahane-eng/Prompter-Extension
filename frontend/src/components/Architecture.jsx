import './Architecture.css'

const flowSteps = [
  { label: 'User types rough prompt', icon: '⌨', color: '#8b5cf6' },
  { label: 'Prompter detects ChatGPT input', icon: '🔍', color: '#3b82f6' },
  { label: 'User clicks Improve Prompt', icon: '✨', color: '#06b6d4' },
  { label: 'Prompt sent for improvement', icon: '⚡', color: '#f59e0b' },
  { label: 'Structured prompt generated', icon: '📋', color: '#10b981' },
  { label: 'User inserts improved prompt', icon: '✓', color: '#22c55e' },
]

const archCards = [
  {
    num: '01',
    title: 'Prompt Detection',
    icon: '🔍',
    color: '#8b5cf6',
    points: [
      'Detects prompt input inside ChatGPT using MutationObserver',
      'Monitors user prompt content in real-time',
      'Handles SPA navigation and DOM rerenders',
    ],
  },
  {
    num: '02',
    title: 'Prompt Rewriting',
    icon: '✏',
    color: '#3b82f6',
    points: [
      'Improves vague prompts into structured prompts',
      'Keyword-based template matching for domain specificity',
      'Falls back to generic structured output when needed',
    ],
  },
  {
    num: '03',
    title: 'Improvement Engine',
    icon: '⚙',
    color: '#06b6d4',
    points: [
      'Uses prompt logic + model enhancement via backend proxy',
      'AI-powered rewriting with OpenAI gpt-4o-mini',
      'Local heuristic fallback when API is unreachable',
    ],
  },
  {
    num: '04',
    title: 'Prompt Insertion',
    icon: '📥',
    color: '#10b981',
    points: [
      'Inserts improved prompt back into ChatGPT input',
      'ProseMirror-compatible via execCommand strategy',
      'Preserves undo history and editor state',
    ],
  },
]

export default function Architecture() {
  return (
    <section className="architecture section" id="architecture">
      <div className="container">

        {/* ── Section header ─────────────────────────────── */}
        <div className="arch-header">
          <span className="section-label">Under The Hood</span>
          <h2 className="section-title">How Prompter Works Internally</h2>
          <p className="section-subtitle">
            A transparent look at the architecture behind every prompt improvement.
          </p>
        </div>

        {/* ── Visual flow diagram ────────────────────────── */}
        <div className="arch-flow">
          {flowSteps.map((step, i) => (
            <div key={i} className="arch-flow-item">
              <div className="arch-flow-node" style={{ '--node-color': step.color }}>
                <span className="arch-flow-icon">{step.icon}</span>
              </div>
              <span className="arch-flow-label">{step.label}</span>
              {i < flowSteps.length - 1 && (
                <div className="arch-flow-arrow">
                  <svg width="12" height="24" viewBox="0 0 12 24" fill="none">
                    <path d="M6 0 L6 18 M2 14 L6 20 L10 14" stroke="rgba(139,92,246,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Architecture cards ─────────────────────────── */}
        <div className="arch-cards-header">
          <h3 className="arch-cards-title">Architecture Overview</h3>
        </div>

        <div className="arch-cards">
          {archCards.map((card, i) => (
            <div key={i} className="arch-card glass-card" style={{ '--card-accent': card.color }}>
              <div className="arch-card-top">
                <span className="arch-card-num">{card.num}</span>
                <span className="arch-card-icon">{card.icon}</span>
              </div>
              <h4 className="arch-card-title">{card.title}</h4>
              <ul className="arch-card-list">
                {card.points.map((pt, j) => (
                  <li key={j}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
