import { useEffect, useRef, useMemo } from 'react'
import { useReducedMotion } from 'motion/react'

/* Aceternity-inspired Background Beams */
export function BackgroundBeams() {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.45,
      }}
    >
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="beam-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 107, 53, 0)" />
            <stop offset="50%" stopColor="rgba(255, 107, 53, 0.35)" />
            <stop offset="100%" stopColor="rgba(255, 107, 53, 0)" />
          </linearGradient>
          <linearGradient id="beam-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0)" />
            <stop offset="50%" stopColor="rgba(16, 185, 129, 0.22)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M-100 120 C 320 40, 720 380, 1540 160"
          stroke="url(#beam-grad-1)"
          strokeWidth="1.5"
          className="beam-path-1"
        />
        <path
          d="M-120 340 C 420 180, 920 520, 1560 280"
          stroke="url(#beam-grad-2)"
          strokeWidth="1.2"
          className="beam-path-2"
        />
        <path
          d="M-80 480 C 380 280, 860 120, 1520 420"
          stroke="url(#beam-grad-1)"
          strokeWidth="1"
          className="beam-path-3"
        />
      </svg>
    </div>
  )
}

/* Magic UI-inspired Meteors */
export function Meteors({ number = 10 }) {
  const prefersReduced = useReducedMotion()
  const meteors = useMemo(
    () =>
      Array.from({ length: number }, (_, i) => ({
        id: i,
        left: `${(i * 11 + 7) % 95}%`,
        top: `${(i * 17) % 45}%`,
        delay: `${(i * 0.7) % 5}s`,
        duration: `${3.5 + (i % 4) * 1.1}s`,
      })),
    [number]
  )

  if (prefersReduced) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {meteors.map((m) => (
        <span
          key={m.id}
          className="meteor-streak"
          style={{
            left: m.left,
            top: m.top,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}
    </div>
  )
}

/* React Bits-inspired Ambient Particles */
export function AmbientParticles({ count = 34 }) {
  const canvasRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let w = 0
    let h = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: 1.1 + (i % 3) * 0.55,
      accent: i % 5 === 0,
    }))

    const loop = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.accent ? 'rgba(255, 107, 53, 0.45)' : 'rgba(242, 240, 234, 0.18)'
        ctx.fill()
      }
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [count, prefersReduced])

  if (prefersReduced) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}

/* React Bits-inspired SplashCursor (ONLY mounted on CertificationsPage) */
export function SplashCursor() {
  const canvasRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let w = 0
    let h = 0
    const splashes = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    let lastSpawn = 0
    const onPointerMove = (e) => {
      const now = performance.now()
      if (now - lastSpawn < 18) return
      lastSpawn = now
      splashes.push({
        x: e.clientX,
        y: e.clientY,
        r: 14,
        maxR: 95,
        alpha: 0.28,
        hue: Math.random() > 0.3 ? '255, 107, 53' : '16, 185, 129',
      })
      if (splashes.length > 28) splashes.shift()
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i]
        s.r += 2.6
        s.alpha *= 0.94
        if (s.alpha < 0.01 || s.r > s.maxR) {
          splashes.splice(i, 1)
          continue
        }
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r)
        grad.addColorStop(0, `rgba(${s.hue}, ${s.alpha})`)
        grad.addColorStop(1, `rgba(${s.hue}, 0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      rafId = requestAnimationFrame(draw)
    }
    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [prefersReduced])

  if (prefersReduced) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  )
}
