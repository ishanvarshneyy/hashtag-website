import { useCallback, useEffect, useRef, useState } from 'react'
import { Compass, Pickaxe, Radio, RotateCcw, Trophy } from 'lucide-react'
import { getBestScore, saveBestScore, sfx } from './gameAudio'

const W = 520
const H = 320
const TOTAL_RELICS = 3

interface Vec2 {
  x: number
  y: number
}

interface Relic {
  id: number
  x: number
  y: number
  name: string
  found: boolean
  pingAlpha: number
}

interface Supply {
  id: number
  x: number
  y: number
  collected: boolean
  pingAlpha: number
}

interface Hazard {
  x: number
  y: number
  r: number
  pingAlpha: number
}

interface Ruin {
  x: number
  y: number
  w: number
  h: number
}

interface SonarWave {
  x: number
  y: number
  r: number
  maxR: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  color: string
  size: number
}

const RELIC_NAMES = ['SUNDIAL CORE', 'CIPHER TABLET', 'CROWN SHARD']

function dist(a: Vec2, b: Vec2): number {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function randomPoint(margin = 48, avoid: Vec2[] = [], minGap = 58): Vec2 {
  for (let i = 0; i < 60; i++) {
    const p = {
      x: margin + Math.random() * (W - margin * 2),
      y: margin + Math.random() * (H - margin * 2),
    }
    if (avoid.every((a) => dist(p, a) >= minGap)) return p
  }
  return { x: margin + Math.random() * (W - margin * 2), y: margin + Math.random() * (H - margin * 2) }
}

interface WorldState {
  player: Vec2
  target: Vec2 | null
  relics: Relic[]
  supplies: Supply[]
  hazards: Hazard[]
  ruins: Ruin[]
  waves: SonarWave[]
  particles: Particle[]
  battery: number
  digs: number
  foundCount: number
  score: number
  status: 'playing' | 'won' | 'lost'
  message: string
  cooldown: number
  shake: number
}

function createWorld(): WorldState {
  const player = { x: 56, y: H / 2 }
  const occupied: Vec2[] = [player]

  const ruins: Ruin[] = Array.from({ length: 6 }, () => {
    const p = randomPoint(55, occupied, 60)
    occupied.push(p)
    return { x: p.x - 14, y: p.y - 10, w: 28, h: 20 }
  })

  const relics: Relic[] = RELIC_NAMES.map((name, idx) => {
    const p = randomPoint(48, occupied, 75)
    occupied.push(p)
    return { id: idx, x: p.x, y: p.y, name, found: false, pingAlpha: 0 }
  })

  const supplies: Supply[] = Array.from({ length: 3 }, (_, idx) => {
    const p = randomPoint(44, occupied, 52)
    occupied.push(p)
    return { id: idx, x: p.x, y: p.y, collected: false, pingAlpha: 0 }
  })

  const hazards: Hazard[] = Array.from({ length: 4 }, () => {
    const p = randomPoint(48, occupied, 50)
    occupied.push(p)
    return { x: p.x, y: p.y, r: 16, pingAlpha: 0 }
  })

  return {
    player,
    target: null,
    relics,
    supplies,
    hazards,
    ruins,
    waves: [],
    particles: [],
    battery: 100,
    digs: 0,
    foundCount: 0,
    score: 0,
    status: 'playing',
    message: 'Click map or WASD to explore. Press SPACE for Sonar!',
    cooldown: 0,
    shake: 0,
  }
}

export default function TreasureHuntPuzzle(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const fogRef = useRef<HTMLCanvasElement | null>(null)
  const worldRef = useRef<WorldState>(createWorld())
  const keysRef = useRef<Set<string>>(new Set())

  const [hud, setHud] = useState({
    battery: 100,
    found: 0,
    signal: 0,
    status: 'playing' as 'playing' | 'won' | 'lost',
    score: 0,
    best: getBestScore('treasure_hunt', 0),
    message: 'Click map or WASD to explore. Press SPACE for Sonar!',
  })

  const clearFogAt = useCallback((x: number, y: number, radius: number) => {
    const fog = fogRef.current
    if (!fog) return
    const fctx = fog.getContext('2d')
    if (!fctx) return
    fctx.save()
    fctx.globalCompositeOperation = 'destination-out'
    const grad = fctx.createRadialGradient(x, y, radius * 0.35, x, y, radius)
    grad.addColorStop(0, 'rgba(0,0,0,1)')
    grad.addColorStop(1, 'rgba(0,0,0,0)')
    fctx.fillStyle = grad
    fctx.beginPath()
    fctx.arc(x, y, radius, 0, Math.PI * 2)
    fctx.fill()
    fctx.restore()
  }, [])

  const initFog = useCallback(() => {
    if (!fogRef.current) {
      fogRef.current = document.createElement('canvas')
      fogRef.current.width = W
      fogRef.current.height = H
    }
    const fctx = fogRef.current.getContext('2d')
    if (!fctx) return
    fctx.globalCompositeOperation = 'source-over'
    fctx.fillStyle = 'rgba(20, 14, 9, 0.92)'
    fctx.fillRect(0, 0, W, H)
    clearFogAt(worldRef.current.player.x, worldRef.current.player.y, 58)
  }, [clearFogAt])

  const spawnBurst = (x: number, y: number, color: string, count = 14) => {
    const w = worldRef.current
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4
      const spd = 0.9 + Math.random() * 2.4
      w.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 24 + Math.random() * 14,
        maxLife: 38,
        color,
        size: 2 + Math.random() * 2.5,
      })
    }
  }

  const triggerSonar = useCallback(() => {
    const w = worldRef.current
    if (w.status !== 'playing' || w.cooldown > 0) return
    if (w.battery < 6) {
      w.message = 'Battery too low for Sonar!'
      sfx.error()
      return
    }
    w.battery = Math.max(0, w.battery - 7)
    w.cooldown = 32
    w.waves.push({ x: w.player.x, y: w.player.y, r: 8, maxR: 260 })
    sfx.sonar()
    w.message = 'Sonar pinged! Follow golden blips.'
  }, [])

  const triggerDig = useCallback(() => {
    const w = worldRef.current
    if (w.status !== 'playing') return
    w.digs += 1
    sfx.dig()
    spawnBurst(w.player.x, w.player.y, '#d4a359', 10)

    const hitRelic = w.relics.find((r) => !r.found && dist(r, w.player) <= 28)
    if (hitRelic) {
      hitRelic.found = true
      w.foundCount += 1
      w.score += 250
      w.battery = Math.min(100, w.battery + 10)
      w.shake = 8
      spawnBurst(hitRelic.x, hitRelic.y, '#ffd36f', 26)
      sfx.relic()

      if (w.foundCount >= TOTAL_RELICS) {
        w.status = 'won'
        const finalScore = Math.round(w.score + w.battery * 8)
        w.score = finalScore
        const best = saveBestScore('treasure_hunt', finalScore)
        w.message = `EXPEDITION COMPLETE! Score: ${finalScore}`
        sfx.win()
        setHud((prev) => ({ ...prev, status: 'won', found: TOTAL_RELICS, score: finalScore, best, message: w.message }))
      } else {
        w.message = `Unearthed ${hitRelic.name}! (${w.foundCount}/${TOTAL_RELICS})`
      }
      return
    }

    w.battery = Math.max(0, w.battery - 4)
    const nearest = w.relics.filter((r) => !r.found).sort((a, b) => dist(a, w.player) - dist(b, w.player))[0]
    if (nearest) {
      const d = dist(nearest, w.player)
      w.message = d < 65 ? 'Empty dirt — VERY HOT signal nearby!' : d < 130 ? 'No relic here — warm signal.' : 'Just sand. Pulse Sonar to scan!'
    }
  }, [])

  const resetGame = useCallback(() => {
    worldRef.current = createWorld()
    initFog()
    sfx.click()
    setHud({
      battery: 100,
      found: 0,
      signal: 0,
      status: 'playing',
      score: 0,
      best: getBestScore('treasure_hunt', 0),
      message: 'Click map or WASD to explore. Press SPACE for Sonar!',
    })
  }, [initFog])

  useEffect(() => {
    initFog()
  }, [initFog])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault()
      }
      keysRef.current.add(k)
      if (k === ' ') triggerSonar()
      if (k === 'e') triggerDig()
    }
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase())
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [triggerSonar, triggerDig])

  useEffect(() => {
    let raf = 0
    let frame = 0

    const loop = () => {
      frame++
      const w = worldRef.current
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')

      if (w.status === 'playing') {
        if (w.cooldown > 0) w.cooldown--
        if (w.shake > 0) w.shake *= 0.82

        // Movement via keyboard or click target
        let dx = 0
        let dy = 0
        const keys = keysRef.current
        if (keys.has('w') || keys.has('arrowup')) dy -= 1
        if (keys.has('s') || keys.has('arrowdown')) dy += 1
        if (keys.has('a') || keys.has('arrowleft')) dx -= 1
        if (keys.has('d') || keys.has('arrowright')) dx += 1

        if (dx !== 0 || dy !== 0) {
          w.target = null
          const len = Math.hypot(dx, dy)
          dx = (dx / len) * 2.35
          dy = (dy / len) * 2.35
        } else if (w.target) {
          const tdx = w.target.x - w.player.x
          const tdy = w.target.y - w.player.y
          const d = Math.hypot(tdx, tdy)
          if (d < 4) {
            w.target = null
          } else {
            dx = (tdx / d) * 2.35
            dy = (tdy / d) * 2.35
          }
        }

        if (dx !== 0 || dy !== 0) {
          const nx = Math.max(20, Math.min(W - 20, w.player.x + dx))
          const ny = Math.max(20, Math.min(H - 20, w.player.y + dy))
          const hitRuin = w.ruins.some(
            (r) => nx + 7 > r.x && nx - 7 < r.x + r.w && ny + 7 > r.y && ny - 7 < r.y + r.h
          )
          if (!hitRuin) {
            w.player.x = nx
            w.player.y = ny
            clearFogAt(nx, ny, 52)
            w.battery = Math.max(0, w.battery - 0.045)
          } else {
            w.target = null
          }
        }

        // Collect supply crates
        for (const s of w.supplies) {
          if (!s.collected && dist(s, w.player) < 18) {
            s.collected = true
            w.battery = Math.min(100, w.battery + 22)
            w.score += 50
            spawnBurst(s.x, s.y, '#99f4d8', 14)
            sfx.powerup()
            w.message = 'Supply Crate! +22% Battery'
          }
        }

        // Check quicksand hazards
        for (const h of w.hazards) {
          if (dist(h, w.player) < h.r) {
            w.battery = Math.max(0, w.battery - 0.25)
            h.pingAlpha = 1
          }
        }

        // Expand sonar waves & reveal blips
        for (let i = w.waves.length - 1; i >= 0; i--) {
          const wave = w.waves[i]
          wave.r += 5.2
          for (const rel of w.relics) {
            if (!rel.found && Math.abs(dist(rel, wave) - wave.r) < 12) rel.pingAlpha = 1
          }
          for (const sup of w.supplies) {
            if (!sup.collected && Math.abs(dist(sup, wave) - wave.r) < 12) sup.pingAlpha = 1
          }
          for (const haz of w.hazards) {
            if (Math.abs(dist(haz, wave) - wave.r) < 12) haz.pingAlpha = 1
          }
          if (wave.r >= wave.maxR) w.waves.splice(i, 1)
        }

        // Fade pings
        for (const rel of w.relics) rel.pingAlpha = Math.max(0, rel.pingAlpha - 0.008)
        for (const sup of w.supplies) sup.pingAlpha = Math.max(0, sup.pingAlpha - 0.008)
        for (const haz of w.hazards) haz.pingAlpha = Math.max(0, haz.pingAlpha - 0.008)

        if (w.battery <= 0) {
          w.status = 'lost'
          w.message = `BATTERY DEPLETED! Found ${w.foundCount}/${TOTAL_RELICS} relics.`
          sfx.error()
        }
      }

      // Particles
      for (let i = w.particles.length - 1; i >= 0; i--) {
        const p = w.particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life--
        if (p.life <= 0) w.particles.splice(i, 1)
      }

      // Render Canvas
      if (ctx) {
        ctx.save()
        if (w.shake > 0.5) {
          ctx.translate((Math.random() - 0.5) * w.shake, (Math.random() - 0.5) * w.shake)
        }

        // Parchment / Topographic terrain base
        ctx.fillStyle = '#2d2013'
        ctx.fillRect(0, 0, W, H)

        // Contour rings
        ctx.strokeStyle = 'rgba(255, 211, 111, 0.08)'
        ctx.lineWidth = 1
        for (let r = 40; r < 280; r += 36) {
          ctx.beginPath()
          ctx.ellipse(W * 0.52, H * 0.48, r * 1.35, r * 0.85, 0.15, 0, Math.PI * 2)
          ctx.stroke()
        }

        // Grid lines
        ctx.strokeStyle = 'rgba(255, 211, 111, 0.07)'
        for (let gx = 65; gx < W; gx += 65) {
          ctx.beginPath()
          ctx.moveTo(gx, 0)
          ctx.lineTo(gx, H)
          ctx.stroke()
        }
        for (let gy = 64; gy < H; gy += 64) {
          ctx.beginPath()
          ctx.moveTo(0, gy)
          ctx.lineTo(W, gy)
          ctx.stroke()
        }

        // Quicksand hazards
        for (const h of w.hazards) {
          ctx.fillStyle = 'rgba(217, 119, 6, 0.22)'
          ctx.beginPath()
          ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)'
          ctx.stroke()
        }

        // Ruins walls
        for (const r of w.ruins) {
          ctx.fillStyle = '#4a3723'
          ctx.fillRect(r.x, r.y, r.w, r.h)
          ctx.strokeStyle = '#8b6c47'
          ctx.strokeRect(r.x, r.y, r.w, r.h)
        }

        // Supply crates
        for (const s of w.supplies) {
          if (s.collected) continue
          ctx.fillStyle = '#99f4d8'
          ctx.fillRect(s.x - 5, s.y - 5, 10, 10)
        }

        // Found relics
        for (const rel of w.relics) {
          if (rel.found) {
            ctx.fillStyle = '#ffd36f'
            ctx.beginPath()
            ctx.arc(rel.x, rel.y, 7, 0, Math.PI * 2)
            ctx.fill()
          }
        }

        // Click target marker
        if (w.target) {
          ctx.strokeStyle = 'rgba(255, 211, 111, 0.65)'
          ctx.beginPath()
          ctx.arc(w.target.x, w.target.y, 6 + Math.sin(frame * 0.2) * 2, 0, Math.PI * 2)
          ctx.stroke()
        }

        // Player Explorer
        ctx.fillStyle = '#ffd36f'
        ctx.shadowColor = '#ffd36f'
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(w.player.x, w.player.y, 6.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.strokeStyle = '#1f150b'
        ctx.lineWidth = 2
        ctx.stroke()

        // Fog of War overlay
        if (fogRef.current) {
          ctx.drawImage(fogRef.current, 0, 0)
        }

        // Sonar Waves & Ping Blips drawn ABOVE Fog so player sees radar hits!
        for (const wave of w.waves) {
          const alpha = Math.max(0, 1 - wave.r / wave.maxR)
          ctx.strokeStyle = `rgba(255, 211, 111, ${alpha * 0.8})`
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.arc(wave.x, wave.y, wave.r, 0, Math.PI * 2)
          ctx.stroke()
        }

        for (const rel of w.relics) {
          if (!rel.found && rel.pingAlpha > 0) {
            ctx.fillStyle = `rgba(255, 211, 111, ${rel.pingAlpha})`
            ctx.beginPath()
            ctx.arc(rel.x, rel.y, 6, 0, Math.PI * 2)
            ctx.fill()
            ctx.strokeStyle = `rgba(255, 211, 111, ${rel.pingAlpha})`
            ctx.beginPath()
            ctx.arc(rel.x, rel.y, 12, 0, Math.PI * 2)
            ctx.stroke()
          }
        }

        for (const sup of w.supplies) {
          if (!sup.collected && sup.pingAlpha > 0) {
            ctx.fillStyle = `rgba(153, 244, 216, ${sup.pingAlpha})`
            ctx.fillRect(sup.x - 4, sup.y - 4, 8, 8)
          }
        }

        for (const haz of w.hazards) {
          if (haz.pingAlpha > 0) {
            ctx.strokeStyle = `rgba(248, 113, 113, ${haz.pingAlpha})`
            ctx.beginPath()
            ctx.arc(haz.x, haz.y, haz.r, 0, Math.PI * 2)
            ctx.stroke()
          }
        }

        // Particles
        for (const p of w.particles) {
          ctx.globalAlpha = Math.max(0, p.life / p.maxLife)
          ctx.fillStyle = p.color
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size)
        }
        ctx.globalAlpha = 1

        // Compass Rose HUD (top-right corner of map)
        ctx.fillStyle = 'rgba(255, 211, 111, 0.7)'
        ctx.font = 'bold 10px monospace'
        ctx.fillText('N', W - 22, 18)
        ctx.beginPath()
        ctx.arc(W - 19, 26, 7, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(255, 211, 111, 0.4)'
        ctx.lineWidth = 1
        ctx.stroke()

        ctx.restore()
      }

      // Sync React HUD every 5 frames
      if (frame % 5 === 0) {
        const nearest = w.relics
          .filter((r) => !r.found)
          .sort((a, b) => dist(a, w.player) - dist(b, w.player))[0]
        const signal = nearest ? Math.max(0, Math.min(100, Math.round(100 - (dist(nearest, w.player) / 260) * 100))) : 100
        setHud((prev) => ({
          ...prev,
          battery: Math.round(w.battery),
          found: w.foundCount,
          signal,
          status: w.status,
          score: w.score,
          message: w.message,
        }))
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [clearFogAt])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const w = worldRef.current
    if (w.status !== 'playing') return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * W
    const y = ((e.clientY - rect.top) / rect.height) * H
    w.target = { x, y }
  }

  return (
    <div className="space-y-2.5">
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span>
            RELICS: <strong style={{ color: 'var(--event-accent)' }}>{hud.found}/{TOTAL_RELICS}</strong>
          </span>
          <span>
            BATTERY: <strong style={{ color: hud.battery < 25 ? '#ff7b7b' : 'var(--event-accent)' }}>{hud.battery}%</strong>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
            <Trophy size={12} style={{ color: 'var(--event-accent)' }} /> {hud.best}
          </span>
        </div>
        <button type="button" onClick={resetGame} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          <RotateCcw size={12} /> NEW MAP
        </button>
      </div>

      {/* Signal Proximity Bar */}
      <div className="flex items-center gap-2 font-mono text-[11px]">
        <span className="opacity-75 shrink-0 flex items-center gap-1">
          <Compass size={12} style={{ color: 'var(--event-accent)' }} /> SIGNAL
        </span>
        <div className="flex-1 h-2 border overflow-hidden" style={{ borderColor: 'var(--event-rule)', backgroundColor: 'var(--event-bg)' }}>
          <div
            className="h-full transition-all duration-150"
            style={{
              width: `${hud.signal}%`,
              backgroundColor: hud.signal > 82 ? '#99f4d8' : hud.signal > 55 ? 'var(--event-accent)' : '#ff9f68',
            }}
          />
        </div>
        <span className="w-9 text-right font-bold">{hud.signal}%</span>
      </div>

      {/* Interactive Fog-of-War Canvas Map */}
      <div className="relative border-2 overflow-hidden" style={{ borderColor: 'var(--event-rule)' }}>
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onClick={handleCanvasClick}
          className="w-full h-auto block cursor-crosshair touch-none"
        />
        {hud.status !== 'playing' && (
          <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-center p-4 gap-2">
            <p className="font-mono text-base font-bold" style={{ color: hud.status === 'won' ? 'var(--event-accent)' : '#ff7b7b' }}>
              {hud.status === 'won' ? 'EXPEDITION COMPLETE!' : 'SIGNAL LOST — BATTERY 0%'}
            </p>
            <p className="font-mono text-xs text-white/85">
              SCORE: <strong>{hud.score}</strong> · BEST: <strong>{hud.best}</strong>
            </p>
            <button type="button" onClick={resetGame} className="event-button text-xs py-1.5 px-4 min-h-0 cursor-pointer mt-1">
              <RotateCcw size={13} /> EXPEDITION AGAIN
            </button>
          </div>
        )}
      </div>

      {/* Action Controls + Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={triggerSonar}
            disabled={hud.status !== 'playing'}
            className="event-button text-xs py-1.5 px-3 min-h-0 cursor-pointer disabled:opacity-40"
          >
            <Radio size={13} /> SONAR (SPACE)
          </button>
          <button
            type="button"
            onClick={triggerDig}
            disabled={hud.status !== 'playing'}
            className="event-button text-xs py-1.5 px-3 min-h-0 cursor-pointer disabled:opacity-40"
          >
            <Pickaxe size={13} /> DIG (E)
          </button>
        </div>
        <p className="font-mono text-[11px] opacity-85" style={{ color: 'var(--event-copy)' }}>
          {hud.message}
        </p>
      </div>
    </div>
  )
}
