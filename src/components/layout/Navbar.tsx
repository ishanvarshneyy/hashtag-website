import { useState, useEffect, useRef, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { NavLink, useLocation, useMatch, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Menu, Mail, Send, CheckCircle, AlertCircle, Globe, ArrowRight, UserPlus, Terminal } from 'lucide-react'
import { Win95WindowControls } from '../ui/Win95Controls'
import HashtagTerminal from '../ui/HashtagTerminal'
import { EVENTS, BLOGS } from '../../constants/data'

interface AddressSuggestion {
  path: string
  label: string
  kind: string
}

const ADDRESS_SUGGESTIONS: AddressSuggestion[] = [
  { path: '/', label: 'Home', kind: 'PAGE' },
  { path: '/about', label: 'About Society', kind: 'PAGE' },
  { path: '/events', label: 'Events Directory', kind: 'PAGE' },
  { path: '/team', label: 'Core Team', kind: 'PAGE' },
  { path: '/blogs', label: 'Journal & Blogs', kind: 'PAGE' },
  { path: '/alumni', label: 'Alumni Archive', kind: 'PAGE' },
  { path: '/contact', label: 'Contact Us (Modal)', kind: 'APP' },
  { path: '/terminal', label: 'Hashtag Terminal', kind: 'APP' },
  ...EVENTS.map((ev) => ({
    path: `/events/${ev.id}`,
    label: ev.title,
    kind: ev.tag.toUpperCase(),
  })),
  ...BLOGS.map((b) => ({
    path: `/blogs/${b.id}`,
    label: b.title,
    kind: 'BLOG',
  })),
]

interface NavItem {
  label: string
  path: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Events', path: '/events' },
  { label: 'Team', path: '/team' },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Alumni', path: '/alumni' },
]

type FormState = 'idle' | 'sending' | 'success' | 'error'

function ContactModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedEmail = email.trim()
    if (!name.trim() || !trimmedEmail || !message.trim()) {
      setErrorMsg('Please fill in all required fields.')
      setState('error')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.')
      setState('error')
      return
    }
    setErrorMsg('')
    setState('sending')

    const mailtoHref = `mailto:hashtag.gn@jagannath.org?subject=${encodeURIComponent(
      subject || `Message from ${name}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${trimmedEmail}\n\n${message}`)}`

    await new Promise((r) => setTimeout(r, 400))
    window.open(mailtoHref, '_blank')
    setState('success')
    closeTimerRef.current = window.setTimeout(onClose, 2500)
  }

  return (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose()
      }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="win95-window w-full max-w-[520px] max-h-[90vh] flex flex-col overflow-hidden bg-[#FFFDF5]"
      >
        {/* Title bar */}
        <div className="win95-titlebar bg-primary flex-shrink-0">
          <span className="flex items-center gap-2">
            <Mail size={14} />
            CONTACT_US.EXE — Send Message
          </span>
          <Win95WindowControls
            windowName="CONTACT_US.EXE"
            onClose={onClose}
          />
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="bg-secondary border-2 border-[#111111] p-4 mb-5 shadow-retro">
            <h2 id="contact-modal-title" className="font-pixel text-xl sm:text-2xl text-[#111111]">GET IN TOUCH</h2>
            <p className="font-mono text-xs text-[#2B2B2B] mt-1">
              Have a question or want to collaborate with Hashtag Official?
            </p>
          </div>

          {state === 'success' ? (
            <div className="text-center py-8 bg-[#FFFFFF] border-2 border-[#111111] p-6 shadow-retro">
              <CheckCircle size={48} className="text-primary mb-3 mx-auto" />
              <h3 className="font-pixel text-lg text-[#111111] mb-2">MESSAGE SENT!</h3>
              <p className="font-body text-sm text-[#2B2B2B]">
                Your email client has opened with the message pre-filled. We&apos;ll get back to you soon!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormField
                  label="Name"
                  placeholder="Your name"
                  value={name}
                  onChange={setName}
                  required
                />
                <FormField
                  label="Email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={setEmail}
                  required
                />
              </div>

              <FormField
                label="Subject"
                placeholder="What's this about?"
                value={subject}
                onChange={setSubject}
              />

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-xs font-bold uppercase text-[#111111]">
                  Message <span className="text-tertiary-ink">*</span>
                </label>
                <textarea
                  placeholder="Tell us what's on your mind..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="bg-[#FFFFFF] border-2 border-[#111111] px-3 py-2.5 text-[#111111] text-sm outline-none focus:border-primary shadow-win95-in font-body min-h-[100px]"
                />
              </div>

              {state === 'error' && (
                <div role="alert" className="flex items-center gap-2 px-3 py-2 bg-accent-red/10 border-2 border-accent-red text-accent-crimson text-xs font-mono">
                  <AlertCircle size={16} />
                  {errorMsg || 'Something went wrong. Please try again.'}
                </div>
              )}

              <button
                type="submit"
                disabled={state === 'sending'}
                className="btn-primary w-full py-3 text-sm"
              >
                <Send size={15} />
                {state === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function FormField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-xs font-bold uppercase text-[#111111]">
        {label} {required && <span className="text-tertiary-ink">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="bg-[#FFFFFF] border-2 border-[#111111] px-3 py-2 text-[#111111] text-sm outline-none focus:border-primary shadow-win95-in font-body w-full"
      />
    </div>
  )
}

export default function Navbar(): JSX.Element {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isBlogTheme = Boolean(useMatch('/blogs/:id'))
  const canonicalUrl = `http://www.HASHTAG.com${location.pathname === '/' ? '/' : `${location.pathname}/`}`
  const [addressInput, setAddressInput] = useState(canonicalUrl)
  const [addressOpen, setAddressOpen] = useState(false)
  const [addressHighlight, setAddressHighlight] = useState(-1)
  const addressBoxRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    setAddressInput(`http://www.HASHTAG.com${location.pathname === '/' ? '/' : `${location.pathname}/`}`)
    setAddressOpen(false)
    setAddressHighlight(-1)
  }, [location.pathname])

  useEffect(() => {
    if (!addressOpen) return
    const onOutside = (e: MouseEvent) => {
      if (addressBoxRef.current && !addressBoxRef.current.contains(e.target as Node)) {
        setAddressOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [addressOpen])

  const normalizedAddrQuery = addressInput
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?hashtag\.com/, '')
    .replace(/^\/+|\/+$/g, '')

  const isShowingCanonical = addressInput.trim().toLowerCase() === canonicalUrl.toLowerCase()

  const filteredSuggestions = (
    isShowingCanonical || !normalizedAddrQuery
      ? ADDRESS_SUGGESTIONS.slice(0, 8)
      : ADDRESS_SUGGESTIONS.filter(
          (item) =>
            item.path.toLowerCase().includes(normalizedAddrQuery) ||
            item.label.toLowerCase().includes(normalizedAddrQuery) ||
            item.kind.toLowerCase().includes(normalizedAddrQuery)
        )
  ).slice(0, 8)

  const navigateToSuggestion = (item: AddressSuggestion) => {
    setAddressOpen(false)
    setAddressHighlight(-1)
    if (item.path === '/contact') {
      setContactOpen(true)
      setAddressInput(canonicalUrl)
      return
    }
    if (item.path === '/terminal') {
      setTerminalOpen(true)
      setAddressInput(canonicalUrl)
      return
    }
    navigate(item.path)
  }

  const handleAddressKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!addressOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setAddressOpen(true)
      setAddressHighlight(0)
      return
    }
    if (!addressOpen || filteredSuggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setAddressHighlight((i) => (i + 1) % filteredSuggestions.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setAddressHighlight((i) => (i <= 0 ? filteredSuggestions.length - 1 : i - 1))
    } else if (e.key === 'Tab') {
      const target = filteredSuggestions[addressHighlight >= 0 ? addressHighlight : 0]
      if (target) {
        e.preventDefault()
        setAddressInput(`http://www.HASHTAG.com${target.path === '/' ? '/' : `${target.path}/`}`)
      }
    } else if (e.key === 'Escape') {
      setAddressOpen(false)
      setAddressHighlight(-1)
    }
  }

  const handleAddressSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (addressOpen && addressHighlight >= 0 && filteredSuggestions[addressHighlight]) {
      navigateToSuggestion(filteredSuggestions[addressHighlight])
      return
    }
    setAddressOpen(false)
    const raw = addressInput
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?hashtag\.com/, '')
      .replace(/^\/+|\/+$/g, '')
    const routeMap: Record<string, string> = {
      '': '/',
      home: '/',
      about: '/about',
      events: '/events',
      team: '/team',
      blogs: '/blogs',
      alumni: '/alumni',
    }
    if (raw === 'contact') {
      setContactOpen(true)
      setAddressInput(canonicalUrl)
      return
    }
    if (raw === 'term' || raw === 'terminal') {
      setTerminalOpen(true)
      setAddressInput(canonicalUrl)
      return
    }
    if (routeMap[raw]) {
      navigate(routeMap[raw])
    } else {
      navigate(`/${raw}`)
    }
  }

  useEffect(() => {
    const onOpenContact = () => setContactOpen(true)
    const onOpenTerminal = () => setTerminalOpen(true)
    window.addEventListener('open-contact-modal', onOpenContact)
    window.addEventListener('open-terminal-modal', onOpenTerminal)
    return () => {
      window.removeEventListener('open-contact-modal', onOpenContact)
      window.removeEventListener('open-terminal-modal', onOpenTerminal)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && terminalOpen) setTerminalOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [terminalOpen])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] border-b-2 shadow-retro transition-colors duration-300 ${
          isBlogTheme ? '' : 'border-[#111111] bg-[#D4D0C8] text-[#111111]'
        }`}
        style={isBlogTheme ? { backgroundColor: 'var(--event-bg)', color: 'var(--event-ink)', borderColor: 'var(--event-accent)' } : undefined}
      >
        {/* 1. Menu + Navigation Bar */}
        <div
          className={`px-3 sm:px-6 py-1.5 flex items-center justify-between gap-2 md:border-b-2 transition-colors duration-300 ${
            isBlogTheme ? '' : 'border-[#111111] bg-[#D4D0C8]'
          }`}
          style={isBlogTheme ? { backgroundColor: 'var(--event-bg)', color: 'var(--event-ink)', borderColor: 'var(--event-accent)' } : undefined}
        >
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0 min-w-0">
            <NavLink to="/" className="flex items-center gap-2 group flex-shrink-0" aria-label="Home">
              <div className="bg-[#111111] border-2 border-[#111111] px-2 sm:px-2.5 py-1 shadow-retro flex items-center gap-1.5 sm:gap-2 hover:bg-primary transition-colors whitespace-nowrap">
                <img src="/hashtag-logo.png" alt="Hashtag Official" className="h-6 sm:h-7 w-auto object-contain flex-shrink-0" />
                <span className="font-pixel text-[11px] sm:text-sm font-bold text-secondary hidden min-[360px]:inline whitespace-nowrap">
                  #HASHTAG<span aria-hidden="true" className="animate-ambient-blink">_</span>
                </span>
              </div>
            </NavLink>

            <a
              href="https://jimsgn.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center bg-[#111111] border-2 border-[#111111] px-2 sm:px-2.5 py-1 shadow-retro hover:bg-primary transition-colors flex-shrink-0"
              aria-label="JIMS Greater Noida"
            >
              <img src="/jims-logo.png" alt="JIMS Greater Noida" className="h-6 sm:h-7 w-auto object-contain flex-shrink-0" />
            </a>
          </div>

          {/* Desktop Navigation Links (lg+ so 768px tablets never crowd/clip) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                style={({ isActive }) =>
                  isBlogTheme && isActive
                    ? { backgroundColor: 'var(--event-accent)', color: 'var(--event-on-accent)', borderColor: '#111111' }
                    : isBlogTheme
                      ? { color: 'var(--event-ink)' }
                      : undefined
                }
                className={({ isActive }) =>
                  `px-2.5 xl:px-3 py-1.5 font-pixel text-xs uppercase border-2 whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? isBlogTheme
                        ? 'shadow-retro font-bold'
                        : 'bg-secondary text-[#111111] border-[#111111] shadow-retro font-bold'
                      : isBlogTheme
                        ? 'bg-transparent border-transparent hover:border-[var(--event-accent)] hover:bg-[var(--event-panel)]'
                        : 'bg-[#D4D0C8] text-[#111111] border-transparent hover:border-[#111111] hover:bg-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <a
              href="https://www.instagram.com/hashtag.jemtec"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex btn-primary px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs whitespace-nowrap"
            >
              <UserPlus size={13} className="flex-shrink-0" />
              <span className="sm:hidden">JOIN</span>
              <span className="hidden sm:inline">JOIN HASHTAG</span>
            </a>

            <button
              onClick={() => setContactOpen(true)}
              className="hidden xl:inline-flex win95-btn items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap"
            >
              <Mail size={13} className="flex-shrink-0" />
              <span>CONTACT</span>
            </button>

            <button
              className="lg:hidden win95-btn p-1.5"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* 2. Classic Interactive IE Address Bar with Autocomplete (Desktop/Tablet) */}
        <form
          ref={addressBoxRef}
          onSubmit={handleAddressSubmit}
          className={`hidden md:flex relative px-3 sm:px-6 py-1 items-center gap-2 text-xs font-mono transition-colors duration-300 ${
            isBlogTheme ? '' : 'bg-[#D4D0C8] text-[#111111]'
          }`}
          style={isBlogTheme ? { backgroundColor: 'var(--event-panel)', color: 'var(--event-ink)' } : undefined}
        >
          <label
            htmlFor="ie-address-bar"
            className={`font-bold hidden sm:inline cursor-pointer ${isBlogTheme ? '' : 'text-[#111111]'}`}
            style={isBlogTheme ? { color: 'var(--event-ink)' } : undefined}
          >
            Address
          </label>
          <div className="relative flex-1 min-w-0">
            <div className="flex items-center gap-2 bg-white border-2 border-[#111111] px-2.5 py-0.5 shadow-win95-in min-w-0 focus-within:border-primary">
              <Globe size={13} className="text-primary flex-shrink-0" aria-hidden="true" />
              <input
                id="ie-address-bar"
                type="text"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={addressOpen && filteredSuggestions.length > 0}
                aria-controls="ie-address-suggestions"
                autoComplete="off"
                value={addressInput}
                onChange={(e) => {
                  setAddressInput(e.target.value)
                  setAddressOpen(true)
                  setAddressHighlight(-1)
                }}
                onFocus={(e) => {
                  e.currentTarget.select()
                  setAddressOpen(true)
                }}
                onKeyDown={handleAddressKeyDown}
                aria-label="Internet Explorer address bar"
                title="Type a route like /events, /team, /about, or /blogs and press Enter"
                className="w-full bg-transparent text-[#111111] outline-none font-mono text-xs min-w-0"
              />
            </div>

            {addressOpen && filteredSuggestions.length > 0 && (
              <ul
                id="ie-address-suggestions"
                role="listbox"
                aria-label="Address bar suggestions"
                className="absolute left-0 right-0 top-full mt-1 bg-white border-2 border-[#111111] shadow-retro z-[120] max-h-64 overflow-y-auto divide-y divide-[#D4D0C8]"
              >
                {filteredSuggestions.map((item, idx) => {
                  const isHighlighted = idx === addressHighlight
                  const fullDisplay = `http://www.HASHTAG.com${item.path === '/' ? '/' : `${item.path}/`}`
                  return (
                    <li key={item.path} role="option" aria-selected={isHighlighted}>
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault()
                          navigateToSuggestion(item)
                        }}
                        onMouseEnter={() => setAddressHighlight(idx)}
                        className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs font-mono cursor-pointer transition-colors ${
                          isHighlighted
                            ? 'bg-primary text-white'
                            : 'bg-white text-[#111111] hover:bg-secondary'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Globe size={12} className="flex-shrink-0 opacity-75" aria-hidden="true" />
                          <span className="font-bold truncate">{fullDisplay}</span>
                          <span className={`truncate text-[11px] ${isHighlighted ? 'text-secondary' : 'text-[#555555]'}`}>
                            — {item.label}
                          </span>
                        </span>
                        <span
                          className={`px-1.5 py-0.5 border border-[#111111] text-[10px] font-bold flex-shrink-0 ${
                            isHighlighted ? 'bg-secondary text-[#111111]' : 'bg-[#F5F0DC] text-[#111111]'
                          }`}
                        >
                          {item.kind}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className="win95-btn px-2 sm:px-2.5 py-0.5 text-xs font-bold flex items-center gap-1 flex-shrink-0"
            aria-label="Open interactive terminal"
            title="Launch HASHTAG_TERM.EXE"
          >
            <Terminal size={12} />
            <span className="hidden sm:inline">TERM</span>
          </button>
          <button
            type="submit"
            className="win95-btn px-2.5 py-0.5 text-xs font-bold flex items-center gap-1 flex-shrink-0"
            aria-label="Go to address"
          >
            <span>GO</span>
            <ArrowRight size={11} />
          </button>
        </form>
      </header>

      {/* Mobile Menu Drawer — Clip-Path Reveal + Featured Society Card */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[99] pt-[64px] md:pt-[92px] px-4 pb-8 bg-halftone-blue flex flex-col justify-between overflow-y-auto gap-4"
          >
            <div className="win95-window bg-[#FFFDF5] p-4 flex flex-col gap-2">
              <div className="win95-titlebar bg-tertiary text-text-primary mb-2 flex-shrink-0">
                <span>NAVIGATION.DIR</span>
                <div className="flex items-center gap-2">
                  <span>6 ITEMS</span>
                  <Win95WindowControls
                    windowName="navigation menu"
                    onClose={() => setMobileOpen(false)}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
              {NAV_ITEMS.map(({ label, path }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 font-pixel text-base uppercase border-2 border-[#111111] transition-all ${
                      isActive
                        ? 'bg-secondary text-[#111111] shadow-retro'
                        : 'bg-white text-[#111111] hover:bg-[#D4D0C8]'
                    }`
                  }
                >
                  &gt; {label}
                </NavLink>
              ))}
              <a
                href="https://www.instagram.com/hashtag.jemtec"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full mt-2 py-3 text-sm"
              >
                <UserPlus size={16} />
                JOIN HASHTAG
              </a>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setContactOpen(true)
                  }}
                  className="win95-btn w-full py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Mail size={14} />
                  CONTACT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setTerminalOpen(true)
                  }}
                  className="win95-btn w-full py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Terminal size={14} />
                  TERMINAL
                </button>
              </div>
              </div>
            </div>

            {/* Featured Live Society Card */}
            <div className="win95-window bg-[#FFFDF5] text-[#111111] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="bg-secondary text-[#111111] border border-[#111111] px-2 py-0.5 font-mono text-xs font-bold">
                  CORE &apos;26 // JIMS GN
                </span>
                <span className="font-mono text-xs font-bold text-primary">24/7 ONLINE</span>
              </div>
              <p className="font-pixel text-sm leading-snug mb-3 text-[#111111]">
                EXPLORE HACKATHONS, WORKSHOPS &amp; TECH SESSIONS
              </p>
              <NavLink
                to="/events"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-1.5 font-pixel text-xs shadow-retro"
              >
                VIEW EVENTS <ArrowRight size={13} />
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      </AnimatePresence>

      {/* Global Interactive Terminal Modal */}
      <AnimatePresence>
        {terminalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setTerminalOpen(false)
            }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Hashtag Interactive Terminal"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xl"
            >
              <div className="flex justify-end mb-2">
                <button
                  type="button"
                  onClick={() => setTerminalOpen(false)}
                  className="win95-btn px-2.5 py-1 text-xs font-bold flex items-center gap-1"
                >
                  <X size={13} /> CLOSE [ESC]
                </button>
              </div>
              <HashtagTerminal
                onNavigate={() => setTerminalOpen(false)}
                onClose={() => setTerminalOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
