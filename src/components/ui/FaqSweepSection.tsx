import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Win95WindowControls, useWindowState } from './Win95Controls'

const FAQ_ROWS = [
  {
    code: 'Q-01',
    question: 'WHO CAN JOIN HASHTAG OFFICIAL?',
    answer: 'Any JIMS Greater Noida student across B.Tech, BCA, MCA, or design/management tracks who wants to build, design, or organize.',
  },
  {
    code: 'Q-02',
    question: 'DO I NEED PRIOR CODING EXPERIENCE?',
    answer: 'Not required! Beginners start with hands-on workshops and pair up with Core leads during sprints, ideathons, and hackathons.',
  },
  {
    code: 'Q-03',
    question: 'WHICH TEAMS CAN I APPLY TO?',
    answer: 'Technical, Graphics & Video, Content, Social Media, and Event Management (plus PR & Outreach initiatives).',
  },
  {
    code: 'Q-04',
    question: 'ARE HASHTAG EVENTS FREE TO ATTEND?',
    answer: 'Yes—our internal workshops, coding jams, and campus events are built to stay accessible to students.',
  },
  {
    code: 'Q-05',
    question: 'HOW DO I APPLY OR GET UPDATES?',
    answer: 'Follow @hashtag.jemtec on Instagram for recruitment drives and event drops, or message us directly via CONTACT_US.EXE.',
  },
]

/**
 * Interactive Row Hover Sweep FAQ Accordion
 * Combines smooth 0.5s hover sweep with accessible expand/collapse state.
 */
export default function FaqSweepSection(): JSX.Element {
  const [openCodes, setOpenCodes] = useState<string[]>(['Q-01'])
  const faqWin = useWindowState(false, false, { maximize: false, close: false })

  const allOpen = openCodes.length === FAQ_ROWS.length

  const toggleRow = (code: string) => {
    setOpenCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    )
  }

  const toggleAll = () => {
    setOpenCodes(allOpen ? [] : FAQ_ROWS.map((r) => r.code))
  }

  return (
    <div className={`win95-window bg-[#FFFDF5] overflow-hidden ${faqWin.windowClassName}`}>
      <div className="win95-titlebar bg-[#111111] text-secondary flex-shrink-0">
        <span className="truncate">QUICK_INTEL.FAQ — SOCIETY GUIDE</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={toggleAll}
            className="hidden sm:inline-block bg-[#2B2B2B] hover:bg-secondary hover:text-[#111111] text-secondary border border-secondary/60 px-2 py-0.5 font-mono text-[10px] font-bold cursor-pointer transition-colors"
          >
            {allOpen ? 'COLLAPSE ALL' : 'EXPAND ALL'}
          </button>
          <span>{FAQ_ROWS.length} ENTRIES</span>
          <Win95WindowControls
            windowName="QUICK_INTEL.FAQ"
            {...faqWin.controlsProps}
          />
        </div>
      </div>

      {!faqWin.isMinimized && (
        <div className={`divide-y-2 divide-[#111111] ${faqWin.bodyClassName}`}>
          {FAQ_ROWS.map((row) => {
            const isOpen = openCodes.includes(row.code)
            return (
              <div
                key={row.code}
                className="group bg-[#FFFDF5] hover:bg-secondary transition-colors duration-500 ease-[cubic-bezier(0.5,0,0,1)]"
              >
                <button
                  type="button"
                  onClick={() => toggleRow(row.code)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-4 sm:px-8 sm:group-hover:px-12 py-4 sm:py-5 transition-all duration-500 ease-[cubic-bezier(0.5,0,0,1)] flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 bg-primary text-white group-hover:bg-[#111111] group-hover:text-secondary transition-colors flex-shrink-0">
                      {row.code}
                    </span>
                    <h3 className="font-pixel text-sm sm:text-base text-[#111111]">
                      {row.question}
                    </h3>
                  </div>
                  <span
                    className={`w-6 h-6 border-2 border-[#111111] bg-white flex items-center justify-center flex-shrink-0 shadow-win95 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-secondary' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown size={14} />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-8 sm:group-hover:px-12 pb-5 pt-0 transition-all duration-500 ease-[cubic-bezier(0.5,0,0,1)]">
                    <p className="font-body text-[15px] sm:text-base text-[#111111] leading-relaxed bg-white border-2 border-[#111111] px-4 py-3 shadow-win95-in max-w-4xl">
                      {row.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
