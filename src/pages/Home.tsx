import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Sparkles, Terminal, Layers, Zap, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { STATS } from '../constants/data'
import RetroShaderBg from '../components/visuals/RetroShaderBg'
import HangingDomainsCanvas from '../components/visuals/HangingDomainsCanvas'
import StarRoadmapBoard from '../components/ui/StarRoadmapBoard'
import FaqSweepSection from '../components/ui/FaqSweepSection'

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
  { src: '/images/Events/photos/img1.png', alt: 'Event Moment 1', label: 'HACK_01.PNG' },
  { src: '/images/Events/photos/img2.png', alt: 'Event Moment 2', label: 'HACK_02.PNG' },
  { src: '/images/Events/photos/img3.png', alt: 'Event Moment 3', label: 'WORKSHOP.PNG' },
  { src: '/images/Events/photos/img4.png', alt: 'Event Moment 4', label: 'TEAM_04.PNG' },
  { src: '/images/Events/photos/img5.png', alt: 'Event Moment 5', label: 'STAGE_05.PNG' },
  { src: '/images/Events/photos/img6.png', alt: 'Event Moment 6', label: 'CROWD_06.PNG' },
  { src: '/images/Events/photos/img7.png', alt: 'Event Moment 7', label: 'FINALE_07.PNG' },
]

function StatCounter({ stat }: { stat: (typeof STATS)[0] }) {
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || triggered.current) return
        triggered.current = true
        const dur = 1200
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
      <div className="font-pixel text-2xl sm:text-3xl font-bold text-secondary leading-none">
        <span ref={ref}>0</span>
        <span className="text-white">{stat.suffix}</span>
      </div>
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-white mt-1.5">
        {stat.label}
      </p>
    </div>
  )
}

export default function Home(): JSX.Element {
  const galleryRevealRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = galleryRevealRef.current
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(6% 5% 6% 5%)', scale: 0.96 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 30%',
            scrub: 0.6,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <div className="w-full overflow-x-clip">
      {/* ════════════════════════════════════════════════════════
          HERO SECTION — Acid Lime + Cobalt Blue Win95 Showcase
          ════════════════════════════════════════════════════════ */}
      <section className="px-3 sm:px-6 pt-2 pb-5 sm:py-5 min-h-[calc(100dvh-112px)] md:min-h-[calc(100dvh-118px)] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="win95-window overflow-hidden">
            {/* Window Title Bar */}
            <div className="win95-titlebar bg-primary gap-2">
              <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <Sparkles size={14} className="text-secondary flex-shrink-0" />
                <span className="truncate">HASHTAG_CORE.EXE — JIMS GREATER NOIDA</span>
              </span>
              <span className="font-mono text-xs bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] font-bold flex-shrink-0">
                24/7 ONLINE
              </span>
            </div>

            {/* Acid Lime Banner Header + Cursor-Reactive Y2K Shader */}
            <div className="bg-halftone-lime border-b-2 border-[#111111] px-4 sm:px-10 lg:px-12 py-6 sm:py-9 lg:py-10 text-center relative overflow-hidden">
              <RetroShaderBg variant="hero" className="absolute inset-0 z-0" />
              <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-block bg-white border-2 border-[#111111] px-3 py-1 shadow-retro font-mono text-xs font-bold uppercase tracking-wider sm:tracking-widest mb-3 sm:mb-4"
              >
                [ JIMS GREATER NOIDA&apos;S TECH SOCIETY ]
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="font-hero text-4xl sm:text-6xl md:text-7xl xl:text-8xl text-primary tracking-wide leading-[0.98] drop-shadow-[3px_3px_0px_#111111] sm:drop-shadow-[4px_4px_0px_#111111]"
              >
                HASHTAG OFFICIAL
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mt-3 sm:mt-4 max-w-2xl mx-auto font-body text-[15px] sm:text-base lg:text-lg font-medium text-[#111111] bg-white border-2 border-[#111111] px-4 sm:px-5 py-2.5 sm:py-3 shadow-retro"
              >
                A community-driven tech hub dedicated to{' '}
                <span className="font-bold text-primary">building</span>,{' '}
                <span className="font-bold text-tertiary-ink">designing</span>, and{' '}
                <span className="font-bold underline">leading</span> the future of technology.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="mt-5 sm:mt-6 flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4"
              >
                <a
                  href="https://www.instagram.com/hashtag.jemtec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-6 py-3 text-xs sm:text-sm"
                >
                  <UserPlus size={16} /> JOIN HASHTAG
                </a>
                <Link to="/events" className="btn-ghost px-5 py-3 text-xs sm:text-sm">
                  EXPLORE EVENTS <ArrowRight size={15} />
                </Link>
              </motion.div>
              </div>
            </div>

            {/* Compact Impact Stats Strip (replaces redundant nav strip & empty stats window) */}
            <div className="bg-halftone-blue p-3 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#111111]/90 border-2 border-[#111111] px-3 py-2.5 shadow-retro"
                >
                  <StatCounter stat={stat} />
                </div>
              ))}
            </div>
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
              <span>CORE_DIVISIONS.CANVAS — 7 TRACKS</span>
              <span className="bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] text-xs font-bold">
                INTERACTIVE
              </span>
            </div>
            <div className="p-5 sm:p-6 bg-[#FFFDF5] border-b-2 border-[#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-hero text-2xl sm:text-4xl text-[#111111]">
                  CORE <span className="text-primary">DIVISIONS</span>
                </h2>
                <p className="font-mono text-xs font-bold text-[#111111] mt-1">
                  ★ INTERACT: SWIPE OR PUSH THE HANGING TAGS WITH YOUR CURSOR ★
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
          EVENT MOMENTS — Clip-Path Scroll Reveal + Polaroids
          ════════════════════════════════════════════════════════ */}
      <section className="px-3 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          <div ref={galleryRevealRef} className="win95-window bg-[#FFFDF5] overflow-hidden">
            <div className="win95-titlebar bg-tertiary text-[#111111]">
              <span>EVENT_MOMENTS — GALLERY</span>
              <span>{EVENT_PHOTOS.length} FILES</span>
            </div>

            <div className="p-4 sm:p-7 bg-[#FFFDF5]">
              <div className="flex items-center justify-between mb-5 sm:mb-6 flex-wrap gap-3">
                <h2 className="font-pixel text-2xl sm:text-4xl text-[#111111]">
                  EVENT <span className="text-primary">MOMENTS</span>
                </h2>
                <Link to="/events" className="win95-btn px-3.5 py-2 text-xs font-bold">
                  VIEW ALL EVENTS →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {EVENT_PHOTOS.slice(0, 4).map((photo, idx) => (
                  <motion.div
                    key={photo.src}
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.16, delay: idx * 0.04, ease: 'easeOut' }}
                    className={`bg-white border-2 border-[#111111] p-2 sm:p-3 shadow-retro brutal-card ${
                      idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden border-2 border-[#111111] bg-[#D4D0C8]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between font-mono text-xs font-bold">
                      <span className="truncate">{photo.label}</span>
                      <span className="bg-secondary px-1.5 py-0.5 border border-[#111111] flex-shrink-0">★</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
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
    </div>
  )
}
