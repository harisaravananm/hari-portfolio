import { useEffect, useState } from 'react'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [logText, setLogText] = useState('// SYS_BOOT: INITIALIZING...')
  const [isLoaded, setIsLoaded] = useState(false)

  const bootLogs = [
    '// SYS_BOOT: INITIALIZING CORE ARCHITECTURE...',
    '// MOUNTING NIST PQC ENGINE (ML-DSA-65 / ML-KEM-768)...',
    '// LOADING HYBRID RF-LSTM THREAT MATRIX...',
    '// SYNCHRONIZING CAD BLUEPRINT GRID...',
    '// SYSTEM READY. DISPATCHING INTERFACE...'
  ]

  useEffect(() => {
    let currentProgress = 0
    let logIndex = 0

    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 4
      if (currentProgress >= 100) {
        currentProgress = 100
        setProgress(100)
        setLogText(bootLogs[bootLogs.length - 1])
        clearInterval(interval)
        setTimeout(() => {
          setIsLoaded(true)
          setTimeout(() => {
            if (onComplete) onComplete()
          }, 600)
        }, 400)
      } else {
        setProgress(currentProgress)
        const nextLogIndex = Math.min(
          Math.floor((currentProgress / 100) * bootLogs.length),
          bootLogs.length - 1
        )
        if (nextLogIndex !== logIndex) {
          logIndex = nextLogIndex
          setLogText(bootLogs[logIndex])
        }
      }
    }, 45)

    return () => clearInterval(interval)
  }, [onComplete])

  if (isLoaded) return null

  return (
    <div
      className={`preloader-overlay ${progress === 100 ? 'preloader-fade' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio blueprint"
    >
      <div className="preloader-box glass">
        {/* Wireframe corners */}
        <div className="bp-wireframe-corner bp-tl" />
        <div className="bp-wireframe-corner bp-tr" />
        <div className="bp-wireframe-corner bp-bl" />
        <div className="bp-wireframe-corner bp-br" />

        {/* Brand Terminal Header */}
        <div className="preloader-header">
          <span className="preloader-badge">CYBER_BLUEPRINT // v2.6</span>
          <span className="preloader-status">STATUS: INITIALIZING</span>
        </div>

        {/* Animated Cyber Core Circle */}
        <div className="preloader-core">
          <svg className="preloader-svg" viewBox="0 0 100 100">
            <circle className="preloader-track" cx="50" cy="50" r="42" />
            <circle
              className="preloader-fill"
              cx="50"
              cy="50"
              r="42"
              style={{ strokeDashoffset: 264 - (264 * progress) / 100 }}
            />
          </svg>
          <div className="preloader-percent">{progress}%</div>
        </div>

        {/* Boot Log Monospace Bar */}
        <div className="preloader-log">
          <span className="preloader-prompt">&gt;</span>
          <span className="preloader-text">{logText}</span>
        </div>

        {/* Progress Bar */}
        <div className="preloader-bar-bg">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}
