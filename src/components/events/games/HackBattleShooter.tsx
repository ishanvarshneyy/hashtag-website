import { useCallback, useEffect, useRef, useState } from 'react'
import { Crosshair, Play, RotateCcw, Shield, Trophy, Zap } from 'lucide-react'
import { getBestScore, saveBestScore, sfx } from './gameAudio'

const W = 520
const H = 300

type EnemyKind = 'swarmer' | 'sentinel' | 'splitter'

interface Bullet {
  x: number
  y: number
  vx: number
  vy: number
}

interface Enemy {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  hp: number
  maxHp: number
  kind: EnemyKind
}

interface Powerup {
  x: number
  y: number
  kind: 'triple' | 'rapid'
  life: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}

interface ArenaState {
  running: boolean
  over: boolean
  score: number
  wave: number
  hp: number
  aimAngle: number
  firing: boolean
  fireCooldown: number
  shockCooldown: number
  tripleTimer: number
  rapidTimer: number
  shake: number
  bullets: Bullet[]
  enemies: Enemy[]
  powerups: Powerup[]
  particles: Particle[]
  shockwaves: { r: number; alpha: number }[]
  spawnTick: number
}

function createArena(): ArenaState {
  return {
    running: false,
    over: false,
    score: 0,
    wave: 1,
    hp: 3,
    aimAngle: 0,
    firing: false,
    fireCooldown: 0,
    shockCooldown: 0,
    tripleTimer: 0,
    rapidTimer: 0,
    shake: 0,
    bullets: [],
    enemies: [],
    powerups: [],
    particles: [],
    shockwaves: [],
    spawnTick: 0,
  }
}

export default function HackBattleShooter(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stateRef = useRef<ArenaState>(createArena())
  const [hud, setHud] = useState({
    running: false,
    over: false,
    score: 0,
    best: getBestScore('hack_battle', 0),
    wave: 1,
    hp: 3,
    shockReady: true,
    buff: '',
  })

  const spawnParticles = (x: number, y: number, color: string, count = 12) => {
    const s = stateRef.current
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = 1 + Math.random() * 3.2
      s.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 20 + Math.random() * 12, color })
    }
  }

  const spawnEnemy = useCallback((wave: number, kindOverride?: EnemyKind, pos?: { x: number; y: number }) => {
    const s = stateRef.current
    const side = Math.floor(Math.random() * 4)
    let x = pos?.x ?? 0
    let y = pos?.y ?? 0
    if (!pos) {
      if (side === 0) { x = Math.random() * W; y = -16 }
      else if (side === 1) { x = W + 16; y = Math.random() * H }
      else if (side === 2) { x = Math.random() * W; y = H + 16 }
      else { x = -16; y = Math.random() * H }
    }
    const kind: EnemyKind =
      kindOverride ??
      (Math.random() < Math.min(0.28, wave * 0.05) ? 'sentinel' : Math.random() < 0.25 ? 'splitter' : 'swarmer')
    const speed = (kind === 'swarmer' ? 1.45 : kind === 'splitter' ? 1.15 : 0.85) + Math.min(1.2, wave * 0.1)
    const ang = Math.atan2(H / 2 - y, W / 2 - x)
    const hp = kind === 'sentinel' ? 3 : kind === 'splitter' ? 2 : 1
    const r = kind === 'sentinel' ? 14 : kind === 'splitter' ? 12 : 9
    s.enemies.push({ x, y, vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, r, hp, maxHp: hp, kind })
  }, [])

  const triggerShockwave = useCallback(() => {
    const s = stateRef.current
    if (!s.running || s.shockCooldown > 0) return
    s.shockCooldown = 260
    s.shockwaves.push({ r: 12, alpha: 1 })
    s.shake = 9
    sfx.sonar()
    for (let i = s.enemies.length - 1; i >= 0; i--) {
      const e = s.enemies[i]
      if (Math.hypot(e.x - W / 2, e.y - H / 2) < 170) {
        e.hp -= 2
        if (e.hp <= 0) {
          spawnParticles(e.x, e.y, '#99f4d8', 14)
          s.score += 15
          s.enemies.splice(i, 1)
        }
      }
    }
  }, [])

  const startGame = useCallback(() => {
    const next = createArena()
    next.running = true
    stateRef.current = next
    sfx.click()
    setHud((prev) => ({ ...prev, running: true, over: false, score: 0, wave: 1, hp: 3, shockReady: true, buff: '' }))
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        triggerShockwave()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [triggerShockwave])

  useEffect(() => {
    let raf = 0
    let frame = 0

    const loop = () => {
      frame++
      const s = stateRef.current
      const ctx = canvasRef.current?.getContext('2d')

      if (s.running) {
        if (s.fireCooldown > 0) s.fireCooldown--
        if (s.shockCooldown > 0) s.shockCooldown--
        if (s.tripleTimer > 0) s.tripleTimer--
        if (s.rapidTimer > 0) s.rapidTimer--
        if (s.shake > 0) s.shake *= 0.85

        // Auto-fire or hold-fire
        if (s.firing && s.fireCooldown <= 0) {
          s.fireCooldown = s.rapidTimer > 0 ? 5 : 10
          const angles = s.tripleTimer > 0 ? [s.aimAngle - 0.16, s.aimAngle, s.aimAngle + 0.16] : [s.aimAngle]
          for (const a of angles) {
            s.bullets.push({
              x: W / 2 + Math.cos(a) * 16,
              y: H / 2 + Math.sin(a) * 16,
              vx: Math.cos(a) * 7.2,
              vy: Math.sin(a) * 7.2,
            })
          }
          sfx.laser()
        }

        // Spawn enemies
        s.spawnTick++
        const interval = Math.max(24, 62 - s.wave * 5)
        if (s.spawnTick >= interval) {
          s.spawnTick = 0
          spawnEnemy(s.wave)
        }

        // Update bullets
        for (let i = s.bullets.length - 1; i >= 0; i--) {
          const b = s.bullets[i]
          b.x += b.vx
          b.y += b.vy
          if (b.x < -10 || b.x > W + 10 || b.y < -10 || b.y > H + 10) {
            s.bullets.splice(i, 1)
            continue
          }
          // Check powerups
          for (let p = s.powerups.length - 1; p >= 0; p--) {
            const pw = s.powerups[p]
            if (Math.hypot(b.x - pw.x, b.y - pw.y) < 15) {
              if (pw.kind === 'triple') s.tripleTimer = 320
              else s.rapidTimer = 320
              sfx.powerup()
              spawnParticles(pw.x, pw.y, '#ffd36f', 14)
              s.powerups.splice(p, 1)
              s.bullets.splice(i, 1)
              break
            }
          }
        }

        // Update enemies
        for (let i = s.enemies.length - 1; i >= 0; i--) {
          const e = s.enemies[i]
          e.x += e.vx
          e.y += e.vy

          // Hit player core
          if (Math.hypot(e.x - W / 2, e.y - H / 2) < e.r + 14) {
            s.enemies.splice(i, 1)
            s.hp -= 1
            s.shake = 12
            spawnParticles(W / 2, H / 2, '#ff6b6b', 18)
            sfx.error()
            if (s.hp <= 0) {
              s.running = false
              s.over = true
              const best = saveBestScore('hack_battle', s.score)
              setHud((prev) => ({ ...prev, running: false, over: true, hp: 0, score: s.score, best }))
            }
            continue
          }

          // Bullet collisions
          for (let j = s.bullets.length - 1; j >= 0; j--) {
            const b = s.bullets[j]
            if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + 4) {
              s.bullets.splice(j, 1)
              e.hp -= 1
              sfx.hit()
              spawnParticles(b.x, b.y, '#99f4d8', 5)
              if (e.hp <= 0) {
                s.score += e.kind === 'sentinel' ? 30 : e.kind === 'splitter' ? 20 : 10
                s.wave = 1 + Math.floor(s.score / 150)
                spawnParticles(e.x, e.y, e.kind === 'sentinel' ? '#ffa4a9' : '#99f4d8', 14)
                if (e.kind === 'splitter' && e.r > 9) {
                  spawnEnemy(s.wave, 'swarmer', { x: e.x + 8, y: e.y - 8 })
                  spawnEnemy(s.wave, 'swarmer', { x: e.x - 8, y: e.y + 8 })
                }
                if (Math.random() < 0.14) {
                  s.powerups.push({
                    x: e.x,
                    y: e.y,
                    kind: Math.random() < 0.5 ? 'triple' : 'rapid',
                    life: 400,
                  })
                }
                s.enemies.splice(i, 1)
              }
              break
            }
          }
        }

        // Powerups decay
        for (let i = s.powerups.length - 1; i >= 0; i--) {
          s.powerups[i].life--
          if (s.powerups[i].life <= 0) s.powerups.splice(i, 1)
        }

        // Shockwaves
        for (let i = s.shockwaves.length - 1; i >= 0; i--) {
          const sw = s.shockwaves[i]
          sw.r += 9
          sw.alpha -= 0.05
          if (sw.alpha <= 0) s.shockwaves.splice(i, 1)
        }
      }

      // Particles
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life--
        if (p.life <= 0) s.particles.splice(i, 1)
      }

      if (ctx) {
        ctx.save()
        if (s.shake > 0.5) {
          ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake)
        }

        ctx.fillStyle = '#0c1418'
        ctx.fillRect(0, 0, W, H)

        // Cyber grid
        ctx.strokeStyle = 'rgba(153, 244, 216, 0.08)'
        ctx.lineWidth = 1
        for (let x = 0; x < W; x += 32) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
        }
        for (let y = 0; y < H; y += 32) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
        }

        // Shockwaves
        for (const sw of s.shockwaves) {
          ctx.strokeStyle = `rgba(153, 244, 216, ${sw.alpha})`
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.arc(W / 2, H / 2, sw.r, 0, Math.PI * 2)
          ctx.stroke()
        }

        // Powerups
        for (const pw of s.powerups) {
          ctx.fillStyle = pw.kind === 'triple' ? '#ffd36f' : '#6ed7ff'
          ctx.beginPath()
          ctx.arc(pw.x, pw.y, 9, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = '#0c1418'
          ctx.font = 'bold 9px monospace'
          ctx.textAlign = 'center'
          ctx.fillText(pw.kind === 'triple' ? '3X' : 'RF', pw.x, pw.y + 3)
        }

        // Bullets
        ctx.fillStyle = '#99f4d8'
        for (const b of s.bullets) {
          ctx.beginPath()
          ctx.arc(b.x, b.y, 3, 0, Math.PI * 2)
          ctx.fill()
        }

        // Enemies
        for (const e of s.enemies) {
          ctx.fillStyle = e.kind === 'sentinel' ? '#ff6b6b' : e.kind === 'splitter' ? '#ffc446' : '#99f4d8'
          ctx.beginPath()
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2)
          ctx.fill()
          if (e.maxHp > 1) {
            ctx.strokeStyle = '#ffffff'
            ctx.lineWidth = 1.5
            ctx.stroke()
          }
        }

        // Central Turret
        ctx.save()
        ctx.translate(W / 2, H / 2)
        ctx.rotate(s.aimAngle)
        ctx.fillStyle = '#99f4d8'
        ctx.fillRect(0, -3.5, 20, 7)
        ctx.restore()

        ctx.fillStyle = '#10191d'
        ctx.strokeStyle = '#99f4d8'
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(W / 2, H / 2, 13, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()

        // Particles
        for (const p of s.particles) {
          ctx.globalAlpha = Math.max(0, p.life / 30)
          ctx.fillStyle = p.color
          ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3)
        }
        ctx.globalAlpha = 1
        ctx.restore()
      }

      if (frame % 6 === 0 && s.running) {
        const buff = s.tripleTimer > 0 ? 'TRIPLE SHOT' : s.rapidTimer > 0 ? 'RAPID FIRE' : ''
        setHud((prev) => ({
          ...prev,
          score: s.score,
          wave: s.wave,
          hp: s.hp,
          shockReady: s.shockCooldown <= 0,
          buff,
        }))
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [spawnEnemy])

  const updateAim = (clientX: number, clientY: number, el: HTMLCanvasElement) => {
    const rect = el.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * W
    const y = ((clientY - rect.top) / rect.height) * H
    stateRef.current.aimAngle = Math.atan2(y - H / 2, x - W / 2)
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span>SCORE: <strong style={{ color: 'var(--event-accent)' }}>{hud.score}</strong></span>
          <span>WAVE: <strong>{hud.wave}</strong></span>
          <span className="inline-flex items-center gap-1">
            <Shield size={12} style={{ color: hud.hp === 1 ? '#ff6b6b' : 'var(--event-accent)' }} />
            <strong>{hud.hp}/3</strong>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
            <Trophy size={12} style={{ color: 'var(--event-accent)' }} /> {hud.best}
          </span>
        </div>
        <button type="button" onClick={startGame} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          {hud.running ? <><RotateCcw size={12} /> RESTART</> : <><Play size={12} /> {hud.over ? 'RETRY' : 'DEPLOY'}</>}
        </button>
      </div>

      <div className="relative border-2 overflow-hidden" style={{ borderColor: 'var(--event-rule)' }}>
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onMouseMove={(e) => updateAim(e.clientX, e.clientY, e.currentTarget)}
          onMouseDown={(e) => {
            updateAim(e.clientX, e.clientY, e.currentTarget)
            stateRef.current.firing = true
          }}
          onMouseUp={() => { stateRef.current.firing = false }}
          onMouseLeave={() => { stateRef.current.firing = false }}
          onTouchStart={(e) => {
            const t = e.touches[0]
            if (t) updateAim(t.clientX, t.clientY, e.currentTarget)
            stateRef.current.firing = true
          }}
          onTouchMove={(e) => {
            const t = e.touches[0]
            if (t) updateAim(t.clientX, t.clientY, e.currentTarget)
          }}
          onTouchEnd={() => { stateRef.current.firing = false }}
          className="w-full h-auto block cursor-crosshair touch-none"
        />

        {!hud.running && (
          <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-center p-4 gap-2">
            <Crosshair size={26} style={{ color: 'var(--event-accent)' }} />
            <p className="font-mono text-sm font-bold" style={{ color: 'var(--event-ink)' }}>
              {hud.over ? `ARENA OVERRUN · SCORE ${hud.score}` : 'CYBER ARENA BLASTER'}
            </p>
            <p className="font-mono text-[11px] opacity-80 max-w-xs" style={{ color: 'var(--event-copy)' }}>
              Hold click/touch to aim & shoot drones. Shoot 3X / RF orbs for power-ups!
            </p>
            <button type="button" onClick={startGame} className="event-button text-xs py-1.5 px-4 min-h-0 cursor-pointer mt-1">
              <Play size={13} /> {hud.over ? 'DEPLOY AGAIN' : 'START ARENA'}
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
        <button
          type="button"
          onClick={triggerShockwave}
          disabled={!hud.running || !hud.shockReady}
          className="event-button text-xs py-1 px-3 min-h-0 cursor-pointer disabled:opacity-40"
        >
          <Zap size={12} /> {hud.shockReady ? 'SHOCKWAVE (SPACE)' : 'RECHARGING...'}
        </button>
        <span style={{ color: 'var(--event-accent)' }}>{hud.buff || 'Aim & Hold to Fire'}</span>
      </div>
    </div>
  )
}
