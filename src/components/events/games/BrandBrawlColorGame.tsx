import { useEffect, useState } from 'react'
import { Heart, Palette, RotateCcw, Trophy } from 'lucide-react'
import { getBestScore, saveBestScore, sfx } from './gameAudio'

interface Round {
  target: string
  options: string[]
  cols: number
}

function makeRound(level: number): Round {
  const cols = level <= 2 ? 2 : level <= 5 ? 3 : 4
  const total = cols * cols
  const h = Math.floor(Math.random() * 360)
  const s = 55 + Math.floor(Math.random() * 30)
  const l = 42 + Math.floor(Math.random() * 18)
  const delta = Math.max(5, 22 - level * 2)
  const target = `hsl(${h}, ${s}%, ${l}%)`

  const options = [target]
  for (let i = 1; i < total; i++) {
    const sign = i % 2 === 0 ? 1 : -1
    const dh = (h + sign * delta * (1 + (i % 3) * 0.4) + 360) % 360
    const dl = Math.max(18, Math.min(82, l + (i % 3 === 0 ? delta * 0.5 : -delta * 0.4)))
    options.push(`hsl(${Math.round(dh)}, ${s}%, ${Math.round(dl)}%)`)
  }
  return { target, options: options.sort(() => Math.random() - 0.5), cols }
}

export default function BrandBrawlColorGame(): JSX.Element {
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => getBestScore('brand_brawl', 0))
  const [lives, setLives] = useState(3)
  const [timeLeft, setTimeLeft] = useState(10)
  const [round, setRound] = useState<Round>(() => makeRound(1))
  const [over, setOver] = useState(false)

  useEffect(() => {
    if (over) return
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          sfx.error()
          setLives((lv) => {
            const nextLv = lv - 1
            if (nextLv <= 0) setOver(true)
            return nextLv
          })
          return 10
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(t)
  }, [over])

  const pick = (color: string) => {
    if (over) return
    if (color === round.target) {
      const gained = 10 + timeLeft * 2 + level * 5
      const nextScore = score + gained
      setScore(nextScore)
      setBest(saveBestScore('brand_brawl', nextScore))
      sfx.relic()
      const nextLv = level + 1
      setLevel(nextLv)
      setRound(makeRound(nextLv))
      setTimeLeft(10)
    } else {
      sfx.error()
      const nextLives = lives - 1
      setLives(nextLives)
      if (nextLives <= 0) {
        setOver(true)
      }
    }
  }

  const reset = () => {
    setLevel(1)
    setScore(0)
    setLives(3)
    setTimeLeft(10)
    setOver(false)
    setRound(makeRound(1))
    sfx.click()
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span>LVL: <strong>{level}</strong></span>
          <span>SCORE: <strong style={{ color: 'var(--event-accent)' }}>{score}</strong></span>
          <span className="inline-flex items-center gap-0.5">
            {Array.from({ length: 3 }, (_, i) => (
              <Heart key={i} size={12} fill={i < lives ? '#ff6b6b' : 'transparent'} color="#ff6b6b" />
            ))}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
            <Trophy size={12} style={{ color: 'var(--event-accent)' }} /> {best}
          </span>
        </div>
        <button type="button" onClick={reset} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          <RotateCcw size={12} /> NEW PROOF
        </button>
      </div>

      {/* Timer Bar */}
      <div className="h-1.5 w-full border overflow-hidden" style={{ borderColor: 'var(--event-rule)', backgroundColor: 'var(--event-bg)' }}>
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${(timeLeft / 10) * 100}%`, backgroundColor: timeLeft <= 3 ? '#ff6b6b' : 'var(--event-accent)' }}
        />
      </div>

      {!over ? (
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-2.5 border" style={{ borderColor: 'var(--event-rule)', backgroundColor: 'var(--event-bg)' }}>
            <div className="w-12 h-12 border border-white/40 shrink-0" style={{ backgroundColor: round.target }} />
            <div className="font-mono text-xs">
              <p className="font-bold flex items-center gap-1.5">
                <Palette size={13} style={{ color: 'var(--event-accent)' }} /> TARGET SWATCH · {timeLeft}s
              </p>
              <p className="opacity-75 mt-0.5">Match the exact Pantone swatch before time runs out.</p>
            </div>
          </div>

          <div
            className="grid gap-2 max-w-xs mx-auto"
            style={{ gridTemplateColumns: `repeat(${round.cols}, minmax(0, 1fr))` }}
          >
            {round.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => pick(opt)}
                aria-label={`Color option ${idx + 1}`}
                className="aspect-square border-2 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                style={{ backgroundColor: opt, borderColor: 'var(--event-rule)' }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 border text-center font-mono text-xs space-y-2" style={{ borderColor: 'var(--event-accent)', backgroundColor: 'var(--event-bg)' }}>
          <p className="font-bold text-sm" style={{ color: 'var(--event-accent)' }}>
            PROOF COMPLETE · SCORE {score} (BEST {best})
          </p>
          <p>{score >= 300 ? 'Pantone Grandmaster!' : score >= 150 ? 'Eagle-eyed Art Director!' : 'Keep calibrating your color eye!'}</p>
        </div>
      )}
    </div>
  )
}
