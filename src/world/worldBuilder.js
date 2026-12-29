import * as THREE from 'three'
import { createGroundTexture, createSignTexture, createGroundDecalTexture } from './textures'
import { portfolioContent } from '../data/content'

export function buildWorld(scene) {
  const obstacles = [] // { x, z, halfW, halfD }
  const ramps = [] // { x, z, halfW, halfD, height }
  const boostPads = [] // { x, z, halfW, halfD }
  const triggers = [] // { id, type, label, actionLabel, x, z, radius, payload }
  const dynamicBoxes = [] // { mesh, x, y, z, vx, vy, vz, size, rotY, vRot }

  // 1. Ground & Cross Roads
  const groundTex = createGroundTexture()
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(130, 130),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.92, metalness: 0.08 })
  )
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  const roadMat = new THREE.MeshStandardMaterial({ color: '#1E2633', roughness: 0.85 })
  const roadNS = new THREE.Mesh(new THREE.PlaneGeometry(7, 92), roadMat)
  roadNS.rotation.x = -Math.PI / 2
  roadNS.position.y = 0.01
  roadNS.receiveShadow = true
  const roadEW = new THREE.Mesh(new THREE.PlaneGeometry(92, 7), roadMat)
  roadEW.rotation.x = -Math.PI / 2
  roadEW.position.y = 0.01
  roadEW.receiveShadow = true
  scene.add(roadNS, roadEW)

  // Center plaza decal
  const plazaDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 2.8),
    new THREE.MeshBasicMaterial({
      map: createGroundDecalTexture('HARI SARAVANAN M', 'WASD / ARROWS TO DRIVE  |  SHIFT BOOST'),
      transparent: true,
    })
  )
  plazaDecal.rotation.x = -Math.PI / 2
  plazaDecal.position.set(0, 0.025, 2.5)
  scene.add(plazaDecal)

  // Shared materials
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#171C24', roughness: 0.45, metalness: 0.5 })
  const orangeMat = new THREE.MeshStandardMaterial({
    color: '#FF6B35',
    emissive: '#FF6B35',
    emissiveIntensity: 0.35,
    roughness: 0.35,
  })
  const greenMat = new THREE.MeshStandardMaterial({
    color: '#10B981',
    emissive: '#10B981',
    emissiveIntensity: 0.35,
    roughness: 0.35,
  })

  // Helper to place a sign booth + trigger pad
  function addBooth({ x, z, rotY = 0, kicker, title, subtitle, accent = '#FF6B35', trigger }) {
    const group = new THREE.Group()
    group.position.set(x, 0, z)
    group.rotation.y = rotY

    const base = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.4, 1.4), pillarMat)
    base.position.y = 0.2
    base.castShadow = true
    base.receiveShadow = true
    group.add(base)

    const board = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 2.5, 0.24),
      [
        pillarMat,
        pillarMat,
        pillarMat,
        pillarMat,
        new THREE.MeshBasicMaterial({ map: createSignTexture({ kicker, title, subtitle, accent }) }),
        pillarMat,
      ]
    )
    board.position.y = 1.75
    board.castShadow = true
    group.add(board)

    scene.add(group)

    // Register AABB obstacle (approx)
    const cos = Math.abs(Math.cos(rotY))
    const sin = Math.abs(Math.sin(rotY))
    obstacles.push({
      x,
      z,
      halfW: 2.2 * cos + 0.7 * sin,
      halfD: 0.7 * cos + 2.2 * sin,
    })

    if (trigger) {
      const padX = x + Math.sin(rotY) * 3.4
      const padZ = z + Math.cos(rotY) * 3.4
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.4, 1.75, 28),
        new THREE.MeshBasicMaterial({ color: accent, side: THREE.DoubleSide })
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.set(padX, 0.03, padZ)
      scene.add(ring)

      triggers.push({
        ...trigger,
        x: padX,
        z: padZ,
        radius: 3.4,
        ring,
      })
    }
  }

  // 2. Center Hero Monument (behind starting point, at z = -4)
  addBooth({
    x: 0,
    z: -4.5,
    kicker: 'IFET B.Tech AI & ML | CGPA 8.25',
    title: 'Post-Quantum & Explainable AI',
    subtitle: 'ML-DSA-65 | ML-KEM-768 | RF-LSTM',
    accent: '#FF6B35',
  })

  // 3. North Zone: 6 Selected Projects
  const northDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 2.2),
    new THREE.MeshBasicMaterial({
      map: createGroundDecalTexture('SELECTED SYSTEMS', 'DRIVE ONTO A PAD TO INSPECT'),
      transparent: true,
    })
  )
  northDecal.rotation.x = -Math.PI / 2
  northDecal.position.set(0, 0.025, -16)
  scene.add(northDecal)

  const projectCoords = [
    { x: -11, z: -24, rotY: 0.25 },
    { x: 0, z: -27, rotY: 0 },
    { x: 11, z: -24, rotY: -0.25 },
    { x: -11, z: -36, rotY: 0.25 },
    { x: 0, z: -39, rotY: 0 },
    { x: 11, z: -36, rotY: -0.25 },
  ]

  portfolioContent.projects.forEach((proj, idx) => {
    const pos = projectCoords[idx]
    if (!pos) return
    addBooth({
      x: pos.x,
      z: pos.z,
      rotY: pos.rotY,
      kicker: proj.category,
      title: proj.title,
      subtitle: proj.metrics,
      accent: '#FF6B35',
      trigger: {
        id: `proj-${proj.id}`,
        type: 'project',
        label: proj.title,
        sublabel: proj.metrics,
        actionLabel: 'View Case Study',
        payload: proj,
      },
    })
  })

  // 4. East Zone: PQC Lattice Lab (+28, 0)
  const eastDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 2.2),
    new THREE.MeshBasicMaterial({
      map: createGroundDecalTexture('PQC LATTICE LAB', '94.67% ACCURACY | ML-DSA-65', '#10B981'),
      transparent: true,
    })
  )
  eastDecal.rotation.x = -Math.PI / 2
  eastDecal.rotation.z = -Math.PI / 2
  eastDecal.position.set(17, 0.025, 0)
  scene.add(eastDecal)

  // Animated 3D Lattice Sculpture at (30, 3.2, 0)
  const latticeGroup = new THREE.Group()
  latticeGroup.position.set(30, 3.2, 0)
  const icoOuter = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.3, 1),
    new THREE.MeshStandardMaterial({ color: '#FF6B35', wireframe: true, emissive: '#FF6B35', emissiveIntensity: 0.4 })
  )
  const icoInner = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.1, 0),
    new THREE.MeshStandardMaterial({ color: '#10B981', roughness: 0.25, metalness: 0.8, emissive: '#10B981', emissiveIntensity: 0.3 })
  )
  latticeGroup.add(icoOuter, icoInner)
  scene.add(latticeGroup)

  const latticePedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 0.6, 16), pillarMat)
  latticePedestal.position.set(30, 0.3, 0)
  latticePedestal.receiveShadow = true
  scene.add(latticePedestal)
  obstacles.push({ x: 30, z: 0, halfW: 2.5, halfD: 2.5 })

  const labTriggerRing = new THREE.Mesh(
    new THREE.RingGeometry(1.6, 2.0, 28),
    new THREE.MeshBasicMaterial({ color: '#10B981', side: THREE.DoubleSide })
  )
  labTriggerRing.rotation.x = -Math.PI / 2
  labTriggerRing.position.set(24.5, 0.03, 0)
  scene.add(labTriggerRing)
  triggers.push({
    id: 'pqc-lab',
    type: 'project',
    label: 'PQC Ransomware Kill-Chain Lab',
    sublabel: 'RF-LSTM 94.67% | Macro-F1 0.94',
    actionLabel: 'Open Research Proof',
    x: 24.5,
    z: 0,
    radius: 3.4,
    ring: labTriggerRing,
    payload: portfolioContent.projects[0],
  })

  // 5. West Zone: Credentials & Experience (-28, 0)
  const westDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 2.2),
    new THREE.MeshBasicMaterial({
      map: createGroundDecalTexture('CREDENTIALS', 'CERTS, WORKSHOPS & INTERNSHIPS'),
      transparent: true,
    })
  )
  westDecal.rotation.x = -Math.PI / 2
  westDecal.rotation.z = Math.PI / 2
  westDecal.position.set(-17, 0.025, 0)
  scene.add(westDecal)

  addBooth({
    x: -29,
    z: -5,
    rotY: Math.PI / 2,
    kicker: 'Verified Certificates',
    title: 'IIT Kharagpur, CCNA, MeitY & More',
    subtitle: 'Open Full Certificate Lightbox',
    accent: '#FF6B35',
    trigger: {
      id: 'certs-route',
      type: 'route',
      label: 'Certifications & Workshops',
      sublabel: 'CCNA, IIT Kharagpur, Microsoft AI, MeitY',
      actionLabel: 'Open Certifications',
      payload: '/certifications',
    },
  })

  addBooth({
    x: -29,
    z: 5,
    rotY: Math.PI / 2,
    kicker: 'Internships & Training',
    title: 'ServiceNow, LearnDepth, VEI, EWB',
    subtitle: 'View Full Experience Timeline',
    accent: '#10B981',
    trigger: {
      id: 'exp-route',
      type: 'route',
      label: 'Experience & Skills',
      sublabel: 'Internships & Technical Stack',
      actionLabel: 'Open Experience',
      payload: '/internships',
    },
  })

  // 6. South Zone: Contact & Resume Beacon (0, +25)
  addBooth({
    x: -5.5,
    z: 26,
    rotY: Math.PI,
    kicker: 'Curriculum Vitae',
    title: 'Hari Saravanan M Resume',
    subtitle: 'PDF Ready for Download',
    accent: '#FF6B35',
    trigger: {
      id: 'resume-dl',
      type: 'resume',
      label: 'Download Resume PDF',
      sublabel: 'Hari_Saravanan_M_Resume_Final.pdf',
      actionLabel: 'Download Resume',
      payload: portfolioContent.personalInfo.resumeUrl,
    },
  })

  addBooth({
    x: 5.5,
    z: 26,
    rotY: Math.PI,
    kicker: 'Direct Channel',
    title: 'Contact & External Profiles',
    subtitle: 'mharisaravanan@gmail.com',
    accent: '#10B981',
    trigger: {
      id: 'contact-route',
      type: 'route',
      label: 'Contact & Profiles',
      sublabel: 'GitHub, LinkedIn, Hugging Face, Email',
      actionLabel: 'Open Contact Page',
      payload: '/contact',
    },
  })

  // 7. Jump Ramp & Speed Boost Pads
  const rampGeo = new THREE.BoxGeometry(5, 1.4, 7)
  const ramp = new THREE.Mesh(rampGeo, orangeMat)
  // Wedge approximation using tilted slab
  ramp.position.set(11, 0.35, 13)
  ramp.rotation.x = -0.18
  ramp.castShadow = true
  ramp.receiveShadow = true
  scene.add(ramp)
  ramps.push({ x: 11, z: 13, halfW: 2.5, halfD: 3.5, height: 1.35 })

  const boostCoords = [
    { x: 0, z: -11 },
    { x: 11, z: 20 },
    { x: -11, z: 0 },
  ]
  boostCoords.forEach((bc) => {
    const pad = new THREE.Mesh(
      new THREE.PlaneGeometry(3, 4),
      new THREE.MeshBasicMaterial({ color: '#FF6B35', transparent: true, opacity: 0.45 })
    )
    pad.rotation.x = -Math.PI / 2
    pad.position.set(bc.x, 0.025, bc.z)
    scene.add(pad)
    boostPads.push({ x: bc.x, z: bc.z, halfW: 1.5, halfD: 2 })
  })

  // 8. Knockable Physics Crates (3 stacks around the proving ground)
  const crateGeo = new THREE.BoxGeometry(1.1, 1.1, 1.1)
  const crateMat = new THREE.MeshStandardMaterial({ color: '#262E3D', roughness: 0.55, metalness: 0.3 })
  const crateAccentMat = new THREE.MeshStandardMaterial({ color: '#FF6B35', roughness: 0.45 })

  const crateClusters = [
    { cx: 18, cz: 10 },
    { cx: -16, cz: -14 },
    { cx: 18, cz: -14 },
  ]
  crateClusters.forEach(({ cx, cz }) => {
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        const bx = cx + (col - 0.5) * 1.25
        const bz = cz + (row - 0.5) * 1.25
        const mesh = new THREE.Mesh(crateGeo, (row + col) % 2 === 0 ? crateMat : crateAccentMat)
        mesh.position.set(bx, 0.55, bz)
        mesh.castShadow = true
        mesh.receiveShadow = true
        scene.add(mesh)
        dynamicBoxes.push({
          mesh,
          x: bx,
          y: 0.55,
          z: bz,
          vx: 0,
          vy: 0,
          vz: 0,
          size: 0.55,
          rotY: 0,
          vRot: 0,
        })
      }
    }
  })

  // World perimeter boundary curb
  const curbMat = new THREE.MeshStandardMaterial({ color: '#1F2633', roughness: 0.8 })
  const wallN = new THREE.Mesh(new THREE.BoxGeometry(116, 1.2, 1), curbMat)
  wallN.position.set(0, 0.6, -58)
  const wallS = wallN.clone()
  wallS.position.set(0, 0.6, 58)
  const wallE = new THREE.Mesh(new THREE.BoxGeometry(1, 1.2, 116), curbMat)
  wallE.position.set(58, 0.6, 0)
  const wallW = wallE.clone()
  wallW.position.set(-58, 0.6, 0)
  scene.add(wallN, wallS, wallE, wallW)

  function updateProps(dt, carState, prefersReduced) {
    const safeDt = Math.min(dt, 0.05)

    if (!prefersReduced) {
      icoOuter.rotation.y += safeDt * 0.45
      icoOuter.rotation.x += safeDt * 0.22
      icoInner.rotation.y -= safeDt * 0.8
    }

    // Car vs dynamic crates
    for (const box of dynamicBoxes) {
      const dx = box.x - carState.x
      const dz = box.z - carState.z
      const dist = Math.hypot(dx, dz)
      const minDist = 1.9
      if (dist < minDist && dist > 0.001) {
        const nx = dx / dist
        const nz = dz / dist
        const overlap = minDist - dist
        box.x += nx * overlap
        box.z += nz * overlap
        const impact = Math.max(6, Math.abs(carState.speed) * 0.9)
        box.vx += nx * impact
        box.vz += nz * impact
        box.vy = Math.min(5, impact * 0.25)
        box.vRot = (Math.random() - 0.5) * 6
      }

      box.x += box.vx * safeDt
      box.z += box.vz * safeDt
      box.vx *= Math.pow(0.05, safeDt)
      box.vz *= Math.pow(0.05, safeDt)
      box.rotY += box.vRot * safeDt
      box.vRot *= Math.pow(0.08, safeDt)

      if (box.y > box.size || box.vy > 0) {
        box.vy -= 24 * safeDt
        box.y += box.vy * safeDt
        if (box.y <= box.size) {
          box.y = box.size
          box.vy = 0
        }
      }

      box.mesh.position.set(box.x, box.y, box.z)
      box.mesh.rotation.y = box.rotY
    }
  }

  return { obstacles, ramps, boostPads, triggers, updateProps }
}
