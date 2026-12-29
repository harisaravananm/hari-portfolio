import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import Hyperspeed from '../components/Hyperspeed'

export default function NotFoundPage() {
  return (
    <div className="page-shell container" style={{ position: 'relative', minHeight: '60vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.18, pointerEvents: 'none' }}>
        <Hyperspeed
          curve="gentle"
          speed={0.7}
          lanes={3}
          density={0.7}
          tailColors={['#FF6B35']}
          headColors={['#F2F0EA']}
          poleColors={['#10B981']}
          roadColor="#090B0E"
          background="#090B0E"
          interactive={false}
        />
      </div>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'relative', zIndex: 1 }}>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.75rem' }}>
          ERR_404 // ROUTE NOT FOUND
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '1rem' }}>
          404
        </h1>
        <p style={{ color: 'var(--ink-muted)', maxWidth: '44ch', marginBottom: '2rem' }}>
          The requested ledger entry does not exist or has been relocated.
        </p>
        <Link to="/" className="btn-primary">
          Return to Index
        </Link>
      </motion.div>
    </div>
  )
}
