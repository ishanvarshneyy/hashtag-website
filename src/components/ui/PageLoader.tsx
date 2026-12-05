import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface PageLoaderProps {
  onComplete: () => void
}

const BOOT_STAGES = [
  { min: 0, label: 'BIOS // POST CHECK...', log: 'INIT JIMS_GN_KERNEL.SYS [OK]' },
  { min: 25, label: 'MOUNTING CORE MODULES...', log: 'LOAD HASHTAG_UI.DLL & FONTS [OK]' },
  { min: 55, label: 'SYNCING EVENTS & GALLERY...', log: 'MOUNT /EVENTS /TEAM /BLOGS [OK]' },
  { min: 82, label: 'STARTING INTERFACE...', log: 'READY // LAUNCHING HASHTAG_OS v2.6' },
] as const

const TOTAL_SEGMENTS = 16

export default function PageLoader({ onComplete }: PageLoaderProps): JSX.Element {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'burst'>('loading')
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const finish = () => {
    if (completedRef.current) return
    completedRef.current = true
    onCompleteRef.current()
  }

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      finish()
      return
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        finish()
      }
    }
    window.addEventListener('keydown', onKey)

    const start = performance.now()
    const duration = 1250

    let rafId = 0
    let timer = 0
    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(1, elapsed / duration)
      // Slight ease-out so progress feels tactile and snappy
      const eased = 1 - Math.pow(1 - raw, 1.4)
      const pct = Math.min(100, Math.round(eased * 100))
      setProgress(pct)

      if (raw < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setPhase('burst')
        timer = window.setTimeout(finish, 340)
      }
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('keydown', onKey)
      cancelAnimationFrame(rafId)
      clearTimeout(timer)
    }
  }, [])

  const activeStage =
    [...BOOT_STAGES].reverse().find((s) => progress >= s.min) ?? BOOT_STAGES[0]
  const visibleLogs = BOOT_STAGES.filter((s) => progress >= s.min)
  const filledSegments = Math.round((progress / 100) * TOTAL_SEGMENTS)

  const cornerLabels = [
    { pos: 'top-4 left-4', text: `SYS_BOOT // ${String(progress).padStart(3, '0')}%` },
    { pos: 'top-4 right-4', text: `MEM_SYNC // ${String(progress).padStart(3, '0')}%` },
    { pos: 'bottom-4 left-4', text: `JIMS_GN // ${String(progress).padStart(3, '0')}%` },
    { pos: 'bottom-4 right-4', text: `HASHTAG_OS // v2.6` },
  ]

  return (
    <motion.div
      key="loader"
      role="dialog"
      aria-modal="true"
      aria-label="Loading Hashtag Official"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{
        clipPath: 'inset(0% 0% 100% 0%)',
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      }}
      onClick={finish}
      className="fixed inset-0 z-[100000] flex flex-col items-center justify-center p-4 bg-halftone-blue max-md:bg-[var(--nokia-lcd)] max-md:bg-none max-md:text-[var(--nokia-ink)] overflow-hidden select-none cursor-pointer"
    >
      {/* Mobile Nokia Boot Screen (< 768px) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="md:hidden w-full max-w-xs border-2 border-[var(--nokia-ink)] bg-[var(--nokia-lcd-panel)] p-5 shadow-[3px_3px_0px_var(--nokia-ink)] text-[var(--nokia-ink)] cursor-default"
      >
        <div className="flex items-center justify-between border-b-2 border-[var(--nokia-ink)] pb-2 mb-4 font-pixel text-[11px]">
          <span>NOKIA_OS</span>
          <span className="tabular-nums">{String(progress).padStart(3, '0')}%</span>
        </div>
        <div className="text-center space-y-3 my-4">
          <div className="inline-block px-3 py-1 bg-[var(--nokia-ink)] text-[var(--nokia-lcd)] font-pixel text-base tracking-widest">
            #HASHTAG
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider">
            {activeStage.label}
          </p>
        </div>
        <div className="grid grid-cols-8 gap-1 border-2 border-[var(--nokia-ink)] p-1 bg-[var(--nokia-lcd)]">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className={`h-2.5 ${
                idx < Math.round((progress / 100) * 8)
                  ? 'bg-[var(--nokia-ink)]'
                  : 'bg-[var(--nokia-ink)]/15'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={finish}
          className="mt-4 w-full py-1.5 border-2 border-[var(--nokia-ink)] bg-[var(--nokia-ink)] text-[var(--nokia-lcd)] font-pixel text-xs"
        >
          SKIP &gt;
        </button>
      </div>
      {/* Quad Corner Synchronized Telemetry Counters */}
      {phase === 'loading' &&
        cornerLabels.map((c) => (
          <span
            key={c.pos}
            aria-hidden="true"
            className={`hidden sm:inline-block fixed ${c.pos} font-mono text-[11px] font-bold tracking-widest tabular-nums bg-[#111111] text-secondary px-2.5 py-1 border border-secondary/60 shadow-retro`}
          >
            {c.text}
          </span>
        ))}

      {/* Radiating Brutalist Pixel Burst on 100% */}
      {phase === 'burst' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[0, 1, 2].map((ring) => (
            <motion.div
              key={ring}
              initial={{ scale: 0.3, opacity: 0.95, rotate: ring * 12 }}
              animate={{ scale: 3.4 + ring * 0.7, opacity: 0, rotate: ring * 12 + 24 }}
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1], delay: ring * 0.05 }}
              className="absolute w-48 h-48 border-4"
              style={{
                borderColor:
                  ring === 0 ? 'var(--secondary)' : ring === 1 ? 'var(--tertiary)' : '#FFFFFF',
              }}
            />
          ))}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-hero text-3xl sm:text-6xl text-secondary drop-shadow-[4px_4px_0px_#111111] tracking-wider"
          >
            #HASHTAG
          </motion.div>
        </div>
      )}

      {/* Retro Win95 Boot Window (Desktop/Tablet) */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={
          phase === 'burst'
            ? { scale: 1.08, opacity: 0, transition: { duration: 0.22 } }
            : { scale: 1, opacity: 1, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }
        }
        onClick={(e) => e.stopPropagation()}
        className="hidden md:block win95-window w-full max-w-md bg-[#D4D0C8] relative z-10 cursor-default"
      >
        <div className="win95-titlebar bg-primary">
          <span className="flex items-center gap-2 truncate">
            <span className="inline-block w-3 h-3 bg-secondary border border-[#111111] flex-shrink-0" />
            <span className="truncate">HASHTAG_OS v2.6 — BOOT.EXE</span>
          </span>
          <div className="flex gap-1 flex-shrink-0">
            <span
              aria-hidden="true"
              className="w-4 h-4 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center text-[10px] leading-none"
            >
              _
            </span>
            <span
              aria-hidden="true"
              className="w-4 h-4 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center text-[9px] leading-none"
            >
              □
            </span>
            <button
              type="button"
              onClick={finish}
              aria-label="Close loader and enter site"
              className="w-4 h-4 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center text-[10px] leading-none hover:bg-[#B80F0A]"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-[#FFFDF5]">
          {/* Brand Header Banner */}
          <div className="bg-secondary border-2 border-[#111111] p-4 mb-4 shadow-retro text-center relative overflow-hidden">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#111111] mb-1">
              JIMS GREATER NOIDA // TECH SOCIETY
            </p>
            <h1 className="font-hero text-2xl sm:text-3xl text-primary tracking-tight drop-shadow-[2px_2px_0px_#111111]">
              HASHTAG OFFICIAL
            </h1>
          </div>

          {/* Live Boot Log Terminal */}
          <div
            aria-hidden="true"
            className="bg-[#111111] text-secondary border-2 border-[#111111] p-3 mb-4 font-mono text-[11px] leading-relaxed shadow-win95-in min-h-[84px]"
          >
            {visibleLogs.map((entry, idx) => (
              <div key={entry.min} className="flex items-center gap-1.5 truncate">
                <span className="text-tertiary font-bold">&gt;</span>
                <span className="truncate">{entry.log}</span>
                {idx === visibleLogs.length - 1 && progress < 100 && (
                  <span className="inline-block w-2 h-3 bg-secondary animate-pulse flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Status & Percentage */}
          <div
            aria-live="polite"
            className="font-mono text-xs text-[#111111] mb-2 flex items-center justify-between gap-2"
          >
            <span className="font-bold truncate">{activeStage.label}</span>
            <span className="font-pixel font-bold tabular-nums flex-shrink-0">{progress}%</span>
          </div>

          {/* Segmented Chunky Win95 Progress Bar */}
          <div
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full h-6 bg-[#FFFFFF] border-2 border-[#111111] p-1 shadow-win95-in grid gap-0.5"
            style={{ gridTemplateColumns: `repeat(${TOTAL_SEGMENTS}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => {
              const active = i < filledSegments
              return (
                <div
                  key={i}
                  className={
                    active
                      ? i % 4 === 3
                        ? 'h-full bg-secondary border border-[#111111]'
                        : 'h-full bg-primary'
                      : 'h-full bg-transparent'
                  }
                />
              )
            })}
          </div>

          {/* Footer Controls */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] text-[#555555] truncate">
              C:\HASHTAG\CORE_26.EXE
            </p>
            <button
              type="button"
              onClick={finish}
              className="win95-btn px-3 py-1 text-xs font-bold flex-shrink-0"
            >
              SKIP [ESC]
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
