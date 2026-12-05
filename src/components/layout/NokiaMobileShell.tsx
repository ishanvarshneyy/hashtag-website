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
  { code: '1', label: 'Home', path: '/' },
  { code: '2', label: 'About', path: '/about' },
  { code: '3', label: 'Events', path: '/events' },
  { code: '4', label: 'Team', path: '/team' },
  { code: '5', label: 'Blogs', path: '/blogs' },
  { code: '6', label: 'Alumni', path: '/alumni' },
  { code: '7', label: 'Terminal', action: 'terminal' },
  { code: '8', label: 'Contact', action: 'contact' },
  { code: '9', label: 'Join Hashtag', action: 'join' },
]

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
  const [backlight, setBacklight] = useState<'olive' | 'mint'>(() => {
    if (typeof window === 'undefined') return 'olive'
    return window.localStorage.getItem('hashtag-nokia-theme') === 'mint' ? 'mint' : 'olive'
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
      {/* Authentic Nokia 3310 Top Casing + LCD Status Bar */}
      <header
        aria-label="Nokia 3310 header"
        className="fixed top-0 left-0 right-0 z-[100] select-none"
      >
        {/* Midnight-Blue Nokia 3310 Earpiece & Nameplate */}
        <div className="bg-[var(--nokia-bezel)] px-3 pt-1.5 pb-1 flex items-center justify-between border-b-2 border-[var(--nokia-chrome)]">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="w-1 h-1 rounded-full bg-[#111722]" />
            <span className="w-1 h-1 rounded-full bg-[#111722]" />
            <span className="w-1 h-1 rounded-full bg-[#111722]" />
          </div>
          <span className="font-pixel text-[10px] tracking-[0.22em] text-[#e4e8f0] font-bold">
            NOKIA
          </span>
          <span className="font-mono text-[9px] text-[#9aa5b8] tracking-wider">3310</span>
        </div>

        {/* Inside-LCD Status Bar */}
        <div className="h-[34px] px-2.5 flex items-center justify-between bg-[var(--nokia-lcd)] text-[var(--nokia-ink)] border-x-4 border-[var(--nokia-chrome)] border-b border-[var(--nokia-ink)] font-pixel">
          {/* Classic 3310 Antenna + Stepped Signal Bars */}
          <div className="flex items-end gap-[2px] h-3.5" aria-label="Signal strength full">
            <span className="w-[2px] h-1 bg-[var(--nokia-ink)]" />
            <span className="w-[2px] h-1.5 bg-[var(--nokia-ink)]" />
            <span className="w-[2px] h-2.5 bg-[var(--nokia-ink)]" />
            <span className="w-[2px] h-3.5 bg-[var(--nokia-ink)]" />
            <span className="ml-1 text-[10px] font-bold tracking-tight">HASHTAG</span>
          </div>

          <span className="text-[11px] font-bold tabular-nums">{clock}</span>

          {/* Classic 3310 Battery Icon */}
          <div className="flex items-center" aria-label="Battery full">
            <div className="w-5 h-2.5 border border-[var(--nokia-ink)] p-[1px] flex gap-[1px]">
              <span className="flex-1 bg-[var(--nokia-ink)]" />
              <span className="flex-1 bg-[var(--nokia-ink)]" />
              <span className="flex-1 bg-[var(--nokia-ink)]" />
              <span className="flex-1 bg-[var(--nokia-ink)]" />
            </div>
            <span className="w-[2px] h-1.5 bg-[var(--nokia-ink)]" />
          </div>
        </div>
      </header>

      {/* Authentic Nokia 3310 Numbered Menu Screen */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="nokia-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Nokia 3310 menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed top-[62px] bottom-[80px] left-0 right-0 z-[99] bg-[var(--nokia-lcd)] text-[var(--nokia-ink)] border-x-4 border-[var(--nokia-chrome)] flex flex-col justify-between overflow-y-auto px-3 py-2.5"
          >
            <div>
              <div className="text-center border-b border-dashed border-[var(--nokia-ink)] pb-1 mb-2 font-pixel text-xs font-bold">
                Menu
              </div>

              <nav aria-label="Nokia 3310 navigation" className="flex flex-col gap-0.5">
                {NOKIA_MENU_ITEMS.map((item) =>
                  item.path ? (
                    <NavLink
                      key={item.code}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-2.5 py-2 font-pixel text-xs transition-colors ${
                          isActive
                            ? 'bg-[var(--nokia-ink)] text-[var(--nokia-lcd)]'
                            : 'text-[var(--nokia-ink)] hover:bg-[var(--nokia-lcd-hi)]'
                        }`
                      }
                    >
                      <span>
                        {item.code}. {item.label}
                      </span>
                      <span aria-hidden="true">▸</span>
                    </NavLink>
                  ) : (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => handleAction(item)}
                      className="flex items-center justify-between px-2.5 py-2 font-pixel text-xs text-[var(--nokia-ink)] text-left hover:bg-[var(--nokia-lcd-hi)]"
                    >
                      <span>
                        {item.code}. {item.label}
                      </span>
                      <span aria-hidden="true">▸</span>
                    </button>
                  )
                )}
              </nav>
            </div>

            <div className="mt-2 pt-2 border-t border-dashed border-[var(--nokia-ink)] flex items-center justify-between font-pixel text-[10px]">
              <span>Screen: {backlight === 'olive' ? 'Classic' : 'Mint'}</span>
              <button
                type="button"
                onClick={() => setBacklight((prev) => (prev === 'olive' ? 'mint' : 'olive'))}
                className="px-2 py-1 border border-[var(--nokia-ink)] bg-[var(--nokia-lcd-hi)] text-[var(--nokia-ink)] font-bold"
              >
                Switch LCD
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Authentic Nokia 3310 Bottom Soft-Key Prompt + Physical Navi Key Bar */}
      <nav
        aria-label="Nokia 3310 navigation keys"
        className="fixed bottom-0 left-0 right-0 z-[101] select-none"
      >
        {/* Inside-LCD Soft-Key Label Strip */}
        <div className="h-[24px] px-4 flex items-center justify-between bg-[var(--nokia-lcd)] text-[var(--nokia-ink)] border-x-4 border-[var(--nokia-chrome)] border-t border-[var(--nokia-ink)] font-pixel text-[11px] font-bold">
          <span>Top</span>
          <span className="uppercase">{menuOpen ? 'Close' : 'Menu'}</span>
          <span>{menuOpen || isModalOpen || location.pathname !== '/' ? 'Back' : ' '}</span>
        </div>

        {/* Physical Nokia 3310 Midnight-Blue Bezel & Silver/Blue Navi Keys */}
        <div className="bg-[var(--nokia-bezel)] border-t-2 border-[var(--nokia-chrome)] px-4 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
          {/* Up / Top Scroll Key */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="w-14 h-9 rounded-full bg-[#3a4358] border-2 border-[#7b879e] text-[#e4e8f0] font-pixel text-xs flex items-center justify-center active:translate-y-[1px]"
          >
            ▲
          </button>

          {/* Iconic Wide Nokia Navi Key (Menu / Select) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="nokia-menu-overlay"
            aria-label={menuOpen ? 'Close Nokia menu' : 'Open Nokia menu'}
            className="flex-1 max-w-[160px] h-10 rounded-full bg-gradient-to-b from-[#d2dae6] to-[#8f9bb0] border-2 border-[#161b26] text-[#161b26] font-pixel text-xs font-bold flex items-center justify-center shadow-inner active:translate-y-[1px]"
          >
            <span className="w-10 h-1.5 rounded-full bg-[#2f5da8]" />
          </button>

          {/* Classic 'C' (Clear / Back) Key */}
          <button
            type="button"
            onClick={handleBack}
            disabled={!menuOpen && !isModalOpen && location.pathname === '/'}
            aria-label="Back"
            className="w-14 h-9 rounded-full bg-[#3a4358] border-2 border-[#7b879e] text-[#e4e8f0] font-pixel text-xs font-bold flex items-center justify-center disabled:opacity-40 active:translate-y-[1px]"
          >
            C
          </button>
        </div>
      </nav>
    </div>
  )
}
