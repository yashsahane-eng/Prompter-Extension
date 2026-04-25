import './PromptExamples.css'

const examples = [
  {
    weak: 'Build dashboard',
    improved: 'Build a React SaaS dashboard with authentication, role-based access, analytics views, responsive UI, edge case handling, and deployment considerations.',
    weakScore: 3,
    improvedScore: 9,
    improvements: [
      { tag: 'Tech Stack', detail: 'React specified' },
      { tag: 'Requirements', detail: 'Auth, roles, analytics, responsive UI' },
      { tag: 'Edge Cases', detail: 'Error handling included' },
      { tag: 'Output', detail: 'Deployment considerations added' },
    ],
  },
  {
    weak: 'Fix login bug',
    improved: 'Debug a React login issue involving authentication state, session persistence, error handling, and edge cases. Provide root-cause analysis and code-level recommendations.',
    weakScore: 2,
    improvedScore: 9,
    improvements: [
      { tag: 'Constraints', detail: 'Auth state + session persistence scoped' },
      { tag: 'Requirements', detail: 'Root-cause analysis requested' },
      { tag: 'Edge Cases', detail: 'Error handling defined' },
      { tag: 'Output', detail: 'Code-level recommendations expected' },
    ],
  },
  {
    weak: 'Create ecommerce website',
    improved: 'Create an ecommerce platform with product catalog, cart, payments, authentication, admin controls, responsive design, and security considerations.',
    weakScore: 3,
    improvedScore: 9,
    improvements: [
      { tag: 'Requirements', detail: 'Catalog, cart, payments, auth, admin' },
      { tag: 'Constraints', detail: 'Security considerations included' },
      { tag: 'Edge Cases', detail: 'Admin controls and auth edge cases' },
      { tag: 'Output', detail: 'Responsive design specified' },
    ],
  },
]

function ScoreBadge({ score, variant }) {
  const cls = score >= 7 ? 'high' : score >= 4 ? 'mid' : 'low'
  return (
    <span className={`pe-score pe-score-${cls} pe-score-${variant}`}>
      {score}/10
    </span>
  )
}

export default function PromptExamples() {
  return (
    <section className="prompt-examples section" id="prompt-examples">
      <div className="container">

        <div className="pe-header">
          <span className="section-label">Before & After</span>
          <h2 className="section-title">See the difference.</h2>
          <p className="section-subtitle">
            Real examples of how Prompter transforms vague ideas into structured, production-ready prompts.
          </p>
        </div>

        <div className="pe-list">
          {examples.map((ex, i) => (
            <div key={i} className="pe-card glass-card">
              <div className="pe-comparison">
                {/* Weak side */}
                <div className="pe-side pe-weak">
                  <div className="pe-side-header">
                    <span className="pe-side-label pe-label-weak">Weak Prompt</span>
                    <ScoreBadge score={ex.weakScore} variant="weak" />
                  </div>
                  <div className="pe-prompt-box pe-prompt-weak">
                    <code>{ex.weak}</code>
                  </div>
                </div>

                {/* Arrow */}
                <div className="pe-arrow">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14h16M16 8l6 6-6 6" stroke="rgba(139,92,246,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                {/* Improved side */}
                <div className="pe-side pe-improved">
                  <div className="pe-side-header">
                    <span className="pe-side-label pe-label-improved">Improved Prompt</span>
                    <ScoreBadge score={ex.improvedScore} variant="improved" />
                  </div>
                  <div className="pe-prompt-box pe-prompt-improved">
                    <code>{ex.improved}</code>
                  </div>
                </div>
              </div>

              {/* What improved */}
              <div className="pe-improvements">
                <span className="pe-improvements-label">What improved:</span>
                <div className="pe-tags">
                  {ex.improvements.map((imp, j) => (
                    <span key={j} className="pe-tag" title={imp.detail}>
                      <span className="pe-tag-name">{imp.tag}</span>
                      <span className="pe-tag-detail">{imp.detail}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
