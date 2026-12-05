import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Zap, ArrowRight } from 'lucide-react'
import { useCountdown } from '../../hooks/useCountdown'

interface EventTimerRackProps {
  targetDate?: string
  eventTitle?: string
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

/**
 * Hardware-Styled Win95 Countdown Module
 * Inspired by masoulen.com's riveted detonator clock,
 * reskinned in Hashtag Official's Cobalt/Lime/Pink retro hardware aesthetic.
 */
export default function EventTimerRack({
  targetDate = '2027-02-15T10:00:00+05:30',
  eventTitle = 'NEXT EDITION: HACKTIVATE 3.0 // FEB 15, 2027 (TENTATIVE)',
}: EventTimerRackProps): JSX.Element {
  const { days, hours, minutes, seconds } = useCountdown(targetDate)
  const [overclock, setOverclock] = useState(false)

  const segments = [
    { label: 'DAYS', value: pad(days) },
    { label: 'HRS', value: pad(hours) },
    { label: 'MINS', value: pad(minutes) },
    { label: 'SECS', value: pad(seconds) },
  ]

  return (
    <div className="win95-window bg-[#111111] text-white overflow-hidden relative">
      {/* Top Hazard Stripe */}
      <div
        className="h-3 w-full border-b-2 border-[#111111]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, var(--secondary) 0 10px, #111111 10px 20px)',
        }}
      />

      {/* Corner Screws */}
      <span className="hidden sm:flex absolute top-5 left-3 w-3.5 h-3.5 rounded-full bg-[#D4D0C8] border border-[#111111] items-center justify-center text-[8px] text-[#111111] font-bold">+</span>
      <span className="hidden sm:flex absolute top-5 right-3 w-3.5 h-3.5 rounded-full bg-[#D4D0C8] border border-[#111111] items-center justify-center text-[8px] text-[#111111] font-bold">+</span>

      <div className="p-4 sm:p-8">
        {/* Telemetry Header */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-5 sm:mb-6 pb-4 border-b border-white/15">
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full motion-safe:animate-pulse flex-shrink-0 ${
                overclock ? 'bg-tertiary' : 'bg-secondary'
              }`}
            />
            <span className="font-mono text-xs font-bold tracking-wider sm:tracking-widest text-secondary">
              EVENT_TIMER.EXE // ACTIVE CLOCK
            </span>
          </div>

          <button
            type="button"
            onClick={() => setOverclock((v) => !v)}
            title="Toggle high-contrast magenta Turbo HUD theme"
            aria-pressed={overclock}
            className={`px-3 py-1.5 border-2 font-mono text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              overclock
                ? 'bg-tertiary text-[#111111] border-[#111111]'
                : 'bg-primary text-secondary border-white/40 hover:bg-secondary hover:text-[#111111]'
            }`}
          >
            <Zap size={13} />
            <span>{overclock ? 'OVERCLOCK: ON' : 'OVERCLOCK MODE'}</span>
            <span className="opacity-80 hidden sm:inline">({overclock ? 'TURBO HUD' : 'THEME'})</span>
          </button>
        </div>

        {/* Readout */}
        <div className="text-center mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white/85 mb-4">
            {eventTitle}
          </p>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-4 max-w-xl mx-auto">
            {segments.map((seg) => (
              <div
                key={seg.label}
                className={`border-2 p-2 sm:p-4 transition-colors ${
                  overclock
                    ? 'bg-[#1F0716] border-tertiary'
                    : 'bg-[#090920] border-secondary'
                }`}
              >
                <div
                  key={seg.label === 'SECS' ? seg.value : seg.label}
                  className={`font-pixel text-xl sm:text-4xl md:text-5xl tabular-nums ${
                    seg.label === 'SECS' ? 'digit-tick' : ''
                  } ${overclock ? 'text-tertiary' : 'text-secondary'}`}
                >
                  {seg.value}
                </div>
                <div className="font-mono text-xs tracking-widest text-white/80 mt-1">
                  {seg.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Telemetry + CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15 font-mono text-xs">
          <span className="text-white/80">
            STATUS: <strong className="text-secondary">JIMS GREATER NOIDA // OPEN TO ALL</strong>
          </span>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-1 font-pixel text-xs hover:bg-tertiary hover:text-[#111111] transition-colors"
          >
            VIEW EVENTS <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Bottom Hazard Stripe */}
      <div
        className="h-3 w-full border-t-2 border-[#111111]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, var(--tertiary) 0 10px, #111111 10px 20px)',
        }}
      />
    </div>
  )
}
