import { useState } from 'react'
import { portfolioData } from '../data/portfolioData'

export default function ContactSection() {
  const { personalInfo } = portfolioData
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const email = "mharisaravanan@gmail.com"

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4500)
  }

  return (
    <section id="contact" className="page-section">
      <div className="section-header">
        <div className="section-tag">// 06. secure communication channel</div>
        <h2 className="section-title-outlined">initiate contact · book a call</h2>
      </div>

      <div className="contact-grid">
        {/* Contact Form Card */}
        <div className="blueprint-card contact-card glass">
          <div className="bp-grid" />
          <div className="bp-scan" />
          <div className="bp-border" />

          {/* Wireframe corners */}
          <div className="bp-wireframe-corner bp-tl" />
          <div className="bp-wireframe-corner bp-tr" />
          <div className="bp-wireframe-corner bp-bl" />
          <div className="bp-wireframe-corner bp-br" />

          <div className="bp-card-header">
            <span className="bp-annotation">// dispatch_message · encrypted channel</span>
            <span className="bp-status-badge">status: online</span>
          </div>

          {submitted ? (
            <div className="contact-success glass">
              <span className="success-icon">✅</span>
              <h3>message transmitted</h3>
              <p>thank you for reaching out! i will respond to your communication promptly.</p>
            </div>
          ) : (
            <form className="contact-form-bp" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">// sender_name</label>
                  <input id="contact-name" type="text" placeholder="e.g., alex reed" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">// sender_email</label>
                  <input id="contact-email" type="email" placeholder="alex@domain.com" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">// subject_line</label>
                <input id="contact-subject" type="text" placeholder="project collaboration / pqc research inquiry" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-msg">// encrypted_message_body</label>
                <textarea id="contact-msg" rows="5" placeholder="state your objective or query..." required />
              </div>
              <button type="submit" className="btn btn-primary bp-btn-glow">
                <span>[ transmit message ]</span>
              </button>
            </form>
          )}
        </div>

        {/* Contact Info & Social Connections */}
        <div className="contact-info-stack">
          {/* Direct Email Pill with Interactive Copy Action */}
          <div className="blueprint-card glass info-card">
            <span className="info-icon">📧</span>
            <div className="info-text">
              <span className="info-lbl">direct email address</span>
              <span className="info-val">{email}</span>
            </div>
            <button className="btn glass btn-sm copy-btn" onClick={handleCopyEmail}>
              {copied ? 'copied! ✓' : 'copy email'}
            </button>
          </div>

          {/* GitHub Pill */}
          <a href={personalInfo.links.github} target="_blank" rel="noopener noreferrer" className="blueprint-card glass info-card link-card">
            <span className="info-icon">💻</span>
            <div className="info-text">
              <span className="info-lbl">github repository</span>
              <span className="info-val">github.com/harisaravananm</span>
            </div>
            <span className="info-arrow">↗</span>
          </a>

          {/* LinkedIn Pill */}
          <a href={personalInfo.links.linkedin} target="_blank" rel="noopener noreferrer" className="blueprint-card glass info-card link-card">
            <span className="info-icon">🔗</span>
            <div className="info-text">
              <span className="info-lbl">linkedin network</span>
              <span className="info-val">linkedin.com/in/hari-saravanan-m-</span>
            </div>
            <span className="info-arrow">↗</span>
          </a>

          {/* Hugging Face Pill */}
          <a href={personalInfo.links.huggingface} target="_blank" rel="noopener noreferrer" className="blueprint-card glass info-card link-card">
            <span className="info-icon">🤗</span>
            <div className="info-text">
              <span className="info-lbl">hugging face spaces</span>
              <span className="info-val">huggingface.co/HARISARAVANANM</span>
            </div>
            <span className="info-arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
