import { useEffect } from 'react'
import { portfolioContent } from '../data/content'
import { RevealBlock } from '../components/MotionPrimitives'

export default function ExperiencePage() {
  const { experience, education, personalInfo } = portfolioContent

  useEffect(() => {
    document.title = `Experience | ${personalInfo.name}`
  }, [personalInfo.name])

  return (
    <div className="page-shell container">
      <RevealBlock>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Internships & Technical Training
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '2.5rem' }}>
          Experience
        </h1>
      </RevealBlock>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {experience.map((exp, idx) => (
          <RevealBlock key={exp.id} delay={idx * 0.04}>
            <div className="ledger-card" data-glow style={{ padding: 'clamp(1.35rem, 3vw, 2rem)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.65rem' }}>
                <span className="mono-label" style={{ color: 'var(--accent)' }}>{exp.period}</span>
                <span className="tech-tag">{exp.type}</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                {exp.role}
              </h2>
              <div style={{ color: 'var(--ink-primary)', fontSize: '0.96rem', marginBottom: '0.85rem' }}>
                {exp.company}
              </div>
              <p style={{ color: 'var(--ink-muted)', lineHeight: 1.6, marginBottom: '1.1rem' }}>
                {exp.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {exp.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>

      {/* Education Block */}
      <section className="section-block" style={{ marginTop: 'clamp(3rem, 6vw, 4.5rem)' }}>
        <RevealBlock>
          <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
            Academic Foundation
          </div>
          <h2 className="section-heading" style={{ marginBottom: '1.75rem' }}>
            Education
          </h2>
        </RevealBlock>

        <div style={{ display: 'grid', gap: '1.25rem' }}>
          {education.map((edu) => (
            <RevealBlock key={edu.id}>
              <div className="ledger-card" data-glow style={{ padding: 'clamp(1.5rem, 3.5vw, 2.25rem)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <span className="mono-label" style={{ color: 'var(--verified)' }}>
                    {edu.period}
                  </span>
                  <span className="status-pill">{edu.score}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.35rem, 2.6vw, 1.8rem)', fontWeight: 700, marginBottom: '0.35rem' }}>
                  {edu.degree}
                </h3>
                <div style={{ color: 'var(--ink-muted)', fontSize: '1.02rem', marginBottom: '1.25rem' }}>
                  {edu.institution}
                </div>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.85rem' }}>
                  {edu.highlights.map((h) => (
                    <li
                      key={h}
                      style={{
                        paddingLeft: '1rem',
                        borderLeft: '2px solid var(--accent)',
                        color: 'var(--ink-muted)',
                        fontSize: '1rem',
                        lineHeight: 1.6,
                      }}
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>
    </div>
  )
}
