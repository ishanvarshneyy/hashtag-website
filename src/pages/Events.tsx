import { useEffect, useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Calendar, Clock, MapPin, Trophy, Users, Sparkles } from 'lucide-react'
import { EVENTS } from '../constants/data'
import { getEventExperience } from '../components/events/eventMeta'
import { useEventTransition } from '../components/events/EventTransitionContext'
import { Win95WindowControls } from '../components/ui/Win95Controls'
import {
  AsteriskPinSticker,
  CodingInProgressSticker,
  DraggableSticker,
  PixelCursorSticker,
  RetroStampSticker,
  StarSticker,
  Win95StatusBar,
} from '../components/ui/RetroStickers'
import '../styles/event-themes.css'
import '../styles/event-cards.css'

const STATUS_FILTERS = ['All', 'upcoming', 'past'] as const
type StatusFilter = (typeof STATUS_FILTERS)[number]

export default function Events(): JSX.Element {
  const [filter, setFilter] = useState<StatusFilter>('All')
  const { launchEvent } = useEventTransition()

  useEffect(() => {
    // Warm the event route so its entrance can start as soon as a card is opened.
    void import('./EventDetail').catch(() => undefined)
  }, [])

  const sortedEvents = [...EVENTS].sort((a, b) => {
    if (a.status === b.status) return 0
    return a.status === 'upcoming' ? -1 : 1
  })
  const upcomingCount = EVENTS.filter((ev) => ev.status === 'upcoming').length
  const filteredEvents = sortedEvents.filter((ev) =>
    filter === 'All' ? true : ev.status === filter
  )

  const handleLaunch = (
    e: MouseEvent<HTMLElement>,
    eventId: string,
    title: string
  ) => {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    const originX = e.clientX > 0 ? e.clientX : rect.left + rect.width / 2
    const originY = e.clientY > 0 ? e.clientY : rect.top + rect.height / 2
    launchEvent(eventId, title, originX, originY)
  }

  return (
    <div className="w-full px-3 sm:px-6 py-5 sm:py-8 max-w-7xl mx-auto space-y-8">
      {/* ── Hero Window (Calm Cream with Coloured Title Bar) ── */}
      <section className="win95-window overflow-hidden">
        <div className="win95-titlebar bg-tertiary text-[#111111]">
          <span className="truncate">EVENTS_DIRECTORY.EXE</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>{EVENTS.length} EVENTS</span>
            <Win95WindowControls />
          </div>
        </div>

        <div className="relative bg-[#FFFDF5] text-[#111111] p-5 sm:p-10 text-center border-b-2 border-[#111111] overflow-hidden">
          <DraggableSticker rotate={-9} className="hidden md:block absolute top-4 left-6 z-10">
            <StarSticker color="pink" size={38} />
          </DraggableSticker>
          <DraggableSticker rotate={7} className="hidden md:block absolute top-5 right-6 z-10">
            <RetroStampSticker text="FLAGSHIP" variant="lime" />
          </DraggableSticker>
          <DraggableSticker rotate={-5} className="hidden lg:block absolute bottom-4 left-8 z-10">
            <CodingInProgressSticker />
          </DraggableSticker>
          <DraggableSticker rotate={6} className="hidden md:block absolute bottom-4 right-10 z-10">
            <PixelCursorSticker />
          </DraggableSticker>

          <span className="inline-block bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold uppercase shadow-retro mb-3 sm:mb-4">
            [ HACKATHONS · WORKSHOPS · SESSIONS ]
          </span>
          <h1 className="font-hero text-4xl sm:text-6xl text-primary drop-shadow-[3px_3px_0px_#111111] sm:drop-shadow-[4px_4px_0px_#111111]">
            EVENTS
          </h1>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto font-body text-[15px] sm:text-base text-[#111111] bg-white border-2 border-[#111111] px-4 sm:px-5 py-3 shadow-retro">
            Explore our hackathons, technical workshops, ideathons, and gaming tournaments at JIMS Greater Noida. Each event launches into its own interactive world.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="bg-[#D4D0C8] p-3 sm:p-4 flex flex-wrap items-center justify-center gap-2">
          {STATUS_FILTERS.map((status) => {
            const active = filter === status
            return (
              <button
                key={status}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(status)}
                className={`px-4 py-1.5 font-pixel text-xs uppercase border-2 border-[#111111] transition-all cursor-pointer ${
                  active
                    ? 'bg-secondary text-[#111111] shadow-retro -translate-y-0.5'
                    : 'bg-white text-[#111111] hover:bg-[#F5F0DC]'
                }`}
              >
                {status === 'All' ? 'ALL EVENTS' : status.toUpperCase()}
              </button>
            )
          })}
        </div>
        <Win95StatusBar
          left="File Saved"
          center={`EVENTS DIRECTORY • ${filteredEvents.length} SHOWN`}
          right="Internet"
        />
      </section>

      {/* ── Upcoming Status Banner when no upcoming events are scheduled ── */}
      {upcomingCount === 0 && filter !== 'past' && (
        <section className="win95-window bg-secondary text-[#111111] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="bg-[#111111] text-secondary font-pixel text-xs px-2.5 py-1 border border-[#111111] flex-shrink-0">
              STATUS
            </span>
            <p className="font-mono text-xs sm:text-sm font-bold text-[#111111]">
              NEXT EVENT: ANNOUNCING SOON — Meanwhile, explore our {EVENTS.length} past flagship events below.
            </p>
          </div>
          <a
            href="https://www.instagram.com/hashtag.jemtec"
            target="_blank"
            rel="noopener noreferrer"
            className="win95-btn px-3.5 py-1.5 text-xs font-bold flex-shrink-0"
          >
            GET UPDATES →
          </a>
        </section>
      )}

      {/* ── Events Grid ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event, idx) => {
          const exp = getEventExperience(event.id)
          return (
            <motion.article
              key={event.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.16,
                delay: Math.min(idx * 0.03, 0.2),
                ease: 'easeOut',
              }}
              data-event-theme={event.id}
              className={`win95-window bg-white flex flex-col justify-between overflow-hidden event-directory-card brutal-card ${exp.cardMotionClass}`}
            >
              <div>
                {/* Card Titlebar */}
                <div className="win95-titlebar event-card-titlebar">
                  <span className="uppercase text-xs truncate">{event.tag}</span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="px-2 py-0.5 bg-white text-[#111111] border border-[#111111] text-xs font-bold">
                      {event.status === 'upcoming' ? 'UPCOMING' : 'PAST'}
                    </span>
                    <Win95WindowControls />
                  </div>
                </div>

                {/* Uniform 16:10 Poster Crop */}
                {event.poster && (
                  <a
                    href={`/events/${event.id}`}
                    onClick={(e) => handleLaunch(e, event.id, event.title)}
                    className="relative block border-b-2 border-[#111111] bg-[#D4D0C8] aspect-[16/10] overflow-hidden event-directory-poster-wrap group"
                    aria-label={`Enter ${event.title} experience`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-2 right-2 z-10 pointer-events-none transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110"
                    >
                      <AsteriskPinSticker
                        color={idx % 3 === 0 ? 'lime' : idx % 3 === 1 ? 'pink' : 'red'}
                        size={18}
                      />
                    </span>
                    <img
                      src={event.poster}
                      alt={`${event.title} event poster`}
                      className="w-full h-full object-cover object-center motion-safe:group-hover:scale-105 motion-safe:transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="event-directory-fx" aria-hidden="true" />
                    <span
                      className="absolute bottom-2 left-2 px-2 py-0.5 text-xs font-mono font-bold uppercase border border-[#111111] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{
                        backgroundColor: exp.bgHex,
                        color: exp.accentHex,
                      }}
                    >
                      {exp.modeCode}
                    </span>
                  </a>
                )}

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#111111] font-bold mb-1.5">
                    <Sparkles size={12} style={{ color: exp.bgHex === '#e5e4dd' ? '#912c22' : exp.bgHex }} />
                    <span>{exp.modeCode}</span>
                  </div>
                  <h2 className="font-pixel text-xl text-[#111111] mb-2 leading-snug">
                    {event.title}
                  </h2>
                  <p className="font-body text-[15px] text-[#111111] leading-relaxed line-clamp-3 mb-4">
                    {event.description}
                  </p>

                  {/* Quick Meta: Date, Venue, Duration, Team, Prize */}
                  <div className="flex flex-wrap gap-2 font-mono text-xs text-[#111111]">
                    <span className="inline-flex items-center gap-1 bg-secondary/40 border border-[#111111] px-2 py-0.5 font-bold">
                      <Calendar size={12} /> {event.date}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-[#F5F0DC] border border-[#111111] px-2 py-0.5">
                      <MapPin size={12} /> {event.venue || 'JIMS Greater Noida'}
                    </span>
                    {event.duration && (
                      <span className="inline-flex items-center gap-1 bg-[#F5F0DC] border border-[#111111] px-2 py-0.5">
                        <Clock size={12} /> {event.duration}
                      </span>
                    )}
                    {event.teamSize && (
                      <span className="inline-flex items-center gap-1 bg-[#F5F0DC] border border-[#111111] px-2 py-0.5">
                        <Users size={12} /> {event.teamSize}
                      </span>
                    )}
                    {event.prizePool && (
                      <span className="inline-flex items-center gap-1 bg-secondary border border-[#111111] px-2 py-0.5 font-bold">
                        <Trophy size={12} /> {event.prizePool}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-4 pt-0 flex items-center gap-2">
                <a
                  href={`/events/${event.id}`}
                  onClick={(e) => handleLaunch(e, event.id, event.title)}
                  className="btn-primary event-card-enter flex-1 py-2 text-xs text-center cursor-pointer"
                  aria-label={`${exp.ctaLabel} for ${event.title}`}
                >
                  {exp.ctaLabel} <ArrowRight size={13} />
                </a>
                {event.registerUrl && event.status === 'upcoming' && (
                  <a
                    href={event.registerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="win95-btn px-3 py-2 text-xs font-bold flex items-center gap-1"
                    aria-label={`Register for ${event.title}`}
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </motion.article>
          )
        })}
      </section>

      {filteredEvents.length === 0 && (
        <section className="win95-window bg-white overflow-hidden max-w-xl mx-auto">
          <div className="win95-titlebar bg-primary">
            <span className="truncate">STATUS_REPORT.TXT</span>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span>0 RESULTS</span>
              <Win95WindowControls />
            </div>
          </div>
          <div className="p-6 sm:p-8 text-center space-y-4">
            <h2 className="font-pixel text-xl text-[#111111]">NO UPCOMING EVENTS SCHEDULED</h2>
            <p className="font-body text-sm text-[#2B2B2B]">
              New hackathons and workshops are announced every semester. Check out our past flagship events in the meantime!
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="btn-primary px-5 py-2 text-xs"
            >
              VIEW ALL EVENTS
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
