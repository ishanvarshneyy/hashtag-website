import { Win95WindowControls } from './Win95Controls'

const FAQ_ROWS = [
  {
    code: 'Q-01',
    question: 'WHO CAN JOIN HASHTAG OFFICIAL?',
    answer: 'Any JIMS Greater Noida student across BCA, B.Tech, MCA, or design/management tracks who loves building or organizing.',
  },
  {
    code: 'Q-02',
    question: 'DO I NEED PRIOR CODING EXPERIENCE?',
    answer: 'No! Beginners start in hands-on workshops and pair up with Core leads during hackathons and design sprints.',
  },
  {
    code: 'Q-03',
    question: 'WHICH TEAMS CAN I APPLY TO?',
    answer: 'Technical, Graphics & Video, Content, Social Media, PR & Outreach, and Event Management.',
  },
  {
    code: 'Q-04',
    question: 'ARE HASHTAG EVENTS FREE TO ATTEND?',
    answer: 'Yes—our internal workshops, ideathons, and flagship campus hackathons are built to be accessible to students.',
  },
]

/**
 * Row Hover Sweep Section
 * Inspired by the-nocodeshader.hardikbhansali.com's testimonial row sweep:
 * 0.5s cubic-bezier(0.5, 0, 0, 1) background fill + horizontal padding indent on hover.
 */
export default function FaqSweepSection(): JSX.Element {
  return (
    <div className="win95-window bg-[#FFFDF5] overflow-hidden">
      <div className="win95-titlebar bg-[#111111] text-secondary">
        <span className="truncate">QUICK_INTEL.FAQ — SOCIETY GUIDE</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span>{FAQ_ROWS.length} ENTRIES</span>
          <Win95WindowControls />
        </div>
      </div>

      <div className="divide-y-2 divide-[#111111]">
        {FAQ_ROWS.map((row) => (
          <div
            key={row.code}
            className="group px-4 sm:px-8 py-4 sm:py-6 bg-[#FFFDF5] hover:bg-secondary sm:hover:px-14 transition-all duration-500 ease-[cubic-bezier(0.5,0,0,1)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline">
              <div className="md:col-span-5 flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold px-2 py-0.5 bg-primary text-white group-hover:bg-[#111111] group-hover:text-secondary transition-colors flex-shrink-0">
                  {row.code}
                </span>
                <h3 className="font-pixel text-sm sm:text-base text-[#111111]">
                  {row.question}
                </h3>
              </div>
              <p className="md:col-span-7 font-body text-[15px] sm:text-base text-[#111111] leading-relaxed">
                {row.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
