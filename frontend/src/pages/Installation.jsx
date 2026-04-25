import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Installation.css'

const steps = [
  {
    num: '01',
    title: 'Open Extensions Page',
    desc: 'Navigate to your browser\'s extensions management page.',
    code: 'chrome://extensions',
    note: 'Works in both Chrome and Brave.',
  },
  {
    num: '02',
    title: 'Enable Developer Mode',
    desc: 'Toggle the Developer Mode switch in the top-right corner of the extensions page.',
    code: null,
    note: 'This allows loading unpacked extensions.',
  },
  {
    num: '03',
    title: 'Click Load Unpacked',
    desc: 'Click the "Load unpacked" button that appears after enabling Developer Mode.',
    code: null,
    note: 'A file picker dialog will open.',
  },
  {
    num: '04',
    title: 'Select Extension Folder',
    desc: 'Navigate to and select the Prompter extension folder containing manifest.json.',
    code: null,
    note: 'Select the root folder, not individual files.',
  },
  {
    num: '05',
    title: 'Pin the Extension',
    desc: 'Click the puzzle piece icon in the toolbar, then pin Prompter for quick access.',
    code: null,
    note: 'Optional but recommended.',
  },
  {
    num: '06',
    title: 'Open ChatGPT & Test',
    desc: 'Navigate to chatgpt.com and verify the ✨ Improve Prompt button appears near the input.',
    code: 'https://chatgpt.com',
    note: 'The extension activates automatically.',
  },
]

const browsers = [
  {
    name: 'Google Chrome',
    icon: '🌐',
    version: 'v88+',
    color: '#4285f4',
    features: ['Full MV3 support', 'Native extension APIs', 'Primary development target'],
  },
  {
    name: 'Brave Browser',
    icon: '🦁',
    version: 'v1.25+',
    color: '#fb542b',
    features: ['Chromium-based compatibility', 'Full MV3 support', 'Enhanced privacy defaults'],
  },
]

export default function Installation() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="install-page">

      {/* ── Hero header ──────────────────────────────────── */}
      <section className="install-hero">
        <div className="container">
          <Link to="/" className="install-back">← Back to Home</Link>
          <div className="install-hero-content">
            <span className="install-badge">
              <span className="install-badge-dot" />
              Developer Preview
            </span>
            <h1 className="install-title">Install Prompter</h1>
            <p className="install-subtitle">
              Prompter is currently available as an unpacked extension. 
              Follow these steps to install it in Chrome or Brave.
            </p>
          </div>
        </div>
      </section>

      {/* ── Browser support ──────────────────────────────── */}
      <section className="install-section">
        <div className="container">
          <h2 className="install-section-title">Supported Browsers</h2>
          <div className="install-browsers">
            {browsers.map((b, i) => (
              <div key={i} className="install-browser-card glass-card" style={{ '--browser-color': b.color }}>
                <div className="install-browser-header">
                  <span className="install-browser-icon">{b.icon}</span>
                  <div>
                    <div className="install-browser-name">{b.name}</div>
                    <div className="install-browser-version">{b.version}</div>
                  </div>
                </div>
                <ul className="install-browser-features">
                  {b.features.map((f, j) => (
                    <li key={j}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Step-by-step guide ───────────────────────────── */}
      <section className="install-section">
        <div className="container">
          <h2 className="install-section-title">Installation Steps</h2>
          <div className="install-steps">
            {steps.map((step, i) => (
              <div key={i} className="install-step">
                <div className="install-step-rail">
                  <div className="install-step-num">{step.num}</div>
                  {i < steps.length - 1 && <div className="install-step-line" />}
                </div>
                <div className="install-step-content glass-card">
                  <h3 className="install-step-title">{step.title}</h3>
                  <p className="install-step-desc">{step.desc}</p>
                  {step.code && (
                    <div className="install-step-code">
                      <code>{step.code}</code>
                    </div>
                  )}
                  <span className="install-step-note">{step.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Troubleshooting ──────────────────────────────── */}
      <section className="install-section">
        <div className="container">
          <h2 className="install-section-title">Troubleshooting</h2>
          <div className="install-faq">
            <div className="install-faq-item glass-card">
              <h4 className="install-faq-q">Extension not showing on ChatGPT?</h4>
              <p className="install-faq-a">
                Refresh the ChatGPT page after installing. If the ✨ button still doesn't appear, 
                check that the extension is enabled in <code>chrome://extensions</code>.
              </p>
            </div>
            <div className="install-faq-item glass-card">
              <h4 className="install-faq-q">Getting a manifest error?</h4>
              <p className="install-faq-a">
                Make sure you selected the folder containing <code>manifest.json</code>, not a parent 
                directory. The file must be at the root of the selected folder.
              </p>
            </div>
            <div className="install-faq-item glass-card">
              <h4 className="install-faq-q">Extension disappears after restart?</h4>
              <p className="install-faq-a">
                Unpacked extensions persist across restarts. If removed, re-load it from the same folder. 
                Your settings are preserved in <code>chrome.storage.local</code>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Back to home ─────────────────────────────────── */}
      <section className="install-section install-section-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/" className="btn btn-secondary">
            ← Back to Home
          </Link>
        </div>
      </section>

    </div>
  )
}
