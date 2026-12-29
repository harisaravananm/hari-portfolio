import { motion, useReducedMotion } from 'motion/react'
import { assetUrl } from '../utils/assetUrl'

export default function ProjectCard({ project, index = 0, onViewCaseStudy }) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.article
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.15), ease: 'easeOut' }}
      className="ledger-card project-card-hover"
      data-glow
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <div>
        {/* 16:9 Thumbnail Area */}
        <div
          className="project-card-thumb"
          style={{
            aspectRatio: '16 / 9',
            width: '100%',
            backgroundColor: '#0D1015',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {project.thumbnail ? (
            <img
              src={assetUrl(project.thumbnail)}
              alt={`${project.title} preview`}
              loading="lazy"
              className="project-card-img"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.35rem' }}>
                {project.category}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                {project.title}
              </div>
            </div>
          )}
          <span
            className="tech-tag"
            style={{
              position: 'absolute',
              top: '0.75rem',
              right: '0.75rem',
              backgroundColor: 'rgba(9, 11, 14, 0.88)',
            }}
          >
            {project.badge}
          </span>
        </div>

        <div style={{ padding: 'clamp(1.25rem, 2.5vw, 1.75rem)' }}>
          <div className="mono-label" style={{ color: 'var(--verified)', marginBottom: '0.5rem' }}>
            {project.metrics}
          </div>

          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.25rem, 1.8vw, 1.45rem)',
              fontWeight: 700,
              lineHeight: 1.22,
              marginBottom: '0.75rem',
              color: 'var(--ink-primary)',
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              color: 'var(--ink-muted)',
              fontSize: '1.02rem',
              lineHeight: 1.6,
              marginBottom: '1.15rem',
            }}
          >
            {project.shortDesc}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.65rem',
          padding: '1rem clamp(1.25rem, 2.5vw, 1.75rem)',
          borderTop: '1px solid var(--line)',
        }}
      >
        <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.875rem',
                color: 'var(--ink-muted)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              GitHub
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.875rem',
                color: 'var(--ink-muted)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              Demo
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onViewCaseStudy(project)}
          className="btn-secondary"
          style={{ padding: '0.5rem 0.9rem', minHeight: '40px', fontSize: '0.875rem' }}
        >
          View Case Study
        </button>
      </div>
    </motion.article>
  )
}
