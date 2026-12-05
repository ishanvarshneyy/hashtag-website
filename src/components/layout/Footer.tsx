import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Mail, MapPin, Globe, FolderCheck } from 'lucide-react'
import RetroShaderBg from '../visuals/RetroShaderBg'

function formatTaskbarTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toLowerCase()
}

export default function Footer(): JSX.Element {
  const [timeStr, setTimeStr] = useState(() => formatTaskbarTime(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(formatTaskbarTime(new Date()))
    }, 30000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <footer className="relative mt-10 sm:mt-14 border-t-4 border-[#111111] bg-[#FFFDF5] overflow-hidden">
      <RetroShaderBg variant="footer" className="absolute inset-0 z-0" />
      {/* Acid Lime Ticker Strip (pauses on hover) */}
      <div className="marquee-wrap bg-secondary border-b-2 border-[#111111] py-1.5 sm:py-2 overflow-hidden">
        <div className="animate-marquee font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-[#111111]">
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
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 sm:gap-8">
          {/* Brand Window */}
          <div className="md:col-span-2 win95-window bg-white p-4 sm:p-5">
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
              A community of developers, designers, and creators coming together to build the future at JIMS Greater Noida.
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
          <div className="win95-window bg-[#F5F0DC] p-5">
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
          <div className="win95-window bg-[#F5F0DC] p-5">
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
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="flex-shrink-0 text-tertiary-ink" />
                <a href="mailto:hashtag.gn@jagannath.org" className="hover:text-primary hover:underline break-all">
                  hashtag.gn@jagannath.org
                </a>
              </li>
            </ul>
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
      <div className="bg-[#D4D0C8] border-t-2 border-[#111111] px-3 sm:px-6 py-2 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="win95-btn px-3 py-1 text-xs font-bold flex items-center gap-1.5"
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
            <Globe size={13} className="text-primary" />
            <span>Internet</span>
          </div>
          <span className="font-bold text-[#111111] tabular-nums">{timeStr}</span>
        </div>
      </div>
    </footer>
  )
}
