import { createContext, useCallback, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import '../../styles/event-entrances.css'

type PendingTransition = { eventId: string; source: string; leave: boolean }
type Direction = 'enter' | 'leave'

interface EventTransitionContextValue {
  navigateEvent: (eventId: string, direction: Direction, archiveIndex?: number) => void
}

const EventTransitionContext = createContext<EventTransitionContextValue | null>(null)
const CURTAIN_MS = 340

export function isPlainLinkClick(e: MouseEvent<HTMLAnchorElement>): boolean {
  return !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey
}

export function EventTransitionProvider({ children }: { children: ReactNode }): JSX.Element {
  const navigate = useNavigate()
  const location = useLocation()
  const [active, setActive] = useState<PendingTransition | null>(null)
  const timer = useRef<number>()
  const pendingSource = useRef<string>()

  const navigateEvent = useCallback((eventId: string, direction: Direction, archiveIndex?: number) => {
    if (timer.current !== undefined) {
      if (pendingSource.current === (window.history.state?.key ?? 'default')) return
      window.clearTimeout(timer.current)
      timer.current = undefined
    }

    const leave = direction === 'leave'
    const destination = leave ? '/events' : `/events/${eventId}`
    const source = location.key
    const sourceIndex = window.history.state?.idx as number | undefined
    const commit = () => {
      timer.current = undefined
      setActive(null)
      if ((window.history.state?.key ?? 'default') !== source) return
      if (leave && typeof archiveIndex === 'number' && typeof sourceIndex === 'number' && archiveIndex < sourceIndex) {
        navigate(archiveIndex - sourceIndex)
      } else {
        navigate(destination, leave ? undefined : { state: { archiveIndex: sourceIndex } })
      }
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      commit()
      return
    }

    pendingSource.current = source
    setActive({ eventId, source, leave })
    timer.current = window.setTimeout(commit, CURTAIN_MS)
  }, [location.key, navigate])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <EventTransitionContext.Provider value={{ navigateEvent }}>
      {children}
      {active?.source === location.key && (
        <div className="event-route-curtain" data-event-theme={active.eventId} data-leaving={active.leave || undefined} aria-hidden="true">
          <div className="event-entry event-entry--close" style={{ '--curtain-time': `${CURTAIN_MS}ms` } as React.CSSProperties}>
            <span /><span /><span />
          </div>
        </div>
      )}
    </EventTransitionContext.Provider>
  )
}

export function useEventTransition(): EventTransitionContextValue {
  const context = useContext(EventTransitionContext)
  if (!context) throw new Error('Event navigation requires EventTransitionProvider')
  return context
}
