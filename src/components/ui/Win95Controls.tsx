import { useCallback, useEffect, useId, useState, type MouseEvent } from 'react'
import { Minus, RotateCcw, Square, X } from 'lucide-react'

const MAXIMIZE_EVENT = 'win95-window-maximize'
const SCROLL_LOCK_EVENT = 'win95-scroll-lock'
const maximizedWindowIds = new Set<string>()

function updateMaximizedScrollLock(id: string, isMaximized: boolean): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  if (isMaximized) {
    maximizedWindowIds.add(id)
  } else {
    maximizedWindowIds.delete(id)
  }
  const locked = maximizedWindowIds.size > 0
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  document.body.style.overflow = locked ? 'hidden' : ''
  window.dispatchEvent(new CustomEvent(SCROLL_LOCK_EVENT, { detail: { locked } }))
}

export interface WindowControlsConfig {
  minimize?: boolean
  maximize?: boolean
  close?: boolean
}

export interface WindowState {
  isMinimized: boolean
  isMaximized: boolean
  isClosed: boolean
  toggleMinimize: () => void
  toggleMaximize: () => void
  close: () => void
  restore: () => void
  setIsMinimized: (value: boolean) => void
  setIsMaximized: (value: boolean) => void
  windowClassName: string
  bodyClassName: string
  controlsProps: {
    isMinimized: boolean
    isMaximized: boolean
    onMinimize?: () => void
    onMaximize?: () => void
    onClose?: () => void
  }
}

/**
 * Shared state hook for Win95 window Minimize (_), Maximize/Restore (□), and Close (×) controls.
 */
export function useWindowState(
  initialMinimized = false,
  initialMaximized = false,
  controls: WindowControlsConfig = {}
): WindowState {
  const { minimize: allowMinimize = true, maximize: allowMaximize = true, close: allowClose = true } = controls
  const windowId = useId()
  const [isMinimized, setIsMinimized] = useState(initialMinimized)
  const [isMaximized, setIsMaximized] = useState(initialMaximized)
  const [isClosed, setIsClosed] = useState(false)

  const toggleMinimize = useCallback(() => {
    setIsMinimized((prev) => {
      const next = !prev
      if (next) setIsMaximized(false)
      return next
    })
  }, [])

  const toggleMaximize = useCallback(() => {
    setIsMaximized((prev) => {
      const next = !prev
      if (next) {
        setIsMinimized(false)
        window.dispatchEvent(new CustomEvent(MAXIMIZE_EVENT, { detail: windowId }))
      }
      return next
    })
  }, [windowId])

  const close = useCallback(() => {
    setIsClosed(true)
    setIsMaximized(false)
    setIsMinimized(false)
  }, [])

  const restore = useCallback(() => {
    setIsClosed(false)
    setIsMinimized(false)
  }, [])

  useEffect(() => {
    const handleOtherMaximize = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (detail !== windowId) setIsMaximized(false)
    }
    window.addEventListener(MAXIMIZE_EVENT, handleOtherMaximize)
    return () => window.removeEventListener(MAXIMIZE_EVENT, handleOtherMaximize)
  }, [windowId])

  useEffect(() => {
    updateMaximizedScrollLock(windowId, isMaximized)
    return () => {
      updateMaximizedScrollLock(windowId, false)
    }
  }, [windowId, isMaximized])

  useEffect(() => {
    if (!isMaximized) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMaximized(false)
    }
    document.addEventListener('keydown', handleKeyDown, true)
    return () => document.removeEventListener('keydown', handleKeyDown, true)
  }, [isMaximized])

  return {
    isMinimized,
    isMaximized,
    isClosed,
    toggleMinimize,
    toggleMaximize,
    close,
    restore,
    setIsMinimized,
    setIsMaximized,
    windowClassName: isMaximized ? 'win95-window-maximized' : '',
    bodyClassName: isMaximized ? 'win95-window-body-maximized' : '',
    controlsProps: {
      isMinimized,
      isMaximized,
      onMinimize: allowMinimize ? toggleMinimize : undefined,
      onMaximize: allowMaximize ? toggleMaximize : undefined,
      onClose: allowClose ? close : undefined,
    },
  }
}

/**
 * Shared state hook for collections of Win95 windows (e.g. event cards, department panels, blog cards).
 */
export function useWindowCollectionState(controls: WindowControlsConfig = {}) {
  const { minimize: allowMinimize = true, maximize: allowMaximize = true, close: allowClose = true } = controls
  const collectionId = useId()
  const [minimizedMap, setMinimizedMap] = useState<Record<string, boolean>>({})
  const [closedMap, setClosedMap] = useState<Record<string, boolean>>({})
  const [maximizedKey, setMaximizedKey] = useState<string | null>(null)

  const toggleMinimize = useCallback((key: string) => {
    setMinimizedMap((prev) => {
      const next = !prev[key]
      if (next) {
        setMaximizedKey((curr) => (curr === key ? null : curr))
      }
      return { ...prev, [key]: next }
    })
  }, [])

  const toggleMaximize = useCallback(
    (key: string) => {
      setMaximizedKey((prev) => {
        const next = prev === key ? null : key
        if (next === key) {
          setMinimizedMap((m) => (m[key] ? { ...m, [key]: false } : m))
          window.dispatchEvent(new CustomEvent(MAXIMIZE_EVENT, { detail: `${collectionId}:${key}` }))
        }
        return next
      })
    },
    [collectionId]
  )

  const close = useCallback((key: string) => {
    setClosedMap((prev) => ({ ...prev, [key]: true }))
    setMinimizedMap((prev) => ({ ...prev, [key]: false }))
    setMaximizedKey((curr) => (curr === key ? null : curr))
  }, [])

  const restore = useCallback((key: string) => {
    setClosedMap((prev) => ({ ...prev, [key]: false }))
    setMinimizedMap((prev) => ({ ...prev, [key]: false }))
  }, [])

  useEffect(() => {
    const handleOtherMaximize = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (!detail.startsWith(`${collectionId}:`)) {
        setMaximizedKey(null)
      }
    }
    window.addEventListener(MAXIMIZE_EVENT, handleOtherMaximize)
    return () => window.removeEventListener(MAXIMIZE_EVENT, handleOtherMaximize)
  }, [collectionId])

  useEffect(() => {
    updateMaximizedScrollLock(collectionId, Boolean(maximizedKey))
    return () => {
      updateMaximizedScrollLock(collectionId, false)
    }
  }, [collectionId, maximizedKey])

  useEffect(() => {
    if (!maximizedKey) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMaximizedKey(null)
    }
    document.addEventListener('keydown', handleKeyDown, true)
    return () => document.removeEventListener('keydown', handleKeyDown, true)
  }, [maximizedKey])

  const getWindowProps = useCallback(
    (key: string) => {
      const isMinimized = Boolean(minimizedMap[key])
      const isMaximized = maximizedKey === key
      const isClosed = Boolean(closedMap[key])
      return {
        isMinimized,
        isMaximized,
        isClosed,
        restore: () => restore(key),
        windowClassName: isMaximized ? 'win95-window-maximized' : '',
        bodyClassName: isMaximized ? 'win95-window-body-maximized' : '',
        controlsProps: {
          isMinimized,
          isMaximized,
          onMinimize: allowMinimize ? () => toggleMinimize(key) : undefined,
          onMaximize: allowMaximize ? () => toggleMaximize(key) : undefined,
          onClose: allowClose ? () => close(key) : undefined,
        },
      }
    },
    [
      minimizedMap,
      closedMap,
      maximizedKey,
      toggleMinimize,
      toggleMaximize,
      close,
      restore,
      allowMinimize,
      allowMaximize,
      allowClose,
    ]
  )

  return { getWindowProps }
}

/**
 * Compact Win95 taskbar-style bar shown when a window section is closed via (×),
 * allowing the user to reopen it with one click.
 */
export function Win95ClosedBar({
  windowName,
  onRestore,
  className = '',
}: {
  windowName: string
  onRestore: () => void
  className?: string
}): JSX.Element {
  return (
    <div
      className={`win95-window bg-[#D4D0C8] px-3 py-2 flex items-center justify-between gap-3 ${className}`}
    >
      <span className="font-mono text-xs font-bold text-[#111111] truncate">
        [ CLOSED ] {windowName}
      </span>
      <button
        type="button"
        onClick={onRestore}
        className="win95-btn px-2.5 py-1 text-[11px] font-bold inline-flex items-center gap-1.5 flex-shrink-0"
      >
        <RotateCcw size={11} /> REOPEN
      </button>
    </div>
  )
}

interface Win95WindowControlsProps {
  /** Optional className for the wrapper */
  className?: string
  /** Optional window title for accessible button labels */
  windowName?: string
  /** Whether the window is currently minimized */
  isMinimized?: boolean
  /** Whether the window is currently maximized */
  isMaximized?: boolean
  /** Functional callbacks — when omitted, renders decorative Win95 chrome */
  onMinimize?: (e: MouseEvent<HTMLButtonElement>) => void
  onMaximize?: (e: MouseEvent<HTMLButtonElement>) => void
  onClose?: (e: MouseEvent<HTMLButtonElement>) => void
}

/**
 * Classic Windows 95 titlebar control buttons: Minimize (_), Maximize (□), Close (×).
 * Renders real accessible buttons when handlers are provided, or decorative chrome otherwise.
 */
export function Win95WindowControls({
  className = '',
  windowName = 'window',
  isMinimized = false,
  isMaximized = false,
  onMinimize,
  onMaximize,
  onClose,
}: Win95WindowControlsProps): JSX.Element {
  const isInteractive = Boolean(onMinimize || onMaximize || onClose)

  if (!isInteractive) {
    return (
      <div className={`flex items-center gap-1 flex-shrink-0 select-none ${className}`} aria-hidden="true">
        <span className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center font-mono text-xs font-bold shadow-win95 leading-none">
          _
        </span>
        <span className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center font-mono text-[10px] font-bold shadow-win95 leading-none">
          □
        </span>
        <span className="w-5 h-5 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center font-mono text-xs font-bold shadow-win95 leading-none">
          ×
        </span>
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-1 flex-shrink-0 select-none ${className}`}>
      {onMinimize && (
        <button
          type="button"
          onClick={onMinimize}
          aria-label={`${isMinimized ? 'Restore' : 'Minimize'} ${windowName}`}
          aria-pressed={isMinimized}
          title={isMinimized ? 'Restore' : 'Minimize'}
          className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center font-mono text-xs font-bold shadow-win95 hover:bg-secondary active:shadow-win95-in cursor-pointer leading-none transition-colors"
        >
          <Minus size={11} strokeWidth={3} />
        </button>
      )}

      {onMaximize && (
        <button
          type="button"
          onClick={onMaximize}
          aria-label={`${isMaximized ? 'Restore size of' : 'Maximize'} ${windowName}`}
          aria-pressed={isMaximized}
          title={isMaximized ? 'Restore' : 'Maximize'}
          className={`w-5 h-5 border border-[#111111] flex items-center justify-center font-mono text-[10px] font-bold shadow-win95 hover:bg-secondary active:shadow-win95-in cursor-pointer leading-none transition-colors ${
            isMaximized ? 'bg-secondary text-[#111111]' : 'bg-[#D4D0C8] text-[#111111]'
          }`}
        >
          <Square size={9} strokeWidth={2.8} />
        </button>
      )}

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${windowName}`}
          title="Close"
          className="w-5 h-5 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center text-xs font-bold shadow-win95 hover:brightness-110 active:shadow-win95-in cursor-pointer leading-none"
        >
          <X size={11} strokeWidth={3} />
        </button>
      )}
    </div>
  )
}
