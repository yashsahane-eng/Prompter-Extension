import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Docs.css'

/* ── Table of Contents ─────────────────────────────────────── */
const tocItems = [
  { id: 'docs-hero', label: 'Overview' },
  { id: 'what-is-prompter', label: 'What Is Prompter' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'core-features', label: 'Core Features' },
  { id: 'installation-guide', label: 'Installation' },
  { id: 'best-practices', label: 'Best Practices' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'security-privacy', label: 'Security & Privacy' },
  { id: 'about-builder', label: 'About' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'github-section', label: 'GitHub' },
  { id: 'docs-contact', label: 'Contact' },
]

/* ── Data ──────────────────────────────────────────────────── */
const flowSteps = [
  { label: 'Write rough prompt', icon: '✏', color: '#8b5cf6' },
  { label: 'Click Improve Prompt', icon: '✨', color: '#3b82f6' },
  { label: 'Prompt gets expanded', icon: '📋', color: '#06b6d4' },
  { label: 'Insert improved prompt', icon: '📥', color: '#f59e0b' },
  { label: 'Use better AI output', icon: '🚀', color: '#10b981' },
]

const coreFeatures = [
  { icon: '✨', title: 'Improve Prompt', desc: 'One-click AI-powered prompt expansion that transforms vague ideas into structured, development-ready instructions.', color: '#8b5cf6' },
  { icon: '📊', title: 'Prompt Score', desc: 'Instant quality analysis rates your prompt 1–10 and highlights exactly what\'s missing — stack, constraints, testing and more.', color: '#3b82f6' },
  { icon: '🔄', title: 'Improve Again', desc: 'Iterative refinement — each pass adds more detail, edge cases, and polish to your prompt until it\'s production-ready.', color: '#10b981' },
  { icon: '🎯', title: 'Prompt Type Selector', desc: 'Optimize output for different models. Each AI has different strengths — Prompter adapts the prompt format accordingly.', color: '#f59e0b' },
  { icon: '⌨', title: 'Keyboard Shortcut', desc: 'Press Alt+I to instantly improve your prompt without leaving the keyboard. Built for developers who value speed.', color: '#06b6d4' },
  { icon: '📥', title: 'Prompt Insertion', desc: 'Inserts the improved prompt directly into your AI\'s input box. No copy-paste needed — works seamlessly with ChatGPT.', color: '#22c55e' },
]

const installSteps = [
  { num: '01', title: 'Open chrome://extensions', desc: 'Navigate to your browser\'s extensions management page. Works in Chrome and Brave.' },
  { num: '02', title: 'Enable Developer Mode', desc: 'Toggle the Developer Mode switch in the top-right corner of the extensions page.' },
  { num: '03', title: 'Load Unpacked', desc: 'Click the "Load unpacked" button that appears after enabling Developer Mode.' },
  { num: '04', title: 'Select Extension Folder', desc: 'Navigate to and select the Prompter extension folder containing manifest.json.' },
  { num: '05', title: 'Pin Extension', desc: 'Click the puzzle piece icon in the toolbar, then pin Prompter for quick access.' },
  { num: '06', title: 'Test in ChatGPT', desc: 'Navigate to chatgpt.com and verify the ✨ Improve Prompt button appears.' },
]

const techStack = [
  { icon: '🌐', label: 'Chrome / Brave Extension', desc: 'Chromium-based browser extension', color: '#4285f4' },
  { icon: '📦', label: 'Manifest V3', desc: 'Latest extension platform standard', color: '#8b5cf6' },
  { icon: '⚡', label: 'JavaScript', desc: 'Core extension logic & DOM manipulation', color: '#f59e0b' },
  { icon: '🔍', label: 'MutationObserver', desc: 'Real-time prompt box detection', color: '#06b6d4' },
  { icon: '🤖', label: 'AI Prompt Improvement Backend', desc: 'Server-side prompt enhancement via GPT', color: '#10b981' },
]

const roadmapItems = [
  { label: 'Claude support', status: 'upcoming', icon: '◈' },
  { label: 'Gemini support', status: 'upcoming', icon: '✦' },
  { label: 'GitHub repository', status: 'upcoming', icon: '📂' },
  { label: 'Better prompt intelligence', status: 'upcoming', icon: '🧠' },
]

/* ── Component ─────────────────────────────────────────────── */
export default function Docs() {
  const [activeSection, setActiveSection] = useState('docs-hero')
  const contentRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  /* scroll-spy */
  useEffect(() => {
    const ids = tocItems.map((t) => t.id)
    const handleScroll = () => {
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= 140) current = id
        }
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="docs-page">

      {/* ── Sidebar TOC ──────────────────────────────────── */}
      <aside className="docs-sidebar">
        <div className="docs-sidebar-inner">
          <div className="docs-sidebar-brand">
            <span className="docs-sidebar-logo">📖</span>
            <span className="docs-sidebar-title">Docs</span>
          </div>
          <nav className="docs-toc">
            {tocItems.map((item) => (
              <button
                key={item.id}
                className={`docs-toc-item ${activeSection === item.id ? 'docs-toc-active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="docs-sidebar-footer">
            <Link to="/" className="docs-back-link">← Back to Home</Link>
          </div>
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────── */}
      <div className="docs-content" ref={contentRef}>

        {/* Mobile back link */}
        <div className="docs-mobile-back">
          <Link to="/" className="docs-back-link">← Back to Home</Link>
        </div>

        {/* 1. Hero ──────────────────────────────────────── */}
        <section className="docs-section docs-hero-section" id="docs-hero">
          <span className="docs-badge">
            <span className="docs-badge-dot" />
            Developer Preview
          </span>
          <h1 className="docs-hero-title">
            Prompter <span className="docs-gradient">Documentation</span>
          </h1>
          <p className="docs-hero-subtitle">
            Everything you need to understand, install and use Prompter effectively.
          </p>
        </section>

        {/* 2. What Is Prompter ──────────────────────────── */}
        <section className="docs-section" id="what-is-prompter">
          <span className="section-label">Introduction</span>
          <h2 className="docs-section-title">What Is Prompter?</h2>
          <div className="docs-prose">
            <p>
              <strong>Prompter</strong> is a browser extension that improves rough prompts written 
              inside ChatGPT by expanding them into more detailed, structured prompts — designed to 
              produce significantly better AI outputs.
            </p>
            <div className="docs-info-grid">
              <div className="docs-info-card glass-card">
                <span className="docs-info-icon">🔍</span>
                <h4>Detects Prompt Box</h4>
                <p>Automatically detects the ChatGPT prompt input using MutationObserver — no manual setup required.</p>
              </div>
              <div className="docs-info-card glass-card">
                <span className="docs-info-icon">✨</span>
                <h4>Improves Prompts</h4>
                <p>Transforms vague or incomplete prompts into structured, detailed instructions with context and constraints.</p>
              </div>
              <div className="docs-info-card glass-card">
                <span className="docs-info-icon">📥</span>
                <h4>Inserts Improved Prompts</h4>
                <p>Injects the improved prompt directly back into the AI input box — seamless and instant.</p>
              </div>
              <div className="docs-info-card glass-card">
                <span className="docs-info-icon">🚀</span>
                <h4>Better AI Outputs</h4>
                <p>Better prompts produce better answers. Get more accurate, complete, and useful responses from AI models.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. How It Works ─────────────────────────────── */}
        <section className="docs-section" id="how-it-works">
          <span className="section-label">Workflow</span>
          <h2 className="docs-section-title">How It Works</h2>
          <div className="docs-flow">
            {flowSteps.map((step, i) => (
              <div key={i} className="docs-flow-item">
                <div className="docs-flow-node" style={{ '--node-color': step.color }}>
                  <span className="docs-flow-icon">{step.icon}</span>
                </div>
                <span className="docs-flow-label">{step.label}</span>
                {i < flowSteps.length - 1 && (
                  <div className="docs-flow-arrow">
                    <svg width="12" height="28" viewBox="0 0 12 28" fill="none">
                      <path d="M6 0 L6 20 M2 16 L6 24 L10 16" stroke="rgba(139,92,246,0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 4. Core Features ────────────────────────────── */}
        <section className="docs-section" id="core-features">
          <span className="section-label">Features</span>
          <h2 className="docs-section-title">Core Features</h2>
          <div className="docs-features-grid">
            {coreFeatures.map((f, i) => (
              <div key={i} className="docs-feature-card glass-card" style={{ '--feature-color': f.color }}>
                <div className="docs-feature-icon-wrap">
                  <span>{f.icon}</span>
                </div>
                <h4 className="docs-feature-title">{f.title}</h4>
                <p className="docs-feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Installation Guide ───────────────────────── */}
        <section className="docs-section" id="installation-guide">
          <span className="section-label">Setup</span>
          <h2 className="docs-section-title">Installation Guide</h2>
          <p className="docs-section-subtitle">Install the unpacked extension in under a minute.</p>
          <div className="docs-install-steps">
            {installSteps.map((step, i) => (
              <div key={i} className="docs-install-step">
                <div className="docs-install-rail">
                  <div className="docs-install-num">{step.num}</div>
                  {i < installSteps.length - 1 && <div className="docs-install-line" />}
                </div>
                <div className="docs-install-body glass-card">
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Prompt Best Practices ────────────────────── */}
        <section className="docs-section" id="best-practices">
          <span className="section-label">Best Practices</span>
          <h2 className="docs-section-title">Prompt Best Practices</h2>
          <p className="docs-section-subtitle">See the difference a well-structured prompt makes.</p>
          <div className="docs-compare">
            <div className="docs-compare-card docs-compare-weak glass-card">
              <div className="docs-compare-label docs-compare-label-weak">
                <span className="docs-compare-dot docs-compare-dot-weak" />
                Weak Prompt
              </div>
              <div className="docs-compare-code">
                <code>Build dashboard</code>
              </div>
              <p className="docs-compare-note">Vague, lacks context, no constraints specified.</p>
            </div>
            <div className="docs-compare-arrow">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M8 16H24M20 10L26 16L20 22" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="docs-compare-card docs-compare-strong glass-card">
              <div className="docs-compare-label docs-compare-label-strong">
                <span className="docs-compare-dot docs-compare-dot-strong" />
                Improved Prompt
              </div>
              <div className="docs-compare-code docs-compare-code-strong">
                <code>Create a React SaaS dashboard with auth, analytics, edge cases and deployment guidance.</code>
              </div>
              <p className="docs-compare-note">Specific tech stack, clear scope, actionable structure.</p>
            </div>
          </div>
        </section>

        {/* 7. Technical Stack ──────────────────────────── */}
        <section className="docs-section" id="tech-stack">
          <span className="section-label">Architecture</span>
          <h2 className="docs-section-title">Technical Stack</h2>
          <div className="docs-tech-grid">
            {techStack.map((t, i) => (
              <div key={i} className="docs-tech-card glass-card" style={{ '--tech-color': t.color }}>
                <span className="docs-tech-icon">{t.icon}</span>
                <div>
                  <h4 className="docs-tech-label">{t.label}</h4>
                  <p className="docs-tech-desc">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Security & Privacy ───────────────────────── */}
        <section className="docs-section" id="security-privacy">
          <span className="section-label">Trust</span>
          <h2 className="docs-section-title">Security &amp; Privacy</h2>
          <div className="docs-security-grid">
            <div className="docs-security-card glass-card">
              <span className="docs-security-icon">🔒</span>
              <h4>No Prompt History Stored</h4>
              <p>By default, Prompter does not store or log your prompt history. Your creative process stays private.</p>
            </div>
            <div className="docs-security-card glass-card">
              <span className="docs-security-icon">🛡</span>
              <h4>No Personal Data Collection</h4>
              <p>No personal data is collected, tracked, or shared. The extension operates locally in your browser.</p>
            </div>
            <div className="docs-security-card glass-card">
              <span className="docs-security-icon">✋</span>
              <h4>User Remains in Control</h4>
              <p>You decide when to improve, insert, or discard prompts. Nothing happens without your explicit action.</p>
            </div>
          </div>
        </section>

        {/* 9. About the Builder ────────────────────────── */}
        <section className="docs-section" id="about-builder">
          <span className="section-label">Creator</span>
          <h2 className="docs-section-title">About the Builder</h2>
          <div className="docs-about glass-card">
            <div className="docs-about-avatar">YS</div>
            <div className="docs-about-info">
              <h3 className="docs-about-name">Built by Yash Sahane</h3>
              <p className="docs-about-bio">
                Software engineering and AI-focused builder creating developer tools 
                and intelligent products.
              </p>
            </div>
          </div>
        </section>

        {/* 10. Roadmap ─────────────────────────────────── */}
        <section className="docs-section" id="roadmap">
          <span className="section-label">What's Next</span>
          <h2 className="docs-section-title">Roadmap</h2>
          <div className="docs-roadmap">
            {roadmapItems.map((item, i) => (
              <div key={i} className="docs-roadmap-item glass-card">
                <span className="docs-roadmap-icon">{item.icon}</span>
                <span className="docs-roadmap-label">{item.label}</span>
                <span className="docs-roadmap-status">Upcoming</span>
              </div>
            ))}
          </div>
        </section>

        {/* 11. GitHub Placeholder ──────────────────────── */}
        <section className="docs-section" id="github-section">
          <span className="section-label">Open Source</span>
          <h2 className="docs-section-title">GitHub <span className="docs-coming-soon">(Coming Soon)</span></h2>
          <div className="docs-github glass-card">
            <span className="docs-github-icon">📂</span>
            <p>Repository updates will be published here later. Stay tuned for the public release.</p>
          </div>
        </section>

        {/* 12. Contact ─────────────────────────────────── */}
        <section className="docs-section" id="docs-contact">
          <span className="section-label">Reach Out</span>
          <h2 className="docs-section-title">Contact Me</h2>
          <div className="docs-contact-grid">
            <a href="mailto:sahaneyash.mern@gmail.com" className="docs-contact-card glass-card">
              <span className="docs-contact-icon">✉</span>
              <div>
                <h4>Email</h4>
                <p>sahaneyash.mern@gmail.com</p>
              </div>
            </a>
            <a href="https://github.com/yashsahane-eng" target="_blank" rel="noopener noreferrer" className="docs-contact-card glass-card">
              <span className="docs-contact-icon">📂</span>
              <div>
                <h4>GitHub</h4>
                <p>github.com/yashsahane-eng</p>
              </div>
            </a>
          </div>
        </section>

        {/* ── Bottom CTA ──────────────────────────────── */}
        <section className="docs-section docs-bottom-cta">
          <Link to="/" className="btn btn-secondary">← Back to Home</Link>
          <Link to="/docs/installation" className="btn btn-primary">Install Extension</Link>
        </section>

      </div>
    </div>
  )
}
