import { useCallback, useEffect, useState } from 'react'
import { Delete, RotateCcw, ShieldCheck } from 'lucide-react'
import { sfx } from './gameAudio'

function makeSecret(len: number): string {
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
  let out = ''
  for (let i = 0; i < len; i++) {
    const idx = Math.floor(Math.random() * digits.length)
    out += digits.splice(idx, 1)[0]
  }
  return out
}

interface GuessRow {
  guess: string
  exact: number
  misplaced: number
}

export default function CrypticCipherGame(): JSX.Element {
  const [bitLen, setBitLen] = useState<4 | 5>(4)
  const [secret, setSecret] = useState(() => makeSecret(4))
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<GuessRow[]>([])
  const [eliminated, setEliminated] = useState<Set<string>>(() => new Set())
  const [streak, setStreak] = useState(0)

  const maxTries = bitLen === 4 ? 6 : 7
  const won = history.some((h) => h.exact === bitLen)
  const lost = !won && history.length >= maxTries

  const reset = useCallback((len: 4 | 5 = bitLen) => {
    setBitLen(len)
    setSecret(makeSecret(len))
    setInput('')
    setHistory([])
    setEliminated(new Set())
    sfx.click()
  }, [bitLen])

  const submitGuess = useCallback(() => {
    if (won || lost || input.length !== bitLen) return
    let exact = 0
    let misplaced = 0
    for (let i = 0; i < bitLen; i++) {
      if (input[i] === secret[i]) exact++
      else if (secret.includes(input[i])) misplaced++
    }
    const nextHist = [{ guess: input, exact, misplaced }, ...history]
    setHistory(nextHist)
    setInput('')
    if (exact === bitLen) {
      setStreak((s) => s + 1)
      sfx.win()
    } else if (nextHist.length >= maxTries) {
      setStreak(0)
      sfx.error()
    } else {
      sfx.click()
    }
  }, [won, lost, input, bitLen, secret, history, maxTries])

  const pushDigit = useCallback((d: string) => {
    if (won || lost || input.length >= bitLen) return
    setInput((prev) => prev + d)
    sfx.click()
  }, [won, lost, input.length, bitLen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) pushDigit(e.key)
      else if (e.key === 'Backspace') setInput((prev) => prev.slice(0, -1))
      else if (e.key === 'Enter') submitGuess()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pushDigit, submitGuess])

  const toggleElim = (d: string) => {
    setEliminated((prev) => {
      const next = new Set(prev)
      if (next.has(d)) next.delete(d)
      else next.add(d)
      return next
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => reset(4)}
            className="px-2 py-1 border text-[10px] font-bold cursor-pointer"
            style={{
              borderColor: bitLen === 4 ? 'var(--event-accent)' : 'var(--event-rule)',
              backgroundColor: bitLen === 4 ? 'var(--event-accent)' : 'var(--event-bg)',
              color: bitLen === 4 ? 'var(--event-on-accent)' : 'var(--event-ink)',
            }}
          >
            4-BIT
          </button>
          <button
            type="button"
            onClick={() => reset(5)}
            className="px-2 py-1 border text-[10px] font-bold cursor-pointer"
            style={{
              borderColor: bitLen === 5 ? 'var(--event-accent)' : 'var(--event-rule)',
              backgroundColor: bitLen === 5 ? 'var(--event-accent)' : 'var(--event-bg)',
              color: bitLen === 5 ? 'var(--event-on-accent)' : 'var(--event-ink)',
            }}
          >
            5-BIT
          </button>
          <span className="ml-1">TRIES: <strong style={{ color: 'var(--event-accent)' }}>{history.length}/{maxTries}</strong></span>
          <span>STREAK: <strong>{streak}</strong></span>
        </div>
        <button type="button" onClick={() => reset(bitLen)} className="event-button text-xs py-1 px-2.5 min-h-0 cursor-pointer">
          <RotateCcw size={12} /> NEW NODE
        </button>
      </div>

      {/* Active Code Slots */}
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: bitLen }, (_, i) => (
          <div
            key={i}
            className="w-11 h-12 border-2 flex items-center justify-center font-mono text-lg font-bold"
            style={{
              borderColor: input[i] ? 'var(--event-accent)' : 'var(--event-rule)',
              backgroundColor: 'var(--event-bg)',
              color: 'var(--event-ink)',
            }}
          >
            {input[i] ?? '·'}
          </div>
        ))}
        <button
          type="button"
          onClick={() => setInput((p) => p.slice(0, -1))}
          aria-label="Backspace"
          className="h-12 px-3 border flex items-center justify-center cursor-pointer"
          style={{ borderColor: 'var(--event-rule)', backgroundColor: 'var(--event-bg)' }}
        >
          <Delete size={15} />
        </button>
        <button
          type="button"
          onClick={submitGuess}
          disabled={won || lost || input.length !== bitLen}
          className="event-button h-12 px-4 text-xs cursor-pointer disabled:opacity-40"
        >
          DECRYPT
        </button>
      </div>

      {/* Keypad + Elimination Scratchpad */}
      <div className="grid grid-cols-5 gap-1.5 max-w-sm mx-auto">
        {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => {
          const crossed = eliminated.has(d)
          return (
            <div key={d} className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => pushDigit(d)}
                disabled={won || lost}
                className="py-1.5 border font-mono text-xs font-bold cursor-pointer disabled:opacity-40"
                style={{
                  borderColor: 'var(--event-rule)',
                  backgroundColor: 'var(--event-bg)',
                  opacity: crossed ? 0.35 : 1,
                }}
              >
                {d}
              </button>
              <button
                type="button"
                onClick={() => toggleElim(d)}
                className="text-[9px] font-mono opacity-65 hover:opacity-100 cursor-pointer"
                title="Mark digit as ruled out"
              >
                {crossed ? 'RESTORE' : 'RULE OUT'}
              </button>
            </div>
          )
        })}
      </div>

      {(won || lost) && (
        <div
          className="p-2.5 border font-mono text-xs flex items-center justify-center gap-2"
          style={{ borderColor: 'var(--event-accent)', backgroundColor: 'var(--event-bg)' }}
        >
          <ShieldCheck size={15} style={{ color: 'var(--event-accent)' }} />
          {won ? `NODE DECRYPTED! Code: ${secret}` : `LOCKOUT! Secret code was ${secret}`}
        </div>
      )}

      {/* Signal History */}
      <div className="space-y-1 max-h-28 overflow-y-auto">
        {history.map((row, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between px-3 py-1 border font-mono text-xs"
            style={{ borderColor: 'var(--event-rule)', backgroundColor: 'var(--event-bg)' }}
          >
            <span className="tracking-[0.25em] font-bold">{row.guess}</span>
            <div className="flex items-center gap-1">
              {Array.from({ length: row.exact }, (_, i) => (
                <span key={`e-${i}`} className="w-2.5 h-2.5 rounded-full bg-[#99f4d8]" title="Exact" />
              ))}
              {Array.from({ length: row.misplaced }, (_, i) => (
                <span key={`m-${i}`} className="w-2.5 h-2.5 rounded-full bg-[#ffc446]" title="Misplaced" />
              ))}
              {Array.from({ length: bitLen - row.exact - row.misplaced }, (_, i) => (
                <span key={`d-${i}`} className="w-2.5 h-2.5 rounded-full bg-white/15" title="Miss" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
