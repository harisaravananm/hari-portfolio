import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { portfolioContent } from '../data/content'
import { RevealBlock } from '../components/MotionPrimitives'
import { assetUrl } from '../utils/assetUrl'

const TOOL_ICONS = [
  { name: 'Python', src: '/assets/icons/python.png' },
  { name: 'React', src: '/assets/icons/react.png' },
  { name: 'HTML5', src: '/assets/icons/html.png' },
  { name: 'CSS3', src: '/assets/icons/css.png' },
  { name: 'Docker', src: '/assets/icons/docker.png' },
]

export default function SkillsPage() {
  const { skills, personalInfo } = portfolioContent

  useEffect(() => {
    document.title = `Technical Stack | ${personalInfo.name}`
  }, [personalInfo.name])

  return (
    <div className="page-shell container">
      <RevealBlock>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Capabilities Matrix
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '1rem' }}>
          Technical Stack
        </h1>
        <p style={{ color: 'var(--ink-muted)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '58ch', marginBottom: '1.5rem' }}>
          Core domains spanning Explainable AI, Post-Quantum Cryptography, Full-Stack React engineering, and Linux/Docker workflows.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.25rem' }}>
          {TOOL_ICONS.map((icon) => (
            <div
              key={icon.name}
              className="ledger-card"
              data-glow
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.55rem 0.9rem',
              }}
            >
              <img src={assetUrl(icon.src)} alt={icon.name} style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
              <span className="mono-label" style={{ color: 'var(--ink-primary)' }}>{icon.name}</span>
            </div>
          ))}
        </div>
      </RevealBlock>

      <div className="grid-2">
        {skills.map((group, idx) => (
          <RevealBlock key={group.id} delay={idx * 0.04}>
            <div className="ledger-card" data-glow style={{ padding: 'clamp(1.5rem, 3vw, 2rem)', height: '100%' }}>
              <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                {group.category}
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                {group.title}
              </h2>
              <p style={{ color: 'var(--ink-muted)', fontSize: '1.02rem', lineHeight: 1.6, marginBottom: '1.4rem' }}>
                {group.description}
              </p>
              <ul style={{ listStyle: 'none', display: 'grid', gap: '0.65rem' }}>
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      paddingBlock: '0.5rem',
                      borderBottom: '1px solid var(--line)',
                      fontSize: '1rem',
                    }}
                  >
                    <span>{item.name}</span>
                    {item.route ? (
                      <Link
                        to={item.route}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.875rem',
                          color: 'var(--accent)',
                          whiteSpace: 'nowrap',
                          textDecoration: 'underline',
                          textUnderlineOffset: '3px',
                        }}
                      >
                        {item.projectLabel}
                      </Link>
                    ) : item.projectId ? (
                      <Link
                        to={`/projects?highlight=${item.projectId}`}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.875rem',
                          color: 'var(--accent)',
                          whiteSpace: 'nowrap',
                          textDecoration: 'underline',
                          textUnderlineOffset: '3px',
                        }}
                      >
                        {item.projectLabel}
                      </Link>
                    ) : (
                      <span className="mono-label" style={{ color: 'var(--ink-dim)', fontSize: '0.82rem' }}>
                        Core Skill
                      </span>
                    )}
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
