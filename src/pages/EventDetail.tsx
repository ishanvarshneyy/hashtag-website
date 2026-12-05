import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigationType, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowUpRight, Calendar, Clock, Gamepad2, Globe, MapPin, Target, Trophy, Users } from 'lucide-react'
import { EVENTS } from '../constants/data'
import EventProgram from '../components/ui/EventProgram'
import EventImmersiveBackdrop from '../components/events/EventImmersiveBackdrop'
import { EventGameLauncher, hasEventGame, useEventGameModal } from '../components/events/games/EventMiniGame'
import { getEventExperience } from '../components/events/eventMeta'
import '../styles/event-themes.css'
import '../styles/event-experience.css'
import '../styles/event-entrances.css'

export default function EventDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const { pathname, search, hash } = useLocation()
  const navigationType = useNavigationType()
  const event = EVENTS.find((entry) => entry.id === id)
  const [playEntrance] = useState(() => !hash)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { open: gameOpen, openGame, closeGame } = useEventGameModal()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [id])

  useEffect(() => {
    if (!hash && navigationType === 'PUSH') titleRef.current?.focus({ preventScroll: true })
  }, [hash, navigationType])

  useEffect(() => {
    if (!hash.startsWith('#event-')) return
    const section = document.getElementById(hash.slice(1))
    if (!section || document.activeElement === section) return

    section.scrollIntoView({ block: 'start' })
    section.focus({ preventScroll: true })
  }, [event, hash])

  if (!event) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="win95-window bg-white p-8 text-center max-w-md">
          <h1 ref={titleRef} tabIndex={-1} className="font-hero text-2xl text-[#111111] mb-4">EVENT NOT FOUND</h1>
          <Link to="/events" className="btn-primary text-xs">RETURN TO EVENTS</Link>
        </div>
      </div>
    )
  }

  const exp = getEventExperience(event.id)

  const facts = [
    { label: 'Duration', value: event.duration, Icon: Clock },
    { label: 'Venue', value: event.venue, Icon: MapPin },
    { label: 'Team size', value: event.teamSize, Icon: Users },
    { label: 'Prize pool', value: event.prizePool, Icon: Trophy },
  ].filter(({ value }) => value)

  const sections = [
    { id: 'event-tracks', label: 'Tracks', Icon: Target, visible: Boolean(event.tracks?.length) },
    { id: 'event-prizes', label: 'Prizes', Icon: Trophy, visible: Boolean(event.prizes?.length) },
    { id: 'event-timeline', label: 'Timeline', Icon: Calendar, visible: Boolean(event.timeline?.length) },
    { id: 'event-eligibility', label: 'Eligibility', Icon: Users, visible: Boolean(event.eligibility) },
  ].filter(({ visible }) => visible)

  return (
    <article
      className="event-detail relative w-full overflow-x-clip"
      data-event-theme={event.id}
      data-entering={playEntrance || undefined}
      aria-labelledby="event-title"
    >
      <EventImmersiveBackdrop eventId={event.id} />
      <EventGameLauncher eventId={event.id} open={gameOpen} onOpen={openGame} onClose={closeGame} />
      {playEntrance && <div className="event-entry" aria-hidden="true"><span /><span /><span /></div>}

      <div className="event-toolbar">
        <div className="event-inner event-masthead">
          <Link to="/events" className="event-back">
            <ArrowLeft size={16} aria-hidden="true" /> Back to events
          </Link>
          <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.16em] uppercase opacity-80">
            {exp.modeCode}
          </span>
          <span className="event-status">
            {event.status === 'past' ? `Completed · ${exp.hudStatus}` : `Upcoming · ${exp.hudStatus}`}
          </span>
        </div>
      </div>

      <header className="event-hero relative z-[1]">
        {event.poster && (
          <div
            className="event-hero-art"
            aria-hidden="true"
            style={{ backgroundImage: `url("${event.poster}")` }}
          />
        )}
        <div className="event-inner">
          <div className={event.poster ? 'event-hero-grid' : 'event-hero-grid event-hero-grid--single'}>
            <motion.div
              className="event-intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="event-heading">
                <p className="event-category">{event.tag}</p>
                <h1 id="event-title" ref={titleRef} tabIndex={-1}>{event.title}</h1>
              </div>
              <p className="event-description">{event.description}</p>

              {(event.officialWebsite || event.registerUrl || event.timeline?.length || hasEventGame(event.id)) && (
                <div className="event-actions">
                  {hasEventGame(event.id) && (
                    <button type="button" onClick={openGame} className="event-button cursor-pointer">
                      Play mini-game <Gamepad2 size={16} aria-hidden="true" />
                    </button>
                  )}
                  {event.officialWebsite && (
                    <a className="event-button" href={event.officialWebsite} target="_blank" rel="noopener noreferrer">
                      Official website <Globe size={16} aria-hidden="true" />
                    </a>
                  )}
                  {event.registerUrl && (
                    <a className="event-text-link" href={event.registerUrl} target="_blank" rel="noopener noreferrer">
                      {event.status === 'upcoming' ? 'Registration link' : 'Event listing'}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {!!event.timeline?.length && (
                    <Link to={{ pathname, search, hash: '#event-timeline' }} className="event-text-link">
                      View timeline <ArrowDown size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )}
            </motion.div>

            {event.poster && (
              <motion.figure
                className="event-artwork"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.025 }}
              >
                <a
                  className="event-poster transition-transform duration-300"
                  href={event.poster}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${event.title} poster in a new tab`}
                >
                  <img src={event.poster} alt="" decoding="async" fetchPriority="high" />
                  <span>View poster <ArrowUpRight size={15} aria-hidden="true" /></span>
                </a>
              </motion.figure>
            )}
          </div>
        </div>
      </header>

      {facts.length > 0 && (
        <div className="event-fact-strip relative z-[1]">
          <dl className="event-inner event-facts">
            {facts.map(({ label, value, Icon }, i) => (
              <motion.div
                className="event-fact"
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.38, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <dt><Icon size={15} aria-hidden="true" /> {label}</dt>
                <dd>{value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      )}

      {sections.length > 0 && (
        <div className="event-inner event-program relative z-[1]">
          <nav className="event-jump-links" aria-label="On this event page">
            {sections.map(({ id, label, Icon }) => (
              <Link key={id} to={{ pathname, search, hash: `#${id}` }} className="event-text-link">
                <Icon size={14} aria-hidden="true" /> {label} <ArrowDown size={13} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <EventProgram event={event} />
        </div>
      )}
    </article>
  )
}
