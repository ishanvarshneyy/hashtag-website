import { useState, useRef, useEffect, useMemo, type FormEvent, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react'
import { Win95ClosedBar, Win95WindowControls, useWindowState } from './Win95Controls'
import { EVENTS } from '../../constants/data'

const BASE_COMMANDS = [
  'help',
  'neofetch',
  'whoami',
  'events',
  'tracks',
  'divisions',
  'ls',
  'dir',
  'cd /home',
  'cd /about',
  'cd /events',
  'cd /team',
  'cd /blogs',
  'cd /alumni',
  'cd /contact',
  ...EVENTS.map((ev) => `cd /events/${ev.id}`),
  'cat readme',
  'jims',
  'hacktivate',
  'coffee',
  'contact',
  'join',
  'clear',
  'sudo',
]

interface TerminalLine {
  id: number
  type: 'cmd' | 'out' | 'accent' | 'error'
  text: string
}

const INITIAL_LINES: TerminalLine[] = [
  { id: 1, type: 'accent', text: 'HASHTAG_OS v2.6 [JIMS GREATER NOIDA // EST. 2019]' },
  { id: 2, type: 'out', text: 'Type "help" for commands, "neofetch" for specs, or click a chip below.' },
]

const QUICK_COMMANDS = ['help', 'neofetch', 'events', 'tracks', 'cd /events', 'contact']

interface HashtagTerminalProps {
  compact?: boolean
  onNavigate?: () => void
  onClose?: () => void
  className?: string
}

export default function HashtagTerminal({
  compact = false,
  onNavigate,
  onClose,
  className = '',
}: HashtagTerminalProps): JSX.Element {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState<number>(-1)
  const termWin = useWindowState()
  const navigate = useNavigate()
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(3)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines, termWin.isMinimized])

  const pushLines = (entries: Array<Omit<TerminalLine, 'id'>>) => {
    setLines((prev) => [
      ...prev.slice(-30),
      ...entries.map((e) => ({ ...e, id: nextId.current++ })),
    ])
  }

  const runCommand = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    const lower = cmd.toLowerCase()
    setHistory((prev) => [cmd, ...prev.slice(0, 19)])
    setHistoryIdx(-1)

    if (lower === 'clear' || lower === 'cls') {
      setLines(INITIAL_LINES)
      return
    }

    const out: Array<Omit<TerminalLine, 'id'>> = [{ type: 'cmd', text: `> ${cmd}` }]

    if (lower === 'help') {
      out.push(
        { type: 'accent', text: 'AVAILABLE COMMANDS:' },
        { type: 'out', text: '  whoami        — Society identity & mission' },
        { type: 'out', text: '  neofetch      — System specs & ASCII crest' },
        { type: 'out', text: '  events        — Flagship hackathons & comps' },
        { type: 'out', text: '  tracks        — 7 Core Divisions' },
        { type: 'out', text: '  ls            — List site directories' },
        { type: 'out', text: '  cd /<page>    — Navigate (about, events, team, blogs, alumni)' },
        { type: 'out', text: '  cat readme    — Read society manifesto' },
        { type: 'out', text: '  contact       — Launch CONTACT_US.EXE' },
        { type: 'out', text: '  clear         — Clear terminal buffer' }
      )
    } else if (lower === 'neofetch') {
      out.push(
        { type: 'accent', text: '   ##  ##   HASHTAG_OS v2.6 (JIMS Greater Noida)' },
        { type: 'accent', text: ' ########   ------------------------------------' },
        { type: 'out', text: '   ##  ##   EST: 2019 · CAMPUS: Knowledge Park III' },
        { type: 'out', text: ' ########   REACH: 500+ Builders · PRIZES: ₹15L+' },
        { type: 'out', text: '   ##  ##   TRACKS: 7 Divisions · PARTNERS: 17+' },
        { type: 'out', text: '            SHELL: bash · THEME: Win95 + Y2K' }
      )
    } else if (lower === 'whoami') {
      out.push(
        { type: 'accent', text: 'HASHTAG OFFICIAL — JIMS GREATER NOIDA' },
        { type: 'out', text: 'Active since 2019 · 500+ builders · ₹15L+ prize pools hosted.' },
        { type: 'out', text: 'Status: 24/7 CREATIVE TECH LAB [ONLINE]' }
      )
    } else if (lower === 'cat readme' || lower === 'cat readme.txt' || lower === 'readme') {
      out.push(
        { type: 'accent', text: 'README.TXT — HASHTAG MANIFESTO' },
        { type: 'out', text: 'Bridge academic learning and industry standards through' },
        { type: 'out', text: 'hackathons, hands-on workshops, and peer mentorship.' }
      )
    } else if (lower === 'jims') {
      out.push(
        { type: 'accent', text: 'JIMS GREATER NOIDA × HASHTAG' },
        { type: 'out', text: '48/4, Knowledge Park III, Greater Noida, UP 201310' }
      )
    } else if (lower === 'hacktivate') {
      out.push(
        { type: 'accent', text: 'HACKTIVATE 2.0 — 36 HOURS OF BUILDING' },
        { type: 'out', text: 'Launching /events/hacktivate2...' }
      )
      navigate('/events/hacktivate2')
      onNavigate?.()
    } else if (lower === 'coffee') {
      out.push(
        { type: 'accent', text: '☕ BREWING LATE-NIGHT HACKATHON FUEL...' },
        { type: 'out', text: 'Status: 200 OK — Ready to ship.' }
      )
    } else if (lower === 'events') {
      out.push(
        { type: 'accent', text: 'FLAGSHIP EVENTS:' },
        { type: 'out', text: '• Hacktivate 2.0 (36-Hr Hackathon)' },
        { type: 'out', text: '• TroubleShoot Ideathon (Microsoft Noida)' },
        { type: 'out', text: '• Brand Brawl / CodeTrek / Relay Coding / Cryptic Hunt' },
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
        { type: 'out', text: 'drwxr-xr-x  /blogs     /alumni    /contact' },
        { type: 'out', text: '-rw-r--r--  readme.txt' }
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
        ...Object.fromEntries(EVENTS.map((ev) => [`events/${ev.id}`, `/events/${ev.id}`])),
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

  const autocompleteMatches = useMemo(() => {
    const q = input.trim().toLowerCase()
    if (!q) return []
    return BASE_COMMANDS.filter((c) => c.startsWith(q) && c !== q).slice(0, 5)
  }, [input])

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      if (autocompleteMatches.length > 0) {
        e.preventDefault()
        setInput(autocompleteMatches[0])
      }
      return
    }
    if (e.key === 'ArrowUp') {
      if (history.length === 0) return
      e.preventDefault()
      const next = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      if (historyIdx < 0) return
      e.preventDefault()
      const next = historyIdx - 1
      setHistoryIdx(next)
      setInput(next >= 0 ? history[next] : '')
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    runCommand(input)
    setInput('')
  }

  if (!onClose && termWin.isClosed) {
    return (
      <Win95ClosedBar
        windowName="HASHTAG_TERM.EXE — BASH"
        onRestore={termWin.restore}
        className={className}
      />
    )
  }

  return (
    <div className={`win95-window bg-[#111111] text-[#FFFDF5] overflow-hidden flex flex-col ${className} ${termWin.windowClassName}`}>
      <div className="win95-titlebar bg-[#111111] text-secondary border-b-2 border-[#FFFDF5]/20 flex-shrink-0">
        <span className="flex items-center gap-2 truncate">
          <TerminalIcon size={13} className="text-secondary flex-shrink-0" />
          <span className="truncate">HASHTAG_TERM.EXE — BASH</span>
        </span>
        <Win95WindowControls
          windowName="HASHTAG_TERM.EXE"
          {...termWin.controlsProps}
          onClose={onClose ?? termWin.close}
        />
      </div>

      {!termWin.isMinimized && (
        <>
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className={`font-mono text-xs leading-relaxed overflow-y-auto space-y-1 bg-[#111111] cursor-text ${
              termWin.isMaximized
                ? 'p-4 sm:p-5 flex-1 min-h-0'
                : compact
                ? 'p-3 h-24 sm:h-28'
                : 'p-3 sm:p-4 h-48 sm:h-56'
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
                    ? 'text-secondary font-bold whitespace-pre-wrap'
                    : line.type === 'error'
                    ? 'text-tertiary font-bold'
                    : 'text-[#D4D0C8] whitespace-pre-wrap'
                }
              >
                {line.text}
              </div>
            ))}
          </div>

          {/* Quick command chips */}
          <div className={`px-3 bg-[#1A1A1A] border-t border-[#FFFDF5]/15 flex flex-wrap items-center gap-1.5 ${compact ? 'py-1.5' : 'py-2'}`}>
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

          {/* Autocomplete bar (shows when typing) */}
          {autocompleteMatches.length > 0 && (
            <div
              aria-label="Terminal command suggestions"
              className="px-3 py-1 bg-[#141414] border-t border-secondary/30 flex flex-wrap items-center gap-1.5 font-mono text-[11px]"
            >
              <span className="text-[#808080] select-none">TAB:</span>
              {autocompleteMatches.map((match, idx) => (
                <button
                  key={match}
                  type="button"
                  onClick={() => {
                    setInput(match)
                    inputRef.current?.focus()
                  }}
                  className={`px-1.5 py-0.5 border cursor-pointer transition-colors ${
                    idx === 0
                      ? 'bg-secondary/20 text-secondary border-secondary/60 font-bold'
                      : 'bg-[#222222] text-[#D4D0C8] border-[#444444] hover:border-secondary'
                  }`}
                >
                  {match}
                </button>
              ))}
            </div>
          )}

          {/* Input prompt */}
          <form
            onSubmit={handleSubmit}
            className={`flex items-center gap-2 px-3 bg-[#0A0A0A] border-t-2 border-primary ${compact ? 'py-1.5' : 'py-2'}`}
          >
            <span className="font-mono text-xs font-bold text-secondary select-none">
              guest@hashtag:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='type "help" or press TAB to autocomplete'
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
        </>
      )}
    </div>
  )
}
