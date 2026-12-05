import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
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
import { Win95WindowControls } from '../components/ui/Win95Controls'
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

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  {
    icon: Terminal,
    title: 'Core Development',
    desc: 'Hands-on workshops, algorithmic challenges, and live coding sessions.',
    bg: 'bg-primary text-white',
    badgeBg: 'bg-secondary text-[#111111]',
    tag: 'TECHNICAL',
  },
  {
    icon: Layers,
    title: 'Creative Design',
    desc: 'Visual storytelling, UI/UX mastery, and bold brand challenges.',
    bg: 'bg-[#FFFDF5] text-[#111111]',
    badgeBg: 'bg-tertiary text-[#111111]',
    tag: 'CREATIVE',
  },
  {
    icon: Zap,
    title: 'Innovation & Impact',
    desc: 'Hackathons, mentor sessions, and real-world industry networking.',
    bg: 'bg-secondary text-[#111111]',
    badgeBg: 'bg-primary text-white',
    tag: 'IMPACT',
  },
]

const EVENT_PHOTOS = [
  { src: '/images/Events/photos/img1.png', alt: 'Hacktivate opening ceremony and crowd', label: 'HACK_01.PNG', caption: 'Hacktivate — Full house at JIMS Greater Noida' },
  { src: '/images/Events/photos/img2.png', alt: 'Student teams collaborating during hackathon', label: 'HACK_02.PNG', caption: 'Late-night sprint — Teams shipping prototypes' },
  { src: '/images/Events/photos/img3.png', alt: 'Hands-on technical workshop session', label: 'WORKSHOP.PNG', caption: 'Hands-on technical & design workshop' },
  { src: '/images/Events/photos/img4.png', alt: 'Hashtag organizing team portrait', label: 'TEAM_04.PNG', caption: 'Core crew & volunteers behind the scenes' },
  { src: '/images/Events/photos/img5.png', alt: 'Main stage presentation and judging', label: 'STAGE_05.PNG', caption: 'Main stage pitch & mentor evaluation' },
  { src: '/images/Events/photos/img6.png', alt: 'Participants engaged in tech event', label: 'CROWD_06.PNG', caption: '500+ builders across campus editions' },
  { src: '/images/Events/photos/img7.png', alt: 'Winners and closing ceremony', label: 'FINALE_07.PNG', caption: 'Closing ceremony & prize distribution' },
]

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
    <div className="text-center py-1">
      <div className="font-pixel text-2xl sm:text-3xl font-bold text-secondary leading-none tabular-nums">
        <span ref={ref}>0</span>
        <span className="text-white">{stat.suffix}</span>
      </div>
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-white mt-1.5">
        {stat.label}
      </p>
    </div>
  )
}

const TAGLINES = [
  "JIMS GREATER NOIDA'S TECH SOCIETY",
  'CODE • DESIGN • SHIP • REPEAT',
  'HACKATHONS • WORKSHOPS • COMMUNITY',
  '24/7 CREATIVE TECH LAB',
]

export default function Home(): JSX.Element {
  const galleryRevealRef = useRef<HTMLDivElement>(null)
  const [taglineIdx, setTaglineIdx] = useState(0)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  useEffect(() => {
    const el = galleryRevealRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(4% 3% 4% 3%)', scale: 0.97 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 35%',
            scrub: 0.6,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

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

  const activePhoto = lightboxIdx !== null ? EVENT_PHOTOS[lightboxIdx] : null

  return (
    <div className="w-full overflow-x-clip">
      {/* ════════════════════════════════════════════════════════
          HERO SECTION — Asymmetric Retro OS Desktop + Live Terminal
          ════════════════════════════════════════════════════════ */}
      <section className="px-3 sm:px-6 pt-3 pb-6 sm:py-6 flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="win95-window overflow-hidden">
            {/* Window Title Bar */}
            <div className="win95-titlebar bg-primary gap-2">
              <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <Sparkles size={14} className="text-secondary flex-shrink-0" />
                <span className="truncate">HASHTAG_CORE.EXE — JIMS GREATER NOIDA</span>
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="font-mono text-xs bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] font-bold">
                  24/7 ONLINE
                </span>
                <Win95WindowControls />
              </div>
            </div>

            {/* Asymmetric Desktop Stage */}
            <div className="bg-halftone-lime border-b-2 border-[#111111] p-4 sm:p-7 lg:p-9 relative overflow-hidden">
              <LazyRetroShaderBg variant="hero" className="absolute inset-0 z-0" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Left Column: Editorial Display + Manifesto + Terminal */}
                <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTaglineIdx((i) => (i + 1) % TAGLINES.length)}
                      className="inline-flex items-center gap-2 bg-white border-2 border-[#111111] px-3 py-1 shadow-retro font-mono text-xs font-bold uppercase tracking-wider hover:bg-tertiary transition-colors cursor-pointer"
                      title="Click to cycle motto"
                    >
                      <span>[ {TAGLINES[taglineIdx]} ]</span>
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
                    className="font-hero text-4xl sm:text-6xl xl:text-7xl text-primary tracking-wide leading-[0.96] drop-shadow-[3px_3px_0px_#111111] sm:drop-shadow-[5px_5px_0px_#111111]"
                  >
                    HASHTAG
                    <br />
                    OFFICIAL
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.06 }}
                    className="max-w-2xl font-body text-[15px] sm:text-base font-medium text-[#111111] bg-white border-2 border-[#111111] px-4 py-3 shadow-retro leading-relaxed"
                  >
                    JIMS Greater Noida&apos;s premier technical society — a builder collective dedicated to{' '}
                    <span className="font-bold text-primary">engineering</span>,{' '}
                    <span className="font-bold text-tertiary-ink">visual design</span>, and{' '}
                    <span className="font-bold underline">student-led hackathons</span>.
                  </motion.p>

                  {/* Primary Action Row */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="https://www.instagram.com/hashtag.jemtec"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-5 py-3 text-xs sm:text-sm"
                    >
                      <UserPlus size={16} /> JOIN HASHTAG
                    </a>
                    <Link to="/events" className="btn-ghost px-5 py-3 text-xs sm:text-sm">
                      EXPLORE EVENTS <ArrowRight size={15} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new CustomEvent('open-terminal-modal'))}
                      className="lg:hidden win95-btn px-4 py-3 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Terminal size={14} /> TERMINAL
                    </button>
                  </div>

                  {/* Embedded Live Retro Terminal (Desktop/Tablet) */}
                  <div className="hidden md:block pt-1">
                    <HashtagTerminal compact />
                  </div>
                </div>

                {/* Right Column: Zine Collage & Live Society Snapshot (inspired by insta-posts) */}
                <div className="lg:col-span-5 relative">
                  <div className="bg-halftone-blue border-2 border-[#111111] p-4 sm:p-5 sm:pb-10 shadow-retro-lg relative">
                    {/* Floating Die-Cut Stickers inside Collage Stage (safe from CTAs & text) */}
                    <DraggableSticker rotate={-10} className="hidden sm:block absolute -top-4 -left-4 z-20">
                      <StarSticker color="pink" size={38} />
                    </DraggableSticker>
                    <DraggableSticker rotate={6} className="hidden sm:block absolute -top-4 right-3 z-20">
                      <CodingInProgressSticker />
                    </DraggableSticker>
                    <DraggableSticker rotate={-5} className="hidden sm:block absolute -bottom-5 left-4 z-20">
                      <CreatedToCreateSticker />
                    </DraggableSticker>
                    <DraggableSticker rotate={4} className="hidden sm:block absolute -bottom-5 right-4 z-20">
                      <div className="flex items-end gap-1.5">
                        <HelloWorldSticker />
                        <PixelCursorSticker />
                      </div>
                    </DraggableSticker>

                    {/* Tilted Polaroid Win95 Window */}
                    <div className="win95-window bg-white overflow-hidden rotate-1 hover:rotate-0 transition-transform duration-200 relative z-10">
                      <div className="win95-titlebar bg-tertiary text-[#111111]">
                        <span className="truncate">CORE_26_SNAPSHOT.PNG</span>
                        <Win95WindowControls />
                      </div>
                      <div className="p-2.5 bg-[#FFFDF5]">
                        <div className="relative aspect-[4/3] border-2 border-[#111111] overflow-hidden bg-[#111111]">
                          <img
                            src="/images/Events/photos/img1.png"
                            alt="Hashtag Official hackathon and tech community"
                            className="w-full h-full object-cover"
                            decoding="async"
                          />
                          <span className="absolute top-2 left-2 bg-secondary text-[#111111] border-2 border-[#111111] px-2 py-0.5 font-pixel text-[10px] font-bold shadow-retro">
                            HELLO, WE ARE #HASHTAG
                          </span>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-xs font-bold text-[#111111]">
                          <span className="truncate">HACKTIVATE &amp; WORKSHOPS</span>
                          <Link
                            to="/team"
                            className="bg-primary text-white border border-[#111111] px-2 py-0.5 hover:bg-secondary hover:text-[#111111] transition-colors flex-shrink-0"
                          >
                            CORE &apos;26 →
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Mini Quick-Jump Directory Strip inside Collage */}
                    <div className="mt-4 mb-2 sm:mb-4 bg-[#FFFDF5] border-2 border-[#111111] p-2.5 shadow-retro flex items-center justify-between gap-2 relative z-10">
                      <span className="font-mono text-[11px] font-bold uppercase text-[#111111] truncate">
                        ★ DRAG STICKERS OR TYPE IN TERM
                      </span>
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

            {/* Scrolling Marquee Ticker Strip */}
            <div className="bg-secondary border-b-2 border-[#111111] py-1.5 overflow-hidden marquee-wrap">
              <div className="animate-marquee flex items-center gap-6 font-pixel text-xs font-bold uppercase tracking-widest text-[#111111]">
                <span>★ BUILD • DESIGN • SHIP • HACKATHONS • WORKSHOPS • JIMS GREATER NOIDA • 24/7 ONLINE ★</span>
                <span aria-hidden="true">★ BUILD • DESIGN • SHIP • HACKATHONS • WORKSHOPS • JIMS GREATER NOIDA • 24/7 ONLINE ★</span>
              </div>
            </div>

            {/* Compact Impact Stats Strip */}
            <div className="bg-halftone-blue p-3 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#111111]/95 border-2 border-[#111111] px-3 py-2.5 shadow-retro"
                >
                  <StatCounter stat={stat} />
                </div>
              ))}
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
      <section className="px-3 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="win95-window bg-[#FFFDF5] overflow-hidden">
            <div className="win95-titlebar bg-primary text-white">
              <span className="truncate">CORE_DIVISIONS.CANVAS — 7 TRACKS</span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] text-xs font-bold">
                  INTERACTIVE
                </span>
                <Win95WindowControls />
              </div>
            </div>
            <div className="p-5 sm:p-6 bg-[#FFFDF5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-hero text-2xl sm:text-4xl text-[#111111]">
                  CORE <span className="text-primary">DIVISIONS</span>
                </h2>
                <p className="font-mono text-xs font-bold text-[#111111] mt-1">
                  ★ INTERACT: SWIPE THE HANGING TAGS OR SELECT A TRACK BELOW ★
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
                  <div key={f.title} className={`${f.bg} p-5 flex flex-col justify-between`}>
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`${f.badgeBg} border-2 border-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold`}>
                          {f.tag}
                        </span>
                        <div className="w-8 h-8 bg-white text-[#111111] border-2 border-[#111111] flex items-center justify-center shadow-retro">
                          <Icon size={16} />
                        </div>
                      </div>
                      <h3 className="font-pixel text-lg sm:text-xl mb-1.5">{f.title}</h3>
                      <p className="font-body text-[15px] leading-relaxed font-medium">{f.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CONNECTED STAR ROADMAP — How Hashtag Works
          ════════════════════════════════════════════════════════ */}
      <section className="px-3 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          <StarRoadmapBoard />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          EVENT MOMENTS — Interactive Polaroid Gallery + Lightbox
          ════════════════════════════════════════════════════════ */}
      <section className="px-3 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          <div ref={galleryRevealRef} className="win95-window bg-[#FFFDF5] overflow-hidden">
            <div className="win95-titlebar bg-tertiary text-[#111111]">
              <span className="truncate">EVENT_MOMENTS — GALLERY</span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span>{EVENT_PHOTOS.length} FILES</span>
                <Win95WindowControls />
              </div>
            </div>

            <div className="p-4 sm:p-7 bg-[#FFFDF5]">
              <div className="flex items-center justify-between mb-5 sm:mb-6 flex-wrap gap-3">
                <div>
                  <h2 className="font-pixel text-2xl sm:text-4xl text-[#111111]">
                    EVENT <span className="text-primary">MOMENTS</span>
                  </h2>
                  <p className="font-mono text-xs font-bold text-[#2B2B2B] mt-1">
                    CLICK ANY POLAROID TO OPEN IN IMAGE_VIEWER.EXE
                  </p>
                </div>
                <Link to="/events" className="win95-btn px-3.5 py-2 text-xs font-bold">
                  VIEW ALL EVENTS →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {EVENT_PHOTOS.map((photo, idx) => (
                  <motion.button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.16, delay: Math.min(idx * 0.03, 0.18), ease: 'easeOut' }}
                    className={`group relative text-left bg-white border-2 border-[#111111] p-2 sm:p-3 shadow-retro brutal-card cursor-pointer ${
                      idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                    } ${idx % 2 === 0 ? '-rotate-1 hover:rotate-0' : 'rotate-1 hover:rotate-0'}`}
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
                        idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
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
                      <span className="bg-secondary px-1.5 py-0.5 border border-[#111111] flex-shrink-0">★</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <Win95StatusBar
              left="File Saved"
              center="HASHTAG MOMENTS • JIMS GREATER NOIDA"
              right="Internet"
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          QUICK_INTEL.FAQ — Row Hover Sweep
          ════════════════════════════════════════════════════════ */}
      <section className="px-3 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          <FaqSweepSection />
        </div>
      </section>

      {/* Win95 Image Viewer Lightbox */}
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
              className="win95-window bg-[#FFFDF5] w-full max-w-3xl overflow-hidden"
            >
              <div className="win95-titlebar bg-primary">
                <span className="truncate">
                  IMAGE_VIEWER.EXE — {activePhoto.label} ({lightboxIdx + 1}/{EVENT_PHOTOS.length})
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close image viewer"
                  className="w-5 h-5 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center text-xs font-bold cursor-pointer shadow-win95"
                >
                  <X size={12} />
                </button>
              </div>
              <div className="p-3 sm:p-5 bg-[#111111]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="w-full max-h-[65vh] object-contain mx-auto border-2 border-[#FFFDF5]"
                />
              </div>
              <div className="p-3 sm:p-4 bg-[#D4D0C8] border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-3">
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
      </AnimatePresence>
    </div>
  )
}
