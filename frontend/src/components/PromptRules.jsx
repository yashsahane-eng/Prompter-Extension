import './PromptRules.css'

const rules = [
  {
    icon: '🎯',
    title: 'Be Specific',
    desc: 'Replace vague words with concrete details. "Build app" becomes "Build a React dashboard with auth."',
    example: { bad: 'Make a website', good: 'Build a Next.js landing page with contact form' },
  },
  {
    icon: '🔒',
    title: 'Include Constraints',
    desc: 'Define limits, boundaries, and non-functional requirements upfront.',
    example: { bad: 'Add database', good: 'Use PostgreSQL with max 50ms query time' },
  },
  {
    icon: '🛠',
    title: 'Mention Tech Stack',
    desc: 'Naming the tools helps the AI produce code-ready, framework-specific answers.',
    example: { bad: 'Create API', good: 'Create a Node.js Express REST API with JWT auth' },
  },
  {
    icon: '📋',
    title: 'Define Expected Output',
    desc: 'Tell the AI what shape the answer should take — code, plan, checklist, or analysis.',
    example: { bad: 'Help with deployment', good: 'Provide a Docker + CI/CD deployment guide' },
  },
  {
    icon: '⚠',
    title: 'Include Edge Cases',
    desc: 'Ask about failures, errors, and unusual inputs explicitly.',
    example: { bad: 'Handle login', good: 'Handle expired tokens, network failures, and rate limits' },
  },
]

export default function PromptRules() {
  return (
    <section className="prompt-rules section" id="prompt-rules">
      <div className="container">

        <div className="pr-header">
          <span className="section-label">Prompt Writing Rules</span>
          <h2 className="section-title">Write prompts that work.</h2>
          <p className="section-subtitle">
            Five principles that consistently produce better AI responses across every model.
          </p>
        </div>

        <div className="pr-grid">
          {rules.map((rule, i) => (
            <div key={i} className="pr-card glass-card">
              <div className="pr-card-header">
                <span className="pr-card-icon">{rule.icon}</span>
                <h3 className="pr-card-title">{rule.title}</h3>
              </div>
              <p className="pr-card-desc">{rule.desc}</p>

              <div className="pr-example">
                <div className="pr-example-row pr-example-bad">
                  <span className="pr-example-label">✕</span>
                  <code>{rule.example.bad}</code>
                </div>
                <div className="pr-example-row pr-example-good">
                  <span className="pr-example-label">✓</span>
                  <code>{rule.example.good}</code>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
