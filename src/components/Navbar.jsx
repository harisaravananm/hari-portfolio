import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { portfolioContent } from '../data/content'
import { SNAP_SPRING } from './MotionPrimitives'
import { assetUrl } from '../utils/assetUrl'

const NAV_LINKS = [
  { to: '/', label: 'Overview' },
  { to: '/projects', label: 'Work' },
  { to: '/skills', label: 'Stack' },
  { to: '/internships', label: 'Experience' },
  { to: '/certifications', label: 'Credentials' },
  { to: '/world', label: '3D World' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(9, 11, 14, 0.94)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div
        className="container"
        style={{
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            fontWeight: 600,
            letterSpacing: '0.04em',
            minHeight: '44px',
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              backgroundColor: 'var(--accent)',
              display: 'inline-block',
            }}
          />
          <span>HARI SARAVANAN</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="desktop-nav">
          <ul
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.2rem',
              listStyle: 'none',
            }}
          >
            {NAV_LINKS.map((item) => {
              const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    style={{
                      position: 'relative',
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.5rem 0.75rem',
                      minHeight: '44px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.875rem',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                      transition: 'color 0.15s ease',
                    }}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-bar"
                        transition={SNAP_SPRING}
                        style={{
                          position: 'absolute',
                          left: '0.75rem',
                          right: '0.75rem',
                          bottom: '6px',
                          height: '2px',
                          backgroundColor: 'var(--accent)',
                        }}
                      />
                    )}
                  </Link>
                </li>
              )
            })}
            <li style={{ marginLeft: '0.5rem' }}>
              {/* TODO: Place resume PDF at public/resume.pdf */}
              <a
                href={assetUrl(portfolioContent.personalInfo.resumeUrl)}
                download
                className="btn-secondary"
                style={{ padding: '0.5rem 0.9rem', minHeight: '40px', fontSize: '0.875rem' }}
              >
                Download Resume
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((v) => !v)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.875rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            border: '1px solid var(--line-strong)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.55rem 0.95rem',
            minHeight: '44px',
          }}
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{
              overflow: 'hidden',
              borderTop: '1px solid var(--line)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <ul
              className="container"
              style={{
                listStyle: 'none',
                paddingBlock: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
              }}
            >
              {NAV_LINKS.map((item) => {
                const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.8rem 0.5rem',
                        minHeight: '44px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        color: active ? 'var(--accent)' : 'var(--ink-primary)',
                        borderBottom: '1px solid var(--line)',
                      }}
                    >
                      <span>{item.label}</span>
                      <span>{active ? 'ACTIVE' : '->'}</span>
                    </Link>
                  </li>
                )
              })}
              <li style={{ paddingTop: '0.75rem' }}>
                <a
                  href={assetUrl(portfolioContent.personalInfo.resumeUrl)}
                  download
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        .mobile-menu-btn { display: none; }
        @media (max-width: 1024px) {
          .desktop-nav { display: none; }
          .mobile-menu-btn { display: inline-flex; align-items: center; }
        }
      `}</style>
    </header>
  )
}
