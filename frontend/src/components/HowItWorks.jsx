import './HowItWorks.css'

const steps = [
  {
    num: '01',
    title: 'Install Extension',
    desc: 'Add Prompter to Chrome or Brave in one click. It runs quietly beside your AI prompt bar.',
    icon: '⬇',
  },
  {
    num: '02',
    title: 'Improve Prompt',
    desc: 'Type any rough idea and click ✨ Improve. Prompter transforms it into a structured, detailed prompt.',
    icon: '✨',
  },
  {
    num: '03',
    title: 'Use Better AI Outputs',
    desc: 'Get dramatically better responses from ChatGPT, Claude, Gemini and any AI — every time.',
    icon: '🚀',
  },
]

export default function HowItWorks() {
  return (
    <section className="how-it-works section" id="how-it-works">
      <div className="container">
        <div className="how-header">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">Three steps to better prompts.</h2>
          <p className="section-subtitle">
            No setup, no configuration. Just install and start improving your AI interactions.
          </p>
        </div>

        <div className="how-steps">
          {steps.map((step, i) => (
            <div key={i} className="how-card glass-card">
              <div className="how-card-num">{step.num}</div>
              <div className="how-card-icon">{step.icon}</div>
              <h3 className="how-card-title">{step.title}</h3>
              <p className="how-card-desc">{step.desc}</p>
              {i < steps.length - 1 && <div className="how-connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
