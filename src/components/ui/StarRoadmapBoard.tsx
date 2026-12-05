import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'
import { Win95WindowControls, useWindowState } from './Win95Controls'

const STAGES = [
  {
    stage: 'STAGE 01',
    level: 'LVL 01 // INITIATE',
    xp: 25,
    tag: 'ONBOARDING',
    title: 'Join The Syndicate',
    desc: 'Pick your track—Technical, Graphics & Video, Content, Social Media, or Management—and plug into JIMS GN’s builder community.',
    unlocks: ['7 Core Skill Tracks', 'Peer Mentorship Channels', 'Campus Builder Pass'],
    ctaLabel: 'EXPLORE TEAMS',
    ctaTo: '/team',
    rotate: '-rotate-1',
    pinBg: 'bg-tertiary',
    next: 'NEXT: STAGE 02 →',
  },
  {
    stage: 'STAGE 02',
    level: 'LVL 02 // BUILDER',
    xp: 50,
    tag: 'WORKSHOPS',
    title: 'Learn By Shipping',
    desc: 'Level up through peer-led lab sessions, code and design critiques, and weekend build sprints every semester.',
    unlocks: ['Hands-On Lab Sessions', 'Design & Code Critiques', 'Portfolio Projects'],
    ctaLabel: 'READ JOURNAL',
    ctaTo: '/blogs',
    rotate: 'rotate-1',
    pinBg: 'bg-secondary',
    next: 'NEXT: STAGE 03 →',
  },
  {
    stage: 'STAGE 03',
    level: 'LVL 03 // COMPETITOR',
    xp: 75,
    tag: 'HACKATHONS',
    title: 'Compete & Create',
    desc: 'Step into 36-hour hackathons, coding relays, and ideathons with industry judges, sponsors, and ₹15L+ prize pools.',
    unlocks: ['Hacktivate & CodeTrek', 'Industry Mentor Feedback', '₹15L+ Prize Pools'],
    ctaLabel: 'VIEW EVENTS',
    ctaTo: '/events',
    rotate: '-rotate-1',
    pinBg: 'bg-primary',
    next: 'NEXT: STAGE 04 →',
  },
  {
    stage: 'STAGE 04',
    level: 'LVL 04 // CORE LEAD',
    xp: 100,
    tag: 'PORTFOLIO',
    title: 'Lead & Launch',
    desc: 'Move from participant to Core lead—organize flagship campus events, mentor juniors, and join our alumni network across tech.',
    unlocks: ['Core Team Leadership', 'Industry Partnerships', 'Alumni Hall of Fame'],
    ctaLabel: 'MEET ALUMNI',
    ctaTo: '/alumni',
    rotate: 'rotate-1',
    pinBg: 'bg-tertiary',
    next: '★ MISSION COMPLETE',
  },
] as const

const TOTAL_XP_BLOCKS = 16

/**
 * Retro Progression System (QUEST_LOG.EXE)
 * Combines insta-posts/core cover.png's pink stars & lime connector lines on cobalt blue
 * with an interactive Win95 level/XP progression inspector.
 */
export default function StarRoadmapBoard(): JSX.Element {
  const [activeIdx, setActiveIdx] = useState(0)
  const questWin = useWindowState(false, false, { close: false })
  const activeStage = STAGES[activeIdx]
  const filledBlocks = Math.round((activeStage.xp / 100) * TOTAL_XP_BLOCKS)

  return (
    <div className={`win95-window overflow-hidden ${questWin.windowClassName}`}>
      <div className="win95-titlebar bg-primary flex-shrink-0">
        <span className="truncate">QUEST_LOG.EXE — MEMBER PROGRESSION</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] text-xs font-bold">
            {activeStage.level}
          </span>
          <Win95WindowControls
            windowName="QUEST_LOG.EXE"
            {...questWin.controlsProps}
          />
        </div>
      </div>

      {!questWin.isMinimized && (
        <div className={`bg-halftone-blue p-4 sm:p-7 lg:p-8 relative overflow-hidden ${questWin.bodyClassName}`}>
          {/* Decorative Lime Connector Lines (matching insta-posts/core cover.png) */}
          <svg
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-0 top-[54%] -translate-y-1/2 w-full h-24 pointer-events-none opacity-80"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
          >
            <path
              d="M 120 50 L 420 35 L 760 65 L 1080 45"
              fill="none"
              stroke="var(--secondary)"
              strokeWidth="2.5"
              strokeDasharray="8 6"
            />
          </svg>

          {/* Header + Retro XP Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5 relative z-10">
            <div>
              <span className="inline-block bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold shadow-retro mb-2">
                ✦ MEMBER_JOURNEY.MAP ✦
              </span>
              <h2 className="font-hero text-2xl sm:text-4xl text-white drop-shadow-[4px_4px_0px_#111111]">
                HOW <span className="text-secondary">HASHTAG</span> WORKS
              </h2>
            </div>

            {/* Segmented Win95 XP Progress Meter */}
            <div className="win95-window bg-[#D4D0C8] p-2.5 sm:p-3 w-full lg:w-auto lg:min-w-[340px]">
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] font-bold text-[#111111] mb-1.5">
                <span>PROGRESSION // {activeStage.stage}</span>
                <span className="bg-[#111111] text-secondary px-1.5 py-0.5 tabular-nums">
                  {activeStage.xp}% XP
                </span>
              </div>
              <div
                className="bg-white border-2 border-[#111111] p-1 shadow-win95-in grid grid-cols-16 gap-0.5"
                style={{ gridTemplateColumns: `repeat(${TOTAL_XP_BLOCKS}, minmax(0, 1fr))` }}
                role="progressbar"
                aria-valuenow={activeStage.xp}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Member progression level"
              >
                {Array.from({ length: TOTAL_XP_BLOCKS }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-3 transition-colors duration-200 ${
                      i < filledBlocks ? 'bg-primary' : 'bg-[#D4D0C8]/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 4 Interactive Quest Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5 pt-3 relative z-10">
            {STAGES.map((item, idx) => {
              const isActive = idx === activeIdx
              const isCompleted = idx < activeIdx
              const desktopRotate = item.rotate === '-rotate-1' ? 'sm:-rotate-1' : 'sm:rotate-1'
              return (
                <button
                  key={item.stage}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`text-left border-2 border-[#111111] p-4 sm:p-5 brutal-card hover:rotate-0 relative transition-all cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-secondary text-[#111111] shadow-retro-lg rotate-0 -translate-y-1'
                      : `bg-[#FFFDF5] text-[#111111] shadow-retro ${desktopRotate}`
                  }`}
                >
                  <div>
                    {/* Tape / Star Pin at Top Center */}
                    <div className="flex justify-center -mt-8 mb-3">
                      <span
                        aria-hidden="true"
                        className={`w-7 h-7 ${item.pinBg} border-2 border-[#111111] shadow-retro flex items-center justify-center text-xs font-bold ${
                          item.pinBg === 'bg-primary' ? 'text-white' : 'text-text-primary'
                        }`}
                      >
                        {isCompleted ? '✓' : '★'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`border border-[#111111] px-2 py-0.5 font-mono text-xs font-bold ${
                          isActive ? 'bg-[#111111] text-secondary' : 'bg-secondary text-[#111111]'
                        }`}
                      >
                        {item.stage}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#111111]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-pixel text-lg text-[#111111] mb-2">{item.title}</h3>
                    <p className="font-body text-sm sm:text-[15px] text-[#111111] leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#111111]/25 font-mono text-xs font-bold text-primary flex items-center justify-between">
                    <span>{item.next}</span>
                    {isActive && <span className="text-[#111111]">[ACTIVE]</span>}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Interactive Quest Briefing & Step Controls */}
          <div className="mt-7 bg-[#FFFDF5] border-2 border-[#111111] p-4 sm:p-5 shadow-retro relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-primary text-white border border-[#111111] px-2 py-0.5 font-pixel text-[11px]">
                  {activeStage.level}
                </span>
                <span className="font-mono text-xs font-bold text-[#111111] uppercase">
                  UNLOCKED IN {activeStage.stage}:
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeStage.unlocks.map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-1.5 bg-[#F5F0DC] border border-[#111111] px-2.5 py-1 font-mono text-xs font-bold text-[#111111]"
                  >
                    <CheckCircle2 size={13} className="text-primary flex-shrink-0" />
                    {perk}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                disabled={activeIdx === 0}
                aria-label="Previous stage"
                className="win95-btn px-3 py-2 text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} /> PREV
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((i) => (i + 1) % STAGES.length)}
                aria-label="Next stage"
                className="win95-btn px-3 py-2 text-xs font-bold inline-flex items-center gap-1"
              >
                NEXT <ChevronRight size={14} />
              </button>
              <Link
                to={activeStage.ctaTo}
                className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5"
              >
                {activeStage.ctaLabel} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
