import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquareCode, X, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const INTEL_TIPS = [
  {
    tag: 'CORE_26 // INTEL',
    text: 'Welcome to Hashtag Official! We run hackathons, tech workshops, and design sprints at JIMS Greater Noida.',
    ctaLabel: 'EXPLORE EVENTS',
    ctaTo: '/events',
  },
  {
    tag: 'RECRUITMENT // OPEN',
    text: 'Interested in Technical, Graphics & Video, Content, PR, or Management? Check out our Team & Domains!',
    ctaLabel: 'MEET THE TEAM',
    ctaTo: '/team',
  },
  {
    tag: 'ARCHIVE // BLOGS',
    text: 'Read deep-dives, hackathon recaps, and developer guides written by Hashtag members.',
    ctaLabel: 'READ TECH BLOGS',
    ctaTo: '/blogs',
  },
]

/**
 * Interactive Win95 Mascot / Dialogue Popup
 * Inspired by masoulen.com's "Talk to the investigator" trigger,
 * styled to match Hashtag's insta-posts sticker & Win95 dialogue aesthetic.
 */
export default function HashtagBotPopup(): JSX.Element {
  const [open, setOpen] = useState(false)
  const [tipIndex, setTipIndex] = useState(0)

  const currentTip = INTEL_TIPS[tipIndex]

  const nextTip = () => {
    setTipIndex((prev) => (prev + 1) % INTEL_TIPS.length)
  }

  return (
    <div className="relative inline-block max-w-full">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex items-center gap-2 bg-[#111111] text-secondary border-2 border-[#111111] px-3 py-1.5 font-mono text-xs font-bold shadow-retro hover:bg-primary hover:text-white transition-colors cursor-pointer"
      >
        <MessageSquareCode size={14} className="text-tertiary group-hover:text-secondary transition-colors" />
        <span>ASK HASHTAG_BOT.EXE</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="win95-window bg-[#FFFDF5] w-72 sm:w-80 max-w-full mt-3 text-left z-30 relative mx-auto"
          >
            <div className="win95-titlebar bg-tertiary text-text-primary">
              <span className="text-[11px]">HASHTAG_BOT.EXE</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialogue"
                className="w-4 h-4 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center cursor-pointer"
              >
                <X size={10} />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <span className="inline-block bg-secondary text-[#111111] border border-[#111111] px-2 py-0.5 font-mono text-[10px] font-bold">
                {currentTip.tag}
              </span>
              <p className="font-body text-xs sm:text-sm text-[#111111] leading-relaxed">
                &ldquo;{currentTip.text}&rdquo;
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#111111]/20">
                <Link
                  to={currentTip.ctaTo}
                  className="font-pixel text-[11px] text-primary hover:text-tertiary-ink inline-flex items-center gap-1"
                >
                  {currentTip.ctaLabel} <ArrowRight size={11} />
                </Link>
                <button
                  type="button"
                  onClick={nextTip}
                  className="win95-btn px-2.5 py-1 text-[10px] font-bold"
                >
                  NEXT TIP →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
