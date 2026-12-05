import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MILESTONES, ABOUT_CONTENT, JIMS_RELATION } from '../constants/data'
import { Win95WindowControls } from '../components/ui/Win95Controls'
import {
  DraggableSticker,
  PixelCursorSticker,
  PixelFolderSticker,
  PixelLightbulbSticker,
  RetroStampSticker,
  StarSticker,
  Win95StatusBar,
} from '../components/ui/RetroStickers'

const VALUES = [
  {
    title: 'Learn Together',
    desc: 'Workshops, seminars, and peer learning. Knowledge grows when shared — we believe in collaborative growth.',
    stat: '20+ workshops hosted',
    quote: 'Knowledge shared is knowledge multiplied.',
    bg: 'bg-secondary text-[#111111]',
  },
  {
    title: 'Lead with Purpose',
    desc: "We don't just participate — we organize, lead, and inspire. Every member is a potential leader.",
    stat: '20+ members leading',
    quote: 'Every builder started as a beginner.',
    bg: 'bg-primary text-white',
  },
]

const SPONSORS = [
  { name: 'Microsoft Azure', image: '/images/Sponsors/Microsoft Azure.png' },
  { name: 'AZD', image: '/images/Sponsors/AZD.png' },
  { name: 'Reskilll', image: '/images/Sponsors/Reskill.png' },
  { name: 'Softmart', image: '/images/Sponsors/Softmart solutions_title sponser 1.png' },
  { name: 'Physics Wallah', image: '/images/Sponsors/Physics wallah.png' },
  { name: 'Finlatics', image: '/images/Sponsors/Finlatics.png' },
  { name: 'Click a Diet', image: '/images/Sponsors/clickadiet.png' },
  { name: 'Genesis', image: '/images/Sponsors/genesis.png' },
  { name: 'Interview Buddy', image: '/images/Sponsors/interview buddy.png' },
  { name: 'LinkedOut', image: '/images/Sponsors/LinkedOut_Bg_removed.png' },
  { name: 'Julep AI', image: '/images/Sponsors/julep.png' },
  { name: 'Events Info', image: '/images/Sponsors/Events Info.png' },
  { name: 'Give My Certificates', image: '/images/Sponsors/Givemycert.png' },
  { name: 'Advertising Point Line', image: '/images/Sponsors/adv point line.png' },
  { name: "Meraj's Creatives", image: "/images/Sponsors/meraj's creatives.png" },
  { name: 'Navras Jemtec', image: '/images/Sponsors/NAVRAS LOGO (Original).png' },
  { name: '.xyz Domain Registry', image: '/images/Sponsors/.xyz.png' },
]

export default function About(): JSX.Element {
  return (
    <div className="w-full px-3 sm:px-6 py-5 sm:py-8 space-y-8 sm:space-y-12 max-w-7xl mx-auto">
      {/* ── Hero Window ── */}
      <section className="win95-window overflow-hidden">
        <div className="win95-titlebar bg-primary">
          <span className="truncate">ABOUT_HASHTAG.TXT — Notepad</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>READ-ONLY</span>
            <Win95WindowControls />
          </div>
        </div>
        <div className="relative p-5 sm:p-10 bg-[#FFFDF5] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <span className="inline-block bg-secondary border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold uppercase shadow-retro mb-3 sm:mb-4">
                [ OUR STORY ]
              </span>
              <h1 className="font-hero text-4xl sm:text-6xl text-primary drop-shadow-[3px_3px_0px_#111111] sm:drop-shadow-[4px_4px_0px_#111111]">
                ABOUT HASHTAG
              </h1>
              <p className="mt-4 font-body text-base sm:text-lg text-[#111111] bg-white border-2 border-[#111111] p-4 sm:p-5 shadow-retro leading-relaxed whitespace-pre-line">
                {ABOUT_CONTENT}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="win95-window bg-[#111111] text-white overflow-hidden">
                <div className="win95-titlebar bg-tertiary text-[#111111]">
                  <span>SOCIETY_SPECS.INI</span>
                  <Win95WindowControls />
                </div>
                <div className="p-4 font-mono text-xs space-y-2.5">
                  <div className="flex items-center justify-between border-b border-white/15 pb-1.5">
                    <span className="text-[#D4D0C8]">ESTABLISHED</span>
                    <span className="text-secondary font-bold">2019</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-1.5">
                    <span className="text-[#D4D0C8]">CAMPUS</span>
                    <span className="text-white font-bold">JIMS GREATER NOIDA</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-1.5">
                    <span className="text-[#D4D0C8]">DIVISIONS</span>
                    <span className="text-secondary font-bold">7 TRACKS</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#D4D0C8]">PARTNERS</span>
                    <span className="text-tertiary font-bold">{SPONSORS.length}+ BRANDS</span>
                  </div>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <Link to="/events" className="btn-primary px-3 py-2 text-[11px] flex-1">
                      EVENTS <ArrowRight size={12} />
                    </Link>
                    <Link to="/team" className="win95-btn px-3 py-2 text-[11px] font-bold flex-1 text-center">
                      MEET TEAM
                    </Link>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex items-center justify-end gap-3 pt-1">
                <DraggableSticker rotate={8}>
                  <RetroStampSticker text="EST. JIMS GN" variant="pink" />
                </DraggableSticker>
                <DraggableSticker rotate={-8}>
                  <StarSticker color="lime" size={34} />
                </DraggableSticker>
                <DraggableSticker rotate={5}>
                  <PixelCursorSticker />
                </DraggableSticker>
              </div>
            </div>
          </div>
        </div>
        <Win95StatusBar
          left="File Saved"
          center="ABOUT HASHTAG • JIMS GREATER NOIDA"
          right="Internet"
        />
      </section>

      {/* ── Mission & Vision ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="win95-window bg-primary text-white p-6 sm:p-8"
        >
          <span className="inline-block bg-secondary text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold mb-4">
            MISSION.EXE
          </span>
          <h2 className="font-pixel text-2xl sm:text-3xl mb-3">Bridge Learning &amp; Industry</h2>
          <p className="font-body text-sm sm:text-base leading-relaxed opacity-95">
            Empowering students to build real-world projects, host exciting hackathons, and foster a thriving community of tech enthusiasts at JIMS Greater Noida.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="win95-window bg-tertiary text-[#111111] p-6 sm:p-8"
        >
          <span className="inline-block bg-white text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold mb-4">
            VISION.EXE
          </span>
          <h2 className="font-pixel text-2xl sm:text-3xl mb-3">Cultivate Future Builders</h2>
          <p className="font-body text-sm sm:text-base leading-relaxed opacity-95">
            Building an inclusive, hands-on technical culture where every student can learn modern tools, collaborate across disciplines, and lead with confidence.
          </p>
        </motion.div>
      </section>

      {/* ── Our Values ── */}
      <section>
        <div className="mb-8">
          <span className="inline-block bg-secondary border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold shadow-retro mb-3">
            CORE_VALUES
          </span>
          <h2 className="font-pixel text-3xl sm:text-5xl text-[#111111]">
            OUR <span className="text-primary">VALUES</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VALUES.map((v) => (
            <div key={v.title} className={`win95-window ${v.bg} p-6 sm:p-8 flex flex-col justify-between`}>
              <div>
                <span className="inline-block bg-white text-[#111111] border-2 border-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold mb-4">
                  {v.stat}
                </span>
                <h3 className="font-pixel text-2xl mb-3">{v.title}</h3>
                <p className="font-body text-sm sm:text-base leading-relaxed mb-6">{v.desc}</p>
              </div>
              <p className="font-mono text-xs italic border-t-2 border-[#111111]/30 pt-3">
                &ldquo;{v.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Milestones Timeline ── */}
      <section className="win95-window bg-notebook overflow-hidden">
        <div className="win95-titlebar bg-primary">
          <span className="truncate">MILESTONES_LOG.DIR</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>{MILESTONES.length} ENTRIES</span>
            <Win95WindowControls />
          </div>
        </div>
        <div className="relative p-6 sm:p-10">
          <DraggableSticker rotate={6} className="hidden sm:block absolute top-6 right-8 z-10">
            <PixelLightbulbSticker />
          </DraggableSticker>
          <h2 className="font-pixel text-3xl sm:text-4xl text-[#111111] mb-8">
            OUR <span className="text-tertiary-ink">JOURNEY</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MILESTONES.map((m, idx) => (
              <div
                key={`${m.year}-${m.title}`}
                className="bg-white border-2 border-[#111111] p-5 shadow-retro flex gap-4 items-start"
              >
                <div
                  className={`px-3 py-1.5 border-2 border-[#111111] font-pixel text-sm flex-shrink-0 ${
                    idx % 2 === 0 ? 'bg-secondary text-[#111111]' : 'bg-primary text-white'
                  }`}
                >
                  {m.year}
                </div>
                <div>
                  <h3 className="font-pixel text-base sm:text-lg text-[#111111] mb-1">{m.title}</h3>
                  <p className="font-body text-sm text-[#2B2B2B] leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Win95StatusBar
          left="File Saved"
          center={`MILESTONES • ${MILESTONES.length} ENTRIES`}
          right="Internet"
        />
      </section>

      {/* ── JIMS Relation ── */}
      <section className="win95-window bg-halftone-blue text-white p-6 sm:p-10">
        <span className="inline-block bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold mb-4">
          INSTITUTE PARTNER
        </span>
        <h2 className="font-pixel text-2xl sm:text-4xl mb-4">JIMS GREATER NOIDA × HASHTAG</h2>
        <p className="font-body text-sm sm:text-base leading-relaxed max-w-4xl opacity-95">
          {JIMS_RELATION}
        </p>
      </section>

      {/* ── Sponsors ── */}
      <section className="win95-window bg-white overflow-hidden">
        <div className="win95-titlebar bg-tertiary text-[#111111]">
          <span className="truncate">SPONSORS_AND_PARTNERS.FOLDER</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>{SPONSORS.length} LOGOS</span>
            <Win95WindowControls />
          </div>
        </div>
        <div className="relative p-6 sm:p-8 sm:pb-12 bg-[#F5F0DC]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {SPONSORS.map((s) => (
              <div
                key={s.name}
                className={`${
                  s.name === 'Genesis' ? 'bg-[#111111] text-white' : 'bg-white text-[#2B2B2B]'
                } border-2 border-[#111111] p-3 shadow-retro flex flex-col items-center justify-center gap-2 hover:-translate-y-0.5 transition-transform`}
              >
                <img
                  src={s.image}
                  alt={s.name}
                  className="h-10 w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <span className="font-mono text-xs font-bold text-center truncate w-full">
                  {s.name}
                </span>
              </div>
            ))}
          </div>
          <DraggableSticker rotate={-5} className="hidden sm:block absolute bottom-3 right-6 z-10">
            <PixelFolderSticker />
          </DraggableSticker>
        </div>
        <Win95StatusBar
          left="File Saved"
          center={`SPONSORS • ${SPONSORS.length} PARTNERS`}
          right="Internet"
        />
      </section>
    </div>
  )
}
