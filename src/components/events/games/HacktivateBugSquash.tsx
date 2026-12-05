import { useCallback, useEffect, useRef, useState } from 'react'
import { Bug, Play, RotateCcw, ShieldAlert, Trophy, Zap } from 'lucide-react'
import { getBestScore, saveBestScore, sfx } from './gameAudio'

const W = 480
const H = 280
const LANES = 4
const LANE_NAMES = ['AUTH', 'DB', 'API', 'CACHE']
const BUG_TAGS = ['0xERR', 'SQLi', 'DDoS', 'LEAK', 'NULL']

interface Packet {
  id: number
  lane: number
  y: number
  speed: number
  hp: number
  maxHp: number
  tag: string
  boss: boolean
}

interface Burst {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}

interface DefenseState {
  running: boolean
  over: boolean
  score: number
  combo: number
  lives: number
  emp: number
  wave: number
  packets: Packet[]
  bursts: Burst[]
  spawnTimer: number
  laneFlash: number[]
  nextId: number
}

function makeState(): DefenseState {
  return {
    running: false,
    over: false,
    score: 0,
    combo: 1,
    lives: 3,
    emp: 0,
    wave: 1,
    packets: [],
    bursts: [],
    spawnTimer: 0,
    laneFlash: [0, 0, 0, 0],
    nextId: 1,
  }
}

export default function HacktivateBugSquash(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stateRef = useRef<DefenseState>(makeState())
  const [hud, setHud] = useState({
    running: false,
    over: false,
    score: 0,
    best: getBestScore('hacktivate', 0),
    combo: 1,
    lives: 3,
    emp: 0,
  })

  const burstAt = (x: number, y: number, color: string, count = 10) => {
    const s = stateRef.current
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = 1 + Math.random() * 2.5
      s.bursts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 18 + Math.random() * 10, color })
    }
  }

  const zapLane = useCallback((lane: number) => {
    const s = stateRef.current
    if (!s.running) return
    s.laneFlash[lane] = 10
    // Target lowest (closest to firewall) packet in that lane
    let targetIdx = -1
    let maxY = -1
    s.packets.forEach((p, idx) => {
      if (p.lane === lane && p.y > maxY) {
        maxY = p.y
        targetIdx = idx
      }
    })
    const laneX = (lane + 0.5) * (W / LANES)
    if (targetIdx === -1) {
      s.combo = 1
      sfx.error()
      return
    }
    const pkt = s.packets[targetIdx]
    pkt.hp -= 1
    sfx.hit()
    burstAt(laneX, pkt.y, '#ffc446', 8)
    if (pkt.hp <= 0) {
      s.packets.splice(targetIdx, 1)
      s.score += (pkt.boss ? 40 : 15) * s.combo
      s.combo = Math.min(5, s.combo + 1)
      s.emp = Math.min(100, s.emp + (pkt.boss ? 25 : 12))
      s.wave = 1 + Math.floor(s.score / 220)
      burstAt(laneX, pkt.y, '#99f4d8', 14)
    }
  }, [])

  const triggerEmp = useCallback(() => {
    const s = stateRef.current
    if (!s.running || s.emp < 100) return
    s.emp = 0
    sfx.win()
    for (const p of s.packets) {
      const x = (p.lane + 0.5) * (W / LANES)
      burstAt(x, p.y, '#ffc446', 14)
      s.score += 20
    }
    s.packets = []
  }, [])

  const start = useCallback(() => {
    const next = makeState()
    next.running = true
    stateRef.current = next
    sfx.click()
    setHud((prev) => ({ ...prev, running: true, over: false, score: 0, combo: 1, lives: 3, emp: 0 }))
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') zapLane(0)
      if (e.key === '2') zapLane(1)
      if (e.key === '3') zapLane(2)
      if (e.key === '4') zapLane(3)
      if (e.code === 'Space') {
        e.preventDefault()
        triggerEmp()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zapLane, triggerEmp])

  useEffect(() => {
    let raf = 0
    let frame = 0

    const loop = () => {
      frame++
      const s = stateRef.current
      const ctx = canvasRef.current?.getContext('2d')

      if (s.running) {
        s.spawnTimer++
        const spawnEvery = Math.max(22, 54 - s.wave * 5)
        if (s.spawnTimer >= spawnEvery) {
          s.spawnTimer = 0
          const boss = Math.random() < Math.min(0.22, s.wave * 0.04)
          s.packets.push({
            id: s.nextId++,
            lane: Math.floor(Math.random() * LANES),
            y: 16,
            speed: (boss ? 0.85 : 1.15) + Math.min(1.4, s.wave * 0.14),
            hp: boss ? 3 : 1,
            maxHp: boss ? 3 : 1,
            tag: boss ? 'KERNEL!' : BUG_TAGS[Math.floor(Math.random() * BUG_TAGS.length)],
            boss,
          })
        }

        for (let i = s.packets.length - 1; i >= 0; i--) {
          const p = s.packets[i]
          p.y += p.speed
          if (p.y >= H - 28) {
            s.packets.splice(i, 1)
            s.lives -= 1
            s.combo = 1
            sfx.error()
            burstAt((p.lane + 0.5) * (W / LANES), H - 28, '#ff6b6b', 16)
            if (s.lives <= 0) {
              s.running = false
              s.over = true
              const best = saveBestScore('hacktivate', s.score)
              setHud((prev) => ({ ...prev, running: false, over: true, lives: 0, score: s.score, best }))
            }
          }
        }

        for (let l = 0; l < LANES; l++) {
          if (s.laneFlash[l] > 0) s.laneFlash[l]--
        }
      }

      for (let i = s.bursts.length - 1; i >= 0; i--) {
        const b = s.bursts[i]
        b.x += b.vx
        b.y += b.vy
        b.life--
        if (b.life <= 0) s.bursts.splice(i, 1)
      }

      if (ctx) {
        ctx.fillStyle = '#140c21'
        ctx.fillRect(0, 0, W, H)

        const laneW = W / LANES
        for (let l = 0; l < LANES; l++) {
          if (s.laneFlash[l] > 0) {
            ctx.fillStyle = `rgba(255, 196, 70, ${s.laneFlash[l] * 0.025})`
            ctx.fillRect(l * laneW, 0, laneW, H)
          }
          ctx.strokeStyle = 'rgba(255, 196, 70, 0.14)'
          ctx.beginPath()
          ctx.moveTo(l * laneW, 0)
          ctx.lineTo(l * laneW, H)
          ctx.stroke()

          ctx.fillStyle = 'rgba(255, 244, 221, 0.45)'
          ctx.font = 'bold 10px monospace'
          ctx.textAlign = 'center'
          ctx.fillText(`[${l + 1}] ${LANE_NAMES[l]}`, (l + 0.5) * laneW, H - 8)
        }

        // Firewall line
        ctx.strokeStyle = '#ffc446'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(0, H - 26)
        ctx.lineTo(W, H - 26)
        ctx.stroke()

        // Packets
        for (const p of s.packets) {
          const cx = (p.lane + 0.5) * laneW
          const bw = p.boss ? 76 : 62
          const bh = p.boss ? 26 : 22
          ctx.fillStyle = p.boss ? '#ff6b6b' : '#ffc446'
          ctx.fillRect(cx - bw / 2, p.y - bh / 2, bw, bh)
          ctx.fillStyle = '#1b112b'
          ctx.font = 'bold 11px monospace'
          ctx.textAlign = 'center'
          ctx.fillText(p.boss ? `${p.tag} (${p.hp})` : p.tag, cx, p.y + 4)
        }

        for (const b of s.bursts) {
          ctx.globalAlpha = Math.max(0, b.life / 24)
          ctx.fillStyle = b.color
          ctx.fillRect(b.x - 2, b.y - 2, 4, 4)
        }
        ctx.globalAlpha = 1
      }

      if (frame % 6 === 0 && s.running) {
        setHud((prev) => ({ ...prev, score: s.score, combo: s.combo, lives: s.lives, emp: s.emp }))
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * W
    const lane = Math.min(LANES - 1, Math.max(0, Math.floor(x / (W / LANES))))
    zapLane(lane)
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span>SCORE: <strong style={{ color: 'var(--event-accent)' }}>{hud.score}</strong></span>
          <span>COMBO: <strong>x{hud.combo}</strong></span>
          <span className="inline-flex items-center gap-1">
            <ShieldAlert size={12} style={{ color: hud.lives === 1 ? '#ff6b6b' : 'var(--event-accent)' }} />
            <strong>{hud.lives}/3</strong>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
            <Trophy size={12} style={{ color: 'var(--event-accent)' }} /> {hud.best}
          </span>
        </div>
        <button type="button" onClick={start} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          {hud.running ? <><RotateCcw size={12} /> RESTART</> : <><Play size={12} /> {hud.over ? 'REBOOT' : 'DEFEND'}</>}
        </button>
      </div>

      <div className="relative border-2 overflow-hidden" style={{ borderColor: 'var(--event-rule)' }}>
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onClick={handleCanvasClick}
          className="w-full h-auto block cursor-pointer touch-none"
        />
        {!hud.running && (
          <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-center p-4 gap-2">
            <Bug size={26} style={{ color: 'var(--event-accent)' }} />
            <p className="font-mono text-sm font-bold" style={{ color: 'var(--event-ink)' }}>
              {hud.over ? `FIREWALL BREACHED · SCORE ${hud.score}` : 'MAINFRAME BUG INTERCEPTOR'}
            </p>
            <p className="font-mono text-[11px] opacity-80 max-w-xs" style={{ color: 'var(--event-copy)' }}>
              Click lanes or press keys 1–4 to patch incoming bugs before they breach the firewall!
            </p>
            <button type="button" onClick={start} className="event-button text-xs py-1.5 px-4 min-h-0 cursor-pointer mt-1">
              <Play size={13} /> {hud.over ? 'PATCH AGAIN' : 'START DEFENSE'}
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
        <button
          type="button"
          onClick={triggerEmp}
          disabled={!hud.running || hud.emp < 100}
          className="event-button text-xs py-1 px-3 min-h-0 cursor-pointer disabled:opacity-40"
        >
          <Zap size={12} /> {hud.emp >= 100 ? 'EMP BLAST (SPACE)' : `EMP ${hud.emp}%`}
        </button>
        <div className="flex gap-1">
          {LANE_NAMES.map((name, idx) => (
            <button
              key={name}
              type="button"
              onClick={() => zapLane(idx)}
              disabled={!hud.running}
              className="px-2 py-1 border text-[10px] font-bold cursor-pointer disabled:opacity-40"
              style={{ borderColor: 'var(--event-rule)', backgroundColor: 'var(--event-bg)' }}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
