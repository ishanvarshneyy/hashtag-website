// Lightweight Web Audio API synthesizer + localStorage best-score helpers for minigames

let audioCtx: AudioContext | null = null
let muted = false

function getCtx(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (Ctx) audioCtx = new Ctx()
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function isGameMuted(): boolean {
  return muted
}

export function setGameMuted(next: boolean): void {
  muted = next
}

export function playTone(
  freq: number,
  duration = 0.08,
  type: OscillatorType = 'sine',
  volume = 0.08,
  slideToFreq?: number
): void {
  const ctx = getCtx()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideToFreq), now + duration)
    }
    gain.gain.setValueAtTime(volume, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration)
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

export const sfx = {
  click: () => playTone(520, 0.04, 'triangle', 0.05),
  sonar: () => playTone(380, 0.28, 'sine', 0.09, 760),
  dig: () => playTone(160, 0.12, 'square', 0.06, 90),
  relic: () => {
    playTone(523, 0.1, 'triangle', 0.09)
    setTimeout(() => playTone(659, 0.1, 'triangle', 0.09), 70)
    setTimeout(() => playTone(784, 0.18, 'triangle', 0.1), 140)
  },
  laser: () => playTone(780, 0.09, 'sawtooth', 0.05, 220),
  hit: () => playTone(210, 0.08, 'square', 0.07, 110),
  error: () => playTone(140, 0.16, 'sawtooth', 0.07, 85),
  powerup: () => {
    playTone(440, 0.08, 'sine', 0.08)
    setTimeout(() => playTone(880, 0.14, 'sine', 0.09), 65)
  },
  win: () => {
    ;[523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.16, 'triangle', 0.09), i * 80)
    })
  },
}

export function getBestScore(key: string, fallback = 0): number {
  try {
    const raw = localStorage.getItem(`hashtag_game_best_${key}`)
    return raw ? Number(raw) || fallback : fallback
  } catch {
    return fallback
  }
}

export function saveBestScore(key: string, score: number, lowerIsBetter = false): number {
  const prev = getBestScore(key, lowerIsBetter ? Infinity : 0)
  const isBetter = lowerIsBetter ? score < prev : score > prev
  if (isBetter) {
    try {
      localStorage.setItem(`hashtag_game_best_${key}`, String(score))
    } catch {
      // Ignore storage quota errors
    }
    return score
  }
  return prev === Infinity ? score : prev
}
