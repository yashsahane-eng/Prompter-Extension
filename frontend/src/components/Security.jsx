import './Security.css'

const points = [
  {
    icon: '🔒',
    title: 'No Prompt History Stored',
    desc: 'By default, no prompt history is persisted locally. Your data stays ephemeral.',
  },
  {
    icon: '🛡',
    title: 'No Personal Data Collection',
    desc: 'Prompter does not collect, track, or transmit personal information of any kind.',
  },
  {
    icon: '⚡',
    title: 'Prompts Processed Only For Improvement',
    desc: 'Your prompts are sent to the improvement engine solely for rewriting — nothing else.',
  },
  {
    icon: '🎛',
    title: 'User Remains In Control',
    desc: 'Preview before inserting. Restore original anytime. Disable the extension per-site.',
  },
]

export default function Security() {
  return (
    <section className="security section" id="security">
      <div className="container">
        <div className="security-inner">
          <div className="security-info">
            <span className="section-label">Security & Privacy</span>
            <h2 className="section-title">Your prompts, your control.</h2>
            <p className="section-subtitle">
              Prompter is designed with transparency and user trust at its core. 
              Here's exactly how your data is handled.
            </p>
          </div>

          <div className="security-grid">
            {points.map((pt, i) => (
              <div key={i} className="security-card glass-card">
                <div className="security-card-icon">{pt.icon}</div>
                <h4 className="security-card-title">{pt.title}</h4>
                <p className="security-card-desc">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
