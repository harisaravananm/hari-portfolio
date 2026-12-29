import * as THREE from 'three'

export function createGroundTexture() {
  const size = 1024
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  // Matte obsidian ground (brightened slightly for clarity)
  ctx.fillStyle = '#121821'
  ctx.fillRect(0, 0, size, size)

  // Subtle architectural grid
  const step = size / 16
  ctx.strokeStyle = 'rgba(242, 240, 234, 0.11)'
  ctx.lineWidth = 2
  for (let i = 0; i <= 16; i++) {
    const p = i * step
    ctx.beginPath()
    ctx.moveTo(p, 0)
    ctx.lineTo(p, size)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, p)
    ctx.lineTo(size, p)
    ctx.stroke()
  }

  // Fine sub-grid dots at intersections
  ctx.fillStyle = 'rgba(255, 107, 53, 0.28)'
  for (let x = 0; x <= 16; x += 4) {
    for (let y = 0; y <= 16; y += 4) {
      ctx.fillRect(x * step - 2, y * step - 2, 4, 4)
    }
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(14, 14)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

export function createSignTexture({ kicker = '', title = '', subtitle = '', accent = '#FF6B35' }) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#18202B'
  ctx.fillRect(0, 0, 512, 256)

  ctx.strokeStyle = accent
  ctx.lineWidth = 8
  ctx.strokeRect(8, 8, 496, 240)

  if (kicker) {
    ctx.fillStyle = accent
    ctx.font = '700 22px "JetBrains Mono", monospace'
    ctx.fillText(truncateText(ctx, kicker.toUpperCase(), 456), 28, 48)
  }

  ctx.fillStyle = '#FFFFFF'
  ctx.font = '700 34px "Space Grotesk", sans-serif'
  wrapTextMaxLines(ctx, title, 28, 98, 456, 38, 2)

  if (subtitle) {
    ctx.fillStyle = '#CBD5E1'
    ctx.font = '600 21px "JetBrains Mono", monospace'
    ctx.fillText(truncateText(ctx, subtitle, 456), 28, 214)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export function createGroundDecalTexture(text, subtext = '', accent = '#FF6B35') {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.clearRect(0, 0, 1024, 256)
  ctx.strokeStyle = accent
  ctx.lineWidth = 4
  ctx.strokeRect(12, 12, 1000, 232)

  ctx.fillStyle = '#F2F0EA'
  ctx.font = '700 68px "Space Grotesk", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(text, 512, 118)

  if (subtext) {
    ctx.fillStyle = accent
    ctx.font = '600 30px "JetBrains Mono", monospace'
    ctx.fillText(subtext, 512, 186)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function truncateText(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text
  let out = text
  while (out.length > 0 && ctx.measureText(out + '...').width > maxWidth) {
    out = out.slice(0, -1)
  }
  return out.trim() + '...'
}

function wrapTextMaxLines(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(' ')
  const lines = []
  let current = ''

  for (const word of words) {
    const test = current ? current + ' ' + word : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
      if (lines.length === maxLines - 1) break
    } else {
      current = test
    }
  }

  const usedWords = lines.join(' ').split(' ').filter(Boolean).length
  const remaining = words.slice(usedWords).join(' ')
  if (remaining) {
    lines.push(truncateText(ctx, remaining, maxWidth))
  } else if (current && lines.length < maxLines) {
    lines.push(current)
  }

  lines.slice(0, maxLines).forEach((ln, idx) => {
    ctx.fillText(ln, x, y + idx * lineHeight)
  })
}
