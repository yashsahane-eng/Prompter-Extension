import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const platforms = [
  { name: 'ChatGPT', icon: '🤖', color: '#10b981', delay: 0 },
  { name: 'Gemini', icon: '✦', color: '#3b82f6', delay: 0.5 },
  { name: 'Claude', icon: '◈', color: '#f59e0b', delay: 1 },
  { name: 'Grok', icon: '⚡', color: '#ef4444', delay: 1.5 },
]

export default function Hero() {
  const orbitsRef = useRef(null)

  useEffect(() => {
    let frame
    let angle = 0
    const el = orbitsRef.current
    if (!el) return

    function animate() {
      angle += 0.003
      const cards = el.querySelectorAll('.hero-platform')
      cards.forEach((card, i) => {
        const offset = (i / cards.length) * Math.PI * 2
        const x = Math.cos(angle + offset) * 120
        const y = Math.sin(angle + offset) * 60
        const scale = 0.85 + Math.sin(angle + offset) * 0.15
        card.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
        card.style.opacity = 0.6 + Math.sin(angle + offset) * 0.4
      })
      frame = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="hero section">
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            AI-Powered Prompt Engineering
          </div>

          <h1 className="hero-title">
            Turn Rough Ideas Into{' '}
            <span className="hero-gradient">Better AI Prompts.</span>
          </h1>

          <p className="hero-subtitle">
            Use the Prompter browser extension to expand vague prompts into 
            structured development-ready instructions inside your AI workflow.
          </p>

          <div className="hero-actions">
            <Link to="/docs/installation" className="btn btn-primary btn-lg">
              <span>⬇</span> Install Beta Extension
            </Link>
            <a href="#docs" className="btn btn-secondary btn-lg">
              View Docs
            </a>
          </div>
        </div>

        <div className="hero-visual" ref={orbitsRef}>
          <div className="hero-orbit-ring" />
          <div className="hero-orbit-ring hero-orbit-ring-2" />
          <div className="hero-core">
            <span className="hero-core-icon">✨</span>
            <span className="hero-core-label">Prompter</span>
          </div>
          {platforms.map((p) => (
            <div
              key={p.name}
              className="hero-platform glass-card"
              style={{ '--platform-color': p.color, animationDelay: `${p.delay}s` }}
            >
              <span className="hero-platform-icon">{p.icon}</span>
              <span className="hero-platform-name">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
