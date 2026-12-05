import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Folder,
  FolderOpen,
  Mail,
  Maximize2,
  RotateCcw,
  Sparkles,
  Terminal,
  Layers,
  Zap,
  UserPlus,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { STATS } from '../constants/data'
import LazyRetroShaderBg from '../components/visuals/LazyRetroShaderBg'
import HangingDomainsCanvas from '../components/visuals/HangingDomainsCanvas'
import StarRoadmapBoard from '../components/ui/StarRoadmapBoard'
import FaqSweepSection from '../components/ui/FaqSweepSection'
import HashtagTerminal from '../components/ui/HashtagTerminal'
import { Win95WindowControls, useWindowState } from '../components/ui/Win95Controls'
import {
  AsteriskPinSticker,
  CodingInProgressSticker,
  CreatedToCreateSticker,
  DraggableSticker,
  HelloWorldSticker,
  PixelCursorSticker,
  StarSticker,
  Win95StatusBar,
} from '../components/ui/RetroStickers'

const PILLARS = [
  {
    icon: Terminal,
    title: 'Core Development',
    desc: 'Hands-on coding workshops, DSA & relay sprints, and real-world web engineering.',
    bg: 'bg-primary text-white',
    badgeBg: 'bg-secondary text-[#111111]',
    tag: 'TECHNICAL',
  },
  {
    icon: Layers,
    title: 'Creative Design',
    desc: 'Visual systems, UI/UX prototyping, motion reels, and bold brand challenges.',
    bg: 'bg-[#FFFDF5] text-[#111111]',
    badgeBg: 'bg-tertiary text-[#111111]',
    tag: 'CREATIVE',
  },
  {
    icon: Zap,
    title: 'Innovation & Impact',
    desc: 'National hackathons, Microsoft-backed ideathons, and industry mentorship.',
    bg: 'bg-secondary text-[#111111]',
    badgeBg: 'bg-primary text-white',
    tag: 'IMPACT',
  },
]

interface EventPhoto {
  src: string
  alt: string
  label: string
  folder: 'HACKATHONS' | 'WORKSHOPS' | 'CREW'
  caption: string
  size: string
}

const EVENT_PHOTOS: EventPhoto[] = [
  { src: '/images/Events/photos/img1.png', alt: 'Hacktivate opening ceremony and crowd', label: 'HACK_01.PNG', folder: 'HACKATHONS', caption: 'Hacktivate — Full house at JIMS Greater Noida', size: '1.4 MB' },
  { src: '/images/Events/photos/img2.png', alt: 'Student teams collaborating during hackathon', label: 'HACK_02.PNG', folder: 'HACKATHONS', caption: 'Late-night sprint — Teams shipping prototypes', size: '1.1 MB' },
  { src: '/images/Events/photos/img3.png', alt: 'Hands-on technical workshop session', label: 'WORKSHOP.PNG', folder: 'WORKSHOPS', caption: 'Hands-on technical & design workshop', size: '980 KB' },
  { src: '/images/Events/photos/img4.png', alt: 'Hashtag organizing team portrait', label: 'TEAM_04.PNG', folder: 'CREW', caption: 'Core crew & volunteers behind the scenes', size: '1.2 MB' },
  { src: '/images/Events/photos/img5.png', alt: 'Main stage presentation and judging', label: 'STAGE_05.PNG', folder: 'HACKATHONS', caption: 'Main stage pitch & mentor evaluation', size: '1.0 MB' },
  { src: '/images/Events/photos/img6.png', alt: 'Participants engaged in tech event', label: 'CROWD_06.PNG', folder: 'WORKSHOPS', caption: '500+ builders across campus editions', size: '1.3 MB' },
  { src: '/images/Events/photos/img7.png', alt: 'Winners and closing ceremony', label: 'FINALE_07.PNG', folder: 'CREW', caption: 'Closing ceremony & prize distribution', size: '1.5 MB' },
]

const EXPLORER_FOLDERS = ['ALL_FILES', 'HACKATHONS', 'WORKSHOPS', 'CREW'] as const
type ExplorerFolder = (typeof EXPLORER_FOLDERS)[number]

function StatCounter({ stat }: { stat: (typeof STATS)[0] }) {
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      el.textContent = stat.value.toString()
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || triggered.current) return
        triggered.current = true
        const dur = 1100
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - t0) / dur, 1)
          const e = 1 - Math.pow(1 - p, 3)
          el.textContent = Math.round(stat.value * e).toString()
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [stat.value])

  return (
    <div className="text-center py-0">
      <div className="font-pixel text-lg sm:text-xl font-bold text-secondary leading-none tabular-nums">
        <span ref={ref}>0</span>
        <span className="text-white">{stat.suffix}</span>
      </div>
      <p className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white mt-1">
        {stat.label}
      </p>
    </div>
  )
}

const TAGLINES = [
  "JIMS GREATER NOIDA'S TECH SOCIETY",
  'CODE • DESIGN • SHIP • REPEAT',
  'HACKATHONS • WORKSHOPS • COMMUNITY',
  'STUDENT-LED TECH COLLECTIVE // EST. 2019',
]

const HERO_SNAPSHOTS = [
  { src: '/images/Events/photos/img1.png', label: 'CORE_26_SNAPSHOT.PNG', subtitle: 'HACKTIVATE & WORKSHOPS' },
  { src: '/images/Events/photos/img4.png', label: 'CORE_CREW_04.PNG', subtitle: 'CORE CREW IN ACTION' },
  { src: '/images/Events/photos/img7.png', label: 'FINALE_STAGE.PNG', subtitle: 'WINNERS & MENTORS' },
]

export default function Home(): JSX.Element {
  const stickerStageRef = useRef<HTMLDivElement>(null)
  const [taglineIdx, setTaglineIdx] = useState(0)
  const [taglinePaused, setTaglinePaused] = useState(false)
  const [stickerReset, setStickerReset] = useState(0)
  const [heroSnapIdx, setHeroSnapIdx] = useState(0)
  const divisionsWin = useWindowState(false, false, { close: false })
  const explorerWin = useWindowState(false, false, { close: false })
  const [explorerFolder, setExplorerFolder] = useState<ExplorerFolder>('ALL_FILES')
  const [selectedFile, setSelectedFile] = useState<string>(EVENT_PHOTOS[0].label)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  useEffect(() => {
    if (taglinePaused) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const id = window.setInterval(() => {
      setTaglineIdx((i) => (i + 1) % TAGLINES.length)
    }, 4200)
    return () => window.clearInterval(id)
  }, [taglinePaused])

  useEffect(() => {
    if (lightboxIdx === null) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % EVENT_PHOTOS.length))
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + EVENT_PHOTOS.length) % EVENT_PHOTOS.length))
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [lightboxIdx])

  const filteredPhotos =
    explorerFolder === 'ALL_FILES'
      ? EVENT_PHOTOS
      : EVENT_PHOTOS.filter((p) => p.folder === explorerFolder)

  const activePhoto = lightboxIdx !== null ? EVENT_PHOTOS[lightboxIdx] : null
  const activeSnap = HERO_SNAPSHOTS[heroSnapIdx]

  return (
    <div className="w-full overflow-x-clip">
      {/* ════════════════════════════════════════════════════════
          HERO SECTION — Asymmetric Retro OS Desktop + Live Terminal
          ════════════════════════════════════════════════════════ */}
      <section className="px-4 sm:px-6 py-4 sm:py-5 lg:min-h-[calc(100svh-88px)] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="win95-window overflow-hidden">
            {/* Window Title Bar */}
            <div className="win95-titlebar bg-primary gap-2 flex-shrink-0">
              <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <Sparkles size={14} className="text-secondary flex-shrink-0 animate-ambient-spin-slow" />
                <span className="truncate">HASHTAG_CORE.EXE <span className="hidden sm:inline">— JIMS GREATER NOIDA</span></span>
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] font-bold">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#111111] animate-ambient-pulse" />
                  24/7 ONLINE
                </span>
              </div>
            </div>

              <div>
                {/* Asymmetric Desktop Stage */}
                <div className="bg-halftone-lime border-b-2 border-[#111111] p-4 sm:p-6 lg:p-7 relative overflow-hidden">
                  <LazyRetroShaderBg variant="hero" className="absolute inset-0 z-0" />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center">
                    {/* Left Column: Editorial Display + Manifesto + Terminal */}
                    <div className="lg:col-span-7 space-y-4 sm:space-y-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTaglineIdx((i) => (i + 1) % TAGLINES.length)}
                          onMouseEnter={() => setTaglinePaused(true)}
                          onMouseLeave={() => setTaglinePaused(false)}
                          onFocus={() => setTaglinePaused(true)}
                          onBlur={() => setTaglinePaused(false)}
                          className="inline-flex items-center gap-2 bg-white border-2 border-[#111111] px-3 py-1 shadow-retro font-mono text-xs font-bold uppercase tracking-wider hover:bg-tertiary transition-colors cursor-pointer"
                          title="Click to cycle motto"
                          aria-label={`Current motto: ${TAGLINES[taglineIdx]}. Click to cycle.`}
                        >
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={taglineIdx}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                            >
                              [ {TAGLINES[taglineIdx]} ]
                            </motion.span>
                          </AnimatePresence>
                          <span className="text-primary font-pixel" aria-hidden="true">↻</span>
                        </button>
                        <span className="bg-[#111111] text-secondary border-2 border-[#111111] px-2.5 py-1 font-mono text-xs font-bold">
                          EST. 2019
                        </span>
                      </div>

                      <motion.h1
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="font-pixel font-bold text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] tracking-tight leading-[0.96] [paint-order:stroke_fill] [-webkit-text-stroke:3px_#111111] sm:[-webkit-text-stroke:4px_#111111]"
                      >
                        <span className="block text-white [text-shadow:4px_4px_0px_#3116E4,7px_7px_0px_#111111]">
                          HASHTAG
                        </span>
                        <span className="block text-tertiary [text-shadow:4px_4px_0px_#111111,7px_7px_0px_#3116E4]">
                          OFFICIAL
                        </span>
                      </motion.h1>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.06 }}
                        className="max-w-2xl font-body text-sm sm:text-[15px] font-medium text-[#111111] bg-white border-2 border-[#111111] px-4 py-2.5 shadow-retro leading-relaxed"
                      >
                        JIMS Greater Noida&apos;s student-run technical society — a collective of builders, designers, and organizers turning ideas into{' '}
                        <span className="font-bold text-primary">shipped code</span>,{' '}
                        <span className="font-bold text-tertiary-ink">bold visuals</span>, and{' '}
                        <span className="font-bold underline">flagship hackathons</span>.
                      </motion.p>

                      {/* Primary Action Row */}
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href="https://www.instagram.com/hashtag.jemtec"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary px-4 py-2.5 text-xs sm:text-sm"
                        >
                          <UserPlus size={15} /> JOIN HASHTAG
                        </a>
                        <Link to="/events" className="btn-ghost px-4 py-2.5 text-xs sm:text-sm">
                          EXPLORE EVENTS <ArrowRight size={15} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => window.dispatchEvent(new CustomEvent('open-terminal-modal'))}
                          className="lg:hidden win95-btn px-3.5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          <Terminal size={14} /> TERMINAL
                        </button>
                      </div>

                      {/* Embedded Live Retro Terminal (Desktop/Tablet) */}
                      <div className="hidden md:block">
                        <HashtagTerminal compact />
                      </div>
                    </div>

                    {/* Right Column: Zine Collage & Live Society Snapshot (inspired by insta-posts) */}
                    <div className="lg:col-span-5 relative">
                      <div
                        ref={stickerStageRef}
                        className="bg-halftone-blue border-2 border-[#111111] p-3.5 sm:pt-12 sm:px-6 sm:pb-16 shadow-retro sm:shadow-retro-lg relative"
                      >
                        {/* Floating Die-Cut Stickers constrained inside Collage Stage */}
                        <DraggableSticker
                          rotate={-10}
                          constraintsRef={stickerStageRef}
                          resetSignal={stickerReset}
                          className="hidden sm:block absolute -top-4 -left-4 z-20"
                        >
                          <StarSticker color="pink" size={32} />
                        </DraggableSticker>
                        <DraggableSticker
                          rotate={6}
                          constraintsRef={stickerStageRef}
                          resetSignal={stickerReset}
                          className="hidden sm:block absolute -top-4 left-16 z-20"
                        >
                          <CodingInProgressSticker />
                        </DraggableSticker>
                        <DraggableSticker
                          rotate={-5}
                          constraintsRef={stickerStageRef}
                          resetSignal={stickerReset}
                          className="hidden sm:block absolute -bottom-4 left-4 z-20"
                        >
                          <CreatedToCreateSticker />
                        </DraggableSticker>
                        <DraggableSticker
                          rotate={4}
                          constraintsRef={stickerStageRef}
                          resetSignal={stickerReset}
                          className="hidden sm:block absolute -bottom-4 right-4 z-20"
                        >
                          <div className="flex items-end gap-1.5">
                            <HelloWorldSticker />
                            <PixelCursorSticker />
                          </div>
                        </DraggableSticker>

                        {/* Tilted Polaroid Win95 Window with Snapshot Switcher */}
                        <div className="win95-window bg-white overflow-hidden sm:rotate-1 hover:rotate-0 transition-transform duration-200 relative z-10">
                          <div className="win95-titlebar bg-tertiary text-[#111111]">
                            <span className="truncate">{activeSnap.label}</span>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <button
                                type="button"
                                onClick={() => setHeroSnapIdx((i) => (i - 1 + HERO_SNAPSHOTS.length) % HERO_SNAPSHOTS.length)}
                                aria-label="Previous hero snapshot"
                                className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center shadow-win95 hover:bg-secondary cursor-pointer"
                              >
                                <ChevronLeft size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setHeroSnapIdx((i) => (i + 1) % HERO_SNAPSHOTS.length)}
                                aria-label="Next hero snapshot"
                                className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center shadow-win95 hover:bg-secondary cursor-pointer"
                              >
                                <ChevronRight size={12} />
                              </button>
                            </div>
                          </div>
                          <div className="p-2.5 bg-[#FFFDF5]">
                            <div className="relative h-44 sm:h-52 lg:h-[210px] border-2 border-[#111111] overflow-hidden bg-[#111111]">
                              <img
                                src={activeSnap.src}
                                alt="Hashtag Official hackathon and tech community"
                                className="w-full h-full object-cover"
                                decoding="async"
                              />
                              <span className="absolute top-2 left-2 bg-secondary text-[#111111] border-2 border-[#111111] px-2 py-0.5 font-pixel text-[10px] font-bold shadow-retro">
                                HELLO, WE ARE #HASHTAG
                              </span>
                              <span className="absolute bottom-2 right-2 bg-[#111111]/90 text-secondary border border-secondary px-2 py-0.5 font-mono text-[10px] font-bold">
                                {heroSnapIdx + 1}/{HERO_SNAPSHOTS.length}
                              </span>
                            </div>
                            <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-xs font-bold text-[#111111]">
                              <span className="truncate">{activeSnap.subtitle}</span>
                              <Link
                                to="/team"
                                className="bg-primary text-white border border-[#111111] px-2 py-0.5 hover:bg-secondary hover:text-[#111111] transition-colors flex-shrink-0"
                              >
                                CORE &apos;26 →
                              </Link>
                            </div>
                          </div>
                        </div>

                        {/* Mini Quick-Jump Directory Strip inside Collage (Desktop/Tablet) */}
                        <div className="hidden sm:flex mt-2.5 bg-[#FFFDF5] border-2 border-[#111111] p-2 shadow-retro items-center justify-between gap-2 relative z-10">
                          <span className="font-mono text-[11px] font-bold uppercase text-[#111111] truncate">
                            ★ DRAG STICKERS OR TYPE IN TERM
                          </span>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => setStickerReset((n) => n + 1)}
                              aria-label="Reset sticker positions"
                              title="Reset sticker positions"
                              className="hidden sm:inline-flex items-center gap-1 bg-[#D4D0C8] border border-[#111111] px-1.5 py-0.5 font-mono text-[10px] font-bold hover:bg-secondary cursor-pointer"
                            >
                              <RotateCcw size={10} /> RESET
                            </button>
                            <Link
                              to="/about"
                              className="font-pixel text-[11px] text-primary hover:underline flex-shrink-0"
                            >
                              STORY →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scrolling Marquee Ticker Strip */}
                <div className="bg-secondary border-b-2 border-[#111111] py-1 overflow-hidden marquee-wrap">
                  <div className="animate-marquee flex items-center gap-6 font-pixel text-[11px] font-bold uppercase tracking-widest text-[#111111]">
                    <span>★ BUILD • DESIGN • SHIP • HACKATHONS • WORKSHOPS • JIMS GREATER NOIDA • 24/7 ONLINE ★</span>
                    <span aria-hidden="true">★ BUILD • DESIGN • SHIP • HACKATHONS • WORKSHOPS • JIMS GREATER NOIDA • 24/7 ONLINE ★</span>
                  </div>
                </div>

                {/* Compact Impact Stats Strip */}
                <div className="bg-halftone-blue p-3.5 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-[#111111]/95 border-2 border-[#111111] px-3 py-2.5 sm:py-2 shadow-retro"
                    >
                      <StatCounter stat={stat} />
                    </div>
                  ))}
                </div>
              </div>

            <Win95StatusBar
              left="File Saved"
              center="HASHTAG OFFICIAL • EST. JIMS GN"
              right="Internet"
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CORE DIVISIONS + WHAT WE BUILD — Unified Interactive Section
          ════════════════════════════════════════════════════════ */}
      <section className="px-4 sm:px-6 py-5 sm:py-8">
        <div className="max-w-7xl mx-auto">
          <div className={`win95-window bg-[#FFFDF5] overflow-hidden ${divisionsWin.windowClassName}`}>
            <div className="win95-titlebar bg-primary text-white flex-shrink-0">
              <span className="truncate">CORE_DIVISIONS.CANVAS — 7 TRACKS</span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] text-xs font-bold">
                  INTERACTIVE
                </span>
                <Win95WindowControls
                  windowName="CORE_DIVISIONS.CANVAS"
                  {...divisionsWin.controlsProps}
                />
              </div>
            </div>

            {!divisionsWin.isMinimized && (
              <div className={divisionsWin.bodyClassName}>
                <div className="p-4 sm:p-6 bg-[#FFFDF5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-hero text-2xl sm:text-3xl text-[#111111]">
                      CORE <span className="text-primary">DIVISIONS</span>
                    </h2>
                    <p className="font-mono text-xs font-bold text-[#111111] mt-0.5">
                      ★ INTERACT: DRAG, FLING, OR SWIPE THE HANGING TAGS BELOW ★
                    </p>
                  </div>
                  <Link to="/team" className="win95-btn px-4 py-2 text-xs font-bold self-start sm:self-auto">
                    EXPLORE TEAMS →
                  </Link>
                </div>
                <HangingDomainsCanvas />
                {/* Merged 3 Core Pillars Strip */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-[#111111] bg-[#FFFDF5]">
                  {PILLARS.map((f) => {
                    const Icon = f.icon
                    return (
                      <div key={f.title} className={`${f.bg} p-4 sm:p-5 flex flex-col justify-between`}>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className={`${f.badgeBg} border-2 border-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold`}>
                              {f.tag}
                            </span>
                            <div className="w-7 h-7 bg-white text-[#111111] border-2 border-[#111111] flex items-center justify-center shadow-retro">
                              <Icon size={15} />
                            </div>
                          </div>
                          <h3 className="font-pixel text-base sm:text-lg mb-1">{f.title}</h3>
                          <p className="font-body text-sm leading-snug font-medium">{f.desc}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CONNECTED STAR ROADMAP — Retro Progression System
          ════════════════════════════════════════════════════════ */}
      <section className="px-4 sm:px-6 py-5 sm:py-8">
        <div className="max-w-7xl mx-auto">
          <StarRoadmapBoard />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          EVENT MOMENTS — Retro File Explorer Gallery + Lightbox
          ════════════════════════════════════════════════════════ */}
      <section className="px-4 sm:px-6 py-5 sm:py-8">
        <div className="max-w-7xl mx-auto">
          <div className={`win95-window bg-[#FFFDF5] overflow-hidden ${explorerWin.windowClassName}`}>
            <div className="win95-titlebar bg-tertiary text-[#111111] flex-shrink-0">
              <span className="truncate">EXPLORER.EXE — C:\HASHTAG\MOMENTS\</span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span>{filteredPhotos.length} FILES</span>
                <Win95WindowControls
                  windowName="EVENT_MOMENTS EXPLORER"
                  {...explorerWin.controlsProps}
                />
              </div>
            </div>

            {!explorerWin.isMinimized && (
              <div className={explorerWin.bodyClassName}>
                {/* Win95 Explorer Toolbar: Folder Path + Filter Tabs + View Switch */}
                <div className="bg-[#D4D0C8] border-b-2 border-[#111111] px-3.5 sm:px-5 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
                  <div className="flex sm:flex-wrap items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0" role="tablist" aria-label="Moment folders">
                    {EXPLORER_FOLDERS.map((folder) => {
                      const active = explorerFolder === folder
                      return (
                        <button
                          key={folder}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setExplorerFolder(folder)}
                          className={`px-2.5 py-1 font-mono text-[11px] font-bold border-2 border-[#111111] inline-flex items-center gap-1.5 cursor-pointer transition-all whitespace-nowrap flex-shrink-0 ${
                            active
                              ? 'bg-secondary text-[#111111] shadow-retro -translate-y-0.5'
                              : 'bg-white text-[#111111] hover:bg-[#FFFDF5]'
                          }`}
                        >
                          {active ? <FolderOpen size={13} /> : <Folder size={13} />}
                          <span>{folder}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="bg-white border-2 border-[#111111] px-2.5 py-1 font-mono text-[11px] text-[#111111] shadow-win95-in hidden sm:block">
                      C:\HASHTAG\MOMENTS\{explorerFolder === 'ALL_FILES' ? '' : `${explorerFolder}\\`}
                    </div>
                    <Link to="/events" className="win95-btn px-3 py-1 text-[11px] font-bold">
                      ALL EVENTS →
                    </Link>
                  </div>
                </div>

                <div className="p-4 sm:p-6 bg-[#FFFDF5]">
                  <div className="mb-4">
                    <h2 className="font-pixel text-xl sm:text-3xl text-[#111111]">
                      EVENT <span className="text-primary">MOMENTS</span>
                    </h2>
                    <p className="font-mono text-xs font-bold text-[#2B2B2B] mt-1">
                      SELECT A FILE OR OPEN IN IMAGE_VIEWER.EXE
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {filteredPhotos.map((photo, idx) => {
                        const globalIdx = EVENT_PHOTOS.findIndex((p) => p.src === photo.src)
                        const isSelected = selectedFile === photo.label
                        return (
                          <motion.button
                            key={photo.src}
                            type="button"
                            onClick={() => {
                              setSelectedFile(photo.label)
                              setLightboxIdx(globalIdx)
                            }}
                            initial={{ opacity: 0, scale: 0.96, y: 10 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.12 }}
                            transition={{ duration: 0.16, delay: Math.min(idx * 0.03, 0.18), ease: 'easeOut' }}
                            className={`group relative text-left border-2 border-[#111111] p-2.5 sm:p-3 shadow-retro brutal-card cursor-pointer ${
                              isSelected ? 'bg-secondary/35' : 'bg-white'
                            } ${
                              idx === 0 && explorerFolder === 'ALL_FILES' ? 'sm:col-span-2 lg:col-span-2' : ''
                            } ${idx % 2 === 0 ? 'sm:-rotate-1 hover:rotate-0' : 'sm:rotate-1 hover:rotate-0'}`}
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -top-2.5 -right-2.5 z-10 pointer-events-none transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110"
                            >
                              <AsteriskPinSticker
                                color={idx % 3 === 0 ? 'red' : idx % 3 === 1 ? 'pink' : 'lime'}
                                size={22}
                              />
                            </span>
                            <div
                              className={`relative overflow-hidden border-2 border-[#111111] bg-[#D4D0C8] ${
                                idx === 0 && explorerFolder === 'ALL_FILES' ? 'h-36 sm:h-44' : 'h-32 sm:h-40'
                              }`}
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover motion-safe:group-hover:scale-105 motion-safe:transition-transform duration-300"
                                loading="lazy"
                                decoding="async"
                              />
                              <span className="absolute bottom-2 right-2 bg-[#111111] text-secondary border border-secondary px-1.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-mono text-[10px] font-bold">
                                <Maximize2 size={11} /> VIEW
                              </span>
                            </div>
                            <div className="mt-2 flex items-center justify-between gap-2 font-mono text-xs font-bold">
                              <span className="truncate">{photo.label}</span>
                              <span className="bg-secondary px-1.5 py-0.5 border border-[#111111] flex-shrink-0">
                                {photo.folder}
                              </span>
                            </div>
                          </motion.button>
                        )
                      })}
                    </div>
                </div>
              </div>
            )}

            <Win95StatusBar
              left={`Selected: ${selectedFile}`}
              center={`C:\\HASHTAG\\MOMENTS\\${explorerFolder} • ${filteredPhotos.length} OBJECTS`}
              right="Internet"
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          RECRUITMENT // JOIN HASHTAG — JIMS GN Student Intake
          ════════════════════════════════════════════════════════ */}
      <section className="px-4 sm:px-6 py-5 sm:py-6">
        <div className="max-w-7xl mx-auto">
          <div className="win95-window bg-halftone-pink overflow-hidden">
            <div className="win95-titlebar bg-[#111111] text-secondary flex-shrink-0">
              <span className="truncate">RECRUITMENT.EXE — JOIN HASHTAG OFFICIAL</span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="bg-secondary text-[#111111] px-2 py-0.5 text-[10px] font-bold">JIMS GN</span>
              </div>
            </div>
            <div className="p-4 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
              <div className="bg-[#FFFDF5] border-2 border-[#111111] p-4 sm:p-5 shadow-retro max-w-2xl space-y-2.5">
                <span className="inline-block bg-secondary text-[#111111] border border-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold">
                  OPEN TO ALL JIMS GREATER NOIDA STUDENTS
                </span>
                <h2 className="font-hero text-2xl sm:text-4xl text-primary drop-shadow-[2px_2px_0px_#111111]">
                  READY TO BUILD WITH US?
                </h2>
                <p className="font-body text-[15px] text-[#111111] leading-relaxed">
                  Whether you write code, craft interfaces, edit reels, write stories, or run large-scale events — pick a division and connect with Core &apos;26 during campus drives or via our official channels.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0">
                <a
                  href="https://www.instagram.com/hashtag.jemtec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-6 py-3 text-xs sm:text-sm justify-center"
                >
                  <UserPlus size={16} /> FOLLOW @HASHTAG.JEMTEC
                </a>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-contact-modal'))}
                  className="btn-ghost px-6 py-3 text-xs sm:text-sm justify-center"
                >
                  <Mail size={15} /> MESSAGE CORE TEAM
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          QUICK_INTEL.FAQ — Interactive Row Hover Sweep
          ════════════════════════════════════════════════════════ */}
      <section className="px-4 sm:px-6 py-5 sm:py-8">
        <div className="max-w-7xl mx-auto">
          <FaqSweepSection />
        </div>
      </section>

      {/* Win95 Image Viewer Lightbox with Filmstrip (portaled to body above Navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePhoto && lightboxIdx !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setLightboxIdx(null)
                }}
                className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Viewing ${activePhoto.label}`}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="win95-window bg-[#FFFDF5] w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden"
                >
                  <div className="win95-titlebar bg-primary flex-shrink-0">
                    <span className="truncate">
                      IMAGE_VIEWER.EXE — {activePhoto.label} ({lightboxIdx + 1}/{EVENT_PHOTOS.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(null)}
                      aria-label="Close image viewer"
                      className="w-5 h-5 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center text-xs font-bold cursor-pointer shadow-win95 flex-shrink-0"
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <div className="p-3 sm:p-5 bg-[#111111] overflow-y-auto">
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      className="w-full max-h-[54vh] object-contain mx-auto border-2 border-[#FFFDF5]"
                    />
                    {/* Filmstrip Thumbnails */}
                    <div className="mt-3 flex items-center justify-center gap-2 overflow-x-auto pb-1">
                      {EVENT_PHOTOS.map((thumb, tIdx) => (
                        <button
                          key={thumb.src}
                          type="button"
                          onClick={() => setLightboxIdx(tIdx)}
                          aria-label={`View ${thumb.label}`}
                          className={`w-14 h-10 border-2 overflow-hidden flex-shrink-0 cursor-pointer transition-all ${
                            tIdx === lightboxIdx
                              ? 'border-secondary scale-105'
                              : 'border-white/40 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={thumb.src} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 sm:p-4 bg-[#D4D0C8] border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
                    <p className="font-mono text-xs sm:text-sm font-bold text-[#111111]">
                      {activePhoto.caption}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIdx((lightboxIdx - 1 + EVENT_PHOTOS.length) % EVENT_PHOTOS.length)
                        }
                        className="win95-btn px-3 py-1.5 text-xs font-bold flex items-center gap-1"
                      >
                        <ChevronLeft size={14} /> PREV
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxIdx((lightboxIdx + 1) % EVENT_PHOTOS.length)}
                        className="win95-btn px-3 py-1.5 text-xs font-bold flex items-center gap-1"
                      >
                        NEXT <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}
