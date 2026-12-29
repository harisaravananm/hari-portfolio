import { useEffect, useRef, useState } from 'react'
import {
  motion,
  animate,
  useInView,
  useScroll,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'motion/react'

export const SNAP_SPRING = {
  duration: 0.28,
  ease: [0.16, 1, 0.3, 1],
}

export const SETTLE_EASE = [0.16, 1, 0.3, 1]

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        backgroundColor: 'var(--accent)',
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    />
  )
}

export function RevealBlock({ children, delay = 0, className = '', style = {} }) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.22, delay: Math.min(delay, 0.15), ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function CountUpStat({ value, numeric, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })
  const prefersReduced = useReducedMotion()
  const [display, setDisplay] = useState(value)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (prefersReduced || !isInView || hasAnimated.current || typeof numeric !== 'number') {
      return
    }
    hasAnimated.current = true
    const controls = animate(numeric * 0.5, numeric, {
      duration: 0.38,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplay(`${latest.toFixed(decimals)}${suffix}`)
      },
      onComplete: () => {
        setDisplay(value)
      },
    })
    return () => controls.stop()
  }, [isInView, numeric, decimals, suffix, value, prefersReduced])

  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {display}
    </span>
  )
}

export function MagneticAction({ children, className = '', style = {}, onClick, href, target, rel, ...rest }) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 350, damping: 24 })
  const springY = useSpring(y, { stiffness: 350, damping: 24 })

  const handlePointerMove = (e) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14
    x.set(dx)
    y.set(dy)
  }

  const handlePointerLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Component = href ? motion.a : motion.button

  return (
    <Component
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      style={{ ...style, x: springX, y: springY }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  )
}
