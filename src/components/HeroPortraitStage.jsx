import { motion, useReducedMotion } from 'motion/react'
import { assetUrl } from '../utils/assetUrl'

const DOMAIN_BADGES = [
  {
    id: 'ai',
    label: 'AI',
    color: '#60A5FA',
    top: '28%',
    right: '0%',
    delay: 0,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M12 5v13" />
      </svg>
    ),
  },
  {
    id: 'cyber',
    label: 'Cybersecurity',
    color: '#FF6B35',
    top: '53%',
    right: '-2%',
    delay: 0.35,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <rect x="9.5" y="10.5" width="5" height="4" rx="1" />
        <path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5" />
      </svg>
    ),
  },
  {
    id: 'quantum',
    label: 'Quantum Computing',
    color: '#10B981',
    top: '74%',
    right: '0%',
    delay: 0.7,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="2" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
      </svg>
    ),
  },
]

const HEX_POINTS = '50,3 93,27 93,73 50,97 7,73 7,27'

export default function HeroPortraitStage() {
  const prefersReduced = useReducedMotion()

  return (
    <div className="hero-portrait-stage" aria-label="Portrait of Hari Saravanan M with core research domains">
      {/* Subtle orange circuit connector lines behind hexagon & badges */}
      <svg
        className="hero-circuit-svg"
        viewBox="0 0 560 440"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hex-halo-grad" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.34)" />
            <stop offset="55%" stopColor="rgba(255, 107, 53, 0.14)" />
            <stop offset="100%" stopColor="rgba(9, 11, 14, 0)" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="225" r="190" fill="url(#hex-halo-grad)" />
        <path d="M 335 160 L 405 160 L 445 125 L 520 125" stroke="rgba(255, 107, 53, 0.45)" strokeWidth="1.2" />
        <path d="M 340 250 L 395 250 L 430 285 L 515 285" stroke="rgba(255, 107, 53, 0.38)" strokeWidth="1.2" />
        <path d="M 290 355 L 360 390 L 495 390" stroke="rgba(255, 107, 53, 0.35)" strokeWidth="1.2" />
        <circle cx="405" cy="160" r="3" fill="#FF6B35" />
        <circle cx="430" cy="285" r="3" fill="#FF6B35" />
        <circle cx="360" cy="390" r="3" fill="#10B981" />
      </svg>

      {/* Glowing Hexagonal Portrait Frame */}
      <div className="hero-hex-wrapper">
        {/* Outer glowing SVG hexagon border */}
        <svg className="hero-hex-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hex-stroke-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8A5B" />
              <stop offset="50%" stopColor="#FF6B35" />
              <stop offset="100%" stopColor="rgba(255, 107, 53, 0.4)" />
            </linearGradient>
            <filter id="hex-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <polygon
            points={HEX_POINTS}
            fill="none"
            stroke="url(#hex-stroke-grad)"
            strokeWidth="1.45"
            filter="url(#hex-glow)"
          />
        </svg>

        {/* Portrait clipped cleanly inside the hexagon */}
        <div className="hero-hex-clip">
          <div className="hero-portrait-backdrop" aria-hidden="true" />
          <img
            src={assetUrl('/assets/hari-portrait.webp')}
            alt="Hari Saravanan M, AI and Post-Quantum Security Researcher"
            className="hero-portrait-img"
            width="912"
            height="1172"
            fetchPriority="high"
            decoding="sync"
          />
        </div>
      </div>

      {/* Minimalist Code Terminal Card on top-right (matching mockup) */}
      <motion.div
        className="hero-code-chip"
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
        aria-hidden="true"
      >
        <div className="hero-code-screen">
          <span style={{ color: '#FF6B35', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.15rem' }}>
            &lt;/&gt;
          </span>
        </div>
        <div className="hero-code-lines">
          <span style={{ width: '75%', background: '#FF6B35' }} />
          <span style={{ width: '92%', background: '#60A5FA' }} />
          <span style={{ width: '58%', background: '#10B981' }} />
        </div>
      </motion.div>

      {/* Floating Domain Badges */}
      {DOMAIN_BADGES.map((badge) => (
        <motion.div
          key={badge.id}
          className="hero-domain-badge"
          style={{ top: badge.top, right: badge.right, borderColor: `${badge.color}66` }}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -5, 0] }
          }
          transition={
            prefersReduced
              ? { duration: 0.25 }
              : {
                  opacity: { duration: 0.35, delay: badge.delay * 0.2 },
                  y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: badge.delay },
                }
          }
        >
          <span style={{ color: badge.color, display: 'inline-flex' }}>{badge.icon}</span>
          <span>{badge.label}</span>
        </motion.div>
      ))}

      <style>{`
        .hero-portrait-stage {
          position: relative;
          width: 100%;
          max-width: 620px;
          aspect-ratio: 1.15 / 1;
          margin-inline: auto;
          display: flex;
          align-items: center;
          justify-content: flex-start;
        }
        .hero-circuit-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }
        .hero-hex-wrapper {
          position: relative;
          width: clamp(290px, 72%, 415px);
          aspect-ratio: 1 / 1.08;
          margin-left: 0;
          z-index: 2;
        }
        .hero-hex-border {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 3;
        }
        .hero-hex-clip {
          position: absolute;
          inset: 3.5%;
          clip-path: polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%);
          background: radial-gradient(circle at 50% 38%, rgba(56, 114, 184, 0.58) 0%, rgba(16, 26, 42, 0.94) 72%);
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          z-index: 2;
        }
        .hero-portrait-backdrop {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 42%, rgba(96, 165, 250, 0.25), transparent 62%);
          pointer-events: none;
        }
        .hero-portrait-img {
          position: relative;
          width: 88%;
          height: 90%;
          object-fit: contain;
          object-position: center bottom;
          filter: contrast(1.05) saturate(1.04);
          z-index: 1;
        }
        .hero-code-chip {
          position: absolute;
          top: 6%;
          right: 2%;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.6rem 0.8rem;
          border-radius: 10px;
          background: rgba(17, 21, 27, 0.88);
          border: 1px solid rgba(255, 107, 53, 0.42);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(8px);
        }
        .hero-code-screen {
          width: 42px;
          height: 36px;
          border-radius: 6px;
          background: rgba(9, 11, 14, 0.92);
          border: 1px solid rgba(255, 107, 53, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-code-lines {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 54px;
        }
        .hero-code-lines span {
          height: 3px;
          border-radius: 2px;
          opacity: 0.8;
        }
        .hero-domain-badge {
          position: absolute;
          z-index: 4;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.55rem 0.9rem;
          border-radius: 8px;
          background: rgba(15, 20, 28, 0.9);
          border: 1px solid rgba(242, 240, 234, 0.16);
          color: var(--ink-primary);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 500;
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.48);
          backdrop-filter: blur(8px);
          white-space: nowrap;
        }
        @media (max-width: 640px) {
          .hero-portrait-stage {
            aspect-ratio: auto;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
            padding-block: 0.5rem;
          }
          .hero-hex-wrapper {
            width: 260px;
            margin-left: 0;
          }
          .hero-code-chip {
            display: none;
          }
          .hero-domain-badge {
            position: static;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  )
}
