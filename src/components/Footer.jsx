import { Link } from 'react-router-dom'
import { portfolioContent } from '../data/content'

export default function Footer() {
  const { personalInfo } = portfolioContent

  return (
    <footer
      style={{
        borderTop: '1px solid var(--line)',
        backgroundColor: 'var(--bg-ground)',
        paddingBlock: '3.5rem 2.5rem',
        position: 'relative',
        zIndex: 1,
        fontSize: '0.95rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', marginBottom: '0.6rem' }}>
              {personalInfo.name}
            </div>
            <p style={{ color: 'var(--ink-muted)', fontSize: '1rem', maxWidth: '34ch', lineHeight: 1.6 }}>
              {personalInfo.title}.
            </p>
          </div>

          <div>
            <div className="mono-label" style={{ marginBottom: '0.9rem' }}>Navigation</div>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.55rem', fontSize: '0.95rem' }}>
              <li><Link to="/projects" style={{ color: 'var(--ink-muted)' }}>Selected Work</Link></li>
              <li><Link to="/skills" style={{ color: 'var(--ink-muted)' }}>Technical Stack</Link></li>
              <li><Link to="/internships" style={{ color: 'var(--ink-muted)' }}>Experience</Link></li>
              <li><Link to="/certifications" style={{ color: 'var(--ink-muted)' }}>Certifications</Link></li>
              <li><Link to="/contact" style={{ color: 'var(--ink-muted)' }}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="mono-label" style={{ marginBottom: '0.9rem' }}>External Profiles</div>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.55rem', fontSize: '0.95rem' }}>
              <li>
                <a href={personalInfo.links.github} target="_blank" rel="noreferrer" style={{ color: 'var(--ink-muted)' }}>
                  GitHub (@harisaravananm)
                </a>
              </li>
              <li>
                <a href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--ink-muted)' }}>
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={personalInfo.links.huggingface} target="_blank" rel="noreferrer" style={{ color: 'var(--ink-muted)' }}>
                  Hugging Face Spaces
                </a>
              </li>
              <li>
                <a href={`mailto:${personalInfo.email}`} style={{ color: 'var(--accent)' }}>
                  {personalInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            paddingTop: '1.5rem',
          }}
        >
          <span className="mono-label">
            Built with React + Motion (motion.dev) | {personalInfo.location}
          </span>
          <span className="mono-label">
            CGPA {personalInfo.cgpa} | {personalInfo.statusLine}
          </span>
        </div>
      </div>
    </footer>
  )
}
