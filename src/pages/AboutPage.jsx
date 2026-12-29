import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { portfolioContent } from '../data/content'
import { RevealBlock } from '../components/MotionPrimitives'

export default function AboutPage() {
  const { personalInfo, about, stats } = portfolioContent

  useEffect(() => {
    document.title = `About | ${personalInfo.name}`
  }, [personalInfo.name])

  return (
    <div className="page-shell container">
      <RevealBlock>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Researcher Dossier
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '1.5rem', maxWidth: '22ch' }}>
          {about.headline}
        </h1>
      </RevealBlock>

      <div className="grid-2" style={{ marginTop: '2.5rem', alignItems: 'start' }}>
        <RevealBlock delay={0.05}>
          <div className="ledger-card" style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)', display: 'grid', gap: '1.25rem' }}>
            {about.paragraphs.map((p, i) => (
              <p key={i} style={{ color: i === 0 ? 'var(--ink-primary)' : 'var(--ink-muted)', lineHeight: 1.7, fontSize: '1.02rem' }}>
                {p}
              </p>
            ))}
            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--line)' }}>
              <div className="mono-label" style={{ color: 'var(--verified)', marginBottom: '0.4rem' }}>Target Roles</div>
              <p style={{ color: 'var(--ink-primary)', fontSize: '0.95rem' }}>{about.lookingFor}</p>
            </div>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="ledger-card" style={{ padding: '1.5rem' }}>
              <div className="mono-label" style={{ marginBottom: '1rem' }}>Telemetry Summary</div>
              <div style={{ display: 'grid', gap: '0.9rem' }}>
                {stats.map((s) => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--line)', paddingBottom: '0.6rem' }}>
                    <span style={{ color: 'var(--ink-muted)' }}>{s.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--accent)' }}>{s.value}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--ink-muted)' }}>Institution</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{personalInfo.college}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/projects" className="btn-primary">Inspect Systems</Link>
              <Link to="/contact" className="btn-secondary">Contact</Link>
            </div>
          </div>
        </RevealBlock>
      </div>
    </div>
  )
}
