import { useEffect, useState } from 'react'
import { portfolioContent } from '../data/content'
import { RevealBlock, MagneticAction } from '../components/MotionPrimitives'

export default function ContactPage() {
  const { personalInfo } = portfolioContent
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.title = `Contact | ${personalInfo.name}`
  }, [personalInfo.name])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  return (
    <div className="page-shell container">
      <RevealBlock>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Direct Channel
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '1rem' }}>
          Contact
        </h1>
        <p style={{ color: 'var(--ink-muted)', maxWidth: '54ch', marginBottom: '2.5rem' }}>
          Open to AI security research collaborations, post-quantum cryptography engineering, and full-stack internships.
        </p>
      </RevealBlock>

      <div className="grid-2">
        <RevealBlock delay={0.05}>
          <div className="ledger-card" style={{ padding: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}>
            <div className="mono-label" style={{ marginBottom: '0.6rem' }}>Primary Email</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2.5vw, 1.7rem)', fontWeight: 700, marginBottom: '1.5rem', wordBreak: 'break-word' }}>
              {personalInfo.email}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <MagneticAction href={`mailto:${personalInfo.email}`} className="btn-primary">
                Send Email
              </MagneticAction>
              <button type="button" onClick={copyEmail} className="btn-secondary">
                {copied ? 'Copied to Clipboard' : 'Copy Address'}
              </button>
            </div>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div className="ledger-card" style={{ padding: 'clamp(1.5rem, 3.5vw, 2.25rem)', display: 'grid', gap: '1rem' }}>
            <div className="mono-label">Verified Profiles</div>
            <a href={personalInfo.links.github} target="_blank" rel="noreferrer" className="btn-secondary" style={{ justifyContent: 'space-between' }}>
              <span>GitHub</span>
              <span className="mono-label">@harisaravananm</span>
            </a>
            <a href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" className="btn-secondary" style={{ justifyContent: 'space-between' }}>
              <span>LinkedIn</span>
              <span className="mono-label">Profile</span>
            </a>
            <a href={personalInfo.links.huggingface} target="_blank" rel="noreferrer" className="btn-secondary" style={{ justifyContent: 'space-between' }}>
              <span>Hugging Face</span>
              <span className="mono-label">Spaces</span>
            </a>
          </div>
        </RevealBlock>
      </div>
    </div>
  )
}
