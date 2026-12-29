import { useEffect } from 'react'
import { portfolioContent } from '../data/content'
import { RevealBlock } from '../components/MotionPrimitives'

export default function EducationPage() {
  const { education, personalInfo } = portfolioContent

  useEffect(() => {
    document.title = `Education | ${personalInfo.name}`
  }, [personalInfo.name])

  return (
    <div className="page-shell container">
      <RevealBlock>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Academic Record
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '2.5rem' }}>
          Education
        </h1>
      </RevealBlock>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {education.map((edu) => (
          <RevealBlock key={edu.id}>
            <div className="ledger-card" style={{ padding: 'clamp(1.5rem, 3.5vw, 2.5rem)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
                <span className="mono-label" style={{ color: 'var(--accent)' }}>
                  {edu.period.replace('──', 'to')}
                </span>
                <span className="status-pill">{edu.score}</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 700, marginBottom: '0.4rem' }}>
                {edu.degree}
              </h2>
              <div style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem', fontSize: '1.02rem' }}>
                {edu.institution}
              </div>
              <ul style={{ listStyle: 'none', display: 'grid', gap: '0.85rem' }}>
                {edu.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      paddingLeft: '1rem',
                      borderLeft: '2px solid var(--accent)',
                      color: 'var(--ink-primary)',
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
    </div>
  )
}
