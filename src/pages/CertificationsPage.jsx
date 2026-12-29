import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { portfolioContent } from '../data/content'
import { RevealBlock, SNAP_SPRING, SETTLE_EASE } from '../components/MotionPrimitives'
import { Meteors } from '../components/ui/meteors'
import { assetUrl } from '../utils/assetUrl'

export default function CertificationsPage() {
  const [filter, setFilter] = useState('all')
  const [activeIndex, setActiveIndex] = useState(-1)
  const prefersReduced = useReducedMotion()
  const { certificates: certsData, certCategories: FILTERS } = portfolioContent

  useEffect(() => {
    document.title = `Credentials | ${portfolioContent.personalInfo.name}`
  }, [])

  const filtered = filter === 'all' ? certsData : certsData.filter((c) => c.category === filter)
  const activeCert = activeIndex >= 0 && activeIndex < filtered.length ? filtered[activeIndex] : null

  const goPrev = useCallback(() => {
    setActiveIndex((idx) => (idx <= 0 ? filtered.length - 1 : idx - 1))
  }, [filtered.length])

  const goNext = useCallback(() => {
    setActiveIndex((idx) => (idx >= filtered.length - 1 ? 0 : idx + 1))
  }, [filtered.length])

  useEffect(() => {
    if (!activeCert) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(-1)
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeCert, goPrev, goNext])

  return (
    <div className="page-shell container" style={{ position: 'relative' }}>
      <RevealBlock>
        <div style={{ position: 'absolute', inset: '0 0 auto 0', height: '220px', overflow: 'hidden', pointerEvents: 'none' }}>
          <Meteors number={18} minDelay={0.2} maxDelay={1.4} className="bg-orange-400" />
        </div>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Verified Credentials
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '1rem' }}>
          Certifications
        </h1>
        <p style={{ color: 'var(--ink-muted)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '58ch', marginBottom: '2rem' }}>
          Technical certifications, IIT/university workshops, and industry memberships.
        </p>
      </RevealBlock>

      <div className="filter-bar" role="tablist" aria-label="Filter credentials">
        {FILTERS.map((f) => {
          const active = filter === f
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              data-active={active}
              onClick={() => {
                setFilter(f)
                setActiveIndex(-1)
              }}
              className="filter-btn"
            >
              {active && <motion.span layoutId="certs-filter" transition={SNAP_SPRING} className="filter-btn-bg" />}
              <span className="filter-btn-label">{f}</span>
            </button>
          )
        })}
      </div>

      <div className="certs-grid">
        {filtered.map((cert, idx) => (
          <motion.article
            key={cert.id}
            layout
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            whileHover={prefersReduced ? undefined : { y: -4 }}
            transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.24), ease: 'easeOut' }}
            className="ledger-card project-card-hover"
            data-glow
            style={{
              overflow: 'hidden',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Inspect ${cert.name} certificate`}
              style={{
                width: '100%',
                height: '100%',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  aspectRatio: '4 / 3',
                  width: '100%',
                  backgroundColor: '#0D1015',
                  borderBottom: '1px solid var(--line)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.65rem',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={assetUrl(cert.imageWebp || cert.imageJpg)}
                  alt={`${cert.name} issued by ${cert.issuer}`}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>
              <div
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.875rem',
                    color: 'var(--accent)',
                    lineHeight: 1.4,
                  }}
                >
                  {cert.issuer} | {cert.date}
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    lineHeight: 1.3,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {cert.name}
                </h2>
              </div>
            </button>
          </motion.article>
        ))}
      </div>

      {/* Full-ratio Lightbox with Close, Esc, Previous, Next */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(-1)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 500,
              backgroundColor: 'rgba(9, 11, 14, 0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: SETTLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ledger-card"
              style={{
                maxWidth: '94vw',
                maxHeight: '92vh',
                width: 'fit-content',
                display: 'flex',
                flexDirection: 'column',
                padding: '1.25rem',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.85rem',
                  gap: '0.75rem',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--accent)' }}>
                    {activeCert.issuer} | {activeCert.date} ({activeIndex + 1} / {filtered.length})
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.125rem' }}>
                    {activeCert.name}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous certificate"
                    className="btn-secondary"
                    style={{ padding: '0.45rem 0.85rem', minHeight: '40px' }}
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next certificate"
                    className="btn-secondary"
                    style={{ padding: '0.45rem 0.85rem', minHeight: '40px' }}
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(-1)}
                    aria-label="Close certificate lightbox"
                    className="btn-primary"
                    style={{ padding: '0.45rem 0.85rem', minHeight: '40px' }}
                  >
                    Close (Esc)
                  </button>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  minHeight: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#090B0E',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={assetUrl(activeCert.imageWebp || activeCert.imageJpg)}
                  alt={`${activeCert.name} issued by ${activeCert.issuer}`}
                  style={{
                    maxWidth: '90vw',
                    maxHeight: '78vh',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.5rem;
          align-items: stretch;
        }
        @media (max-width: 1024px) {
          .certs-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .certs-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>
    </div>
  )
}
