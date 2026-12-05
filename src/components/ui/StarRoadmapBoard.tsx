import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Win95WindowControls } from './Win95Controls'

const STAGES = [
  {
    stage: 'STAGE 01',
    tag: 'ONBOARDING',
    title: 'Join The Syndicate',
    desc: 'Pick your track—Technical, Graphics & Video, Content, PR, or Management—and plug into JIMS GN’s builder community.',
    rotate: '-rotate-1',
    pinBg: 'bg-tertiary',
    next: 'NEXT: STAGE 02 →',
  },
  {
    stage: 'STAGE 02',
    tag: 'WORKSHOPS',
    title: 'Learn By Shipping',
    desc: 'Hands-on coding jams, UI/UX critiques, Git & Web3 sprints, and peer-led lab sessions every semester.',
    rotate: 'rotate-1',
    pinBg: 'bg-secondary',
    next: 'NEXT: STAGE 03 →',
  },
  {
    stage: 'STAGE 03',
    tag: 'HACKATHONS',
    title: 'Compete & Create',
    desc: '24–48 hour build marathons, design challenges, and ideathons with mentors, sponsors, and real prizes.',
    rotate: '-rotate-1',
    pinBg: 'bg-primary',
    next: 'NEXT: STAGE 04 →',
  },
  {
    stage: 'STAGE 04',
    tag: 'PORTFOLIO',
    title: 'Lead & Launch',
    desc: 'Graduate from participant to Core lead, publish tech blogs, and join our alumni network across top tech orgs.',
    rotate: 'rotate-1',
    pinBg: 'bg-tertiary',
    next: '★ MISSION COMPLETE',
  },
]

/**
 * Connected Star-String Society Roadmap Board
 * Combines masoulen.com's Evidence Board cards with
 * insta-posts/core cover.png's pink stars & yellow/lime connector lines on cobalt blue.
 */
export default function StarRoadmapBoard(): JSX.Element {
  return (
    <div className="win95-window overflow-hidden">
      <div className="win95-titlebar bg-primary">
        <span className="truncate">SOCIETY_ROADMAP.BOARD — 4 STAGES</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] text-xs font-bold">
            CORE &apos;26
          </span>
          <Win95WindowControls />
        </div>
      </div>

      <div className="bg-halftone-blue p-6 sm:p-10 relative overflow-hidden">
        {/* Decorative Pink Stars + Lime Connector Lines (matching insta-posts/core cover.png) */}
        <svg
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-24 pointer-events-none opacity-80"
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

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 relative z-10">
          <div>
            <span className="inline-block bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold shadow-retro mb-3">
              ✦ MEMBER_JOURNEY.MAP ✦
            </span>
            <h2 className="font-hero text-3xl sm:text-5xl text-white drop-shadow-[4px_4px_0px_#111111]">
              HOW <span className="text-secondary">HASHTAG</span> WORKS
            </h2>
          </div>
          <Link
            to="/team"
            className="win95-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-2 self-start md:self-auto"
          >
            MEET CORE &apos;26 <ArrowRight size={14} />
          </Link>
        </div>

        {/* 4 Tilted Evidence/Notebook Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 pt-3 relative z-10">
          {STAGES.map((item) => (
            <div
              key={item.stage}
              className={`bg-[#FFFDF5] border-2 border-[#111111] p-5 shadow-retro brutal-card hover:rotate-0 relative ${item.rotate}`}
            >
              {/* Tape / Star Pin at Top Center */}
              <div className="flex justify-center -mt-8 mb-3">
                <span
                  aria-hidden="true"
                  className={`w-7 h-7 ${item.pinBg} border-2 border-[#111111] shadow-retro flex items-center justify-center text-xs font-bold ${
                    item.pinBg === 'bg-primary' ? 'text-white' : 'text-text-primary'
                  }`}
                >
                  ★
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="bg-secondary text-[#111111] border border-[#111111] px-2 py-0.5 font-mono text-xs font-bold">
                  {item.stage}
                </span>
                <span className="font-mono text-xs font-bold text-[#111111]">
                  {item.tag}
                </span>
              </div>

              <h3 className="font-pixel text-lg text-[#111111] mb-2">{item.title}</h3>
              <p className="font-body text-[15px] sm:text-base text-[#111111] leading-relaxed mb-4">
                {item.desc}
              </p>

              <div className="pt-2 border-t border-[#111111]/20 font-mono text-xs font-bold text-primary">
                {item.next}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
