import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface PageLoaderProps {
  onComplete: () => void
}

export default function PageLoader({ onComplete }: PageLoaderProps): JSX.Element {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'loading' | 'burst'>('loading')

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      onComplete()
      return
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete()
    }
    window.addEventListener('keydown', onKey)

    const start = performance.now()
    const duration = 720

    let rafId = 0
    let timer = 0
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100))
      setProgress(pct)
      if (pct < 100) {
        rafId = requestAnimationFrame(tick)
      } else {
        setPhase('burst')
        timer = window.setTimeout(onComplete, 260)
      }
    }
    rafId = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('keydown', onKey)
      cancelAnimationFrame(rafId)
      clearTimeout(timer)
    }
  }, [onComplete])

  const cornerLabels = [
    { pos: 'top-4 left-4', text: `SYS_BOOT // ${String(progress).padStart(3, '0')}%` },
    { pos: 'top-4 right-4', text: `MEM_SYNC // ${String(progress).padStart(3, '0')}%` },
    { pos: 'bottom-4 left-4', text: `JIMS_GN // ${String(progress).padStart(3, '0')}%` },
    { pos: 'bottom-4 right-4', text: `CORE_26 // ${String(progress).padStart(3, '0')}%` },
  ]

  return (
    <motion.div
      key="loader"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{
        clipPath: 'inset(0% 0% 100% 0%)',
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      }}
      onClick={onComplete}
      className="fixed inset-0 z-[100000] flex flex-col items-center justify-center p-4 bg-halftone-blue overflow-hidden select-none cursor-pointer"
    >
      {/* Quad Corner Synchronized Telemetry Counters (NoCodeShader-inspired) */}
      {phase === 'loading' &&
        cornerLabels.map((c) => (
          <span
            key={c.pos}
            className={`hidden sm:inline-block fixed ${c.pos} font-mono text-[11px] font-bold tracking-widest bg-[#111111] text-secondary px-2.5 py-1 border border-secondary/60`}
          >
            {c.text}
          </span>
        ))}

      {/* Radiating Vector/Pixel Burst on 100% */}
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
                borderColor: ring === 0 ? 'var(--secondary)' : ring === 1 ? 'var(--tertiary)' : '#FFFFFF',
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

      {/* Retro Win95 Boot Window */}
      <motion.div
        animate={
          phase === 'burst'
            ? { scale: 1.08, opacity: 0, transition: { duration: 0.22 } }
            : { scale: 1, opacity: 1 }
        }
        className="win95-window w-full max-w-md bg-[#D4D0C8] relative z-10"
      >
        <div className="win95-titlebar bg-primary">
          <span className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-secondary border border-[#111111]" />
            HASHTAG_OS.EXE — Initializing
          </span>
          <div className="flex gap-1">
            <span className="w-4 h-4 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center text-[10px] leading-none">_</span>
            <span className="w-4 h-4 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center text-[10px] leading-none">×</span>
          </div>
        </div>

        <div className="p-6 bg-[#FFFDF5]">
          <div className="bg-secondary border-2 border-[#111111] p-4 mb-5 shadow-retro text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111] mb-1">
              JIMS GREATER NOIDA
            </p>
            <h1 className="font-hero text-2xl sm:text-3xl text-primary tracking-tight">
              HASHTAG OFFICIAL
            </h1>
          </div>

          <div className="font-mono text-xs text-[#111111] mb-2 flex justify-between">
            <span>LOADING GALLERY &amp; MODULES...</span>
            <span className="font-bold">{progress}%</span>
          </div>

          {/* Chunky Win95 Progress Bar */}
          <div className="w-full h-6 bg-[#FFFFFF] border-2 border-[#111111] p-0.5 shadow-win95-in">
            <div
              className="h-full bg-primary transition-all duration-75"
              style={{
                width: `${progress}%`,
                backgroundImage:
                  'repeating-linear-gradient(90deg, var(--primary) 0 12px, var(--secondary) 12px 16px)',
              }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <p className="font-mono text-xs text-[#111111] truncate">
              http://www.HASHTAGCORE&apos;26.com/
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onComplete()
              }}
              className="win95-btn px-2.5 py-1 text-xs font-bold flex-shrink-0"
            >
              SKIP [ESC]
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
