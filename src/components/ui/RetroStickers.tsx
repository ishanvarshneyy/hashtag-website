import { useEffect, useState, type ReactNode, type RefObject } from 'react'
import { motion } from 'framer-motion'

interface DraggableStickerProps {
  children: ReactNode
  className?: string
  rotate?: number
  constraintsRef?: RefObject<Element>
  resetSignal?: number
  ambient?: boolean
}

/**
 * Interactive die-cut sticker wrapper.
 * Visitors can drag stickers around within their section; double-click snaps back.
 */
export function DraggableSticker({
  children,
  className = '',
  rotate = 0,
  constraintsRef,
  resetSignal = 0,
  ambient = true,
}: DraggableStickerProps) {
  const phaseDelay = `${((Math.abs(rotate) * 0.37) % 2.4).toFixed(2)}s`
  return (
    <motion.div
      key={resetSignal}
      aria-hidden="true"
      drag
      dragConstraints={constraintsRef}
      dragMomentum={false}
      dragElastic={0.12}
      initial={{ rotate, x: 0, y: 0 }}
      whileHover={{ scale: 1.08, rotate: rotate + (rotate >= 0 ? 3 : -3) }}
      whileDrag={{ scale: 1.14, zIndex: 30, filter: 'drop-shadow(6px 6px 0px #111111)' }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      title="Drag sticker"
      className={`group select-none cursor-grab active:cursor-grabbing touch-none ${className}`}
    >
      <div
        className={ambient ? 'animate-ambient-bob' : undefined}
        style={ambient ? { animationDelay: phaseDelay } : undefined}
      >
        {children}
      </div>
    </motion.div>
  )
}

/** Classic Win95 pixel cursor arrow with hard shadow */
export function PixelCursorSticker({ className = '' }: { className?: string }) {
  return (
    <svg
      width="34"
      height="38"
      viewBox="0 0 24 28"
      fill="none"
      className={`drop-shadow-[3px_3px_0px_#111111] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 2V22L7.5 16.8L11.2 25L14.8 23.4L11.1 15.2H18.5L2 2Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

/** Yellow Win95 pixel folder sticker */
export function PixelFolderSticker({ className = '' }: { className?: string }) {
  return (
    <svg
      width="44"
      height="36"
      viewBox="0 0 44 36"
      fill="none"
      className={`drop-shadow-[3px_3px_0px_#111111] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 7H16L20 11H41V33H3V7Z"
        fill="#DCFF02"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinejoin="miter"
      />
      <path d="M3 13H41" stroke="#111111" strokeWidth="2.5" />
      <rect x="6" y="16" width="12" height="3" fill="#111111" opacity="0.2" />
    </svg>
  )
}

/** Die-cut 5-point star sticker (lime or hot pink) */
export function StarSticker({
  color = 'lime',
  size = 38,
  className = '',
}: {
  color?: 'lime' | 'pink'
  size?: number
  className?: string
}) {
  const fill = color === 'pink' ? '#FF34B1' : '#DCFF02'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={`drop-shadow-[3px_3px_0px_#111111] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M20 3L24.9 13.5L36.5 15L28 23L30.2 34.5L20 28.8L9.8 34.5L12 23L3.5 15L15.1 13.5L20 3Z"
        fill={fill}
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 3L24.9 13.5L36.5 15L28 23L30.2 34.5L20 28.8L9.8 34.5L12 23L3.5 15L15.1 13.5L20 3Z"
        fill={fill}
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Bold 6-arm asterisk pin sticker (matches photo corner pins in insta-posts) */
export function AsteriskPinSticker({
  color = 'red',
  size = 24,
  className = '',
}: {
  color?: 'red' | 'pink' | 'lime'
  size?: number
  className?: string
}) {
  const fill =
    color === 'pink' ? '#FF34B1' : color === 'lime' ? '#DCFF02' : '#D92B04'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={`drop-shadow-[2px_2px_0px_#111111] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M11.5 2H16.5V9.2L22.7 5.6L25.2 9.9L19 13.5L25.2 17.1L22.7 21.4L16.5 17.8V25H11.5V17.8L5.3 21.4L2.8 17.1L9 13.5L2.8 9.9L5.3 5.6L11.5 9.2V2Z"
        fill={fill}
        stroke="#111111"
        strokeWidth="1.8"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

/** Technical Team: "CODING IN PROGRESS" striped warning badge */
export function CodingInProgressSticker({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-block bg-[#FFFDF5] border-2 border-[#111111] p-1 shadow-retro ${className}`}
    >
      <div
        className="px-2.5 py-1.5 border-2 border-[#111111]"
        style={{
          background:
            'repeating-linear-gradient(-45deg, #DCFF02, #DCFF02 6px, #111111 6px, #111111 12px)',
        }}
      >
        <div className="bg-[#3116E4] text-white border border-[#111111] px-2 py-0.5 font-pixel text-[10px] leading-tight text-center tracking-wider">
          CODING
          <br />
          IN PROGRESS
        </div>
      </div>
    </div>
  )
}

/** Technical Team: "// HELLO, WORLD!" dark terminal card */
export function HelloWorldSticker({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-block bg-[#111111] text-[#DCFF02] border-2 border-white outline outline-2 outline-[#111111] px-3 py-1.5 font-mono text-[11px] font-bold shadow-retro ${className}`}
    >
      // HELLO, WORLD!
    </div>
  )
}

/** Graphics Team: "i was created to create." square sticker */
export function CreatedToCreateSticker({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-block bg-[#3116E4] text-white border-[3px] border-[#DCFF02] outline outline-2 outline-[#111111] px-3 py-2 font-body text-xs font-bold leading-tight shadow-retro ${className}`}
    >
      i was
      <br />
      <span className="text-[#DCFF02]">created</span> to
      <br />
      create.
    </div>
  )
}

/** Content Team: "DOCUMENT IT?" circular red rubber stamp */
export function DocumentItSticker({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-[68px] h-[68px] rounded-full bg-[#D92B04] text-white border-2 border-white outline outline-2 outline-[#111111] shadow-retro flex flex-col items-center justify-center text-center leading-none p-1 ${className}`}
    >
      <span className="font-mono text-[7px] uppercase tracking-widest opacity-90 mb-0.5">
        DID YOU
      </span>
      <span className="font-pixel text-[10px] font-bold tracking-tight">
        DOCUMENT
        <br />
        IT?
      </span>
    </div>
  )
}

/** Management Team: mini A/B/C spreadsheet sticker */
export function SpreadsheetSticker({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-block bg-white border-2 border-[#111111] shadow-retro font-mono text-[9px] leading-tight text-[#111111] ${className}`}
    >
      <div className="grid grid-cols-3 bg-[#DCFF02] border-b border-[#111111] font-bold text-center">
        <span className="px-1.5 py-0.5 border-r border-[#111111]">A</span>
        <span className="px-1.5 py-0.5 border-r border-[#111111]">B</span>
        <span className="px-1.5 py-0.5">C</span>
      </div>
      <div className="px-2 py-1 font-bold uppercase tracking-tight">
        CALLS FOR A
        <br />
        SPREADSHEET
      </div>
    </div>
  )
}

/** Social Media Team: "Cr Ea Ti Ve" color tile strip */
export function CreativeTilesSticker({ className = '' }: { className?: string }) {
  const tiles = [
    { label: 'Cr', bg: 'bg-[#3116E4] text-white' },
    { label: 'Ea', bg: 'bg-[#DCFF02] text-[#111111]' },
    { label: 'Ti', bg: 'bg-[#FF34B1] text-[#111111]' },
    { label: 'Ve', bg: 'bg-[#111111] text-[#DCFF02]' },
  ]
  return (
    <div
      className={`inline-flex items-center gap-0.5 bg-white border-2 border-[#111111] p-1 shadow-retro ${className}`}
    >
      {tiles.map((t) => (
        <span
          key={t.label}
          className={`${t.bg} border border-[#111111] px-1.5 py-0.5 font-pixel text-[11px] font-bold`}
        >
          {t.label}
        </span>
      ))}
    </div>
  )
}

/** Pixel lightbulb sticker for New Members / Ideas */
export function PixelLightbulbSticker({ className = '' }: { className?: string }) {
  return (
    <svg
      width="32"
      height="36"
      viewBox="0 0 24 28"
      fill="none"
      className={`drop-shadow-[3px_3px_0px_#111111] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 3H16V5H19V8H21V14H19V17H16V20H8V17H5V14H3V8H5V5H8V3Z"
        fill="#DCFF02"
        stroke="#111111"
        strokeWidth="2"
      />
      <rect x="8" y="21" width="8" height="3" fill="#D4D0C8" stroke="#111111" strokeWidth="1.5" />
      <rect x="9" y="24" width="6" height="2" fill="#111111" />
    </svg>
  )
}

/** Archive / Alumni "FILE SAVED" or "HALL OF FAME" retro stamp */
export function RetroStampSticker({
  text = 'FILE SAVED',
  variant = 'lime',
  className = '',
}: {
  text?: string
  variant?: 'lime' | 'pink' | 'blue'
  className?: string
}) {
  const palette =
    variant === 'pink'
      ? 'bg-[#FF34B1] text-[#111111]'
      : variant === 'blue'
      ? 'bg-[#3116E4] text-white'
      : 'bg-[#DCFF02] text-[#111111]'

  return (
    <div
      className={`inline-block ${palette} border-2 border-[#111111] px-2.5 py-1 font-pixel text-[10px] font-bold uppercase tracking-wider shadow-retro ${className}`}
    >
      ★ {text}
    </div>
  )
}

function formatStatusTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toUpperCase()
}

/** Classic Win95 status footer bar echoing the bottom bar of insta-posts */
export function Win95StatusBar({
  left = 'File Saved',
  center,
  right = 'Internet',
}: {
  left?: string
  center?: string
  right?: string
}) {
  const [timeStr, setTimeStr] = useState(() => formatStatusTime(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(formatStatusTime(new Date()))
    }, 30000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="bg-[#D4D0C8] border-t-2 border-[#111111] px-3 py-1.5 flex items-center justify-between gap-2 font-mono text-[11px] font-bold text-[#111111]">
      <div className="flex items-center gap-1.5 bg-[#E8E4D8] border border-[#111111] px-2 py-0.5 shadow-win95-in">
        <span className="inline-block w-2 h-2 bg-[#3116E4] border border-[#111111]" aria-hidden="true" />
        <span>{left}</span>
      </div>
      {center && (
        <span className="hidden sm:inline truncate text-[#2B2B2B] uppercase tracking-wider">
          {center}
        </span>
      )}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-[#E8E4D8] border border-[#111111] px-2 py-0.5 shadow-win95-in">
          <span className="inline-block w-2 h-2 rounded-full bg-[#22C55E] border border-[#111111]" aria-hidden="true" />
          <span>{right}</span>
        </div>
        <span className="hidden sm:inline font-pixel text-[10px] tabular-nums">{timeStr}</span>
      </div>
    </div>
  )
}

interface RoleTierStyle {
  label: string
  bg: string
  pinColor: 'red' | 'pink' | 'lime'
  icon: 'crown' | 'bolt' | 'doc' | 'gem' | 'star' | 'spark' | 'dot'
}

const ROLE_TIERS: Array<{ match: RegExp; style: RoleTierStyle }> = [
  {
    match: /\bvice[\s-]*president\b/i,
    style: { label: 'VP', bg: 'bg-[#FF34B1] text-[#111111]', pinColor: 'pink', icon: 'bolt' },
  },
  {
    match: /\bpresident\b/i,
    style: { label: 'PREZ', bg: 'bg-[#DCFF02] text-[#111111]', pinColor: 'pink', icon: 'crown' },
  },
  {
    match: /\bsecretary\b/i,
    style: { label: 'SEC', bg: 'bg-[#3116E4] text-white', pinColor: 'lime', icon: 'doc' },
  },
  {
    match: /\btreasurer\b/i,
    style: { label: 'TREAS', bg: 'bg-[#DCFF02] text-[#111111]', pinColor: 'red', icon: 'gem' },
  },
  {
    match: /\bco[\s-]*head\b/i,
    style: { label: 'CO-HEAD', bg: 'bg-[#FF34B1] text-[#111111]', pinColor: 'lime', icon: 'spark' },
  },
  {
    match: /\b(deputy\s+head|head)\b/i,
    style: { label: 'HEAD', bg: 'bg-[#3116E4] text-white', pinColor: 'red', icon: 'star' },
  },
]

function RoleTierIcon({ icon }: { icon: RoleTierStyle['icon'] }) {
  switch (icon) {
    case 'crown':
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M1 13H15V15H1V13ZM1 11L2 4L5.5 7.5L8 2.5L10.5 7.5L14 4L15 11H1Z" />
        </svg>
      )
    case 'bolt':
      return (
        <svg width="11" height="12" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1L2 9H7L6 15L12 7H7L8 1Z" />
        </svg>
      )
    case 'doc':
      return (
        <svg width="11" height="12" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
          <path d="M2 1H9L12 4V15H2V1ZM4 7H10V9H4V7ZM4 11H8V13H4V11Z" />
        </svg>
      )
    case 'gem':
      return (
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M4 2H12L15 6L8 14L1 6L4 2Z" />
        </svg>
      )
    case 'star':
      return <span aria-hidden="true">★</span>
    case 'spark':
      return <span aria-hidden="true">✦</span>
    default:
      return <span aria-hidden="true">●</span>
  }
}

export function getRoleTier(roleTitle: string, isAlumni = false): RoleTierStyle {
  const matched = ROLE_TIERS.find((t) => t.match.test(roleTitle))
  if (matched) {
    return {
      ...matched.style,
      label: isAlumni ? `EX-${matched.style.label}` : matched.style.label,
    }
  }
  return isAlumni
    ? { label: 'ALUMNI', bg: 'bg-[#111111] text-[#DCFF02]', pinColor: 'lime', icon: 'spark' }
    : { label: 'CREW', bg: 'bg-[#FFFDF5] text-[#111111]', pinColor: 'lime', icon: 'dot' }
}

/** Hierarchical die-cut role sticker (President, VP, Secretary, Treasurer, Head, Co-Head, Crew/Alumni) */
export function RoleHierarchySticker({
  roleTitle,
  isAlumni = false,
  className = '',
}: {
  roleTitle: string
  isAlumni?: boolean
  className?: string
}) {
  const tier = getRoleTier(roleTitle, isAlumni)
  return (
    <span
      className={`inline-flex items-center gap-1 ${tier.bg} border-2 border-[#111111] px-2 py-0.5 font-pixel text-[10px] font-bold uppercase tracking-wider shadow-retro transition-transform duration-150 group-hover:-rotate-2 ${className}`}
    >
      <RoleTierIcon icon={tier.icon} />
      <span>{tier.label}</span>
    </span>
  )
}
