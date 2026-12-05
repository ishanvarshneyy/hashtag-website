import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowUpRight, Calendar, Clock, Globe, Image, MapPin, Target, Trophy, Users } from 'lucide-react'
import { EVENTS } from '../constants/data'
import EventProgram from '../components/ui/EventProgram'
import { EventGallery } from '../components/events/EventGallery'
import { getEventArtwork } from '../components/events/eventArtwork'
import { EditorialImage, getEditorialPreview } from '../components/ui/EditorialImage'
import { isPlainLinkClick, useEventTransition } from '../components/events/EventTransitionContext'
import { useEditorialHistory } from '../hooks/useEditorialHistory'
import { getEventExperience } from '../components/events/eventMeta'
import '../styles/event-themes.css'
import '../styles/event-experience.css'
import '../styles/event-entrances.css'

export default function EventDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const { pathname, search, hash, state } = useLocation()
  const event = EVENTS.find((entry) => entry.id === id)
  const [playEntrance] = useState(() => !hash)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { navigateEvent } = useEventTransition()
  useEditorialHistory(titleRef)

  useEffect(() => { void import('./Events') }, [])

  function exit(e: MouseEvent<HTMLAnchorElement>) {
    if (!event || !isPlainLinkClick(e)) return
    e.preventDefault()
    navigateEvent(event.id, 'leave', state?.archiveIndex)
  }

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
  const artwork = getEventArtwork(event.id, event.title, event.poster)

  const facts = [
    { label: 'Duration', value: event.duration, Icon: Clock },
    { label: 'Venue', value: event.venue, Icon: MapPin },
    { label: 'Team size', value: event.teamSize, Icon: Users },
    { label: 'Prize pool', value: event.prizePool, Icon: Trophy },
  ].filter(({ value }) => value)

  const sections = [
    { id: 'event-tracks', label: 'Tracks', Icon: Target, visible: Boolean(event.tracks?.length) },
    { id: 'event-winners', label: 'Winners', Icon: Trophy, visible: Boolean(event.winners?.length) },
    { id: 'event-prizes', label: 'Prizes', Icon: Trophy, visible: Boolean(event.prizes?.length) },
    { id: 'event-timeline', label: 'Timeline', Icon: Calendar, visible: Boolean(event.timeline?.length) },
    { id: 'event-gallery', label: 'Gallery', Icon: Image, visible: Boolean(artwork.length) },
    { id: 'event-eligibility', label: 'Eligibility', Icon: Users, visible: Boolean(event.eligibility) },
  ].filter(({ visible }) => visible)

  return (
    <article
      className="event-detail relative w-full overflow-x-clip"
      data-event-theme={event.id}
      data-entering={playEntrance || undefined}
      aria-labelledby="event-title"
    >
      {playEntrance && <div className="event-entry" aria-hidden="true"><span /><span /><span /></div>}

      <div className="event-toolbar">
        <div className="event-inner event-masthead">
          <Link to="/events" className="event-back" onClick={exit}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to events
          </Link>
          <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.16em] uppercase opacity-80">
            {exp.modeCode}
          </span>
          <span className="event-status">
            {event.status === 'past' ? 'Completed' : 'Upcoming'}
          </span>
        </div>
      </div>

      <header className="event-hero relative z-[1]">
        {event.poster && (
          <div
            className="event-hero-art"
            aria-hidden="true"
            style={{ backgroundImage: `url("${getEditorialPreview(event.poster)}")` }}
          />
        )}
        <div className="event-inner">
          <div className={event.poster ? 'event-hero-grid' : 'event-hero-grid event-hero-grid--single'}>
            <div className="event-intro">
              <div className="event-heading">
                <p className="event-category">{event.tag} · {event.date}</p>
                <h1 id="event-title" ref={titleRef} tabIndex={-1}>{event.title}</h1>
              </div>
              <p className="event-description">{event.description}</p>

              {(event.officialWebsite || event.registerUrl || event.timeline?.length) && (
                <div className="event-actions">
                  {event.officialWebsite && (
                    <a className="event-button" href={event.officialWebsite} target="_blank" rel="noopener noreferrer">
                      Official website <Globe size={16} aria-hidden="true" />
                    </a>
                  )}
                  {event.registerUrl && (
                    <a className={event.status === 'upcoming' ? 'event-button' : 'event-text-link'} href={event.registerUrl} target="_blank" rel="noopener noreferrer">
                      {event.status === 'upcoming' ? 'Registration link' : 'Event listing'}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {!!event.timeline?.length && (
                    <Link to={{ pathname, search, hash: '#event-timeline' }} state={state} className="event-text-link">
                      View timeline <ArrowDown size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )}
            </div>

            {event.poster && (
              <figure className="event-artwork">
                <a
                  className="event-poster transition-transform duration-300"
                  href={event.poster}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${event.title} poster in a new tab`}
                >
                  <EditorialImage src={event.poster} alt="" fetchPriority="high" sizes="(max-width: 700px) 86vw, 520px" />
                  <span>View poster <ArrowUpRight size={15} aria-hidden="true" /></span>
                </a>
              </figure>
            )}
          </div>
        </div>
      </header>

      {facts.length > 0 && (
        <div className="event-fact-strip relative z-[1]">
          <dl className="event-inner event-facts">
            {facts.map(({ label, value, Icon }) => (
              <div className="event-fact" key={label}>
                <dt><Icon size={15} aria-hidden="true" /> {label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {sections.length > 0 && (
        <div className="event-inner event-program relative z-[1]">
          <nav className="event-jump-links" aria-label="On this event page">
            {sections.map(({ id, label, Icon }) => (
              <Link key={id} to={{ pathname, search, hash: `#${id}` }} state={state} className="event-text-link">
                <Icon size={14} aria-hidden="true" /> {label} <ArrowDown size={13} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <EventProgram event={event} />
          {!!artwork.length && <EventGallery items={artwork} />}
          <Link to="/events" className="event-back event-back--end" onClick={exit}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to events
          </Link>
        </div>
      )}
    </article>
  )
}
