import { useEffect } from 'react'
import certsData from '../data/certs-metadata.json'
import { portfolioContent } from '../data/content'
import { RevealBlock } from '../components/MotionPrimitives'
import { assetUrl } from '../utils/assetUrl'

export default function WorkshopsPage() {
  const workshops = certsData.filter((c) => c.category === 'workshop')

  useEffect(() => {
    document.title = `Workshops | ${portfolioContent.personalInfo.name}`
  }, [])

  return (
    <div className="page-shell container">
      <RevealBlock>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Technical Labs & Seminars
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '2.5rem' }}>
          Workshops
        </h1>
      </RevealBlock>

      <div className="grid-2">
        {workshops.map((w, idx) => (
          <RevealBlock key={w.id} delay={idx * 0.05}>
            <div className="ledger-card" style={{ overflow: 'hidden', height: '100%' }}>
              <div
                style={{
                  aspectRatio: '4 / 3',
                  borderBottom: '1px solid var(--line)',
                  backgroundColor: '#0D1015',
                  padding: '0.65rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={assetUrl(w.imageWebp || w.imageJpg)}
                  alt={w.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div style={{ padding: '1.35rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  {w.issuer} | {w.date}
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 700, lineHeight: 1.3 }}>
                  {w.name}
                </h2>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>
    </div>
  )
}
