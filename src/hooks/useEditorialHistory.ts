import { useLayoutEffect, useRef, type RefObject } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

type ReadingPosition = { top: number; focusId?: string }
const positions = new Map<string, ReadingPosition>()

export function isEditorialRoute(pathname: string): boolean {
  return /^\/(events|blogs)(?:\/[^/]+)?\/?$/i.test(pathname)
}

export function useEditorialHistory(title: RefObject<HTMLElement>): void {
  const { key, pathname, hash } = useLocation()
  const action = useNavigationType()
  const entry = useRef({ key, hash, action })
  const restored = useRef(false)
  const lastHash = useRef('')

  useLayoutEffect(() => {
    entry.current = { key, hash, action }

    const section = hash && document.getElementById(hash.slice(1))
    const position = positions.get(key)
    if (section && hash !== lastHash.current) {
      section.scrollIntoView({ block: 'start', behavior: 'instant' })
      section.focus({ preventScroll: true })
    } else if (!restored.current || action === 'POP') {
      window.scrollTo({ top: action === 'POP' ? position?.top ?? 0 : 0, behavior: 'instant' })
      const focusTarget = action === 'POP' && position?.focusId ? document.getElementById(position.focusId) : null
      if (focusTarget) focusTarget.focus({ preventScroll: true })
      else if (action === 'PUSH') title.current?.focus({ preventScroll: true })
    }

    restored.current = true
    lastHash.current = hash
  }, [action, hash, key, pathname, title])

  useLayoutEffect(() => {
    const save = () => {
      // The old route can remain on screen briefly while an animated shell exits.
      const active = window.history.state?.key ?? 'default'
      if (active !== entry.current.key) return

      const focus = document.activeElement?.closest<HTMLElement>('[data-restore-focus]')
      positions.set(active, { top: window.scrollY, focusId: focus?.id || positions.get(active)?.focusId })
      if (positions.size > 100) {
        const oldest = positions.keys().next().value
        if (oldest) positions.delete(oldest)
      }
    }

    window.addEventListener('scroll', save, { passive: true })
    document.addEventListener('focusin', save)
    document.addEventListener('click', save, true)
    return () => {
      window.removeEventListener('scroll', save)
      document.removeEventListener('focusin', save)
      document.removeEventListener('click', save, true)
    }
  }, [])
}
