import { useState } from 'react'
import { Mail, Search, X } from 'lucide-react'
import {
  AsteriskPinSticker,
  DraggableSticker,
  PixelCursorSticker,
  PixelFolderSticker,
  RetroStampSticker,
  RoleHierarchySticker,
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

interface AlumniMember {
  name: string
  role: string
  batch: '2025' | '2024' | '2023'
  photo: string
  social?: { github?: string; linkedin?: string; instagram?: string }
  email?: string
  linkedin?: string
}

const BATCH_FILTERS = ['All', '2025', '2024', '2023'] as const
type BatchFilter = (typeof BATCH_FILTERS)[number]

const ALUMNI: AlumniMember[] = [
  {
    name: 'Asmit Kumar Roy',
    role: 'President',
    batch: '2025',
    photo: '/images/Alumni/Asmit.png',
    social: {
      github: 'https://github.com/asmitkumarroy',
      linkedin: 'https://www.linkedin.com/in/asmit-kumar-roy',
      instagram: 'https://www.instagram.com/_asmit_2304',
    },
  },
  {
    name: 'Neelesh Kumar',
    role: 'Vice-President',
    batch: '2025',
    photo: '/images/Alumni/Neelesh.png',
    social: {
      github: 'https://github.com/neeleshkr22',
      linkedin: 'https://www.linkedin.com/in/neelesh-kumar-rana/',
      instagram: 'https://www.instagram.com/i.neeleshk',
    },
  },
  {
    name: 'Akshat Tyagi',
    role: 'Secretary',
    batch: '2025',
    photo: '/images/Alumni/Akshat_Tyagi.png',
    social: {
      github: 'https://github.com/DastroG/',
      instagram: 'https://www.instagram.com/akshattyagi_17/',
    },
  },
  {
    name: 'Kangna Shrivastava',
    role: 'Treasurer',
    batch: '2025',
    photo: '/images/Alumni/Kangna.png',
    social: {
      github: 'https://github.com/KangnaShrivastva',
      linkedin: 'http://www.linkedin.com/in/kangna-shrivastva-9b542523a',
      instagram: 'https://www.instagram.com/kangnaa._?igsh=MWVuNmcwMzFtMzc0aw==',
    },
  },
  {
    name: 'Rishabh Verma',
    role: 'Deputy Head',
    batch: '2025',
    photo: '/images/Alumni/Rishabh.png',
    social: {
      github: 'https://github.com/RishabhV28',
      linkedin: 'https://www.linkedin.com/in/rishabh-verma-9a4997262/',
      instagram: 'https://www.instagram.com/wh0.zip__',
    },
  },
  {
    name: 'Alok Kumar Jha',
    role: 'Head',
    batch: '2025',
    photo: '/images/Alumni/Alok.png',
    social: {
      github: 'https://github.com/alokjha099',
      linkedin: 'https://www.linkedin.com/in/alok-kumar-jha-3521a1265',
      instagram: 'https://www.instagram.com/alokjha245',
    },
  },
  {
    name: 'Harsh Naagar',
    role: 'Co-Head',
    batch: '2025',
    photo: '/images/Alumni/Harsh.png',
    social: {
      github: 'https://github.com/HarshNaagar77',
      linkedin: 'https://www.linkedin.com/in/harsh-naagar-a4b5b8207',
      instagram: 'https://www.instagram.com/hnaagar04',
    },
  },
  {
    name: 'Sanskriti Bishnoi',
    role: 'Head',
    batch: '2025',
    photo: '/images/Alumni/Sanskriti.png',
    social: {
      github: 'https://github.com/Sanskriti-Vishnoi',
      linkedin: 'https://www.linkedin.com/in/sanskriti-vishnoi-00866926a',
      instagram: 'https://www.instagram.com/sanskriti_bishnoi/',
    },
  },
  { name: 'Nishit Mehta', role: 'Application Engineer @Quadrafort', batch: '2024', photo: '/images/Alumni/Nishit.png', linkedin: 'https://linkedin.com/in/nishit' },
  { name: 'Manav Sharma', role: 'Software Engineer @ Irdeto', batch: '2024', photo: '/images/Alumni/Manav.jpeg', linkedin: 'https://linkedin.com/in/manav' },
  { name: 'Agamjot Singh', role: 'Full Stack Developer @ Mojo Web', batch: '2024', photo: '/images/Alumni/Agamjot.jpg', linkedin: 'https://linkedin.com/in/agamjot' },
  { name: 'Divyanshu S', role: 'Founder @2ByteCode', batch: '2024', photo: '/images/Alumni/Divyanshu.jpeg', linkedin: 'https://linkedin.com/in/divyanshu' },
  { name: 'Satyajeet Sau', role: 'Engineer @IUS Digital Solutions', batch: '2024', photo: '/images/Alumni/satya.jpg', linkedin: 'https://linkedin.com/in/satyajeet' },
  { name: 'Mayank Pruthi', role: 'Frontend Dev @White Light IT', batch: '2024', photo: '/images/Alumni/Mayank.jpg', linkedin: 'https://linkedin.com/in/mayank' },
  { name: 'Mehul Anand', role: 'Intern @IIT Delhi', batch: '2023', photo: '/images/Alumni/Mehul.jpeg', linkedin: 'https://linkedin.com/in/mehul' },
  { name: 'Harsh Nainwaya', role: 'Intern @BirchStreet Systems', batch: '2023', photo: '/images/Alumni/Harsh_Nainwaya.jpg', linkedin: 'https://linkedin.com/in/harsh' },
  { name: 'Tanuja Pujari', role: 'Ex Software Dev Intern @SUEZ', batch: '2023', photo: '/images/Alumni/Tanuja.jpg', linkedin: 'https://linkedin.com/in/tanuja' },
  { name: 'Charu Aggarwal', role: 'System Engineer @TCS', batch: '2023', photo: '/images/Alumni/charu.jpeg', linkedin: 'https://linkedin.com/in/charu' },
  { name: 'Nikhil Aswal', role: 'Frontend Dev @Staar Payout', batch: '2023', photo: '/images/Alumni/Nikhil.jpg', linkedin: 'https://linkedin.com/in/nikhil' },
  { name: 'Kunal Singh', role: 'Tech Intern @ Spay India', batch: '2023', photo: '/images/Alumni/Kunal.jpg', linkedin: 'https://linkedin.com/in/kunal' },
]

export default function Alumni(): JSX.Element {
  const [batchFilter, setBatchFilter] = useState<BatchFilter>('All')
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()

  const filteredAlumni = ALUMNI.filter((person) => {
    const matchesBatch = batchFilter === 'All' || person.batch === batchFilter
    const matchesQuery =
      !normalizedQuery ||
      person.name.toLowerCase().includes(normalizedQuery) ||
      person.role.toLowerCase().includes(normalizedQuery)
    return matchesBatch && matchesQuery
  })

  return (
    <div className="w-full px-4 sm:px-6 py-5 sm:py-7 max-w-7xl mx-auto space-y-6 sm:space-y-7">
      {/* Hero (Calm Cream with Coloured Title Bar) */}
      <section className="win95-window overflow-hidden">
        <div className="win95-titlebar bg-primary flex-shrink-0">
          <span className="truncate">ALUMNI_ARCHIVE.EXE</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>{filteredAlumni.length} / {ALUMNI.length} RECORDS</span>
          </div>
        </div>
        <div>
        <div className="relative bg-[#FFFDF5] text-[#111111] p-5 sm:p-8 text-center border-b-2 border-[#111111] overflow-hidden">
          <DraggableSticker rotate={-8} className="hidden md:block absolute top-4 left-6 z-10">
            <StarSticker color="pink" size={36} />
          </DraggableSticker>
          <DraggableSticker rotate={7} className="hidden md:block absolute top-5 right-6 z-10">
            <RetroStampSticker text="HALL OF FAME" variant="lime" />
          </DraggableSticker>
          <DraggableSticker rotate={-5} className="hidden md:block absolute bottom-4 left-10 z-10">
            <PixelFolderSticker />
          </DraggableSticker>
          <DraggableSticker rotate={6} className="hidden md:block absolute bottom-4 right-10 z-10">
            <PixelCursorSticker />
          </DraggableSticker>

          <span className="inline-block bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-0.5 font-mono text-xs font-bold uppercase shadow-retro mb-2.5">
            [ HALL OF FAME ]
          </span>
          <h1 className="font-hero text-3xl sm:text-5xl text-primary drop-shadow-[3px_3px_0px_#111111] sm:drop-shadow-[4px_4px_0px_#111111]">
            OUR ALUMNI
          </h1>
          <p className="mt-2.5 sm:mt-3 max-w-2xl mx-auto font-body text-sm sm:text-[15px] bg-white text-[#111111] border-2 border-[#111111] px-4 py-2.5 shadow-retro">
            The builders and past Core leaders who shaped Hashtag — now engineering, designing, and founding across the tech industry.
          </p>
        </div>

        {/* Search + Batch Year Filter */}
        <div className="bg-[#D4D0C8] p-3 sm:p-4 space-y-3">
          <div className="max-w-md mx-auto relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#111111]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search alumni by name or role..."
              aria-label="Search alumni"
              className="w-full bg-white border-2 border-[#111111] pl-9 pr-9 py-2 font-mono text-xs sm:text-sm text-[#111111] shadow-win95-in outline-none focus:border-primary"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear alumni search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#111111] hover:text-accent-red cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="flex sm:flex-wrap items-center sm:justify-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {BATCH_FILTERS.map((batch) => {
              const active = batchFilter === batch
              return (
                <button
                  key={batch}
                  type="button"
                  onClick={() => setBatchFilter(batch)}
                  className={`px-3.5 py-1.5 font-pixel text-xs uppercase border-2 border-[#111111] transition-all cursor-pointer whitespace-nowrap flex-shrink-0 ${
                    active
                      ? 'bg-secondary text-[#111111] shadow-retro -translate-y-0.5'
                      : 'bg-white text-[#111111] hover:bg-[#F5F0DC]'
                  }`}
                >
                  {batch === 'All' ? 'ALL BATCHES' : `BATCH '${batch.slice(2)}`}
                </button>
              )
            })}
          </div>
        </div>
        </div>
      </section>

      {/* Grid */}
      <section className="win95-window bg-notebook overflow-hidden">
        <div className="relative p-4 sm:p-6 lg:p-8 sm:pb-12">
        {filteredAlumni.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredAlumni.map((person, idx) => {
              const isLongName = person.name.length > 15
              const serialId = `#AL-${String(idx + 1).padStart(2, '0')}`
              return (
                <div
                  key={person.name}
                  className="group bg-[#FFFDF5] border-2 border-[#111111] shadow-retro brutal-card flex flex-col justify-between overflow-hidden"
                >
                  <div className="bg-[#D4D0C8] border-b-2 border-[#111111] px-2.5 py-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[#111111] tracking-wider">
                      {serialId}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-10 h-2 bg-[#111111] rounded-full border border-[#808080]"
                    />
                    <span className="font-mono text-[10px] font-bold text-primary uppercase">
                      BATCH &apos;{person.batch.slice(2)}
                    </span>
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-square overflow-hidden border-2 border-[#111111] bg-[#E8E4D8] mb-3">
                      <img
                        src={person.photo}
                        alt={person.name}
                        className="w-full h-full object-cover object-[50%_18%] grayscale-[15%] contrast-[1.04] transition-all duration-150 group-hover:grayscale-0 group-hover:contrast-110"
                        loading="lazy"
                        decoding="async"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-primary/25 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
                      />
                      <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-secondary pointer-events-none" />
                      <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-secondary pointer-events-none" />
                      <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-secondary pointer-events-none" />
                      <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-secondary pointer-events-none" />
                      <RoleHierarchySticker
                        roleTitle={person.role}
                        isAlumni
                        className="absolute top-2 left-2"
                      />
                      <span className="absolute bottom-2 right-2 pointer-events-none transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110">
                        <AsteriskPinSticker color={getRoleTier(person.role, true).pinColor} size={18} />
                      </span>
                    </div>
                    <div
                      className={`border-2 border-[#111111] px-2.5 py-1.5 mb-2 ${
                        idx % 3 === 0
                          ? 'bg-secondary text-[#111111]'
                          : idx % 3 === 1
                          ? 'bg-primary text-white'
                          : 'bg-tertiary text-[#111111]'
                      }`}
                    >
                      <h3 className={`font-pixel leading-snug break-words ${isLongName ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'}`}>
                        {person.name}
                      </h3>
                    </div>
                    <p className="font-mono text-xs font-bold text-[#111111] mb-3">{person.role}</p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-[#111111]/20">
                    <div className="flex items-center gap-1.5">
                    {person.social?.github && (
                      <a href={person.social.github} target="_blank" rel="noopener noreferrer" className="win95-btn p-1.5" aria-label={`${person.name} GitHub`}>
                        <GitHubIcon />
                      </a>
                    )}
                    {(person.social?.linkedin || person.linkedin) && (
                      <a href={person.social?.linkedin || person.linkedin} target="_blank" rel="noopener noreferrer" className="win95-btn p-1.5" aria-label={`${person.name} LinkedIn`}>
                        <LinkedInIcon />
                      </a>
                    )}
                    {person.social?.instagram && (
                      <a href={person.social.instagram} target="_blank" rel="noopener noreferrer" className="win95-btn p-1.5" aria-label={`${person.name} Instagram`}>
                        <InstagramIcon />
                      </a>
                    )}
                    {person.email && (
                      <a href={`mailto:${person.email}`} className="win95-btn p-1.5" aria-label={`Email ${person.name}`}>
                        <Mail size={14} />
                      </a>
                    )}
                    </div>
                    <div aria-hidden="true" className="flex items-center gap-[2px] h-4 opacity-70">
                      <span className="w-[2px] h-full bg-[#111111]" />
                      <span className="w-[1px] h-full bg-[#111111]" />
                      <span className="w-[3px] h-full bg-[#111111]" />
                      <span className="w-[1px] h-full bg-[#111111]" />
                      <span className="w-[2px] h-full bg-[#111111]" />
                    </div>
                  </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="bg-white border-2 border-[#111111] p-8 text-center max-w-md mx-auto shadow-retro">
            <h2 className="font-pixel text-lg text-[#111111] mb-2">NO ALUMNI MATCHED</h2>
            <p className="font-body text-[15px] text-[#111111] mb-4">
              Try a different search query or switch the batch filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setBatchFilter('All')
              }}
              className="btn-primary px-4 py-2 text-xs"
            >
              RESET FILTERS
            </button>
          </div>
        )}
        <DraggableSticker rotate={-5} className="hidden sm:block absolute bottom-3 left-6 z-10">
          <RetroStampSticker text="BATCH '23–'25" variant="blue" />
        </DraggableSticker>
        <DraggableSticker rotate={8} className="hidden sm:block absolute bottom-3 right-6 z-10">
          <StarSticker color="lime" size={34} />
        </DraggableSticker>
        </div>

        <Win95StatusBar
          left="File Saved"
          center={`ALUMNI ARCHIVE • ${filteredAlumni.length} RECORDS`}
          right="Internet"
        />
      </section>
    </div>
  )
}
