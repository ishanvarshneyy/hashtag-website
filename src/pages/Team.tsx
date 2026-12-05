import { useState, type ReactNode } from 'react'
import { Search, X } from 'lucide-react'
import { TEAM, DEPARTMENTS, TeamMember } from '../constants/data'
import { Win95WindowControls, useWindowCollectionState } from '../components/ui/Win95Controls'
import {
  AsteriskPinSticker,
  CodingInProgressSticker,
  CreatedToCreateSticker,
  CreativeTilesSticker,
  DocumentItSticker,
  DraggableSticker,
  HelloWorldSticker,
  PixelCursorSticker,
  PixelFolderSticker,
  PixelLightbulbSticker,
  RetroStampSticker,
  RoleHierarchySticker,
  SpreadsheetSticker,
  StarSticker,
  Win95StatusBar,
  getRoleTier,
} from '../components/ui/RetroStickers'

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const DEPT_STYLES: Record<
  string,
  {
    surface: string
    titleBg: string
    badgeBg: string
    ticker: string
    sticker: ReactNode
    secondarySticker: ReactNode
    topSticker: ReactNode
  }
> = {
  Leadership: {
    surface: 'bg-halftone-blue',
    titleBg: 'bg-primary text-white',
    badgeBg: 'bg-secondary text-[#111111]',
    ticker: 'CORE • LEADERSHIP • HASHTAG',
    sticker: <StarSticker color="pink" size={38} />,
    secondarySticker: <RetroStampSticker text="CORE '26" variant="lime" />,
    topSticker: <PixelCursorSticker />,
  },
  Technical: {
    surface: 'bg-halftone-red',
    titleBg: 'bg-[#B80F0A] text-white',
    badgeBg: 'bg-secondary text-[#111111]',
    ticker: '24/7 • TECH • WEBSITE • TEAM',
    sticker: <CodingInProgressSticker />,
    secondarySticker: <HelloWorldSticker />,
    topSticker: <PixelCursorSticker />,
  },
  Management: {
    surface: 'bg-halftone-lime',
    titleBg: 'bg-primary text-white',
    badgeBg: 'bg-tertiary text-[#111111]',
    ticker: '24/7 • MANAGEMENT • EVENTS • TEAM',
    sticker: <SpreadsheetSticker />,
    secondarySticker: <PixelFolderSticker />,
    topSticker: <StarSticker color="pink" size={34} />,
  },
  Graphics: {
    surface: 'bg-halftone-pink',
    titleBg: 'bg-tertiary text-[#111111]',
    badgeBg: 'bg-secondary text-[#111111]',
    ticker: '24/7 • GRAPHICS • LOCKEDIN • DESIGNS',
    sticker: <CreatedToCreateSticker />,
    secondarySticker: <CreativeTilesSticker />,
    topSticker: <StarSticker color="lime" size={34} />,
  },
  Content: {
    surface: 'bg-halftone-lime',
    titleBg: 'bg-primary text-white',
    badgeBg: 'bg-secondary text-[#111111]',
    ticker: '24/7 • CONTENT • EDITORIAL • TEAM',
    sticker: <DocumentItSticker />,
    secondarySticker: <PixelLightbulbSticker />,
    topSticker: <RetroStampSticker text="EDITORIAL" variant="pink" />,
  },
  'Social Media': {
    surface: 'bg-halftone-blue',
    titleBg: 'bg-tertiary text-[#111111]',
    badgeBg: 'bg-secondary text-[#111111]',
    ticker: '24/7 • SOCIALS • OUTREACH • TEAM',
    sticker: <CreativeTilesSticker />,
    secondarySticker: <StarSticker color="lime" size={36} />,
    topSticker: <PixelCursorSticker />,
  },
  Member: {
    surface: 'bg-halftone-pink',
    titleBg: 'bg-primary text-white',
    badgeBg: 'bg-secondary text-[#111111]',
    ticker: '24/7 • NEW • CREATIVE • MEMBERS',
    sticker: <PixelLightbulbSticker />,
    secondarySticker: <HelloWorldSticker />,
    topSticker: <StarSticker color="lime" size={34} />,
  },
}

function MemberRetroCard({
  member,
  badgeBg,
  serialIndex,
}: {
  member: TeamMember
  badgeBg: string
  serialIndex: number
}) {
  const isLongName = member.name.length > 15
  const roleTier = getRoleTier(member.title)
  const serialId = `#HT-${String(serialIndex + 1).padStart(2, '0')}`

  return (
    <div className="group bg-[#FFFDF5] border-2 border-[#111111] shadow-retro brutal-card flex flex-col justify-between overflow-hidden">
      {/* Digital ID Top Lanyard Slot + Serial Header */}
      <div className="bg-[#D4D0C8] border-b-2 border-[#111111] px-2.5 py-1.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold text-[#111111] tracking-wider">
          {serialId}
        </span>
        <span
          aria-hidden="true"
          className="w-10 h-2 bg-[#111111] rounded-full border border-[#808080]"
          title="ID Badge Slot"
        />
        <span className="font-mono text-[10px] font-bold text-primary uppercase">
          CORE&apos;26
        </span>
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between">
        <div>
          {/* Portrait Frame with Viewfinder Corner Brackets (inspired by insta-posts/president.png) */}
          <div className="relative aspect-square overflow-hidden border-2 border-[#111111] bg-[#E8E4D8] mb-3">
            <img
              src={member.avatarUrl}
              alt={member.name}
              className="w-full h-full object-cover object-[50%_18%] grayscale-[15%] contrast-[1.04] transition-all duration-150 group-hover:grayscale-0 group-hover:contrast-110"
              loading="lazy"
              decoding="async"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-primary/25 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
            />
            {/* Viewfinder Corner Brackets */}
            <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-secondary pointer-events-none" />
            <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-secondary pointer-events-none" />
            <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-secondary pointer-events-none" />
            <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-secondary pointer-events-none" />

            <RoleHierarchySticker
              roleTitle={member.title}
              className="absolute top-2 left-2"
            />
            {member.title !== 'Member' && (
              <span className="absolute top-2 right-2 pointer-events-none transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110">
                <AsteriskPinSticker color={roleTier.pinColor} size={20} />
              </span>
            )}
          </div>

          {/* Pixel Nameplate (no clipping on long names) */}
          <div className={`${badgeBg} border-2 border-[#111111] px-2.5 py-1.5 mb-2`}>
            <h3 className={`font-pixel leading-snug break-words ${isLongName ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'}`}>
              {member.name}
            </h3>
          </div>

          <p className="font-mono text-xs font-bold uppercase text-[#111111] mb-3">
            [ {member.title} ]
          </p>
        </div>

        {/* Social Links + Micro Barcode Strip */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-[#111111]/20">
          <div className="flex items-center gap-1.5">
            {member.social.github && (
              <a
                href={member.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} GitHub`}
                className="win95-btn p-1.5"
              >
                <GitHubIcon />
              </a>
            )}
            {member.social.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="win95-btn p-1.5"
              >
                <LinkedInIcon />
              </a>
            )}
            {member.social.instagram && (
              <a
                href={member.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} Instagram`}
                className="win95-btn p-1.5"
              >
                <InstagramIcon />
              </a>
            )}
          </div>
          {/* Decorative ID Barcode */}
          <div aria-hidden="true" className="flex items-center gap-[2px] h-4 opacity-70">
            <span className="w-[2px] h-full bg-[#111111]" />
            <span className="w-[1px] h-full bg-[#111111]" />
            <span className="w-[3px] h-full bg-[#111111]" />
            <span className="w-[1px] h-full bg-[#111111]" />
            <span className="w-[2px] h-full bg-[#111111]" />
            <span className="w-[2px] h-3 bg-[#111111]" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Team(): JSX.Element {
  const [selectedDept, setSelectedDept] = useState<string>('All')
  const [query, setQuery] = useState<string>('')
  const deptWins = useWindowCollectionState({ close: false })
  const normalizedQuery = query.trim().toLowerCase()

  const activeDepartments = DEPARTMENTS.filter((d) => d !== 'All').filter(
    (d) => selectedDept === 'All' || d === selectedDept
  )

  const hasAnyMatches = activeDepartments.some((dept) =>
    TEAM.some(
      (m) =>
        m.department === dept &&
        (!normalizedQuery ||
          m.name.toLowerCase().includes(normalizedQuery) ||
          m.title.toLowerCase().includes(normalizedQuery))
    )
  )

  return (
    <div className="w-full px-4 sm:px-6 py-5 sm:py-7 max-w-7xl mx-auto space-y-6 sm:space-y-7">
      {/* ── Hero Banner (Calm Cream with Coloured Title Bar) ── */}
      <section className="win95-window overflow-hidden">
        <div className="win95-titlebar bg-primary flex-shrink-0">
          <span className="truncate">MEET_THE_TEAM.EXE — DIRECTORY</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>{TEAM.length} MEMBERS</span>
          </div>
        </div>
        <div>
        <div className="relative bg-[#FFFDF5] p-5 sm:p-8 text-center border-b-2 border-[#111111] overflow-hidden">
          <DraggableSticker rotate={-10} className="hidden md:block absolute top-4 left-6 z-10">
            <StarSticker color="lime" size={38} />
          </DraggableSticker>
          <DraggableSticker rotate={8} className="hidden md:block absolute top-5 right-6 z-10">
            <RetroStampSticker text="CORE '26" variant="pink" />
          </DraggableSticker>
          <DraggableSticker rotate={-6} className="hidden md:block absolute bottom-4 left-10 z-10">
            <PixelFolderSticker />
          </DraggableSticker>
          <DraggableSticker rotate={6} className="hidden md:block absolute bottom-4 right-10 z-10">
            <PixelCursorSticker />
          </DraggableSticker>

          <span className="inline-block bg-secondary border-2 border-[#111111] px-3 py-0.5 font-mono text-xs font-bold uppercase shadow-retro mb-2.5">
            [ HASHTAG CORE &amp; LEADS ]
          </span>
          <h1 className="font-hero text-3xl sm:text-5xl text-primary drop-shadow-[3px_3px_0px_#111111] sm:drop-shadow-[4px_4px_0px_#111111]">
            MEET THE TEAM
          </h1>
          <p className="mt-2.5 sm:mt-3 max-w-2xl mx-auto font-body text-sm sm:text-[15px] text-[#111111] bg-white border-2 border-[#111111] px-4 py-2.5 shadow-retro">
            The developers, designers, writers, and organizers powering Hashtag Official at JIMS Greater Noida.
          </p>
        </div>

        {/* Search + Folder-Tab Department Filter */}
        <div className="bg-[#D4D0C8] p-3 sm:p-4 space-y-3">
          <div className="max-w-md mx-auto relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#111111]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search members by name or role..."
              aria-label="Search team members"
              className="w-full bg-white border-2 border-[#111111] pl-9 pr-9 py-2 font-mono text-xs sm:text-sm text-[#111111] shadow-win95-in outline-none focus:border-primary"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear team search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#111111] hover:text-accent-red cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="flex sm:flex-wrap items-center sm:justify-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept
              const count = dept === 'All' ? TEAM.length : TEAM.filter((m) => m.department === dept).length
              return (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-1.5 font-pixel text-xs uppercase border-2 border-[#111111] transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 ${
                    active
                      ? 'bg-secondary text-[#111111] shadow-retro -translate-y-0.5'
                      : 'bg-white text-[#111111] hover:bg-[#F5F0DC]'
                  }`}
                >
                  <span>{dept}</span>
                  <span className="font-mono text-[10px] opacity-80">({count})</span>
                </button>
              )
            })}
          </div>
        </div>
        </div>
      </section>

      {/* ── Department Windows ── */}
      <div className="space-y-12">
        {activeDepartments.map((dept) => {
          const members = TEAM.filter(
            (m) =>
              m.department === dept &&
              (!normalizedQuery ||
                m.name.toLowerCase().includes(normalizedQuery) ||
                m.title.toLowerCase().includes(normalizedQuery))
          )
          if (members.length === 0) return null
          const style = DEPT_STYLES[dept] || DEPT_STYLES.Member
          const deptWin = deptWins.getWindowProps(dept)

          return (
            <section key={dept} className={`win95-window overflow-hidden ${deptWin.windowClassName}`}>
              {/* Window Title Bar */}
              <div className={`win95-titlebar ${style.titleBg} flex-shrink-0`}>
                <span className="truncate">{dept.toUpperCase()} TEAM.DIR</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="font-mono text-xs">{members.length} FILES</span>
                  <Win95WindowControls
                    windowName={`${dept.toUpperCase()} TEAM.DIR`}
                    {...deptWin.controlsProps}
                  />
                </div>
              </div>

              {!deptWin.isMinimized && (
              <div className={deptWin.bodyClassName}>

              {/* Ticker Sub-bar */}
              <div className="bg-secondary border-b-2 border-[#111111] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#111111] flex items-center justify-between">
                <span>{style.ticker}</span>
                <span className="hidden sm:inline">http://www.{dept.replace(/\s+/g, '').toUpperCase()}.com/gallery/</span>
              </div>

              {/* Members Grid */}
              <div className={`relative ${style.surface} p-4 sm:p-6 lg:p-8 sm:pt-12 sm:pb-14`}>
                {/* Top-Right Department Sticker */}
                <DraggableSticker
                  rotate={dept === 'Content' || dept === 'Management' ? 7 : -7}
                  className="hidden lg:block absolute top-1.5 right-3 z-10"
                >
                  {style.topSticker}
                </DraggableSticker>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {members.map((member) => (
                    <MemberRetroCard
                      key={member.id || member.name}
                      member={member}
                      badgeBg={style.badgeBg}
                      serialIndex={TEAM.findIndex((t) => (t.id || t.name) === (member.id || member.name))}
                    />
                  ))}
                </div>

                {/* Department Signature Stickers (Bottom Left + Bottom Right) */}
                <DraggableSticker
                  rotate={-5}
                  className="hidden sm:block absolute bottom-3 left-5 z-10"
                >
                  {style.secondarySticker}
                </DraggableSticker>
                <DraggableSticker
                  rotate={dept === 'Content' || dept === 'Graphics' ? -6 : 5}
                  className="hidden sm:block absolute bottom-3 right-5 z-10"
                >
                  {style.sticker}
                </DraggableSticker>
              </div>
              </div>
              )}

              <Win95StatusBar
                left="File Saved"
                center={`${dept.toUpperCase()} • ${members.length} MEMBERS`}
                right="Internet"
              />
            </section>
          )
        })}
        {!hasAnyMatches && (
          <div className="win95-window bg-white p-8 text-center max-w-md mx-auto">
            <h2 className="font-pixel text-lg text-[#111111] mb-2">NO TEAM MEMBERS FOUND</h2>
            <p className="font-body text-[15px] text-[#111111] mb-4">
              Try a different search term or reset the division filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSelectedDept('All')
              }}
              className="btn-primary px-4 py-2 text-xs"
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
