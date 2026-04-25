import './Features.css'

const features = [
  {
    icon: '✨',
    title: 'Prompt Improvement',
    desc: 'AI-powered transformation that expands vague prompts into structured, development-ready instructions with clear objectives, constraints, and edge cases.',
    color: '#8b5cf6',
  },
  {
    icon: '📊',
    title: 'Prompt Score',
    desc: 'Instant quality analysis rates your prompt 1–10 and shows exactly what\'s missing — tech stack, constraints, security, testing strategy and more.',
    color: '#3b82f6',
  },
  {
    icon: '🔄',
    title: 'Improve Again',
    desc: 'Not perfect yet? Click Improve Again for iterative refinement. Each pass adds more detail and polish to your prompt.',
    color: '#10b981',
  },
  {
    icon: '🎯',
    title: 'Multi-Model Optimization',
    desc: 'Optimize output for ChatGPT, Claude, or Gemini. Each model has different strengths — Prompter adapts accordingly.',
    color: '#f59e0b',
  },
  {
    icon: '⌨',
    title: 'Keyboard Shortcut',
    desc: 'Press Alt+I to instantly improve your prompt without leaving the keyboard. Built for developers who value speed.',
    color: '#06b6d4',
  },
]

export default function Features() {
  return (
    <section className="features section" id="features">
      <div className="container">
        <div className="features-header">
          <span className="section-label">Features</span>
          <h2 className="section-title">Everything you need for better prompts.</h2>
          <p className="section-subtitle">
            Professional prompt engineering tools, built directly into your AI workflow.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card glass-card" style={{ '--feature-color': f.color }}>
              <div className="feature-icon-wrap">
                <span className="feature-icon">{f.icon}</span>
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
