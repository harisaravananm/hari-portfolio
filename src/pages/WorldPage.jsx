import { useEffect, useRef, useState, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import * as THREE from 'three'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { createVehicle } from '../world/vehicle'
import { buildWorld } from '../world/worldBuilder'
import ProjectDetailModal from '../components/ProjectDetailModal'
import { SETTLE_EASE } from '../components/MotionPrimitives'

const ZONES = [
  { id: 'plaza', label: 'Plaza', x: 0, z: 6, approach: { x: 0, z: 6 } },
  { id: 'projects', label: 'Projects', x: 0, z: -23.6, approach: { x: 0, z: -13 } },
  { id: 'lab', label: 'PQC Lab', x: 24.5, z: 0, approach: { x: 14, z: 0 } },
  { id: 'certs', label: 'Credentials', x: -25.6, z: -5, approach: { x: -16, z: 0 } },
  { id: 'contact', label: 'Contact', x: 5.5, z: 22.6, approach: { x: 0, z: 16 } },
]

function buildSafePath(fromX, fromZ, zone) {
  // Always route around the Center Monument at (0, -4.5) using safe road corridors
  const detourX = fromX >= 0 ? 7.5 : -7.5
  const waypoints = []

  // Pull back cleanly from current pad/zone before traversing
  if (fromZ < -12) {
    waypoints.push({ x: detourX, z: -13 })
  } else if (fromZ > 15) {
    waypoints.push({ x: 0, z: 14 })
  } else if (fromX < -18) {
    waypoints.push({ x: -15, z: 0 })
  } else if (fromX > 18) {
    waypoints.push({ x: 14, z: 0 })
  }

  // Safe bypass around Center Monument when crossing N <-> S/E/W
  const goingNorth = zone.id === 'projects'
  const currentlySouthOrSide = fromZ > -10
  if (goingNorth && currentlySouthOrSide) {
    waypoints.push({ x: detourX, z: 0 })
    waypoints.push({ x: detourX, z: -13 })
  } else if (!goingNorth && fromZ < -10) {
    waypoints.push({ x: detourX, z: 0 })
  }

  if (zone.approach) {
    waypoints.push({ x: zone.approach.x, z: zone.approach.z })
  }
  waypoints.push({ x: zone.x, z: zone.z })
  return waypoints
}

export default function WorldPage() {
  const containerRef = useRef(null)
  const inputRef = useRef({ forward: false, backward: false, left: false, right: false, boost: false, brake: false })
  const vehicleRef = useRef(null)
  const navigate = useNavigate()
  const prefersReduced = useReducedMotion()

  const [telemetry, setTelemetry] = useState({ speed: 0, x: 0, z: 8 })
  const [activeTrigger, setActiveTrigger] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    document.title = 'Hari Saravanan M | Interactive 3D Portfolio'
  }, [])

  const handleTriggerAction = useCallback(
    (trigger) => {
      if (!trigger) return
      if (trigger.type === 'project') {
        setSelectedProject(trigger.payload)
      } else if (trigger.type === 'route') {
        navigate(trigger.payload)
      } else if (trigger.type === 'resume') {
        const a = document.createElement('a')
        a.href = trigger.payload
        a.download = ''
        a.click()
      }
    },
    [navigate]
  )

  const driveToZone = useCallback((zone) => {
    if (!vehicleRef.current) return
    const { x, z } = vehicleRef.current.state
    const path = buildSafePath(x, z, zone)
    vehicleRef.current.setAutopilotPath(path)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#10151E')
    scene.fog = new THREE.FogExp2('#10151E', 0.0068)

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight - 72
    const aspect = width / height
    const fov = aspect < 1 ? 52 : 38

    const camera = new THREE.PerspectiveCamera(fov, aspect, 0.5, 220)
    camera.position.set(14, 15, 24)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.32
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    // Lighting
    const hemi = new THREE.HemisphereLight('#EBF2FF', '#242D3B', 1.45)
    scene.add(hemi)

    const sun = new THREE.DirectionalLight('#FFF6EA', 2.8)
    sun.position.set(28, 36, 22)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.camera.near = 2
    sun.shadow.camera.far = 140
    const d = 42
    sun.shadow.camera.left = -d
    sun.shadow.camera.right = d
    sun.shadow.camera.top = d
    sun.shadow.camera.bottom = -d
    sun.shadow.bias = -0.0005
    scene.add(sun)
    scene.add(sun.target)

    // Build World & Vehicle
    const world = buildWorld(scene)
    const vehicle = createVehicle()
    vehicleRef.current = vehicle
    scene.add(vehicle.root)

    // Keyboard listeners
    const onKeyDown = (e) => {
      if (selectedProject) return
      const k = e.key.toLowerCase()
      if (k === 'w' || e.key === 'ArrowUp') inputRef.current.forward = true
      if (k === 's' || e.key === 'ArrowDown') inputRef.current.backward = true
      if (k === 'a' || e.key === 'ArrowLeft') inputRef.current.left = true
      if (k === 'd' || e.key === 'ArrowRight') inputRef.current.right = true
      if (e.key === 'Shift') inputRef.current.boost = true
      if (e.key === ' ') inputRef.current.brake = true
      if (k === 'r') vehicle.reset()
    }

    const onKeyUp = (e) => {
      const k = e.key.toLowerCase()
      if (k === 'w' || e.key === 'ArrowUp') inputRef.current.forward = false
      if (k === 's' || e.key === 'ArrowDown') inputRef.current.backward = false
      if (k === 'a' || e.key === 'ArrowLeft') inputRef.current.left = false
      if (k === 'd' || e.key === 'ArrowRight') inputRef.current.right = false
      if (e.key === 'Shift') inputRef.current.boost = false
      if (e.key === ' ') inputRef.current.brake = false
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.fov = camera.aspect < 1 ? 52 : 38
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let lastTime = performance.now()
    let hudTimer = 0
    let rafId = 0
    let currentTriggerId = null

    const animateLoop = (now) => {
      const dt = (now - lastTime) / 1000
      lastTime = now

      vehicle.update(dt, inputRef.current, world.obstacles, world.ramps, world.boostPads)
      world.updateProps(dt, vehicle.state, prefersReduced)

      // Smooth isometric follow camera
      const targetCamX = vehicle.state.x + 14
      const targetCamY = vehicle.state.y + 15
      const targetCamZ = vehicle.state.z + 18
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, Math.min(1, dt * 4.5))
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, Math.min(1, dt * 4.5))
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, Math.min(1, dt * 4.5))
      camera.lookAt(vehicle.state.x, vehicle.state.y + 0.8, vehicle.state.z)

      // Keep shadow frustum centered on vehicle
      sun.position.set(vehicle.state.x + 28, 36, vehicle.state.z + 22)
      sun.target.position.set(vehicle.state.x, 0, vehicle.state.z)

      // Check trigger pads
      let foundTrigger = null
      for (const trig of world.triggers) {
        const dTrig = Math.hypot(vehicle.state.x - trig.x, vehicle.state.z - trig.z)
        if (dTrig < trig.radius) {
          foundTrigger = trig
          break
        }
      }

      if ((foundTrigger?.id || null) !== currentTriggerId) {
        currentTriggerId = foundTrigger?.id || null
        setActiveTrigger(foundTrigger)
      }

      hudTimer += dt
      if (hudTimer > 0.1) {
        hudTimer = 0
        setTelemetry({
          speed: Math.round(Math.abs(vehicle.state.speed) * 3.6),
          x: Math.round(vehicle.state.x),
          z: Math.round(vehicle.state.z),
        })
      }

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animateLoop)
    }

    rafId = requestAnimationFrame(animateLoop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [prefersReduced, selectedProject])

  // Enter key opens active trigger
  useEffect(() => {
    const onEnter = (e) => {
      if (e.key === 'Enter' && activeTrigger && !selectedProject) {
        handleTriggerAction(activeTrigger)
      }
    }
    window.addEventListener('keydown', onEnter)
    return () => window.removeEventListener('keydown', onEnter)
  }, [activeTrigger, selectedProject, handleTriggerAction])

  const bindHold = (key) => ({
    onPointerDown: () => { inputRef.current[key] = true },
    onPointerUp: () => { inputRef.current[key] = false },
    onPointerLeave: () => { inputRef.current[key] = false },
    onPointerCancel: () => { inputRef.current[key] = false },
  })

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', backgroundColor: '#090B0E' }}>
      {/* Three.js Canvas Mount */}
      <div
        ref={containerRef}
        aria-label="Interactive 3D driving portfolio world"
        style={{ width: '100%', height: '100%', touchAction: 'none' }}
      />

      {/* Top-Left Telemetry & Controls Hint */}
      <div
        style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          pointerEvents: 'none',
          maxWidth: 'calc(100vw - 2rem)',
        }}
      >
        <div
          className="ledger-card"
          style={{
            padding: '0.5rem 0.85rem',
            backgroundColor: 'rgba(9, 11, 14, 0.92)',
            pointerEvents: 'auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.7rem',
          }}
        >
          <span className="mono-label" style={{ color: 'var(--accent)', fontSize: '0.82rem' }}>
            {telemetry.speed} KM/H
          </span>
          <span className="mono-label" style={{ fontSize: '0.82rem' }}>
            ({telemetry.x}, {telemetry.z})
          </span>
          <button
            type="button"
            onClick={() => vehicleRef.current?.reset()}
            className="btn-secondary"
            style={{ padding: '0.28rem 0.65rem', minHeight: '32px', fontSize: '0.78rem' }}
          >
            Reset (R)
          </button>
          <Link
            to="/"
            className="btn-secondary"
            style={{ padding: '0.28rem 0.65rem', minHeight: '32px', fontSize: '0.78rem' }}
          >
            Classic View
          </Link>
        </div>
      </div>

      {/* Bottom-Center Quick-Jump Zone Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          maxWidth: 'calc(100vw - 1.5rem)',
          zIndex: 20,
        }}
      >
        <div
          className="mono-label"
          style={{
            fontSize: '0.78rem',
            color: 'var(--ink-primary)',
            backgroundColor: 'rgba(9, 11, 14, 0.84)',
            padding: '0.22rem 0.7rem',
            borderRadius: '4px',
            border: '1px solid var(--line)',
            textAlign: 'center',
          }}
        >
          WASD / Arrows to drive | Shift boost | R reset
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.4rem',
            padding: '0.45rem',
            backgroundColor: 'rgba(17, 21, 27, 0.92)',
            border: '1px solid var(--line-strong)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          {ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => driveToZone(zone)}
              className="btn-secondary"
              style={{ padding: '0.4rem 0.75rem', minHeight: '38px', fontSize: '0.82rem' }}
            >
              {zone.label}
            </button>
          ))}
        </div>
      </div>

      {/* Touch D-Pad for Mobile / Touch */}
      <div className="touch-dpad" aria-label="Touch driving controls">
        <button type="button" aria-label="Drive forward" className="dpad-btn" {...bindHold('forward')}>▲</button>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button type="button" aria-label="Steer left" className="dpad-btn" {...bindHold('left')}>◀</button>
          <button type="button" aria-label="Drive backward" className="dpad-btn" {...bindHold('backward')}>▼</button>
          <button type="button" aria-label="Steer right" className="dpad-btn" {...bindHold('right')}>▶</button>
        </div>
      </div>

      {/* Active Trigger Pad Prompt */}
      <AnimatePresence>
        {activeTrigger && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: SETTLE_EASE }}
            className="ledger-card"
            style={{
              position: 'absolute',
              bottom: '5.25rem',
              right: '1.25rem',
              maxWidth: '360px',
              width: 'calc(100vw - 2.5rem)',
              padding: '1.15rem',
              backgroundColor: 'rgba(17, 21, 27, 0.95)',
              borderColor: 'var(--accent)',
              zIndex: 30,
            }}
          >
            <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.3rem' }}>
              Zone Signal Detected
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              {activeTrigger.label}
            </div>
            <div style={{ color: 'var(--ink-muted)', fontSize: '0.92rem', marginBottom: '0.9rem' }}>
              {activeTrigger.sublabel}
            </div>
            <button
              type="button"
              onClick={() => handleTriggerAction(activeTrigger)}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {activeTrigger.actionLabel} (Enter)
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <style>{`
        .touch-dpad {
          display: none;
          position: absolute;
          bottom: 5.5rem;
          left: 1rem;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
          z-index: 25;
        }
        .dpad-btn {
          width: 46px;
          height: 46px;
          background: rgba(17, 21, 27, 0.88);
          border: 1px solid var(--line-strong);
          border-radius: 6px;
          color: var(--ink-primary);
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          user-select: none;
          -webkit-user-select: none;
        }
        .dpad-btn:active {
          background: var(--accent);
          color: #090B0E;
        }
        @media (hover: none) and (pointer: coarse), (max-width: 820px) {
          .touch-dpad {
            display: flex;
          }
        }
      `}</style>
    </div>
  )
}
