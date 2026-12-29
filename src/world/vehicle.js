import * as THREE from 'three'

export function createVehicle() {
  const root = new THREE.Group()
  const bodyTilt = new THREE.Group()
  root.add(bodyTilt)

  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#1A2029',
    roughness: 0.35,
    metalness: 0.75,
  })
  const accentMat = new THREE.MeshStandardMaterial({
    color: '#FF6B35',
    roughness: 0.3,
    metalness: 0.4,
    emissive: '#FF6B35',
    emissiveIntensity: 0.18,
  })
  const cabinMat = new THREE.MeshStandardMaterial({
    color: '#0D1015',
    roughness: 0.18,
    metalness: 0.9,
  })
  const headlightMat = new THREE.MeshStandardMaterial({
    color: '#F2F0EA',
    emissive: '#F2F0EA',
    emissiveIntensity: 1.6,
  })
  const taillightMat = new THREE.MeshStandardMaterial({
    color: '#FF3B30',
    emissive: '#FF3B30',
    emissiveIntensity: 1.2,
  })

  // Lower chassis
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.52, 3.6), bodyMat)
  chassis.position.y = 0.65
  chassis.castShadow = true
  chassis.receiveShadow = true
  bodyTilt.add(chassis)

  // Orange side trim / bumper
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.2, 3.74), accentMat)
  bumper.position.y = 0.5
  bumper.castShadow = true
  bodyTilt.add(bumper)

  // Cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.56, 1.85), cabinMat)
  cabin.position.set(0, 1.15, -0.15)
  cabin.castShadow = true
  bodyTilt.add(cabin)

  // Roof sensor bar (PQC antenna / beacon)
  const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.28), accentMat)
  beacon.position.set(0, 1.48, -0.15)
  bodyTilt.add(beacon)

  // Headlights (front is -Z)
  const hlLeft = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.08), headlightMat)
  hlLeft.position.set(-0.62, 0.72, -1.84)
  const hlRight = hlLeft.clone()
  hlRight.position.x = 0.62
  bodyTilt.add(hlLeft, hlRight)

  // Taillights (+Z)
  const tlLeft = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.08), taillightMat)
  tlLeft.position.set(-0.6, 0.72, 1.84)
  const tlRight = tlLeft.clone()
  tlRight.position.x = 0.6
  bodyTilt.add(tlLeft, tlRight)

  // 4 Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.34, 20)
  wheelGeo.rotateZ(Math.PI / 2)
  const wheelMat = new THREE.MeshStandardMaterial({ color: '#090B0E', roughness: 0.85, metalness: 0.15 })
  const hubGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.36, 12)
  hubGeo.rotateZ(Math.PI / 2)

  const wheelPositions = [
    { x: -1.06, z: -1.12, front: true },
    { x: 1.06, z: -1.12, front: true },
    { x: -1.06, z: 1.12, front: false },
    { x: 1.06, z: 1.12, front: false },
  ]

  const wheels = []
  const frontSteerGroups = []

  wheelPositions.forEach((wp) => {
    const steerGroup = new THREE.Group()
    steerGroup.position.set(wp.x, 0.42, wp.z)
    const wheelMesh = new THREE.Group()
    const tire = new THREE.Mesh(wheelGeo, wheelMat)
    tire.castShadow = true
    const hub = new THREE.Mesh(hubGeo, accentMat)
    wheelMesh.add(tire, hub)
    steerGroup.add(wheelMesh)
    root.add(steerGroup)
    wheels.push(wheelMesh)
    if (wp.front) frontSteerGroups.push(steerGroup)
  })

  // Physics state
  const state = {
    x: 0,
    y: 0,
    z: 8,
    vy: 0,
    heading: 0, // 0 faces -Z
    speed: 0,
    steer: 0,
    autopilotWaypoints: [],
    autopilotFinalTarget: null,
    stuckTimer: 0,
  }

  root.position.set(state.x, state.y, state.z)

  function setAutopilotPath(waypoints) {
    if (!waypoints || waypoints.length === 0) {
      state.autopilotWaypoints = []
      state.autopilotFinalTarget = null
      state.stuckTimer = 0
      return
    }
    state.autopilotWaypoints = waypoints.map((wp) => ({ x: wp.x, z: wp.z }))
    state.autopilotFinalTarget = { ...state.autopilotWaypoints[state.autopilotWaypoints.length - 1] }
    state.stuckTimer = 0
  }

  function update(dt, input, obstacles, ramps, boostPads) {
    const safeDt = Math.min(dt, 0.05)

    let throttle = 0
    let steerInput = 0

    if (input.forward) throttle += 1
    if (input.backward) throttle -= 1
    if (input.left) steerInput += 1
    if (input.right) steerInput -= 1

    // Any manual WASD / arrow input immediately cancels autopilot
    if (throttle !== 0 || steerInput !== 0 || input.brake) {
      if (state.autopilotWaypoints.length > 0) {
        state.autopilotWaypoints = []
        state.autopilotFinalTarget = null
        state.stuckTimer = 0
      }
    }

    // Waypoint autopilot with stuck detection
    if (state.autopilotWaypoints.length > 0) {
      const target = state.autopilotWaypoints[0]
      const isFinal = state.autopilotWaypoints.length === 1
      const dx = target.x - state.x
      const dz = target.z - state.z
      const dist = Math.hypot(dx, dz)

      if (dist < (isFinal ? 1.4 : 2.8)) {
        state.autopilotWaypoints.shift()
        state.stuckTimer = 0
        if (state.autopilotWaypoints.length === 0) {
          // Stop cleanly inside the destination trigger pad
          state.speed = 0
          state.steer = 0
          state.autopilotFinalTarget = null
        }
      } else {
        const targetHeading = Math.atan2(-dx, -dz)
        let diff = targetHeading - state.heading
        while (diff > Math.PI) diff -= Math.PI * 2
        while (diff < -Math.PI) diff += Math.PI * 2

        const absDiff = Math.abs(diff)
        steerInput = THREE.MathUtils.clamp(diff * 2.4, -1, 1)

        // Pivot tightly toward waypoint without ramming sideways
        if (absDiff > 1.35) {
          state.heading += Math.sign(diff) * Math.min(absDiff, 3.6 * safeDt)
          throttle = 0.25
        } else {
          throttle = isFinal ? (dist < 4.5 ? 0.55 : 0.9) : 1
        }

        // Stuck detection: if speed stays near 0 for 1.5s while auto-driving, reposition to clear target
        if (Math.abs(state.speed) < 0.8) {
          state.stuckTimer += safeDt
          if (state.stuckTimer >= 1.5) {
            state.stuckTimer = 0
            // Smoothly step car directly onto next clear waypoint (or final pad)
            state.x = target.x
            state.z = target.z
            state.y = 0
            state.vy = 0
            state.speed = 0
            state.heading = targetHeading
            state.autopilotWaypoints.shift()
            if (state.autopilotWaypoints.length === 0) {
              state.autopilotFinalTarget = null
            }
          }
        } else {
          state.stuckTimer = Math.max(0, state.stuckTimer - safeDt * 2)
        }
      }
    }

    const onBoost = boostPads.some(
      (b) => Math.abs(state.x - b.x) < b.halfW && Math.abs(state.z - b.z) < b.halfD
    )
    const maxSpeed = input.boost || onBoost ? 28 : 19
    const accel = input.boost || onBoost ? 38 : 26

    if (throttle !== 0) {
      state.speed += throttle * accel * safeDt
    } else {
      state.speed *= Math.pow(0.08, safeDt)
    }

    if (input.brake) {
      state.speed *= Math.pow(0.005, safeDt)
    }

    state.speed = THREE.MathUtils.clamp(state.speed, -10, maxSpeed)
    if (Math.abs(state.speed) < 0.05 && throttle === 0) state.speed = 0

    // Steering scales with speed
    state.steer += (steerInput * 0.55 - state.steer) * Math.min(1, safeDt * 10)
    const turnFactor = Math.min(1, Math.abs(state.speed) / 4) * (state.speed >= 0 ? 1 : -1)
    state.heading += state.steer * 2.9 * turnFactor * safeDt

    const vx = -Math.sin(state.heading) * state.speed
    const vz = -Math.cos(state.heading) * state.speed

    state.x += vx * safeDt
    state.z += vz * safeDt

    // World boundary clamp (-56 to +56)
    const bound = 56
    if (state.x < -bound || state.x > bound) {
      state.x = THREE.MathUtils.clamp(state.x, -bound, bound)
      state.speed *= -0.35
    }
    if (state.z < -bound || state.z > bound) {
      state.z = THREE.MathUtils.clamp(state.z, -bound, bound)
      state.speed *= -0.35
    }

    // Static obstacle collisions (circle vs AABB)
    const carR = 1.45
    for (const obs of obstacles) {
      const cx = THREE.MathUtils.clamp(state.x, obs.x - obs.halfW, obs.x + obs.halfW)
      const cz = THREE.MathUtils.clamp(state.z, obs.z - obs.halfD, obs.z + obs.halfD)
      const dx = state.x - cx
      const dz = state.z - cz
      const distSq = dx * dx + dz * dz
      if (distSq < carR * carR && distSq > 0.00001) {
        const dist = Math.sqrt(distSq)
        const push = carR - dist
        state.x += (dx / dist) * push
        state.z += (dz / dist) * push
        state.speed *= 0.45
      }
    }

    // Ramp elevation & jump physics
    let groundY = 0
    for (const r of ramps) {
      if (Math.abs(state.x - r.x) < r.halfW && Math.abs(state.z - r.z) < r.halfD) {
        const t = THREE.MathUtils.clamp((r.z + r.halfD - state.z) / (r.halfD * 2), 0, 1)
        groundY = Math.max(groundY, t * r.height)
      }
    }

    if (state.y > groundY || state.vy > 0) {
      state.vy -= 28 * safeDt
      state.y += state.vy * safeDt
      if (state.y <= groundY) {
        state.y = groundY
        state.vy = 0
      }
    } else {
      if (groundY > state.y + 0.05 && Math.abs(state.speed) > 10) {
        state.vy = Math.abs(state.speed) * 0.28
      }
      state.y = groundY
    }

    // Apply transforms
    root.position.set(state.x, state.y, state.z)
    root.rotation.y = state.heading

    // Subtle suspension pitch & roll
    bodyTilt.rotation.x = THREE.MathUtils.lerp(bodyTilt.rotation.x, -throttle * 0.045, safeDt * 10)
    bodyTilt.rotation.z = THREE.MathUtils.lerp(bodyTilt.rotation.z, -state.steer * turnFactor * 0.07, safeDt * 10)

    // Wheel spin & front steering
    const wheelSpin = (state.speed / 0.42) * safeDt
    wheels.forEach((w) => {
      w.rotation.x -= wheelSpin
    })
    frontSteerGroups.forEach((fg) => {
      fg.rotation.y = state.steer * 0.5
    })
  }

  function reset() {
    state.x = 0
    state.y = 0
    state.z = 8
    state.vy = 0
    state.heading = 0
    state.speed = 0
    state.steer = 0
    state.autopilotWaypoints = []
    state.autopilotFinalTarget = null
    state.stuckTimer = 0
  }

  return { root, state, update, reset, setAutopilotPath }
}
