import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { getEventExperience } from './eventMeta'

interface Props {
  eventId: string
}

export default function EventImmersiveBackdrop({ eventId }: Props): JSX.Element {
  const exp = getEventExperience(eventId)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [pointer, setPointer] = useState({ x: 50, y: 40, px: 0, py: 0 })

  // Track pointer for interactive CAD crosshairs, spotlight aura, and parallax
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      setPointer({ x, y, px: Math.round(e.clientX), py: Math.round(e.clientY) })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Lightweight canvas animations for hacktivate2 (golden particles) & cryptic-hunt (cipher stream)
  useEffect(() => {
    if (eventId !== 'hacktivate2' && eventId !== 'cryptic-hunt') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    if (eventId === 'hacktivate2') {
      const particles = Array.from({ length: 42 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.45,
        alpha: 0.25 + Math.random() * 0.55,
      }))

      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -10) p.y = canvas.height + 10
          if (p.x < -10) p.x = canvas.width + 10
          if (p.x > canvas.width + 10) p.x = -10
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 196, 70, ${p.alpha})`
          ctx.fill()
        }
        raf = requestAnimationFrame(tick)
      }
      tick()
    } else {
      const chars = '01ABCDEF#?*$%@'
      const cols = Math.floor(canvas.width / 26)
      const drops = Array.from({ length: cols }, () => Math.random() * 40)

      const tick = () => {
        ctx.fillStyle = 'rgba(16, 14, 24, 0.16)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.font = '12px monospace'
        for (let i = 0; i < drops.length; i++) {
          const text = chars[Math.floor(Math.random() * chars.length)]
          ctx.fillStyle = i % 5 === 0 ? 'rgba(255, 164, 169, 0.34)' : 'rgba(110, 130, 210, 0.24)'
          ctx.fillText(text, i * 26, drops[i] * 20)
          if (drops[i] * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0
          drops[i] += 0.35
        }
        raf = requestAnimationFrame(tick)
      }
      tick()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [eventId])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Canvas layer for particle / cipher events */}
      {(eventId === 'hacktivate2' || eventId === 'cryptic-hunt') && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />
      )}

      {/* Hacktivate 2.0: Glowing portal halo */}
      {eventId === 'hacktivate2' && (
        <motion.div
          className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[54vmax] h-[54vmax] rounded-full border border-[#ffc446]/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{
            boxShadow: 'inset 0 0 90px rgba(255, 196, 70, 0.08)',
          }}
        />
      )}

      {/* TroubleShoot: Live CAD Crosshair & Coordinates */}
      {eventId === 'troubleshoot' && (
        <>
          <div
            className="absolute inset-y-0 w-px bg-[#912c22]/20"
            style={{ left: `${pointer.x}%` }}
          />
          <div
            className="absolute inset-x-0 h-px bg-[#912c22]/20"
            style={{ top: `${pointer.y}%` }}
          />
          <div className="hidden md:block absolute bottom-4 right-5 font-mono text-[11px] text-[#912c22]/80 bg-[#f4f2ec]/90 border border-[#912c22]/40 px-2.5 py-1">
            CAD_XY [{pointer.px}, {pointer.py}] · SCALE 1:1
          </div>
        </>
      )}

      {/* Hack Battle: Tactical Esports Corner Brackets & Scanline */}
      {eventId === 'hack-battle' && (
        <>
          <div className="absolute top-16 left-5 w-8 h-8 border-t-2 border-l-2 border-[#99f4d8]/55" />
          <div className="absolute top-16 right-5 w-8 h-8 border-t-2 border-r-2 border-[#99f4d8]/55" />
          <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-[#99f4d8]/55" />
          <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-[#99f4d8]/55" />
          <motion.div
            className="absolute inset-x-0 h-px bg-[#99f4d8]/30"
            animate={{ top: ['10%', '92%', '10%'] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {/* IdeaUtsav: Interactive Spotlight Aura + Concentric Rings */}
      {eventId === 'ideautsav' && (
        <>
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(460px circle at ${pointer.x}% ${pointer.y}%, rgba(110, 215, 255, 0.14), transparent 70%)`,
            }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[38vmax] h-[38vmax] rounded-full border border-[#6ed7ff]/15"
            animate={{ scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {/* Brand Brawl: Studio Registration Crop Marks */}
      {eventId === 'brand-brawl' && (
        <>
          <div className="hidden sm:block absolute top-20 left-6 font-mono text-[10px] tracking-[0.2em] text-[#ffd568]/65 uppercase">
            + CROP_MARK_01 // CMYK PROOF
          </div>
          <div className="hidden sm:block absolute bottom-5 right-6 font-mono text-[10px] tracking-[0.2em] text-[#ffd568]/65 uppercase">
            ATELIER BOARD // 300 DPI +
          </div>
        </>
      )}

      {/* Treasure Hunt: Rotating Compass Rose Watermark */}
      {eventId === 'treasure-hunt' && (
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute -right-24 -bottom-24 w-[420px] h-[420px] text-[#ffd36f]/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" strokeWidth="1" />
          <polygon points="100,8 112,88 192,100 112,112 100,192 88,112 8,100 88,88" fill="currentColor" />
        </motion.svg>
      )}

      {/* Relay Coding: High-Velocity Horizontal Cyan Streaks */}
      {eventId === 'relay-coding' && (
        <>
          {[18, 46, 74].map((topPct, idx) => (
            <motion.div
              key={topPct}
              className="absolute h-px w-48"
              style={{
                top: `${topPct}%`,
                background: 'linear-gradient(90deg, transparent, #88ebff, transparent)',
              }}
              animate={{ x: ['-20vw', '115vw'] }}
              transition={{
                duration: 2.8 + idx * 0.7,
                delay: idx * 0.9,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </>
      )}

      {/* CodeTrek: Retro CRT Scanlines & Arcade Corner */}
      {eventId === 'codetrek' && (
        <>
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0 2px, transparent 2px 4px)',
            }}
          />
          <div className="hidden md:block absolute bottom-4 left-6 font-pixel text-[10px] text-[#e4baff]/70">
            CREDIT 01 // STAGE: {exp.id.toUpperCase()}
          </div>
        </>
      )}
    </div>
  )
}
