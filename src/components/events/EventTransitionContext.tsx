import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EventTransitionOverlay, { type ActiveEventTransition } from './EventTransitionOverlay'

interface EventTransitionContextValue {
  launchEvent: (eventId: string, title: string, originX: number, originY: number) => void
  isTransitioning: boolean
}

const EventTransitionContext = createContext<EventTransitionContextValue | null>(null)

export function EventTransitionProvider({ children }: { children: React.ReactNode }): JSX.Element {
  const navigate = useNavigate()
  const [active, setActive] = useState<ActiveEventTransition | null>(null)
  const committedRef = useRef(false)

  const launchEvent = useCallback(
    (eventId: string, title: string, originX: number, originY: number) => {
      if (active) return
      committedRef.current = false
      setActive({ eventId, title, originX, originY })
    },
    [active]
  )

  const handleCommitNavigation = useCallback(() => {
    if (!active || committedRef.current) return
    committedRef.current = true
    navigate(`/events/${active.eventId}`)
  }, [active, navigate])

  const handleComplete = useCallback(() => {
    setActive(null)
    committedRef.current = false
  }, [])

  return (
    <EventTransitionContext.Provider value={{ launchEvent, isTransitioning: Boolean(active) }}>
      {children}
      {active && (
        <EventTransitionOverlay
          transition={active}
          onCommitNavigation={handleCommitNavigation}
          onComplete={handleComplete}
        />
      )}
    </EventTransitionContext.Provider>
  )
}

export function useEventTransition(): EventTransitionContextValue {
  const ctx = useContext(EventTransitionContext)
  if (!ctx) {
    throw new Error('useEventTransition must be used within EventTransitionProvider')
  }
  return ctx
}
