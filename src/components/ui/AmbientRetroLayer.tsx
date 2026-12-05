interface FloatingGlyph {
  symbol: string
  className: string
  delay: string
  duration: string
}

const FLOATING_GLYPHS: FloatingGlyph[] = [
  { symbol: '+', className: 'top-[18%] left-2 sm:left-4 text-primary text-xl', delay: '0s', duration: '5.2s' },
  { symbol: '★', className: 'top-[26%] right-2 sm:right-4 text-tertiary text-lg', delay: '0.8s', duration: '6.0s' },
  { symbol: '□', className: 'top-[50%] left-2 sm:left-3 text-[#111111] text-base', delay: '1.6s', duration: '6.5s' },
  { symbol: '#', className: 'top-[66%] right-2 sm:right-3 text-primary text-xl', delay: '0.4s', duration: '5.5s' },
  { symbol: '◇', className: 'top-[82%] left-2 sm:left-5 text-tertiary-ink text-lg', delay: '1.2s', duration: '6.2s' },
  { symbol: '✦', className: 'top-[42%] right-2 sm:right-5 text-[#111111] text-base hidden sm:block', delay: '2.1s', duration: '6.8s' },
]

/**
 * Lightweight, GPU-accelerated ambient retro pixel glyphs drifting along viewport edges.
 * Sits above section backgrounds (z-20) with pointer-events-none so it stays visible
 * on all screen sizes without blocking clicks or text.
 */
export default function AmbientRetroLayer(): JSX.Element {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden select-none"
    >
      {FLOATING_GLYPHS.map((item, idx) => (
        <span
          key={idx}
          style={{ animationDelay: item.delay, animationDuration: item.duration }}
          className={`absolute font-pixel font-bold opacity-55 drop-shadow-[2px_2px_0px_#FFFDF5] animate-ambient-drift ${item.className}`}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  )
}
