import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Menu, Mail, Send, CheckCircle, AlertCircle, Globe, ArrowRight, UserPlus, Terminal } from 'lucide-react'
import { Win95WindowControls } from '../ui/Win95Controls'
import HashtagTerminal from '../ui/HashtagTerminal'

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
        <div className="win95-titlebar bg-primary">
          <span className="flex items-center gap-2">
            <Mail size={14} />
            CONTACT_US.EXE — Send Message
          </span>
          <div className="flex items-center gap-1 flex-shrink-0">
            <span aria-hidden="true" className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center font-mono text-xs font-bold shadow-win95 leading-none select-none">
              _
            </span>
            <span aria-hidden="true" className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center font-mono text-[10px] font-bold shadow-win95 leading-none select-none">
              □
            </span>
            <button
              onClick={onClose}
              aria-label="Close contact form"
              className="w-5 h-5 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center text-xs font-bold hover:brightness-110 cursor-pointer shadow-win95 leading-none"
            >
              ×
            </button>
          </div>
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

  const addressUrl = `http://www.HASHTAG.com${location.pathname === '/' ? '/' : `${location.pathname}/`}`

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] border-b-2 border-[#111111] bg-[#D4D0C8] text-[#111111] shadow-retro">
        {/* 1. Menu + Navigation Bar */}
        <div className="px-3 sm:px-6 py-1.5 flex items-center justify-between border-b-2 border-[#111111] bg-[#D4D0C8]">
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <NavLink to="/" className="flex items-center gap-2 group flex-shrink-0" aria-label="Home">
              <div className="bg-[#111111] border-2 border-[#111111] px-2.5 py-1 shadow-retro flex items-center gap-2 hover:bg-primary transition-colors whitespace-nowrap">
                <img src="/hashtag-logo.png" alt="Hashtag Official" className="h-7 w-auto object-contain flex-shrink-0" />
                <span className="font-pixel text-xs sm:text-sm font-bold text-secondary hidden sm:inline whitespace-nowrap">
                  #HASHTAG
                </span>
              </div>
            </NavLink>

            <a
              href="https://jimsgn.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center bg-[#111111] border-2 border-[#111111] px-2.5 py-1 shadow-retro hover:bg-primary transition-colors flex-shrink-0"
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
                className={({ isActive }) =>
                  `px-2.5 xl:px-3 py-1.5 font-pixel text-xs uppercase border-2 whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'bg-secondary text-[#111111] border-[#111111] shadow-retro font-bold'
                      : 'bg-[#D4D0C8] text-[#111111] border-transparent hover:border-[#111111] hover:bg-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href="https://www.instagram.com/hashtag.jemtec"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-primary px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <UserPlus size={13} className="flex-shrink-0" />
              <span>JOIN HASHTAG</span>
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

        {/* 2. Classic IE Address Bar */}
        <div className="px-3 sm:px-6 py-1 flex items-center gap-2 bg-[#D4D0C8] text-[#111111] text-xs font-mono">
          <span className="text-[#111111] font-bold hidden sm:inline">Address</span>
          <div className="flex-1 flex items-center gap-2 bg-white border-2 border-[#111111] px-2.5 py-0.5 shadow-win95-in min-w-0">
            <Globe size={13} className="text-primary flex-shrink-0" />
            <span className="text-[#111111] truncate select-all">{addressUrl}</span>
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
          <NavLink
            to="/events"
            className="win95-btn px-2.5 py-0.5 text-xs font-bold flex items-center gap-1 flex-shrink-0"
          >
            <span>GO</span>
            <ArrowRight size={11} />
          </NavLink>
        </div>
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
            className="fixed inset-0 z-[99] pt-[92px] px-4 pb-8 bg-halftone-blue flex flex-col justify-between overflow-y-auto gap-4"
          >
            <div className="win95-window bg-[#FFFDF5] p-4 flex flex-col gap-2">
              <div className="win95-titlebar bg-tertiary text-text-primary mb-2">
                <span>NAVIGATION.DIR</span>
                <div className="flex items-center gap-2">
                  <span>6 ITEMS</span>
                  <Win95WindowControls />
                </div>
              </div>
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
              <button
                onClick={() => {
                  setMobileOpen(false)
                  setContactOpen(true)
                }}
                className="win95-btn w-full py-2.5 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Mail size={15} />
                CONTACT US
              </button>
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
              <HashtagTerminal onNavigate={() => setTerminalOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
