import { useEffect, useState } from 'react'
import { Gamepad2, Volume2, VolumeX, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { isGameMuted, setGameMuted } from './gameAudio'
import HackBattleShooter from './HackBattleShooter'
import TreasureHuntPuzzle from './TreasureHuntPuzzle'
import CrypticCipherGame from './CrypticCipherGame'
import TroubleshootCircuit from './TroubleshootCircuit'
import BrandBrawlColorGame from './BrandBrawlColorGame'
import RelayTypingGame from './RelayTypingGame'
import CodeTrekArcade from './CodeTrekArcade'
import HacktivateBugSquash from './HacktivateBugSquash'
import IdeaUtsavSpark from './IdeaUtsavSpark'

const GAME_META: Record<string, { title: string; subtitle: string; Component: () => JSX.Element }> = {
  hacktivate2: {
    title: 'MAINFRAME BUG INTERCEPTOR',
    subtitle: '4-Lane Defense · Zap incoming malware packets & charge EMP',
    Component: HacktivateBugSquash,
  },
  troubleshoot: {
    title: 'PCB SIGNAL ROUTER',
    subtitle: '3-Stage Circuit · Energize blueprint traces from IN → OUT',
    Component: TroubleshootCircuit,
  },
  'hack-battle': {
    title: 'CYBER ARENA BLASTER',
    subtitle: 'Twin-Stick Shooter · Blast drone waves & trigger shockwaves',
    Component: HackBattleShooter,
  },
  ideautsav: {
    title: 'PITCH LAB: INVESTOR BLITZ',
    subtitle: 'Concept Forge · Lock reels & pitch synergistic features in 20s',
    Component: IdeaUtsavSpark,
  },
  'brand-brawl': {
    title: 'ATELIER EYE: PANTONE LAB',
    subtitle: 'Timed Precision · Match exact swatches across scaling grids',
    Component: BrandBrawlColorGame,
  },
  'cryptic-hunt': {
    title: 'DARKNET CIPHER BREAKER',
    subtitle: 'Signal Matrix · Crack 4-bit or 5-bit locks with deduction pad',
    Component: CrypticCipherGame,
  },
  'treasure-hunt': {
    title: 'UNCHARTED EXPEDITION MAP',
    subtitle: 'Fog-of-War & Sonar · Scan terrain, dodge quicksand, dig 3 relics',
    Component: TreasureHuntPuzzle,
  },
  'relay-coding': {
    title: 'VELOCITY SYNTAX RELAY',
    subtitle: 'Live WPM Sprint · Race real code snippets across 4 laps',
    Component: RelayTypingGame,
  },
  codetrek: {
    title: '8-BIT NEON RUNNER',
    subtitle: 'Arcade Cabinet · Collect gems, dodge firewalls & boost with SHIFT',
    Component: CodeTrekArcade,
  },
}

interface LauncherProps {
  eventId: string
  open: boolean
  onOpen: () => void
  onClose: () => void
}

export function EventGameLauncher({ eventId, open, onOpen, onClose }: LauncherProps): JSX.Element | null {
  const entry = GAME_META[eventId]
  const [muted, setMuted] = useState(() => isGameMuted())
  const [showTip, setShowTip] = useState(() => {
    try {
      return !window.sessionStorage.getItem('hashtag_game_tip_seen')
    } catch {
      return true
    }
  })

  const dismissTip = () => {
    setShowTip(false)
    try {
      window.sessionStorage.setItem('hashtag_game_tip_seen', '1')
    } catch {
      // ignore storage errors
    }
  }

  const handleOpen = () => {
    dismissTip()
    onOpen()
  }

  const toggleMute = () => {
    const next = !muted
    setGameMuted(next)
    setMuted(next)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!entry) return null
  const GameComponent = entry.Component

  return (
    <>
      {/* First-visit tooltip pointing to PLAY GAME tab */}
      {showTip && !open && (
        <div
          className="fixed right-12 top-1/2 -translate-y-1/2 z-30 flex items-center gap-2 px-3 py-2 border-2 font-mono text-xs font-bold shadow-lg"
          style={{
            backgroundColor: 'var(--event-panel)',
            color: 'var(--event-accent)',
            borderColor: 'var(--event-accent)',
          }}
        >
          <span>TRY MINI-GAME!</span>
          <span className="motion-safe:animate-pulse" aria-hidden="true">→</span>
          <button
            type="button"
            onClick={dismissTip}
            aria-label="Dismiss mini-game hint"
            className="ml-1 opacity-75 hover:opacity-100 cursor-pointer"
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* Fixed Side Button — always visible without scrolling */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`Play ${entry.title} mini-game`}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 flex items-center gap-2 px-3 py-3.5 font-mono text-xs font-bold uppercase tracking-wider border-2 border-r-0 shadow-lg transition-transform hover:-translate-x-1 cursor-pointer"
        style={{
          backgroundColor: 'var(--event-accent)',
          color: 'var(--event-on-accent)',
          borderColor: 'var(--event-ink)',
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
        }}
      >
        <span className="motion-safe:animate-pulse font-bold" aria-hidden="true">◀</span>
        <Gamepad2 size={16} className="rotate-90" aria-hidden="true" />
        <span>PLAY GAME</span>
      </button>

      {/* Zero-scroll Modal Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-minigame-modal-title"
          >
            <motion.div
              className="w-full max-w-xl border-2 p-4 sm:p-5 shadow-2xl relative"
              style={{
                backgroundColor: 'var(--event-panel)',
                color: 'var(--event-ink)',
                borderColor: 'var(--event-accent)',
              }}
              initial={{ opacity: 0, scale: 0.92, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.94, x: 40 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b" style={{ borderColor: 'var(--event-rule)' }}>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] flex items-center gap-1.5" style={{ color: 'var(--event-accent)' }}>
                    <Gamepad2 size={14} aria-hidden="true" /> Mini-Game
                  </p>
                  <h2 id="event-minigame-modal-title" className="font-bold text-lg sm:text-xl mt-0.5" style={{ fontFamily: 'var(--event-heading)' }}>
                    {entry.title}
                  </h2>
                  <p className="font-mono text-[11px] opacity-80 mt-0.5" style={{ color: 'var(--event-copy)' }}>
                    {entry.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? 'Unmute game audio' : 'Mute game audio'}
                    className="p-1.5 border cursor-pointer hover:opacity-80"
                    style={{ borderColor: 'var(--event-rule)', color: 'var(--event-ink)' }}
                    title={muted ? 'Unmute SFX' : 'Mute SFX'}
                  >
                    {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close mini-game"
                    className="p-1.5 border cursor-pointer hover:opacity-80"
                    style={{ borderColor: 'var(--event-rule)', color: 'var(--event-ink)' }}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <GameComponent />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function hasEventGame(eventId: string): boolean {
  return Boolean(GAME_META[eventId])
}

export function useEventGameModal() {
  const [open, setOpen] = useState(false)
  return {
    open,
    openGame: () => setOpen(true),
    closeGame: () => setOpen(false),
  }
}
