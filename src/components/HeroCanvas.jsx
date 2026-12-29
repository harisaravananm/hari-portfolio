import { useEffect, useRef } from 'react'

export default function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    let mouseX = width / 2
    let mouseY = height / 2
    let scrollY = window.scrollY

    // Handle Resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleScroll = () => {
      scrollY = window.scrollY
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Blueprint 3D Cube Vertices
    const cubeVertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
    ]

    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ]

    // Particles array
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2
    }))

    let rotationAngle = 0

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // 1. Draw Blueprint Grid Layer
      const gridSize = 48
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(79, 223, 255, 0.05)'

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // 2. Draw Floating Particle Matrix
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.speedX
          p.y += p.speedY
          if (p.x < 0) p.x = width
          if (p.x > width) p.x = 0
          if (p.y < 0) p.y = height
          if (p.y > height) p.y = 0
        }

        ctx.fillStyle = `rgba(79, 223, 255, ${p.alpha})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      // 3. Render 3D Wireframe Blueprint Cube
      if (!prefersReducedMotion) {
        rotationAngle += 0.005 + (scrollY * 0.0001)
      }

      const rx = rotationAngle + (mouseY - height / 2) * 0.0005
      const ry = rotationAngle + (mouseX - width / 2) * 0.0005

      const scale = Math.min(width, height) * 0.18
      const centerX = width * 0.78
      const centerY = height * 0.45

      const projected = cubeVertices.map(([vx, vy, vz]) => {
        // Rotate Y
        let x1 = vx * Math.cos(ry) - vz * Math.sin(ry)
        let z1 = vx * Math.sin(ry) + vz * Math.cos(ry)

        // Rotate X
        let y2 = vy * Math.cos(rx) - z1 * Math.sin(rx)
        let z2 = vy * Math.sin(rx) + z1 * Math.cos(rx)

        // Perspective projection
        const distance = 3.5
        const fov = 300 / (distance + z2)
        return {
          x: centerX + x1 * fov * (scale / 100),
          y: centerY + y2 * fov * (scale / 100)
        }
      })

      // Draw Edges
      ctx.lineWidth = 1.5
      ctx.strokeStyle = 'rgba(79, 223, 255, 0.6)'
      ctx.shadowColor = '#4FDFFF'
      ctx.shadowBlur = 8

      cubeEdges.forEach(([p1, p2]) => {
        ctx.beginPath()
        ctx.moveTo(projected[p1].x, projected[p1].y)
        ctx.lineTo(projected[p2].x, projected[p2].y)
        ctx.stroke()
      })

      ctx.shadowBlur = 0

      // Draw Corner Vertices
      projected.forEach((p) => {
        ctx.fillStyle = '#6366F1'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2)
        ctx.fill()
      })

      // 4. Draw HUD Coordinate Overlay text
      ctx.font = '10px "JetBrains Mono", monospace'
      ctx.fillStyle = 'rgba(79, 223, 255, 0.4)'
      ctx.fillText(`COORD [X: ${mouseX.toFixed(1)}, Y: ${mouseY.toFixed(1)}, SCR: ${scrollY.toFixed(0)}]`, 24, height - 32)
      ctx.fillText(`PQC ENGINE: ACTIVE // ML-DSA-65 ONLINE`, 24, height - 16)

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas"
      aria-hidden="true"
    />
  )
}
