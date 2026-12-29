import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SETTLE_EASE } from './MotionPrimitives'

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  const cs = project?.caseStudy

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 500,
            backgroundColor: 'rgba(9, 11, 14, 0.88)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: SETTLE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="ledger-card"
            style={{
              width: '100%',
              maxWidth: '780px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: 'clamp(1.5rem, 4vw, 2.5rem)',
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--line-strong)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <span className="mono-label" style={{ color: 'var(--accent)' }}>
                {project.category} | {project.badge}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="btn-secondary"
                style={{ padding: '0.45rem 0.85rem', minHeight: '40px' }}
              >
                Esc / Close
              </button>
            </div>

            <h2
              id="project-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
                fontWeight: 700,
                lineHeight: 1.18,
                marginBottom: '1.25rem',
              }}
            >
              {project.title}
            </h2>

            {/* Case Study Sections */}
            <div style={{ display: 'grid', gap: '1.35rem', marginBottom: '1.75rem' }}>
              <section>
                <h3 className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>
                  01 / Problem
                </h3>
                <p style={{ color: 'var(--ink-primary)', fontSize: '1.02rem', lineHeight: 1.6 }}>
                  {cs?.problem || project.shortDesc}
                </p>
              </section>

              <section>
                <h3 className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.4rem' }}>
                  02 / Approach
                </h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '1.02rem', lineHeight: 1.6 }}>
                  {cs?.approach || project.longDesc}
                </p>
              </section>

              <section>
                <h3 className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
                  03 / Architecture Diagram
                </h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
                    gap: '0.65rem',
                    padding: '1rem',
                    backgroundColor: 'var(--bg-ground)',
                    border: '1px solid var(--line)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {(cs?.architecture || project.tech).map((node, idx, arr) => (
                    <div
                      key={node}
                      style={{
                        position: 'relative',
                        padding: '0.75rem',
                        border: '1px solid var(--line-strong)',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-elevated)',
                      }}
                    >
                      <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                        Stage {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--ink-primary)', lineHeight: 1.35 }}>
                        {node}
                      </div>
                      {idx < arr.length - 1 && (
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            right: '-0.55rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--accent)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.875rem',
                          }}
                        >
                          &rarr;
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mono-label" style={{ color: 'var(--verified)', marginBottom: '0.4rem' }}>
                  04 / Results
                </h3>
                <div
                  style={{
                    padding: '0.9rem 1rem',
                    backgroundColor: 'var(--verified-soft)',
                    border: '1px solid rgba(16, 185, 129, 0.28)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--ink-primary)',
                    fontSize: '1rem',
                    lineHeight: 1.6,
                  }}
                >
                  {cs?.results || project.metrics}
                </div>
              </section>

              <section>
                <h3 className="mono-label" style={{ color: 'var(--ink-muted)', marginBottom: '0.4rem' }}>
                  05 / Limitations
                </h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
                  {cs?.limitations || 'TODO: Document known limitations and next validation steps.'}
                </p>
              </section>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div className="mono-label" style={{ marginBottom: '0.6rem' }}>Stack</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--line)' }}>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="btn-primary">
                  Open Demo / Live
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-secondary">
                  GitHub Repository
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
