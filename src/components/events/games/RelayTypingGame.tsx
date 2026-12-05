import { useEffect, useState } from 'react'
import { Play, RotateCcw, Trophy } from 'lucide-react'
import { getBestScore, saveBestScore, sfx } from './gameAudio'

const SNIPPETS = [
  "const res = await fetch('/api/v1')",
  'git push -u origin main',
  'docker compose up -d --build',
  'npm run build && vite preview',
  'SELECT * FROM relics LIMIT 3;',
  'export default function App() {}',
  'chmod +x deploy.sh && ./deploy.sh',
]

function pickLaps(): string[] {
  return [...SNIPPETS].sort(() => Math.random() - 0.5).slice(0, 4)
}

export default function RelayTypingGame(): JSX.Element {
  const [queue, setQueue] = useState<string[]>(() => pickLaps())
  const [lap, setLap] = useState(0)
  const [typed, setTyped] = useState('')
  const [startTime, setStartTime] = useState<number | null>(null)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [charsTyped, setCharsTyped] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [bestWpm, setBestWpm] = useState(() => getBestScore('relay_wpm', 0))

  const finished = lap >= queue.length
  const current = queue[lap] ?? ''

  useEffect(() => {
    if (!startTime || finished) return
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - startTime)
    }, 50)
    return () => window.clearInterval(id)
  }, [startTime, finished])

  const wpm = elapsedMs > 500 ? Math.round((charsTyped / 5) / (elapsedMs / 60000)) : 0
  const accuracy = charsTyped + mistakes > 0 ? Math.round((charsTyped / (charsTyped + mistakes)) * 100) : 100

  const handleChange = (val: string) => {
    if (finished) return
    if (!startTime) setStartTime(Date.now())

    if (val.length > typed.length) {
      const idx = val.length - 1
      if (val[idx] === current[idx]) {
        setCharsTyped((c) => c + 1)
        sfx.click()
      } else {
        setMistakes((m) => m + 1)
        sfx.error()
      }
    }
    setTyped(val)

    if (val === current) {
      const nextLap = lap + 1
      setLap(nextLap)
      setTyped('')
      sfx.powerup()
      if (nextLap >= queue.length && startTime) {
        const finalMs = Date.now() - startTime
        setElapsedMs(finalMs)
        const finalWpm = Math.round(((charsTyped + 1) / 5) / (Math.max(500, finalMs) / 60000))
        setBestWpm(saveBestScore('relay_wpm', finalWpm))
        sfx.win()
      }
    }
  }

  const reset = () => {
    setQueue(pickLaps())
    setLap(0)
    setTyped('')
    setStartTime(null)
    setElapsedMs(0)
    setCharsTyped(0)
    setMistakes(0)
    sfx.click()
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span>LAP: <strong style={{ color: 'var(--event-accent)' }}>{Math.min(lap + 1, 4)}/4</strong></span>
          <span>WPM: <strong style={{ color: 'var(--event-accent)' }}>{wpm}</strong></span>
          <span>ACC: <strong>{accuracy}%</strong></span>
          <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
            <Trophy size={12} style={{ color: 'var(--event-accent)' }} /> {bestWpm} WPM
          </span>
        </div>
        <button type="button" onClick={reset} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          <RotateCcw size={12} /> RESET
        </button>
      </div>

      {/* Baton Track */}
      <div className="grid grid-cols-4 gap-1.5">
        {queue.map((item, idx) => (
          <div
            key={item}
            className="py-1 text-center font-mono text-[10px] border transition-colors"
            style={{
              borderColor: idx < lap ? 'var(--event-accent)' : 'var(--event-rule)',
              backgroundColor: idx < lap ? 'var(--event-accent)' : 'var(--event-bg)',
              color: idx < lap ? 'var(--event-on-accent)' : 'var(--event-ink)',
            }}
          >
            {idx < lap ? 'PASSED' : idx === lap ? 'ACTIVE' : `LAP ${idx + 1}`}
          </div>
        ))}
      </div>

      {!finished ? (
        <div className="space-y-2">
          <div className="p-3 border font-mono text-sm sm:text-base tracking-wide break-all" style={{ borderColor: 'var(--event-rule)', backgroundColor: 'var(--event-bg)' }}>
            {current.split('').map((ch, idx) => {
              let color = 'rgba(238,250,255,0.45)'
              let bg = 'transparent'
              if (idx < typed.length) {
                if (typed[idx] === ch) {
                  color = '#88ebff'
                } else {
                  color = '#ff6b6b'
                  bg = 'rgba(255, 107, 107, 0.2)'
                }
              } else if (idx === typed.length) {
                bg = 'rgba(136, 235, 255, 0.22)'
                color = '#ffffff'
              }
              return (
                <span key={idx} style={{ color, backgroundColor: bg }}>
                  {ch}
                </span>
              )
            })}
          </div>
          <input
            type="text"
            value={typed}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Type the exact code snippet above..."
            aria-label="Type code snippet"
            autoFocus
            className="w-full px-3 py-2 font-mono text-xs border bg-transparent outline-none"
            style={{ borderColor: 'var(--event-accent)', color: 'var(--event-ink)' }}
          />
        </div>
      ) : (
        <div className="p-4 border text-center font-mono text-xs space-y-1" style={{ borderColor: 'var(--event-accent)', backgroundColor: 'var(--event-bg)' }}>
          <p className="font-bold text-sm flex items-center justify-center gap-1.5" style={{ color: 'var(--event-accent)' }}>
            <Play size={14} /> RELAY FINISHED · {wpm} WPM ({accuracy}% ACC)
          </p>
          <p className="opacity-80">Time: {(elapsedMs / 1000).toFixed(2)}s · Best: {bestWpm} WPM</p>
        </div>
      )}
    </div>
  )
}
