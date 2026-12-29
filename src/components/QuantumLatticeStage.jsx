import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { SNAP_SPRING } from './MotionPrimitives'

const STAGES = [
  {
    id: 'recon',
    code: '01',
    label: 'Telemetry Capture',
    metric: 'Syscall & I/O Stream',
    detail: 'Monitors process entropy, file-rename velocity, and shadow-copy probes in real time.',
    amplitude: 0.35,
    alertNodes: [12, 19, 27],
    color: '#8B94A3',
  },
  {
    id: 'rf-lstm',
    code: '02',
    label: 'RF-LSTM Classifier',
    metric: '94.67% Accuracy | F1 0.94',
    detail: 'Hybrid Random Forest (0.30) + LSTM (0.70) ensemble isolates multi-stage ransomware payloads.',
    amplitude: 0.72,
    alertNodes: [14, 21, 22, 29, 36],
    color: '#FF6B35',
  },
  {
    id: 'xai',
    code: '03',
    label: 'SHAP / LIME Proof',
    metric: 'Feature Attribution',
    detail: 'Explains every quarantine decision with per-feature attribution weights for SOC analysts.',
    amplitude: 0.52,
    alertNodes: [18, 25, 26, 33],
    color: '#F2F0EA',
  },
  {
    id: 'pqc',
    code: '04',
    label: 'ML-DSA-65 & ML-KEM-768',
    metric: 'NIST FIPS 203 / 204',
    detail: 'Lattice-based signatures and key encapsulation lock threat feeds against quantum decryption.',
    amplitude: 0.18,
    alertNodes: [20, 21, 28, 29],
    color: '#10B981',
  },
]

export default function QuantumLatticeStage() {
  const [activeIdx, setActiveIdx] = useState(1)
  const [paused, setPaused] = useState(false)
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const prefersReduced = useReducedMotion()
  const activeStage = STAGES[activeIdx]

  // Auto-advance pipeline stages (01 -> 04), pause on hover/focus, disable under reduced motion
  useEffect(() => {
    if (prefersReduced || paused) return
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [prefersReduced, paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let width = 0
    let height = 0
    let currentAmp = activeStage.amplitude

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const gridN = 7
    const drawFrame = (timeMs) => {
      const t = prefersReduced ? 0 : timeMs * 0.001
      currentAmp += (activeStage.amplitude - currentAmp) * 0.08

      ctx.clearRect(0, 0, width, height)

      const cx = width * 0.5
      const cy = height * 0.48
      const spacing = Math.min(width, height) * 0.095
      const rotY = 0.52 + pointerRef.current.x * 0.25 + Math.sin(t * 0.45) * 0.12
      const rotX = 0.58 + pointerRef.current.y * 0.18 + Math.cos(t * 0.35) * 0.06

      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)

      const points = []
      const half = (gridN - 1) / 2

      for (let gx = 0; gx < gridN; gx++) {
        for (let gz = 0; gz < gridN; gz++) {
          const idx = gx * gridN + gz
          const x0 = (gx - half) * spacing
          const z0 = (gz - half) * spacing
          const wave = Math.sin(gx * 0.7 + t * 1.4) * Math.cos(gz * 0.7 + t * 1.1)
          const isAlert = activeStage.alertNodes.includes(idx)
          const y0 = wave * spacing * currentAmp + (isAlert ? -spacing * 0.35 : 0)

          // Rotate Y then X
          const x1 = x0 * cosY - z0 * sinY
          const z1 = x0 * sinY + z0 * cosY
          const y2 = y0 * cosX - z1 * sinX
          const z2 = y0 * sinX + z1 * cosX

          const perspective = 560 / (560 + z2)
          points.push({
            idx,
            px: cx + x1 * perspective,
            py: cy + y2 * perspective,
            depth: z2,
            isAlert,
          })
        }
      }

      // Draw lattice edges
      ctx.lineWidth = 1
      for (let gx = 0; gx < gridN; gx++) {
        for (let gz = 0; gz < gridN; gz++) {
          const i = gx * gridN + gz
          const p = points[i]
          if (gx + 1 < gridN) {
            const right = points[(gx + 1) * gridN + gz]
            const lit = p.isAlert || right.isAlert
            ctx.strokeStyle = lit ? `${activeStage.color}88` : 'rgba(242, 240, 234, 0.11)'
            ctx.beginPath()
            ctx.moveTo(p.px, p.py)
            ctx.lineTo(right.px, right.py)
            ctx.stroke()
          }
          if (gz + 1 < gridN) {
            const down = points[gx * gridN + (gz + 1)]
            const lit = p.isAlert || down.isAlert
            ctx.strokeStyle = lit ? `${activeStage.color}88` : 'rgba(242, 240, 234, 0.11)'
            ctx.beginPath()
            ctx.moveTo(p.px, p.py)
            ctx.lineTo(down.px, down.py)
            ctx.stroke()
          }
        }
      }

      // Draw lattice vertices
      for (const p of points) {
        ctx.beginPath()
        ctx.arc(p.px, p.py, p.isAlert ? 4.2 : 2, 0, Math.PI * 2)
        ctx.fillStyle = p.isAlert ? activeStage.color : 'rgba(242, 240, 234, 0.42)'
        ctx.fill()

        if (p.isAlert) {
          ctx.beginPath()
          ctx.arc(p.px, p.py, 9, 0, Math.PI * 2)
          ctx.strokeStyle = `${activeStage.color}55`
          ctx.stroke()
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    rafId = requestAnimationFrame(drawFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [activeStage, prefersReduced])

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    }
  }

  return (
    <div
      className="ledger-card"
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => {
        setPaused(false)
        pointerRef.current = { x: 0, y: 0 }
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Top telemetry header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.85rem 1.15rem',
          borderBottom: '1px solid var(--line)',
          gap: '0.5rem',
        }}
      >
        <span className="mono-label" style={{ color: 'var(--ink-primary)' }}>
          PQC_LATTICE_OBSERVATORY // LIVE
        </span>
        <span className="status-pill">
          <span className="status-dot" />
          NIST FIPS 203/204
        </span>
      </div>

      {/* Interactive 3D-projected Lattice Canvas */}
      <div style={{ position: 'relative', height: '270px', width: '100%' }}>
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D post-quantum cryptographic lattice projection"
          style={{ width: '100%', height: '100%', display: 'block' }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '0.75rem',
            left: '1.15rem',
            right: '1.15rem',
            display: 'flex',
            justifyContent: 'space-between',
            pointerEvents: 'none',
          }}
        >
          <span className="mono-label">STAGE {activeStage.code}</span>
          <span className="mono-label" style={{ color: activeStage.color }}>
            {activeStage.metric}
          </span>
        </div>
      </div>

      {/* Stage Selector */}
      <div
        role="tablist"
        aria-label="Kill-chain inspection stages"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          borderTop: '1px solid var(--line)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        {STAGES.map((stage, i) => {
          const isActive = i === activeIdx
          return (
            <button
              key={stage.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIdx(i)}
              style={{
                position: 'relative',
                padding: '0.75rem 0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                textAlign: 'center',
                color: isActive ? '#090B0E' : 'var(--ink-muted)',
                borderRight: i < STAGES.length - 1 ? '1px solid var(--line)' : 'none',
                minHeight: '44px',
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="lattice-stage-pill"
                  transition={SNAP_SPRING}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'var(--accent)',
                    zIndex: 0,
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1, fontWeight: isActive ? 600 : 500 }}>
                {stage.code}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active Stage Proof Readout */}
      <div style={{ padding: '1.1rem 1.15rem', minHeight: '92px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1rem', marginBottom: '0.25rem' }}>
              {activeStage.label}
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', lineHeight: 1.45 }}>
              {activeStage.detail}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
