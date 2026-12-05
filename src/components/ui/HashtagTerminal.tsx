import { useState, useRef, useEffect, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react'
import { Win95WindowControls } from './Win95Controls'

interface TerminalLine {
  id: number
  type: 'cmd' | 'out' | 'accent' | 'error'
  text: string
}

const INITIAL_LINES: TerminalLine[] = [
  { id: 1, type: 'accent', text: 'HASHTAG_OS v2.6 [JIMS GREATER NOIDA // EST. 2019]' },
  { id: 2, type: 'out', text: 'Type "help" for commands or click a chip below.' },
]

const QUICK_COMMANDS = ['help', 'events', 'tracks', 'cd /events', 'contact']

interface HashtagTerminalProps {
  compact?: boolean
  onNavigate?: () => void
  className?: string
}

export default function HashtagTerminal({
  compact = false,
  onNavigate,
  className = '',
}: HashtagTerminalProps): JSX.Element {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES)
  const [input, setInput] = useState('')
  const navigate = useNavigate()
  const scrollRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(3)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const pushLines = (entries: Array<Omit<TerminalLine, 'id'>>) => {
    setLines((prev) => [
      ...prev.slice(-24),
      ...entries.map((e) => ({ ...e, id: nextId.current++ })),
    ])
  }

  const runCommand = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    const lower = cmd.toLowerCase()

    if (lower === 'clear' || lower === 'cls') {
      setLines(INITIAL_LINES)
      return
    }

    const out: Array<Omit<TerminalLine, 'id'>> = [{ type: 'cmd', text: `> ${cmd}` }]

    if (lower === 'help') {
      out.push(
        { type: 'accent', text: 'AVAILABLE COMMANDS:' },
        { type: 'out', text: '  whoami      — Society identity & mission' },
        { type: 'out', text: '  events      — Flagship hackathons & comps' },
        { type: 'out', text: '  tracks      — 7 Core Divisions' },
        { type: 'out', text: '  ls          — List site directories' },
        { type: 'out', text: '  cd /<page>  — Navigate (about, events, team, blogs, alumni)' },
        { type: 'out', text: '  contact     — Launch CONTACT_US.EXE' },
        { type: 'out', text: '  clear       — Clear terminal buffer' }
      )
    } else if (lower === 'whoami') {
      out.push(
        { type: 'accent', text: 'HASHTAG OFFICIAL — JIMS GREATER NOIDA' },
        { type: 'out', text: 'Active since 2019 · 500+ builders · ₹15L+ prize pools hosted.' },
        { type: 'out', text: 'Status: 24/7 CREATIVE TECH LAB [ONLINE]' }
      )
    } else if (lower === 'events') {
      out.push(
        { type: 'accent', text: 'FLAGSHIP EVENTS:' },
        { type: 'out', text: '• Hacktivate 2.0 (24-Hr Hackathon)' },
        { type: 'out', text: '• Brand Brawl (UI/UX & Brand Sprint)' },
        { type: 'out', text: '• Code Trek / Relay Coding / Cryptic Hunt' },
        { type: 'out', text: 'Run "cd /events" to enter interactive worlds.' }
      )
    } else if (lower === 'tracks' || lower === 'divisions') {
      out.push(
        { type: 'accent', text: '7 CORE DIVISIONS:' },
        { type: 'out', text: '01 TECHNICAL   02 GRAPHICS   03 AI & ML   04 UI/UX' },
        { type: 'out', text: '05 PR & MEDIA  06 CONTENT    07 MANAGEMENT' }
      )
    } else if (lower === 'ls' || lower === 'dir') {
      out.push(
        { type: 'out', text: 'drwxr-xr-x  /about     /events    /team' },
        { type: 'out', text: 'drwxr-xr-x  /blogs     /alumni    /contact' }
      )
    } else if (lower === 'contact') {
      out.push({ type: 'accent', text: 'LAUNCHING CONTACT_US.EXE...' })
      window.dispatchEvent(new CustomEvent('open-contact-modal'))
    } else if (lower === 'join') {
      out.push({ type: 'accent', text: 'OPENING @hashtag.jemtec ON INSTAGRAM...' })
      window.open('https://www.instagram.com/hashtag.jemtec', '_blank', 'noopener,noreferrer')
    } else if (lower.startsWith('cd ') || lower.startsWith('open ')) {
      const target = lower.replace(/^(cd|open)\s+/, '').replace(/^\/+/, '').trim()
      const routes: Record<string, string> = {
        home: '/',
        '': '/',
        '~': '/',
        about: '/about',
        events: '/events',
        team: '/team',
        blogs: '/blogs',
        alumni: '/alumni',
      }
      if (target === 'contact') {
        out.push({ type: 'accent', text: 'LAUNCHING CONTACT_US.EXE...' })
        window.dispatchEvent(new CustomEvent('open-contact-modal'))
      } else if (routes[target]) {
        out.push({ type: 'accent', text: `NAVIGATING TO ${routes[target]}...` })
        navigate(routes[target])
        onNavigate?.()
      } else {
        out.push({ type: 'error', text: `ERR: directory "/${target}" not found. Try "ls".` })
      }
    } else if (lower === 'sudo' || lower.startsWith('sudo ')) {
      out.push({ type: 'accent', text: 'PERMISSION GRANTED: WELCOME TO CORE \'26 ENERGY ★' })
    } else {
      out.push({ type: 'error', text: `Unknown command "${cmd}". Type "help" for options.` })
    }

    pushLines(out)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    runCommand(input)
    setInput('')
  }

  return (
    <div className={`win95-window bg-[#111111] text-[#FFFDF5] overflow-hidden flex flex-col ${className}`}>
      <div className="win95-titlebar bg-[#111111] text-secondary border-b-2 border-[#FFFDF5]/20">
        <span className="flex items-center gap-2 truncate">
          <TerminalIcon size={13} className="text-secondary flex-shrink-0" />
          <span className="truncate">HASHTAG_TERM.EXE — BASH</span>
        </span>
        <Win95WindowControls />
      </div>

      <div
        ref={scrollRef}
        className={`p-3 sm:p-4 font-mono text-xs leading-relaxed overflow-y-auto space-y-1 bg-[#111111] ${
          compact ? 'h-36 sm:h-40' : 'h-48 sm:h-56'
        }`}
        aria-live="polite"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={
              line.type === 'cmd'
                ? 'text-white font-bold'
                : line.type === 'accent'
                ? 'text-secondary font-bold'
                : line.type === 'error'
                ? 'text-tertiary font-bold'
                : 'text-[#D4D0C8]'
            }
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Quick command chips */}
      <div className="px-3 py-2 bg-[#1A1A1A] border-t border-[#FFFDF5]/15 flex flex-wrap items-center gap-1.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2 py-0.5 bg-[#2B2B2B] hover:bg-secondary hover:text-[#111111] text-secondary border border-secondary/50 font-mono text-[11px] font-bold transition-colors cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Input prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-3 py-2 bg-[#0A0A0A] border-t-2 border-primary"
      >
        <span className="font-mono text-xs font-bold text-secondary select-none">
          guest@hashtag:~$
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='type "help" or "cd /events"'
          aria-label="Terminal command input"
          className="flex-1 min-w-0 bg-transparent text-white font-mono text-xs outline-none placeholder:text-[#808080]"
        />
        <button
          type="submit"
          aria-label="Run terminal command"
          className="px-2 py-1 bg-secondary text-[#111111] border border-[#111111] font-pixel text-[10px] font-bold flex items-center gap-1 hover:bg-tertiary transition-colors cursor-pointer flex-shrink-0"
        >
          RUN <CornerDownLeft size={10} />
        </button>
      </form>
    </div>
  )
}
