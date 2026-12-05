import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

type BadgeColor = 'primary' | 'secondary' | 'tertiary' | 'bg-container' | 'bg-bright' | 'text-primary'

interface DomainBadge {
  id: string
  title: string
  subtitle: string
  focus: string
  bg: BadgeColor
  text: BadgeColor
  accent: BadgeColor
  chainLen: number
}

const TOKEN_FALLBACKS: Record<BadgeColor, string> = {
  primary: '#3116E4',
  secondary: '#DCFF02',
  tertiary: '#FF34B1',
  'bg-container': '#FFFDF5',
  'bg-bright': '#FFFFFF',
  'text-primary': '#111111',
}

const DOMAINS: DomainBadge[] = [
  {
    id: '001',
    title: 'TECHNICAL',
    subtitle: 'Web & Systems',
    focus: 'Full-stack web apps, DSA sprints, open-source tooling, and hackathon engineering.',
    bg: 'primary',
    text: 'bg-bright',
    accent: 'secondary',
    chainLen: 95,
  },
  {
    id: '002',
    title: 'GRAPHICS',
    subtitle: 'Design & Video',
    focus: 'Motion reels, event posters, Y2K/Win95 visual systems, and 3D brand assets.',
    bg: 'tertiary',
    text: 'text-primary',
    accent: 'bg-bright',
    chainLen: 122,
  },
  {
    id: '003',
    title: 'AI & ML',
    subtitle: 'Models & Data',
    focus: 'Applied ML pipelines, LLM tooling, computer vision demos, and data challenges.',
    bg: 'secondary',
    text: 'text-primary',
    accent: 'primary',
    chainLen: 85,
  },
  {
    id: '004',
    title: 'UI / UX',
    subtitle: 'Interfaces',
    focus: 'Design systems, Figma prototyping, accessibility audits, and interactive web UX.',
    bg: 'bg-container',
    text: 'text-primary',
    accent: 'tertiary',
    chainLen: 130,
  },
  {
    id: '005',
    title: 'PR & MEDIA',
    subtitle: 'Outreach',
    focus: 'Sponsor partnerships, campus collaborations, speaker outreach, and community growth.',
    bg: 'primary',
    text: 'bg-bright',
    accent: 'tertiary',
    chainLen: 100,
  },
  {
    id: '006',
    title: 'CONTENT',
    subtitle: 'Tech Writing',
    focus: 'Editorial blogs, event documentation, social copywriting, and developer stories.',
    bg: 'tertiary',
    text: 'text-primary',
    accent: 'secondary',
    chainLen: 118,
  },
  {
    id: '007',
    title: 'MANAGEMENT',
    subtitle: 'Event Ops',
    focus: 'End-to-end hackathon logistics, stage ops, scheduling, and hospitality.',
    bg: 'secondary',
    text: 'text-primary',
    accent: 'text-primary',
    chainLen: 90,
  },
]

/**
 * Interactive Physics Canvas of Hanging Domain Tags on Chains.
 * Users can swipe tags with their cursor or click any tag/pill to inspect the track.
 */
export default function HangingDomainsCanvas(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedId, setSelectedId] = useState<string>('001')

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const styles = getComputedStyle(document.documentElement)
    const color = (token: BadgeColor) =>
      styles.getPropertyValue(`--${token}`).trim() || TOKEN_FALLBACKS[token]
    const railAccent = color('secondary')
    const copy = styles.getPropertyValue('--font-copy').trim() || '"JetBrains Mono", monospace'
    const pixel = styles.getPropertyValue('--font-pixel').trim() || '"Silkscreen", monospace'

    const badges = DOMAINS.map((badge) => ({
      ...badge,
      bg: color(badge.bg),
      text: color(badge.text),
      accent: color(badge.accent),
      accentText: color(
        badge.accent === 'primary' || badge.accent === 'text-primary' ? 'bg-bright' : 'text-primary'
      ),
    }))

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const state = badges.map((d, i) => ({
      angle: (i % 2 === 0 ? 1 : -1) * 0.045,
      vel: 0,
      len: d.chainLen,
    }))

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false }
    const tagRects: Array<{ id: string; cx: number; cy: number; w: number; h: number }> = []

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

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const cx = e.clientX - rect.left
      const cy = e.clientY - rect.top
      for (let i = 0; i < tagRects.length; i++) {
        const t = tagRects[i]
        if (Math.abs(cx - t.cx) <= t.w / 2 && Math.abs(cy - t.cy) <= t.h / 2) {
          setSelectedId(t.id)
          state[i].vel += (cx > t.cx ? -1 : 1) * 1.4
          break
        }
      }
    }

    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onPointerLeave)
    canvas.addEventListener('click', onClick)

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
      ctx.fillText(badge.title, 0, 6, w - 14)

      // Subtitle
      ctx.font = `600 10px ${copy}`
      ctx.fillText(badge.subtitle, 0, 26, w - 14)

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
      const padX = Math.max(72, width * 0.085)
      const usableW = Math.max(200, width - padX * 2)
      const stepX = usableW / (count - 1)
      const tagW = 104
      const tagH = 104

      for (let i = 0; i < count; i++) {
        const s = state[i]
        const anchorX = padX + i * stepX
        const anchorY = 12
        const chainLen = width < 640 ? s.len * 0.76 : s.len

        const bobX = anchorX + Math.sin(s.angle) * (chainLen + tagH * 0.45)
        const bobY = anchorY + Math.cos(s.angle) * (chainLen + tagH * 0.45)

        if (!prefersReduced) {
          const gravity = -9.5 * Math.sin(s.angle)
          s.vel += gravity * dt
          s.vel *= 0.965

          if (pointer.active) {
            const dx = bobX - pointer.x
            const dy = bobY - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < tagW * 0.85) {
              const push = Math.max(-14, Math.min(14, pointer.vx * 0.16 + (dx > 0 ? 1.8 : -1.8)))
              s.vel += push * dt * 6
            }
          }

          s.angle += s.vel * dt
          s.angle = Math.max(-0.55, Math.min(0.55, s.angle))
        }
      }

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

      tagRects.length = 0
      for (let i = 0; i < count; i++) {
        const s = state[i]
        const anchorX = padX + i * stepX
        const anchorY = 12
        const chainLen = width < 640 ? s.len * 0.76 : s.len
        const endX = anchorX + Math.sin(s.angle) * chainLen
        const endY = anchorY + Math.cos(s.angle) * chainLen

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
        tagRects.push({ id: badges[i].id, cx: tagCenterX, cy: tagCenterY, w: tagW, h: tagH })
        drawRoundTag(tagCenterX, tagCenterY, -s.angle * 0.85, tagW, tagH, badges[i])
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const resize = () => {
      const parentW = container.clientWidth || window.innerWidth
      const nextW = Math.max(parentW, 740)
      const nextH = parentW < 640 ? 290 : 330
      if (nextW === width && nextH === height) return
      width = nextW
      height = nextH
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      tick(performance.now())
    }

    resize()
    const ro = new ResizeObserver(() => {
      requestAnimationFrame(resize)
    })
    ro.observe(container)

    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      canvas.removeEventListener('click', onClick)
    }
  }, [])

  const activeDomain = DOMAINS.find((d) => d.id === selectedId) ?? DOMAINS[0]

  return (
    <div className="border-t-2 border-b-2 border-[#111111]">
      <div ref={containerRef} className="w-full overflow-x-auto bg-notebook">
        <canvas
          ref={canvasRef}
          aria-label="Interactive hanging division tags"
          className="block cursor-grab active:cursor-grabbing"
        />
        <div className="sm:hidden text-center py-1.5 bg-[#F5F0DC] border-t border-[#111111]/20 font-mono text-xs font-bold text-[#111111]">
          ← SWIPE TO EXPLORE ALL 7 TRACKS →
        </div>
      </div>

      {/* Accessible Interactive Track Selector + Live Detail Strip */}
      <div className="bg-[#D4D0C8] border-t-2 border-[#111111] p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Core divisions">
          {DOMAINS.map((d) => {
            const active = d.id === activeDomain.id
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(d.id)}
                className={`px-2.5 py-1 font-pixel text-[11px] border-2 border-[#111111] transition-all cursor-pointer ${
                  active
                    ? 'bg-secondary text-[#111111] shadow-retro -translate-y-0.5'
                    : 'bg-white text-[#111111] hover:bg-[#FFFDF5]'
                }`}
              >
                {d.id} {d.title}
              </button>
            )
          })}
        </div>

        <div className="bg-[#FFFDF5] border-2 border-[#111111] px-3 py-2 shadow-win95-in flex flex-col sm:flex-row sm:items-center justify-between gap-2 lg:max-w-xl w-full">
          <div className="min-w-0">
            <span className="font-mono text-[11px] font-bold text-primary uppercase">
              [{activeDomain.id} // {activeDomain.subtitle}]
            </span>
            <p className="font-body text-xs sm:text-sm text-[#111111] leading-snug">
              {activeDomain.focus}
            </p>
          </div>
          <Link
            to="/team"
            className="win95-btn px-2.5 py-1 text-[11px] font-bold inline-flex items-center gap-1 flex-shrink-0 self-start sm:self-center"
          >
            MEET LEADS <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  )
}
