import { useEffect, useRef } from 'react'

type BadgeColor = 'primary' | 'secondary' | 'tertiary' | 'bg-container' | 'bg-bright' | 'text-primary'

interface DomainBadge {
  id: string
  title: string
  subtitle: string
  bg: BadgeColor
  text: BadgeColor
  accent: BadgeColor
  chainLen: number
}

const DOMAINS: DomainBadge[] = [
  { id: '001', title: 'TECHNICAL', subtitle: 'Web & Systems', bg: 'primary', text: 'bg-bright', accent: 'secondary', chainLen: 95 },
  { id: '002', title: 'GRAPHICS', subtitle: 'Design & Video', bg: 'tertiary', text: 'text-primary', accent: 'bg-bright', chainLen: 125 },
  { id: '003', title: 'AI & ML', subtitle: 'Models & Data', bg: 'secondary', text: 'text-primary', accent: 'primary', chainLen: 85 },
  { id: '004', title: 'UI / UX', subtitle: 'Interfaces', bg: 'bg-container', text: 'text-primary', accent: 'tertiary', chainLen: 135 },
  { id: '005', title: 'PR & MEDIA', subtitle: 'Outreach', bg: 'primary', text: 'bg-bright', accent: 'tertiary', chainLen: 100 },
  { id: '006', title: 'CONTENT', subtitle: 'Tech Writing', bg: 'tertiary', text: 'text-primary', accent: 'secondary', chainLen: 120 },
  { id: '007', title: 'MANAGEMENT', subtitle: 'Event Ops', bg: 'secondary', text: 'text-primary', accent: 'text-primary', chainLen: 90 },
]

/**
 * Interactive Physics Canvas of Hanging Domain Tags on Chains
 * Inspired by masoulen.com's swinging toolkit medallions,
 * reskinned in Hashtag Official's Win95 / Y2K Neo-Brutalist style.
 */
export default function HangingDomainsCanvas(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const styles = getComputedStyle(canvas)
    const color = (token: BadgeColor) => styles.getPropertyValue(`--${token}`).trim()
    const railAccent = color('secondary')
    const copy = styles.getPropertyValue('--font-copy')
    const pixel = styles.getPropertyValue('--font-pixel')
    const badges = DOMAINS.map((badge) => ({
      ...badge,
      bg: color(badge.bg),
      text: color(badge.text),
      accent: color(badge.accent),
      accentText: color(badge.accent === 'primary' || badge.accent === 'text-primary' ? 'bg-bright' : 'text-primary'),
    }))

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 340
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const parent = canvas.parentElement
      const parentW = parent ? parent.clientWidth : window.innerWidth
      // Keep enough horizontal room so all 7 hanging badges never overlap on phones
      width = Math.max(parentW, 740)
      height = parentW < 640 ? 300 : 340
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    // Pendulum state per badge
    const state = badges.map((d, i) => ({
      angle: (i % 2 === 0 ? 1 : -1) * 0.04,
      vel: 0,
      len: d.chainLen,
    }))

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const nx = e.clientX - rect.left
      const ny = e.clientY - rect.top
      pointer.vx = nx - pointer.x
      pointer.vy = ny - pointer.y
      pointer.x = nx
      pointer.y = ny
      pointer.active = true
    }

    const onPointerLeave = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
    }

    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onPointerLeave)

    let rafId = 0
    let lastTime = performance.now()

    const drawRoundTag = (
      x: number,
      y: number,
      angle: number,
      w: number,
      h: number,
      badge: (typeof badges)[number]
    ) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)

      // Hard retro drop shadow
      ctx.fillStyle = '#111111'
      ctx.fillRect(-w / 2 + 5, -h / 2 + 5, w, h)

      // Tag body
      ctx.fillStyle = badge.bg
      ctx.fillRect(-w / 2, -h / 2, w, h)

      // 2px Neo-brutalist border
      ctx.lineWidth = 2
      ctx.strokeStyle = '#111111'
      ctx.strokeRect(-w / 2, -h / 2, w, h)

      // Top Win95 rivet / hole
      ctx.fillStyle = '#D4D0C8'
      ctx.beginPath()
      ctx.arc(0, -h / 2 + 11, 4.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()

      // Index pill
      ctx.fillStyle = badge.accent
      ctx.fillRect(-w / 2 + 8, -h / 2 + 22, 36, 16)
      ctx.strokeRect(-w / 2 + 8, -h / 2 + 22, 36, 16)

      ctx.fillStyle = badge.accentText
      ctx.font = `700 10px ${copy}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(badge.id, -w / 2 + 26, -h / 2 + 30)

      // Title
      ctx.fillStyle = badge.text
      ctx.font = `700 13px ${pixel}`
      ctx.textAlign = 'center'
      ctx.fillText(badge.title, 0, 6, w - 16)

      // Subtitle
      ctx.font = `600 10px ${copy}`
      ctx.fillText(badge.subtitle, 0, 26, w - 16)

      ctx.restore()
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033)
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      // Top mounting rail
      ctx.fillStyle = '#111111'
      ctx.fillRect(0, 0, width, 10)
      ctx.fillStyle = railAccent
      ctx.fillRect(0, 10, width, 3)

      const count = badges.length
      const padX = Math.max(66, width * 0.08)
      const usableW = Math.max(200, width - padX * 2)
      const stepX = usableW / (count - 1)
      const tagW = 104
      const tagH = 106

      // Physics update
      for (let i = 0; i < count; i++) {
        const s = state[i]
        const anchorX = padX + i * stepX
        const anchorY = 12
        const chainLen = width < 640 ? s.len * 0.78 : s.len

        const bobX = anchorX + Math.sin(s.angle) * (chainLen + tagH * 0.45)
        const bobY = anchorY + Math.cos(s.angle) * (chainLen + tagH * 0.45)

        if (!prefersReduced) {
          // Gravity restoring torque
          const gravity = -9.5 * Math.sin(s.angle)
          s.vel += gravity * dt
          s.vel *= 0.965

          // Cursor push
          if (pointer.active) {
            const dx = bobX - pointer.x
            const dy = bobY - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < tagW * 0.8) {
              const push = Math.max(-14, Math.min(14, pointer.vx * 0.16 + (dx > 0 ? 1.8 : -1.8)))
              s.vel += push * dt * 6
            }
          }

          s.angle += s.vel * dt
          s.angle = Math.max(-0.55, Math.min(0.55, s.angle))
        }
      }

      // Simple neighbor bump transfer
      if (!prefersReduced) {
        for (let i = 0; i < count - 1; i++) {
          const ax = padX + i * stepX + Math.sin(state[i].angle) * (state[i].len + 40)
          const bx = padX + (i + 1) * stepX + Math.sin(state[i + 1].angle) * (state[i + 1].len + 40)
          if (bx - ax < tagW * 0.85) {
            const avg = (state[i].vel - state[i + 1].vel) * 0.25
            state[i].vel -= avg
            state[i + 1].vel += avg
          }
        }
      }

      // Draw chains & tags
      for (let i = 0; i < count; i++) {
        const s = state[i]
        const anchorX = padX + i * stepX
        const anchorY = 12
        const chainLen = width < 640 ? s.len * 0.78 : s.len
        const endX = anchorX + Math.sin(s.angle) * chainLen
        const endY = anchorY + Math.cos(s.angle) * chainLen

        // Pixelated chain links
        const links = 8
        for (let l = 0; l <= links; l++) {
          const t = l / links
          const lx = anchorX + (endX - anchorX) * t
          const ly = anchorY + (endY - anchorY) * t
          ctx.fillStyle = l % 2 === 0 ? '#111111' : '#D4D0C8'
          ctx.fillRect(lx - 2.5, ly - 2.5, 5, 5)
        }

        const tagCenterX = anchorX + Math.sin(s.angle) * (chainLen + tagH * 0.44)
        const tagCenterY = anchorY + Math.cos(s.angle) * (chainLen + tagH * 0.44)
        drawRoundTag(tagCenterX, tagCenterY, -s.angle * 0.85, tagW, tagH, badges[i])
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <div className="w-full overflow-x-auto bg-notebook border-t-2 border-b-2 border-[#111111]">
      <canvas ref={canvasRef} className="block cursor-grab active:cursor-grabbing" />
      <div className="sm:hidden text-center py-1.5 bg-[#F5F0DC] border-t border-[#111111]/20 font-mono text-xs font-bold text-[#111111]">
        ← SWIPE TO EXPLORE ALL 7 TRACKS →
      </div>
    </div>
  )
}
