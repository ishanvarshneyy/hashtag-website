import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'

const SPREADS = [
  {
    id: 'cover',
    label: 'COVER: SOCIETY FIELD GUIDE',
    pageText: 'Page 1 of 3',
  },
  {
    id: 'spread',
    label: 'PAGES 01 & 02 // MANIFESTO & TRACKS',
    pageText: 'Pages 2–3 of 3',
  },
  {
    id: 'back',
    label: 'PAGE 03 // CODE OF CONDUCT',
    pageText: 'Page 4 of 4',
  },
]

/**
 * Interactive 3D Flipbook Society Zine / Handbook
 * Inspired by masoulen.com's 3D Participant Dossier,
 * styled to match Hashtag Official's insta-posts notebook & Win95 aesthetic.
 */
export default function FlipbookDossier(): JSX.Element {
  const [page, setPage] = useState(0)

  const prev = () => setPage((p) => Math.max(0, p - 1))
  const next = () => setPage((p) => Math.min(SPREADS.length - 1, p + 1))

  return (
    <div className="win95-window bg-[#FFFDF5] overflow-hidden">
      <div className="win95-titlebar bg-tertiary text-text-primary">
        <span className="flex items-center gap-2">
          <BookOpen size={14} />
          HASHTAG_HANDBOOK.ZINE — INTERACTIVE DOSSIER
        </span>
        <span className="bg-secondary text-[#111111] px-2 py-0.5 border border-[#111111] text-[10px] font-bold">
          {SPREADS[page].pageText}
        </span>
      </div>

      <div className="p-5 sm:p-8 bg-halftone-blue">
        {/* Status Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <span className="bg-[#111111] text-secondary border border-secondary px-3 py-1 font-mono text-[11px] font-bold">
            • {SPREADS[page].label}
          </span>
          <span className="font-mono text-[11px] text-white/85">
            CLICK ARROWS OR DOTS TO FLIP PAGES
          </span>
        </div>

        {/* 3D Book Stage */}
        <div className="min-h-[340px] flex items-center justify-center perspective-[1200px]">
          <AnimatePresence mode="wait">
            {page === 0 && (
              <motion.div
                key="cover"
                initial={{ rotateY: -18, opacity: 0, scale: 0.96 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: 18, opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-sm bg-[#111111] text-white border-4 border-secondary p-7 shadow-retro-lg text-center flex flex-col items-center justify-between min-h-[320px]"
              >
                <span className="bg-tertiary text-[#111111] border border-white px-3 py-1 font-mono text-[10px] font-bold tracking-widest">
                  JIMS GREATER NOIDA // EST. 2021
                </span>

                <div className="my-6">
                  <Sparkles size={28} className="text-secondary mx-auto mb-3" />
                  <h3 className="font-hero text-3xl text-secondary tracking-wide">
                    #HASHTAG
                  </h3>
                  <p className="font-pixel text-xs text-tertiary mt-2">
                    OFFICIAL MEMBER HANDBOOK
                  </p>
                </div>

                <button
                  type="button"
                  onClick={next}
                  className="bg-secondary text-[#111111] border-2 border-[#111111] px-5 py-2 font-pixel text-xs shadow-retro hover:bg-white transition-colors cursor-pointer"
                >
                  OPEN DOSSIER →
                </button>
              </motion.div>
            )}

            {page === 1 && (
              <motion.div
                key="spread"
                initial={{ rotateX: 8, opacity: 0, scale: 0.97 }}
                animate={{ rotateX: 0, opacity: 1, scale: 1 }}
                exit={{ rotateX: -8, opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 border-4 border-[#111111] shadow-retro-lg overflow-hidden"
              >
                {/* Left Page */}
                <div className="bg-notebook p-6 border-b-2 md:border-b-0 md:border-r-4 border-[#111111] space-y-3">
                  <span className="inline-block bg-primary text-white px-2 py-0.5 font-mono text-[10px] font-bold">
                    01 / SOCIETY MANIFESTO
                  </span>
                  <h4 className="font-pixel text-lg text-[#111111]">
                    BUILD. DESIGN. LEAD.
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-[#2B2B2B] leading-relaxed">
                    Hashtag Official is JIMS Greater Noida&apos;s student-run tech collective. We learn by{' '}
                    <span className="bg-secondary px-1 font-bold">shipping real projects</span>, hosting
                    campus-wide hackathons, and mentoring peers across code and design.
                  </p>
                  <div className="pt-2 font-mono text-[11px] font-bold text-tertiary-ink">
                    ★ NO GATEKEEPING — ALL BRANCHES WELCOME
                  </div>
                </div>

                {/* Right Page */}
                <div className="bg-notebook p-6 space-y-3">
                  <span className="inline-block bg-tertiary text-[#111111] px-2 py-0.5 font-mono text-[10px] font-bold">
                    02 / CORE DIVISIONS
                  </span>
                  <h4 className="font-pixel text-lg text-[#111111]">
                    WHERE YOU FIT IN
                  </h4>
                  <ul className="space-y-2 font-mono text-xs text-[#111111]">
                    <li className="bg-secondary/70 px-2 py-1 border border-[#111111]">
                      • TECHNICAL — Web, App, AI &amp; Open Source
                    </li>
                    <li className="bg-white px-2 py-1 border border-[#111111]">
                      • GRAPHICS &amp; VIDEO — Visuals, Motion &amp; Reels
                    </li>
                    <li className="bg-white px-2 py-1 border border-[#111111]">
                      • CONTENT &amp; PR — Blogs, Outreach &amp; Sponsors
                    </li>
                    <li className="bg-white px-2 py-1 border border-[#111111]">
                      • MANAGEMENT — Event Ops &amp; Stage Control
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}

            {page === 2 && (
              <motion.div
                key="back"
                initial={{ rotateY: 18, opacity: 0, scale: 0.96 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                exit={{ rotateY: -18, opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-md bg-notebook border-4 border-[#111111] p-7 shadow-retro-lg space-y-4"
              >
                <span className="inline-block bg-secondary text-[#111111] border border-[#111111] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                  03 / CANONICAL DIRECTIVES
                </span>
                <h4 className="font-pixel text-xl text-[#111111]">
                  HACKATHON &amp; LAB ETHOS
                </h4>
                <p className="font-body text-xs sm:text-sm text-[#2B2B2B] leading-relaxed">
                  Collaborate respectfully, credit open-source work, ship something demoable before
                  the clock hits zero, and always help a teammate debug.
                </p>
                <button
                  type="button"
                  onClick={() => setPage(0)}
                  className="bg-tertiary text-text-primary border-2 border-[#111111] px-4 py-1.5 font-pixel text-xs shadow-retro hover:bg-primary hover:text-white transition-colors cursor-pointer"
                >
                  ← FLIP TO COVER
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            disabled={page === 0}
            className="win95-btn px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1 disabled:bg-bg-top disabled:text-text-muted disabled:cursor-not-allowed"
          >
            <ChevronLeft size={14} /> PREV
          </button>

          <div className="flex items-center gap-2">
            {SPREADS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={s.label}
                onClick={() => setPage(idx)}
                className={`w-3.5 h-3.5 border-2 border-[#111111] transition-transform cursor-pointer ${
                  page === idx ? 'bg-secondary scale-125' : 'bg-white/80 hover:bg-tertiary'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            disabled={page === SPREADS.length - 1}
            className="win95-btn px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1 disabled:bg-bg-top disabled:text-text-muted disabled:cursor-not-allowed"
          >
            NEXT <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
