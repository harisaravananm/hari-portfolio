import { useEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { MotionConfig, AnimatePresence, motion } from 'motion/react'
import Lenis from 'lenis'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { ScrollProgressBar } from '../components/MotionPrimitives'

export default function RootLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const lenisRef = useRef(null)
  const isWorldRoute = pathname === '/world'

  useEffect(() => {
    if (isWorldRoute) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [isWorldRoute])

  // Proximity pointer glow on [data-glow] cards
  useEffect(() => {
    const move = (e) =>
      document.querySelectorAll('[data-glow]').forEach((el) => {
        const r = el.getBoundingClientRect()
        const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right)
        const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)
        el.style.setProperty('--near', Math.max(0, 1 - Math.hypot(dx, dy) / 200))
        el.style.setProperty('--x', `${e.clientX - r.left}px`)
        el.style.setProperty('--y', `${e.clientY - r.top}px`)
      })
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="portfolio-root"
        style={{
          position: 'relative',
          minHeight: isWorldRoute ? '100dvh' : '100vh',
          height: isWorldRoute ? '100dvh' : 'auto',
          overflow: isWorldRoute ? 'hidden' : 'visible',
          display: isWorldRoute ? 'flex' : 'block',
          flexDirection: 'column',
        }}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="lattice-grid-bg" aria-hidden="true" />
        {!isWorldRoute && <ScrollProgressBar />}
        <Navbar />

        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(0, { immediate: true })
            }
            window.scrollTo(0, 0)
          }}
        >
          <motion.main
            key={pathname}
            id="main-content"
            style={
              isWorldRoute
                ? { flex: 1, minHeight: 0, overflow: 'hidden', position: 'relative' }
                : { minHeight: '78vh' }
            }
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {outlet}
          </motion.main>
        </AnimatePresence>

        {!isWorldRoute && <Footer />}
      </div>
    </MotionConfig>
  )
}
