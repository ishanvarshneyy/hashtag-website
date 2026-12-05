import { useEffect, useState } from 'react'
import { Lightbulb, Lock, RotateCcw, Sparkles, Trophy, Unlock } from 'lucide-react'
import { getBestScore, saveBestScore, sfx } from './gameAudio'

const DOMAINS = ['EdTech', 'FinTech', 'HealthTech', 'Climate', 'Campus', 'DevTools']
const TECHS = ['AI Agents', 'AR/VR', 'Zero-Knowledge', 'IoT Mesh', 'Voice UI', 'Edge WASM']
const TWISTS = ['0-Click UX', 'Offline-First', '60s Onboarding', 'Gamified', 'Open-Source']

interface FeatureCard {
  label: string
  tag: 'Novelty' | 'Scale' | 'Impact'
  pts: number
}

const FEATURES: FeatureCard[] = [
  { label: 'Live Telemetry', tag: 'Scale', pts: 28 },
  { label: 'Auto-Failover', tag: 'Scale', pts: 24 },
  { label: 'Peer Mesh Sync', tag: 'Novelty', pts: 30 },
  { label: 'Zero-Data Mode', tag: 'Novelty', pts: 26 },
  { label: '1-Tap Accessibility', tag: 'Impact', pts: 29 },
  { label: 'Carbon-Aware', tag: 'Impact', pts: 25 },
]

const DEMANDS: ('Novelty' | 'Scale' | 'Impact')[] = ['Novelty', 'Scale', 'Impact']

export default function IdeaUtsavSpark(): JSX.Element {
  const [reels, setReels] = useState([DOMAINS[0], TECHS[0], TWISTS[0]])
  const [locked, setLocked] = useState([false, false, false])
  const [demand, setDemand] = useState<'Novelty' | 'Scale' | 'Impact'>('Novelty')
  const [selected, setSelected] = useState<string[]>([])
  const [timer, setTimer] = useState(20)
  const [pitched, setPitched] = useState(false)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => getBestScore('ideautsav', 0))

  useEffect(() => {
    if (pitched) return
    const id = window.setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          setPitched(true)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [pitched])

  const spinReels = () => {
    if (pitched) return
    sfx.click()
    setReels((prev) => [
      locked[0] ? prev[0] : DOMAINS[Math.floor(Math.random() * DOMAINS.length)],
      locked[1] ? prev[1] : TECHS[Math.floor(Math.random() * TECHS.length)],
      locked[2] ? prev[2] : TWISTS[Math.floor(Math.random() * TWISTS.length)],
    ])
  }

  const toggleLock = (idx: number) => {
    setLocked((prev) => prev.map((v, i) => (i === idx ? !v : v)))
    sfx.click()
  }

  const toggleFeature = (label: string) => {
    if (pitched) return
    sfx.click()
    setSelected((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : prev.length < 2 ? [...prev, label] : prev
    )
  }

  const submitPitch = () => {
    if (pitched) return
    let total = 25 + timer
    for (const label of selected) {
      const f = FEATURES.find((x) => x.label === label)
      if (f) total += f.tag === demand ? f.pts + 15 : f.pts
    }
    setScore(total)
    setBest(saveBestScore('ideautsav', total))
    setPitched(true)
    sfx.win()
  }

  const reset = () => {
    setLocked([false, false, false])
    setSelected([])
    setDemand(DEMANDS[Math.floor(Math.random() * DEMANDS.length)])
    setTimer(20)
    setPitched(false)
    setScore(0)
    spinReels()
  }

  const tier = score >= 95 ? 'UNICORN SEED' : score >= 75 ? 'SERIES A' : score >= 50 ? 'ANGEL BACKED' : 'BOOTSTRAPPED'

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span>JUDGE FOCUS: <strong style={{ color: 'var(--event-accent)' }}>{demand.toUpperCase()}</strong></span>
          <span>TIME: <strong style={{ color: timer <= 5 && !pitched ? '#ff6b6b' : 'var(--event-ink)' }}>{timer}s</strong></span>
          <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
            <Trophy size={12} style={{ color: 'var(--event-accent)' }} /> {best}
          </span>
        </div>
        <button type="button" onClick={reset} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          <RotateCcw size={12} /> NEW PITCH
        </button>
      </div>

      {/* 3-Reel Concept Forge */}
      <div className="grid grid-cols-3 gap-2">
        {reels.map((val, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => toggleLock(idx)}
            className="p-2.5 border text-center font-mono cursor-pointer transition-colors"
            style={{
              borderColor: locked[idx] ? 'var(--event-accent)' : 'var(--event-rule)',
              backgroundColor: 'var(--event-bg)',
            }}
          >
            <div className="text-[10px] opacity-65 flex items-center justify-center gap-1 mb-1">
              {locked[idx] ? <Lock size={10} /> : <Unlock size={10} />}
              {idx === 0 ? 'DOMAIN' : idx === 1 ? 'TECH' : 'TWIST'}
            </div>
            <div className="text-xs font-bold truncate" style={{ color: 'var(--event-accent)' }}>
              {val}
            </div>
          </button>
        ))}
      </div>

      {/* Feature Stack Selection */}
      <div>
        <p className="font-mono text-[11px] opacity-80 mb-1.5">
          Pick 2 Feature Cards matching Judge Focus ({selected.length}/2):
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {FEATURES.map((f) => {
            const active = selected.includes(f.label)
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => toggleFeature(f.label)}
                disabled={pitched}
                className="px-2 py-1.5 border font-mono text-[11px] text-left cursor-pointer disabled:opacity-50"
                style={{
                  borderColor: active ? 'var(--event-accent)' : 'var(--event-rule)',
                  backgroundColor: active ? 'var(--event-accent)' : 'var(--event-bg)',
                  color: active ? 'var(--event-on-accent)' : 'var(--event-ink)',
                }}
              >
                <div className="font-bold truncate">{f.label}</div>
                <div className="text-[9px] opacity-75">{f.tag}</div>
              </button>
            )
          })}
        </div>
      </div>

      {!pitched ? (
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={spinReels} className="event-button text-xs py-1.5 px-3 min-h-0 cursor-pointer">
            <Sparkles size={13} /> REROLL UNLOCKED
          </button>
          <button
            type="button"
            onClick={submitPitch}
            disabled={selected.length < 2}
            className="event-button text-xs py-1.5 px-4 min-h-0 cursor-pointer disabled:opacity-40"
          >
            <Lightbulb size={13} /> PITCH TO JUDGES
          </button>
        </div>
      ) : (
        <div className="p-3 border text-center font-mono text-xs space-y-1" style={{ borderColor: 'var(--event-accent)', backgroundColor: 'var(--event-bg)' }}>
          <p className="font-bold text-sm" style={{ color: 'var(--event-accent)' }}>
            {tier} · SCORE {score}/100
          </p>
          <p className="opacity-85">
            “{reels[0]} + {reels[1]} ({reels[2]})” with {selected.join(' & ') || 'no features'}.
          </p>
        </div>
      )}
    </div>
  )
}
