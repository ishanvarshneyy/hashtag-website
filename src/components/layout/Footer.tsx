import { useEffect, useRef, useState } from 'react'
import { NavLink, useMatch } from 'react-router-dom'
import { Mail, MapPin, Globe, FolderCheck, Terminal, ArrowUp } from 'lucide-react'
import LazyRetroShaderBg from '../visuals/LazyRetroShaderBg'

function formatTaskbarTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toLowerCase()
}

export default function Footer(): JSX.Element {
  const isBlogTheme = Boolean(useMatch('/blogs/:id'))
  const [timeStr, setTimeStr] = useState(() => formatTaskbarTime(new Date()))
  const [startOpen, setStartOpen] = useState(false)
  const startMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(formatTaskbarTime(new Date()))
    }, 30000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!startOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStartOpen(false)
    }
    const onClick = (e: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target as Node)) {
        setStartOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [startOpen])

  return (
    <footer
      className={`relative border-t-4 overflow-visible transition-colors duration-300 ${
        isBlogTheme ? 'mt-0' : 'mt-10 sm:mt-14 border-[#111111] bg-[#FFFDF5]'
      }`}
      style={
        isBlogTheme
          ? {
              backgroundColor: 'var(--event-bg)',
              borderColor: 'var(--event-accent)',
              backgroundImage: 'var(--event-light), var(--event-pattern)',
              backgroundSize: 'auto, var(--event-pattern-size)',
            }
          : undefined
      }
    >
      {!isBlogTheme && <LazyRetroShaderBg variant="footer" className="absolute inset-0 z-0 overflow-hidden" />}
      {/* Acid Lime / Theme Accent Ticker Strip (pauses on hover) */}
      <div
        className={`marquee-wrap border-b-2 border-[#111111] py-1.5 sm:py-2 overflow-hidden ${
          isBlogTheme ? '' : 'bg-secondary text-[#111111]'
        }`}
        style={isBlogTheme ? { backgroundColor: 'var(--event-accent)', color: 'var(--event-on-accent)' } : undefined}
      >
        <div className="animate-marquee font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="mx-6 flex items-center gap-6">
              <span>24/7 TECH SOCIETY</span>
              <span className="text-tertiary-ink" aria-hidden="true">★</span>
              <span>JIMS GREATER NOIDA</span>
              <span className="text-primary">★</span>
              <span>HASHTAG OFFICIAL</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Brand Window */}
          <div className="md:col-span-2 lg:col-span-5 win95-window bg-white p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
              <NavLink to="/" className="flex items-center gap-2.5 sm:gap-3 bg-[#111111] border-2 border-[#111111] px-3 py-2 shadow-retro hover:bg-primary transition-colors">
                <img src="/hashtag-logo.png" alt="Hashtag Official" className="h-9 sm:h-10 w-auto object-contain" decoding="async" />
                <span className="font-pixel text-sm sm:text-base font-bold text-secondary">#HASHTAG</span>
              </NavLink>
              <a
                href="https://jimsgn.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#111111] border-2 border-[#111111] px-3 py-2 shadow-retro hover:bg-primary transition-colors"
                aria-label="JIMS Greater Noida"
              >
                <img src="/jims-logo.png" alt="JIMS Greater Noida" className="h-8 sm:h-9 w-auto object-contain" decoding="async" />
              </a>
            </div>
            <p className="text-[#111111] font-body text-[15px] leading-relaxed max-w-md mb-6">
              A student-run collective of developers, designers, and creators building the future of tech culture at JIMS Greater Noida.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: 'X', path: 'https://x.com/Hashtag_Jemtec' },
                { label: 'Instagram', path: 'https://www.instagram.com/hashtag.jemtec' },
                { label: 'LinkedIn', path: 'https://www.linkedin.com/company/hashtag-jemtec-official/' },
                { label: 'YouTube', path: 'https://www.youtube.com/@hashtagjemtec' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win95-btn px-3 py-1.5 text-xs font-bold uppercase"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 win95-window bg-[#F5F0DC] p-5">
            <h3 className="font-pixel text-sm uppercase bg-primary text-white px-2.5 py-1 border-2 border-[#111111] mb-4 inline-block">
              DIRECTORY
            </h3>
            <ul className="flex flex-col gap-2 font-mono text-xs font-bold">
              <li><NavLink to="/" className="hover:text-primary hover:underline">&gt; HOME</NavLink></li>
              <li><NavLink to="/about" className="hover:text-primary hover:underline">&gt; ABOUT US</NavLink></li>
              <li><NavLink to="/events" className="hover:text-primary hover:underline">&gt; EVENTS</NavLink></li>
              <li><NavLink to="/team" className="hover:text-primary hover:underline">&gt; TEAM</NavLink></li>
              <li><NavLink to="/blogs" className="hover:text-primary hover:underline">&gt; BLOGS</NavLink></li>
              <li><NavLink to="/alumni" className="hover:text-primary hover:underline">&gt; ALUMNI</NavLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 win95-window bg-[#F5F0DC] p-5 flex flex-col justify-between">
            <div>
              <h3 className="font-pixel text-sm uppercase bg-tertiary text-[#111111] px-2.5 py-1 border-2 border-[#111111] mb-4 inline-block">
                CONTACT
              </h3>
              <ul className="flex flex-col gap-4 text-xs font-body text-[#2B2B2B] mb-5">
                <li className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 flex-shrink-0 text-primary" />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=48%2F4%2C%20Knowledge%20Park%20III%2C%20Greater%20Noida%2C%20Noida%2C%20Uttar%20Pradesh%20201310"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary hover:underline leading-snug"
                  >
                    48/4, Knowledge Park III, Greater Noida, UP 201310
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={15} className="flex-shrink-0 text-tertiary-ink" />
                  <a href="mailto:hashtag.gn@jagannath.org" className="hover:text-primary hover:underline break-words min-w-0">
                    hashtag.gn@jagannath.org
                  </a>
                </li>
              </ul>
            </div>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-contact-modal'))}
              className="btn-primary w-full py-2 text-xs"
            >
              <Mail size={14} />
              SEND MESSAGE
            </button>
          </div>
        </div>
      </div>

      {/* Classic Win95 Bottom Taskbar */}
      <div
        className={`relative z-20 border-t-2 px-3 sm:px-6 py-2 flex items-center justify-between gap-3 flex-wrap transition-colors duration-300 ${
          isBlogTheme ? '' : 'bg-[#D4D0C8] border-[#111111]'
        }`}
        style={
          isBlogTheme
            ? { backgroundColor: 'var(--event-panel)', color: 'var(--event-ink)', borderColor: 'var(--event-accent)' }
            : undefined
        }
      >
        <div ref={startMenuRef} className="relative flex items-center gap-3">
          {startOpen && (
            <div
              role="menu"
              aria-label="Hashtag Start Menu"
              className="absolute bottom-full left-0 mb-2 w-72 win95-window bg-[#D4D0C8] z-50 overflow-hidden flex"
            >
              {/* Classic Win95 Vertical Sidebar Strip */}
              <div
                aria-hidden="true"
                className="w-8 bg-primary text-white border-r-2 border-[#111111] flex items-end justify-center py-3 select-none"
              >
                <span
                  className="font-pixel text-[11px] font-bold tracking-widest uppercase text-secondary whitespace-nowrap"
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                >
                  HASHTAG_95
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="bg-[#111111] text-white px-3 py-1.5 border-b-2 border-[#111111] font-pixel text-[11px] flex items-center justify-between">
                  <span>HASHTAG_OS v2.6</span>
                  <span className="bg-secondary text-[#111111] px-1.5 py-0.5 text-[9px]">MENU</span>
                </div>
                <div className="p-1.5 flex flex-col gap-1 font-mono text-xs font-bold">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'About Society', to: '/about' },
                    { label: 'Events Directory', to: '/events' },
                    { label: 'Core Team', to: '/team' },
                    { label: 'Journal & Blogs', to: '/blogs' },
                    { label: 'Alumni Archive', to: '/alumni' },
                  ].map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setStartOpen(false)}
                      className={({ isActive }) =>
                        `px-2.5 py-1.5 border border-[#111111] transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-secondary text-[#111111]'
                            : 'bg-white text-[#111111] hover:bg-secondary'
                        }`
                      }
                    >
                      <span>&gt; {item.label}</span>
                    </NavLink>
                  ))}
                  <div className="border-t border-[#111111]/25 my-0.5" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setStartOpen(false)
                      window.dispatchEvent(new CustomEvent('open-terminal-modal'))
                    }}
                    className="px-2.5 py-1.5 bg-[#111111] text-secondary hover:bg-primary hover:text-white border border-[#111111] transition-colors flex items-center gap-2 text-left cursor-pointer"
                  >
                    <Terminal size={13} /> HASHTAG_TERM.EXE
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setStartOpen(false)
                      window.dispatchEvent(new CustomEvent('open-contact-modal'))
                    }}
                    className="px-2.5 py-1.5 bg-white hover:bg-tertiary border border-[#111111] transition-colors flex items-center gap-2 text-left cursor-pointer"
                  >
                    <Mail size={13} /> CONTACT_US.EXE
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setStartOpen(false)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="px-2.5 py-1.5 bg-[#F5F0DC] hover:bg-secondary border border-[#111111] transition-colors flex items-center gap-2 text-left cursor-pointer"
                  >
                    <ArrowUp size={13} /> Back to Top
                  </button>
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setStartOpen((v) => !v)}
            aria-expanded={startOpen}
            aria-label="Toggle Win95 Start menu"
            className={`win95-btn px-3 py-1 text-xs font-bold flex items-center gap-1.5 ${
              startOpen ? 'bg-secondary' : ''
            }`}
          >
            <span className="w-2.5 h-2.5 bg-primary inline-block border border-[#111111]" />
            Start
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white border-2 border-[#111111] shadow-win95-in font-mono text-xs">
            <FolderCheck size={14} className="text-primary" />
            <span>File Saved — © {new Date().getFullYear()} HASHTAG OFFICIAL</span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white border-2 border-[#111111] shadow-win95-in">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-primary animate-ambient-pulse" />
            <Globe size={13} className="text-primary" />
            <span>Internet</span>
          </div>
          <span className="font-bold text-[#111111] tabular-nums">{timeStr}</span>
        </div>
      </div>
    </footer>
  )
}
