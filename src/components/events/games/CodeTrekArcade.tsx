import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Play, RotateCcw, Trophy, Zap } from 'lucide-react'
import { getBestScore, saveBestScore, sfx } from './gameAudio'

const COLS = 20
const ROWS = 14
const CELL = 22
const W = COLS * CELL
const H = ROWS * CELL

type Pt = { x: number; y: number }

interface ArcadeState {
  running: boolean
  over: boolean
  score: number
  snake: Pt[]
  dir: Pt
  nextDir: Pt
  gem: Pt
  bonusGem: (Pt & { ttl: number }) | null
  walls: Pt[]
  boost: boolean
  particles: { x: number; y: number; vx: number; vy: number; life: number; color: string }[]
}

function freeCell(occupied: Pt[]): Pt {
  for (let i = 0; i < 120; i++) {
    const pt = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) }
    if (!occupied.some((o) => o.x === pt.x && o.y === pt.y)) return pt
  }
  return { x: 0, y: 0 }
}

function makeArcade(): ArcadeState {
  const snake = [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }]
  return {
    running: false,
    over: false,
    score: 0,
    snake,
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    gem: { x: 14, y: 7 },
    bonusGem: null,
    walls: [],
    boost: false,
    particles: [],
  }
}

export default function CodeTrekArcade(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stateRef = useRef<ArcadeState>(makeArcade())
  const [hud, setHud] = useState({
    running: false,
    over: false,
    score: 0,
    best: getBestScore('codetrek', 0),
    boost: false,
  })

  const setDir = useCallback((dx: number, dy: number) => {
    const s = stateRef.current
    if (s.dir.x === -dx && s.dir.y === -dy) return
    s.nextDir = { x: dx, y: dy }
  }, [])

  const start = useCallback(() => {
    const next = makeArcade()
    next.running = true
    stateRef.current = next
    sfx.click()
    setHud((prev) => ({ ...prev, running: true, over: false, score: 0, boost: false }))
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault()
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') setDir(0, -1)
      if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') setDir(0, 1)
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') setDir(-1, 0)
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') setDir(1, 0)
      if (e.key === 'Shift') stateRef.current.boost = true
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Shift') stateRef.current.boost = false
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [setDir])

  useEffect(() => {
    let raf = 0
    let lastStep = 0

    const loop = (now: number) => {
      const s = stateRef.current
      const ctx = canvasRef.current?.getContext('2d')
      const stepMs = s.boost ? 68 : Math.max(75, 130 - Math.floor(s.score / 50) * 6)

      if (s.running && now - lastStep >= stepMs) {
        lastStep = now
        s.dir = s.nextDir
        const head = {
          x: (s.snake[0].x + s.dir.x + COLS) % COLS,
          y: (s.snake[0].y + s.dir.y + ROWS) % ROWS,
        }

        const hitSelf = s.snake.some((p) => p.x === head.x && p.y === head.y)
        const hitWall = s.walls.some((w) => w.x === head.x && w.y === head.y)

        if (hitSelf || hitWall) {
          s.running = false
          s.over = true
          sfx.error()
          const best = saveBestScore('codetrek', s.score)
          setHud({ running: false, over: true, score: s.score, best, boost: false })
        } else {
          const ateGem = head.x === s.gem.x && head.y === s.gem.y
          const ateBonus = s.bonusGem && head.x === s.bonusGem.x && head.y === s.bonusGem.y
          const nextSnake = ateGem || ateBonus ? [head, ...s.snake] : [head, ...s.snake.slice(0, -1)]
          s.snake = nextSnake

          if (ateGem) {
            s.score += s.boost ? 20 : 10
            sfx.relic()
            for (let i = 0; i < 10; i++) {
              s.particles.push({
                x: (s.gem.x + 0.5) * CELL,
                y: (s.gem.y + 0.5) * CELL,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3,
                life: 16,
                color: '#ffc446',
              })
            }
            const occupied = [...s.snake, ...s.walls]
            s.gem = freeCell(occupied)
            if (s.score % 40 === 0 && s.walls.length < 10) {
              s.walls.push(freeCell([...occupied, s.gem]))
            }
            if (!s.bonusGem && Math.random() < 0.35) {
              s.bonusGem = { ...freeCell([...occupied, s.gem]), ttl: 42 }
            }
          }

          if (ateBonus && s.bonusGem) {
            s.score += 35
            sfx.powerup()
            s.bonusGem = null
          } else if (s.bonusGem) {
            s.bonusGem.ttl--
            if (s.bonusGem.ttl <= 0) s.bonusGem = null
          }

          setHud((prev) => ({ ...prev, score: s.score, boost: s.boost }))
        }
      }

      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life--
        if (p.life <= 0) s.particles.splice(i, 1)
      }

      if (ctx) {
        ctx.fillStyle = '#090d16'
        ctx.fillRect(0, 0, W, H)

        // Subtle CRT grid
        ctx.strokeStyle = 'rgba(136, 235, 255, 0.06)'
        ctx.lineWidth = 1
        for (let x = 0; x <= W; x += CELL) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
        }
        for (let y = 0; y <= H; y += CELL) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
        }

        // Firewall obstacles
        for (const w of s.walls) {
          ctx.fillStyle = '#ff6b6b'
          ctx.fillRect(w.x * CELL + 2, w.y * CELL + 2, CELL - 4, CELL - 4)
        }

        // Gem
        ctx.fillStyle = '#ffc446'
        ctx.shadowColor = '#ffc446'
        ctx.shadowBlur = 8
        ctx.fillRect(s.gem.x * CELL + 4, s.gem.y * CELL + 4, CELL - 8, CELL - 8)
        ctx.shadowBlur = 0

        // Bonus Orb
        if (s.bonusGem) {
          ctx.fillStyle = '#99f4d8'
          ctx.beginPath()
          ctx.arc((s.bonusGem.x + 0.5) * CELL, (s.bonusGem.y + 0.5) * CELL, 7, 0, Math.PI * 2)
          ctx.fill()
        }

        // Snake
        s.snake.forEach((seg, idx) => {
          ctx.fillStyle = idx === 0 ? '#ffffff' : s.boost ? '#ffd36f' : '#88ebff'
          ctx.fillRect(seg.x * CELL + 1.5, seg.y * CELL + 1.5, CELL - 3, CELL - 3)
        })

        for (const p of s.particles) {
          ctx.globalAlpha = Math.max(0, p.life / 16)
          ctx.fillStyle = p.color
          ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3)
        }
        ctx.globalAlpha = 1
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span>SCORE: <strong style={{ color: 'var(--event-accent)' }}>{hud.score}</strong></span>
          <span className="inline-flex items-center gap-1 opacity-80">
            <Trophy size={12} style={{ color: 'var(--event-accent)' }} /> {hud.best}
          </span>
        </div>
        <button type="button" onClick={start} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          {hud.running ? <><RotateCcw size={12} /> RESTART</> : <><Play size={12} /> {hud.over ? 'INSERT COIN' : 'START'}</>}
        </button>
      </div>

      <div className="relative border-2 overflow-hidden" style={{ borderColor: 'var(--event-accent)' }}>
        <canvas ref={canvasRef} width={W} height={H} className="w-full h-auto block" />
        {!hud.running && (
          <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-center p-4 gap-2">
            <p className="font-mono text-sm font-bold" style={{ color: 'var(--event-accent)' }}>
              {hud.over ? `GAME OVER · SCORE ${hud.score}` : '8-BIT NEON RUNNER'}
            </p>
            <p className="font-mono text-[11px] text-white/80">
              WASD / Arrows to steer · Hold SHIFT for 2x Boost · Avoid red firewalls!
            </p>
            <button type="button" onClick={start} className="event-button text-xs py-1.5 px-4 min-h-0 cursor-pointer">
              <Play size={13} /> {hud.over ? 'PLAY AGAIN' : 'INSERT COIN'}
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onMouseDown={() => { stateRef.current.boost = true }}
          onMouseUp={() => { stateRef.current.boost = false }}
          onMouseLeave={() => { stateRef.current.boost = false }}
          onTouchStart={() => { stateRef.current.boost = true }}
          onTouchEnd={() => { stateRef.current.boost = false }}
          className="event-button text-xs py-1.5 px-3 min-h-0 cursor-pointer"
        >
          <Zap size={12} /> HOLD BOOST (SHIFT)
        </button>

        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setDir(-1, 0)} aria-label="Left" className="p-1.5 border cursor-pointer" style={{ borderColor: 'var(--event-rule)' }}>
            <ArrowLeft size={14} />
          </button>
          <button type="button" onClick={() => setDir(0, -1)} aria-label="Up" className="p-1.5 border cursor-pointer" style={{ borderColor: 'var(--event-rule)' }}>
            <ArrowUp size={14} />
          </button>
          <button type="button" onClick={() => setDir(0, 1)} aria-label="Down" className="p-1.5 border cursor-pointer" style={{ borderColor: 'var(--event-rule)' }}>
            <ArrowDown size={14} />
          </button>
          <button type="button" onClick={() => setDir(1, 0)} aria-label="Right" className="p-1.5 border cursor-pointer" style={{ borderColor: 'var(--event-rule)' }}>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
