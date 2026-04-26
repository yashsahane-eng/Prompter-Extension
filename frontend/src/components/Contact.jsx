import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, wire this to a backend or email service
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-inner">
          <div className="contact-info">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">Contact Me</h2>
            <p className="section-subtitle">
              Have questions, feedback, or want to collaborate? Reach out anytime.
            </p>

            <div className="contact-links">
              <a href="https://github.com/yashsahane-eng/Prompter-Extension" target="_blank" rel="noopener noreferrer" className="contact-link-card glass-card">
                <span className="contact-link-icon">📂</span>
                <div>
                  <div className="contact-link-title">GitHub</div>
                  <div className="contact-link-sub">View source & contribute</div>
                </div>
              </a>
              <a href="mailto:sahaneyash.mern@gmail.com" className="contact-link-card glass-card">
                <span className="contact-link-icon">✉</span>
                <div>
                  <div className="contact-link-title">Email</div>
                  <div className="contact-link-sub">sahaneyash.mern@gmail.com</div>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">Name</label>
              <input
                id="contact-name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">Email</label>
              <input
                id="contact-email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">Message</label>
              <textarea
                id="contact-message"
                className="form-input form-textarea"
                placeholder="How can I help?"
                rows="4"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary form-submit">
              {sent ? '✓ Message Sent' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
