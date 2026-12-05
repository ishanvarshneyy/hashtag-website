import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

interface NokiaMenuItem {
  code: string
  label: string
  path?: string
  action?: 'terminal' | 'contact' | 'join'
}

const NOKIA_MENU_ITEMS: NokiaMenuItem[] = [
  { code: '01', label: 'HOME', path: '/' },
  { code: '02', label: 'ABOUT', path: '/about' },
  { code: '03', label: 'EVENTS', path: '/events' },
  { code: '04', label: 'TEAM', path: '/team' },
  { code: '05', label: 'BLOGS', path: '/blogs' },
  { code: '06', label: 'ALUMNI', path: '/alumni' },
  { code: '07', label: 'TERMINAL', action: 'terminal' },
  { code: '08', label: 'CONTACT', action: 'contact' },
  { code: '09', label: 'JOIN HASHTAG', action: 'join' },
]

function getRouteCode(pathname: string): string {
  if (pathname === '/') return 'HOME'
  if (pathname.startsWith('/about')) return 'ABUT'
  if (pathname.startsWith('/events')) return 'EVNT'
  if (pathname.startsWith('/team')) return 'TEAM'
  if (pathname.startsWith('/blogs')) return 'BLOG'
  if (pathname.startsWith('/alumni')) return 'ALUM'
  return 'SYS'
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

export default function NokiaMobileShell({
  onOpenContact,
  onOpenTerminal,
  isModalOpen,
  onCloseModals,
}: {
  onOpenContact: () => void
  onOpenTerminal: () => void
  isModalOpen: boolean
  onCloseModals: () => void
}): JSX.Element {
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [clock, setClock] = useState(() => formatClock(new Date()))
  const [backlight, setBacklight] = useState<'olive' | 'ice'>(() => {
    if (typeof window === 'undefined') return 'olive'
    return window.localStorage.getItem('hashtag-nokia-theme') === 'ice' ? 'ice' : 'olive'
  })

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClock(new Date())), 30000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.nokiaTheme = backlight
    window.localStorage.setItem('hashtag-nokia-theme', backlight)
  }, [backlight])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else if (!isModalOpen) {
      document.body.style.overflow = ''
    }
    return () => {
      if (!isModalOpen) document.body.style.overflow = ''
    }
  }, [menuOpen, isModalOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const handleBack = () => {
    if (isModalOpen) {
      onCloseModals()
      return
    }
    if (menuOpen) {
      setMenuOpen(false)
      return
    }
    if (location.pathname !== '/') {
      navigate(-1)
    }
  }

  const handleCenterKey = () => {
    if (menuOpen) {
      setMenuOpen(false)
      return
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAction = (item: NokiaMenuItem) => {
    setMenuOpen(false)
    if (item.action === 'terminal') onOpenTerminal()
    else if (item.action === 'contact') onOpenContact()
    else if (item.action === 'join') {
      window.open('https://www.instagram.com/hashtag.jemtec', '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="md:hidden">
      {/* Top Nokia Status Bar */}
      <header
        aria-label="Nokia mobile status bar"
        className="fixed top-0 left-0 right-0 z-[100] h-[42px] px-3 flex items-center justify-between border-b-2 border-[var(--nokia-ink)] bg-[var(--nokia-lcd)] text-[var(--nokia-ink)] font-pixel select-none"
      >
        <div className="flex items-center gap-2 min-w-0">
          {/* 4-Bar Signal Icon */}
          <div className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
            <span className="w-[3px] h-1 bg-[var(--nokia-ink)]" />
            <span className="w-[3px] h-2 bg-[var(--nokia-ink)]" />
            <span className="w-[3px] h-2.5 bg-[var(--nokia-ink)]" />
            <span className="w-[3px] h-3.5 bg-[var(--nokia-ink)]" />
          </div>
          <NavLink
            to="/"
            className="text-xs font-bold tracking-wider truncate"
            aria-label="Hashtag Home"
          >
            #HASHTAG
          </NavLink>
        </div>

        <span className="text-xs font-bold tabular-nums">{clock}</span>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold px-1 border border-[var(--nokia-ink)] bg-[var(--nokia-lcd-panel)]">
            {getRouteCode(location.pathname)}
          </span>
          {/* Pixel Battery Icon */}
          <div className="flex items-center" aria-hidden="true">
            <div className="w-5 h-3 border-2 border-[var(--nokia-ink)] p-[1px] flex gap-[1px]">
              <span className="flex-1 bg-[var(--nokia-ink)]" />
              <span className="flex-1 bg-[var(--nokia-ink)]" />
              <span className="flex-1 bg-[var(--nokia-ink)]" />
            </div>
            <span className="w-[2px] h-1.5 bg-[var(--nokia-ink)]" />
          </div>
        </div>
      </header>

      {/* Nokia Numbered Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="nokia-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Nokia main menu"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.16 }}
            className="fixed top-[42px] bottom-[52px] left-0 right-0 z-[99] bg-[var(--nokia-lcd)] text-[var(--nokia-ink)] flex flex-col justify-between overflow-y-auto px-3 py-3"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[var(--nokia-ink)] pb-1.5 mb-2 font-pixel text-xs">
                <span>MAIN MENU</span>
                <span>01-09</span>
              </div>

              <nav aria-label="Mobile Nokia navigation" className="flex flex-col gap-1">
                {NOKIA_MENU_ITEMS.map((item) =>
                  item.path ? (
                    <NavLink
                      key={item.code}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2.5 font-pixel text-sm border-2 transition-colors ${
                          isActive
                            ? 'bg-[var(--nokia-ink)] text-[var(--nokia-lcd)] border-[var(--nokia-ink)]'
                            : 'bg-[var(--nokia-lcd-panel)] text-[var(--nokia-ink)] border-[var(--nokia-ink)]/40 hover:border-[var(--nokia-ink)]'
                        }`
                      }
                    >
                      <span>
                        {item.code}. {item.label}
                      </span>
                      <span aria-hidden="true">&gt;</span>
                    </NavLink>
                  ) : (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => handleAction(item)}
                      className="flex items-center justify-between px-3 py-2.5 font-pixel text-sm border-2 border-[var(--nokia-ink)]/40 bg-[var(--nokia-lcd-panel)] text-[var(--nokia-ink)] text-left hover:border-[var(--nokia-ink)]"
                    >
                      <span>
                        {item.code}. {item.label}
                      </span>
                      <span aria-hidden="true">[+]</span>
                    </button>
                  )
                )}
              </nav>
            </div>

            {/* Backlight & Device Info Footer */}
            <div className="mt-3 pt-2 border-t-2 border-[var(--nokia-ink)] flex items-center justify-between gap-2 font-pixel text-[11px]">
              <span className="truncate">NOKIA_OS // JIMS GN</span>
              <button
                type="button"
                onClick={() => setBacklight((prev) => (prev === 'olive' ? 'ice' : 'olive'))}
                className="px-2.5 py-1 border-2 border-[var(--nokia-ink)] bg-[var(--nokia-lcd-panel)] text-[var(--nokia-ink)] font-bold active:bg-[var(--nokia-ink)] active:text-[var(--nokia-lcd)]"
              >
                LIGHT: {backlight === 'olive' ? 'OLIVE' : 'ICE'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Sticky Nokia Soft-Key Bar */}
      <nav
        aria-label="Nokia soft keys"
        className="fixed bottom-0 left-0 right-0 z-[101] border-t-2 border-[var(--nokia-ink)] bg-[var(--nokia-lcd-panel)] text-[var(--nokia-ink)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-3 h-[50px] divide-x-2 divide-[var(--nokia-ink)] font-pixel text-xs font-bold">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="nokia-menu-overlay"
            className={`flex items-center justify-center uppercase transition-colors ${
              menuOpen
                ? 'bg-[var(--nokia-ink)] text-[var(--nokia-lcd)]'
                : 'active:bg-[var(--nokia-ink)] active:text-[var(--nokia-lcd)]'
            }`}
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>

          <button
            type="button"
            onClick={handleCenterKey}
            className="flex items-center justify-center uppercase active:bg-[var(--nokia-ink)] active:text-[var(--nokia-lcd)]"
          >
            {menuOpen ? 'DONE' : 'TOP'}
          </button>

          <button
            type="button"
            onClick={handleBack}
            disabled={!menuOpen && !isModalOpen && location.pathname === '/'}
            className="flex items-center justify-center uppercase disabled:opacity-40 active:bg-[var(--nokia-ink)] active:text-[var(--nokia-lcd)]"
          >
            BACK
          </button>
        </div>
      </nav>
    </div>
  )
}
