import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

type ScreenView = 'home' | 'menu' | 'nav' | 'snake'
type Dir = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

interface Point {
  x: number
  y: number
}

const GRID_W = 14
const GRID_H = 10

const MENU_OPTIONS = [
  { id: 'snake', label: '1. Snake II' },
  { id: 'nav', label: '2. Go to Page' },
  { id: 'events', label: '3. Events' },
  { id: 'contact', label: '4. SMS Contact' },
  { id: 'light', label: '5. Switch LCD' },
] as const

const NAV_ROUTES = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Events', path: '/events' },
  { label: 'Team', path: '/team' },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Alumni', path: '/alumni' },
] as const

const KEYPAD_BUTTONS = [
  { digit: '1', sub: 'oo' },
  { digit: '2', sub: 'abc' },
  { digit: '3', sub: 'def' },
  { digit: '4', sub: 'ghi' },
  { digit: '5', sub: 'jkl' },
  { digit: '6', sub: 'mno' },
  { digit: '7', sub: 'pqrs' },
  { digit: '8', sub: 'tuv' },
  { digit: '9', sub: 'wxyz' },
  { digit: '*', sub: '+' },
  { digit: '0', sub: '_' },
  { digit: '#', sub: '⇧' },
] as const

function randomFood(snake: Point[]): Point {
  for (let i = 0; i < 40; i++) {
    const pt = {
      x: Math.floor(Math.random() * GRID_W),
      y: Math.floor(Math.random() * GRID_H),
    }
    if (!snake.some((s) => s.x === pt.x && s.y === pt.y)) return pt
  }
  return { x: 2, y: 2 }
}

export default function NokiaPhoneModal({ onClose }: { onClose: () => void }): JSX.Element {
  const navigate = useNavigate()
  const [view, setView] = useState<ScreenView>('menu')
  const [menuIdx, setMenuIdx] = useState(0)
  const [navIdx, setNavIdx] = useState(0)
  const [mintLight, setMintLight] = useState(false)
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  )

  // Snake II state
  const [snake, setSnake] = useState<Point[]>([
    { x: 5, y: 5 },
    { x: 4, y: 5 },
    { x: 3, y: 5 },
  ])
  const [food, setFood] = useState<Point>({ x: 10, y: 5 })
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const dirRef = useRef<Dir>('RIGHT')

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      )
    }, 30000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const resetSnake = useCallback(() => {
    const initial = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ]
    dirRef.current = 'RIGHT'
    setSnake(initial)
    setFood(randomFood(initial))
    setScore(0)
    setGameOver(false)
  }, [])

  const steerSnake = useCallback((next: Dir) => {
    const cur = dirRef.current
    if (
      (cur === 'UP' && next === 'DOWN') ||
      (cur === 'DOWN' && next === 'UP') ||
      (cur === 'LEFT' && next === 'RIGHT') ||
      (cur === 'RIGHT' && next === 'LEFT')
    ) {
      return
    }
    dirRef.current = next
  }, [])

  useEffect(() => {
    if (view !== 'snake' || gameOver) return
    const timer = window.setInterval(() => {
      setSnake((prev) => {
        const head = prev[0]
        const d = dirRef.current
        const nextHead = {
          x: (head.x + (d === 'RIGHT' ? 1 : d === 'LEFT' ? -1 : 0) + GRID_W) % GRID_W,
          y: (head.y + (d === 'DOWN' ? 1 : d === 'UP' ? -1 : 0) + GRID_H) % GRID_H,
        }
        if (prev.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y)) {
          setGameOver(true)
          return prev
        }
        const ate = nextHead.x === food.x && nextHead.y === food.y
        const nextSnake = ate ? [nextHead, ...prev] : [nextHead, ...prev.slice(0, -1)]
        if (ate) {
          setScore((s) => s + 10)
          setFood(randomFood(nextSnake))
        }
        return nextSnake
      })
    }, 180)
    return () => window.clearInterval(timer)
  }, [view, gameOver, food])

  const selectMenuOption = useCallback(
    (idx: number) => {
      const option = MENU_OPTIONS[idx]
      if (!option) return
      if (option.id === 'snake') {
        resetSnake()
        setView('snake')
      } else if (option.id === 'nav') {
        setNavIdx(0)
        setView('nav')
      } else if (option.id === 'events') {
        onClose()
        navigate('/events')
      } else if (option.id === 'contact') {
        onClose()
        window.dispatchEvent(new CustomEvent('open-contact-modal'))
      } else if (option.id === 'light') {
        setMintLight((v) => !v)
      }
    },
    [navigate, onClose, resetSnake]
  )

  const handleNaviPress = useCallback(() => {
    if (view === 'home') {
      setView('menu')
    } else if (view === 'menu') {
      selectMenuOption(menuIdx)
    } else if (view === 'nav') {
      const route = NAV_ROUTES[navIdx]
      if (route) {
        onClose()
        navigate(route.path)
      }
    } else if (view === 'snake' && gameOver) {
      resetSnake()
    }
  }, [view, menuIdx, navIdx, gameOver, selectMenuOption, navigate, onClose, resetSnake])

  const handleBackPress = useCallback(() => {
    if (view === 'snake' || view === 'nav') {
      setView('menu')
    } else if (view === 'menu') {
      setView('home')
    } else {
      onClose()
    }
  }, [view, onClose])

  const handleUp = useCallback(() => {
    if (view === 'menu') setMenuIdx((i) => (i - 1 + MENU_OPTIONS.length) % MENU_OPTIONS.length)
    else if (view === 'nav') setNavIdx((i) => (i - 1 + NAV_ROUTES.length) % NAV_ROUTES.length)
    else if (view === 'snake') steerSnake('UP')
  }, [view, steerSnake])

  const handleDown = useCallback(() => {
    if (view === 'menu') setMenuIdx((i) => (i + 1) % MENU_OPTIONS.length)
    else if (view === 'nav') setNavIdx((i) => (i + 1) % NAV_ROUTES.length)
    else if (view === 'snake') steerSnake('DOWN')
  }, [view, steerSnake])

  const handleDigit = (digit: string) => {
    if (view === 'snake') {
      if (digit === '2') steerSnake('UP')
      else if (digit === '8') steerSnake('DOWN')
      else if (digit === '4') steerSnake('LEFT')
      else if (digit === '6') steerSnake('RIGHT')
      else if (digit === '5' && gameOver) resetSnake()
      return
    }
    if (view === 'menu') {
      const idx = Number(digit) - 1
      if (idx >= 0 && idx < MENU_OPTIONS.length) {
        setMenuIdx(idx)
        selectMenuOption(idx)
      }
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        handleUp()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        handleDown()
      } else if (e.key === 'ArrowLeft' && view === 'snake') {
        e.preventDefault()
        steerSnake('LEFT')
      } else if (e.key === 'ArrowRight' && view === 'snake') {
        e.preventDefault()
        steerSnake('RIGHT')
      } else if (e.key === 'Enter') {
        e.preventDefault()
        handleNaviPress()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, handleUp, handleDown, handleNaviPress, steerSnake, view])

  const lcdBg = mintLight ? '#C7F0D8' : '#9ead6f'
  const lcdInk = mintLight ? '#22301E' : '#111b0b'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Nokia 3310 interactive phone"
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 14 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-[310px] select-none"
      >
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={onClose}
            className="win95-btn px-2.5 py-1 text-xs font-bold flex items-center gap-1"
          >
            <X size={13} /> CLOSE [ESC]
          </button>
        </div>

        {/* Authentic Nokia 3310 Midnight-Blue Handset */}
        <div className="rounded-[38px] bg-[#262d3d] border-4 border-[#11151f] shadow-[8px_8px_0px_#111111] px-4 pt-4 pb-5 text-[#e4e8f0]">
          {/* Earpiece & NOKIA Badge */}
          <div className="flex flex-col items-center gap-1.5 mb-2.5">
            <div className="flex gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((d) => (
                <span key={d} className="w-1.5 h-1.5 rounded-full bg-[#11151f]" />
              ))}
            </div>
            <span className="font-pixel text-[11px] tracking-[0.26em] text-[#d9e0ec] font-bold">
              NOKIA
            </span>
          </div>

          {/* Metallic Silver Screen Frame */}
          <div className="rounded-xl bg-[#a9b2c3] p-2 border-2 border-[#161b26]">
            {/* 84x48 Style LCD Screen */}
            <div
              style={{ backgroundColor: lcdBg, color: lcdInk }}
              className="rounded-md border-2 border-[#3c442b] p-2 font-pixel flex flex-col justify-between min-h-[195px]"
            >
              {/* Status Bar */}
              <div
                style={{ borderColor: lcdInk }}
                className="flex items-center justify-between text-[9px] border-b pb-1 mb-1.5"
              >
                <div className="flex items-end gap-[1.5px] h-2.5">
                  <span style={{ backgroundColor: lcdInk }} className="w-[2px] h-1" />
                  <span style={{ backgroundColor: lcdInk }} className="w-[2px] h-1.5" />
                  <span style={{ backgroundColor: lcdInk }} className="w-[2px] h-2" />
                  <span style={{ backgroundColor: lcdInk }} className="w-[2px] h-2.5" />
                  <span className="ml-1 font-bold">HASHTAG</span>
                </div>
                <span className="tabular-nums font-bold">{clock}</span>
                <div style={{ borderColor: lcdInk }} className="w-4 h-2 border p-[1px] flex gap-[1px]">
                  <span style={{ backgroundColor: lcdInk }} className="flex-1" />
                  <span style={{ backgroundColor: lcdInk }} className="flex-1" />
                  <span style={{ backgroundColor: lcdInk }} className="flex-1" />
                </div>
              </div>

              {/* Screen Content */}
              <div className="flex-1 flex flex-col justify-center">
                {view === 'home' && (
                  <div className="text-center space-y-2 py-4">
                    <p className="text-sm font-bold tracking-wider">#HASHTAG</p>
                    <p className="text-[10px]">JIMS GREATER NOIDA</p>
                    <p className="text-base font-bold tabular-nums">{clock}</p>
                  </div>
                )}

                {view === 'menu' && (
                  <div>
                    <div
                      style={{ borderColor: lcdInk }}
                      className="text-center text-[10px] font-bold border-b border-dashed pb-0.5 mb-1"
                    >
                      Menu
                    </div>
                    <ul className="space-y-0.5 text-[10px]">
                      {MENU_OPTIONS.map((opt, idx) => {
                        const active = idx === menuIdx
                        return (
                          <li key={opt.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setMenuIdx(idx)
                                selectMenuOption(idx)
                              }}
                              style={
                                active
                                  ? { backgroundColor: lcdInk, color: lcdBg }
                                  : { color: lcdInk }
                              }
                              className="w-full text-left px-1.5 py-0.5 font-bold"
                            >
                              {opt.label}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}

                {view === 'nav' && (
                  <div>
                    <div
                      style={{ borderColor: lcdInk }}
                      className="text-center text-[10px] font-bold border-b border-dashed pb-0.5 mb-1"
                    >
                      Go to Page
                    </div>
                    <ul className="space-y-0.5 text-[10px]">
                      {NAV_ROUTES.map((r, idx) => {
                        const active = idx === navIdx
                        return (
                          <li key={r.path}>
                            <button
                              type="button"
                              onClick={() => {
                                onClose()
                                navigate(r.path)
                              }}
                              style={
                                active
                                  ? { backgroundColor: lcdInk, color: lcdBg }
                                  : { color: lcdInk }
                              }
                              className="w-full text-left px-1.5 py-0.5 font-bold"
                            >
                              {idx + 1}. {r.label}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}

                {view === 'snake' && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[9px] font-bold">
                      <span>SNAKE II</span>
                      <span className="tabular-nums">PTS: {score}</span>
                    </div>
                    <div
                      style={{ borderColor: lcdInk }}
                      className="relative border grid grid-cols-14 gap-px p-0.5"
                    >
                      <div
                        className="grid gap-[1px] w-full"
                        style={{ gridTemplateColumns: `repeat(${GRID_W}, minmax(0, 1fr))` }}
                      >
                        {Array.from({ length: GRID_W * GRID_H }).map((_, idx) => {
                          const x = idx % GRID_W
                          const y = Math.floor(idx / GRID_W)
                          const isSnake = snake.some((s) => s.x === x && s.y === y)
                          const isFood = food.x === x && food.y === y
                          return (
                            <span
                              key={idx}
                              style={{
                                backgroundColor: isSnake
                                  ? lcdInk
                                  : isFood
                                  ? lcdInk
                                  : 'rgba(17,27,11,0.08)',
                                borderRadius: isFood ? '9999px' : '0px',
                              }}
                              className="aspect-square block"
                            />
                          )
                        })}
                      </div>
                      {gameOver && (
                        <div
                          style={{ backgroundColor: lcdBg, color: lcdInk, borderColor: lcdInk }}
                          className="absolute inset-0 flex flex-col items-center justify-center border text-center p-1"
                        >
                          <p className="text-[10px] font-bold">GAME OVER</p>
                          <p className="text-[9px]">SCORE: {score}</p>
                          <button
                            type="button"
                            onClick={resetSnake}
                            style={{ backgroundColor: lcdInk, color: lcdBg }}
                            className="mt-1 px-2 py-0.5 text-[9px] font-bold"
                          >
                            RETRY
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="text-[8px] text-center opacity-80">USE 2/4/6/8 OR ARROWS</p>
                  </div>
                )}
              </div>

              {/* Bottom Soft-Key Prompt */}
              <div
                style={{ borderColor: lcdInk }}
                className="flex items-center justify-between text-[9px] font-bold border-t pt-1 mt-1.5"
              >
                <span>{view === 'home' ? ' ' : 'Back'}</span>
                <span>{view === 'snake' ? (gameOver ? 'Retry' : 'Play') : 'Select'}</span>
                <span>{view === 'home' ? 'Menu' : ' '}</span>
              </div>
            </div>
          </div>

          {/* Iconic Nokia 3310 Navi Key & C / Up / Down Cluster */}
          <div className="mt-3 flex items-center justify-between gap-2 px-1">
            <button
              type="button"
              onClick={handleBackPress}
              aria-label="Back or Clear"
              className="w-12 h-8 rounded-full bg-[#3a4358] border-2 border-[#7b879e] text-xs font-pixel font-bold active:translate-y-[1px]"
            >
              C
            </button>

            <button
              type="button"
              onClick={handleNaviPress}
              aria-label="Nokia Navi Select Key"
              className="flex-1 h-9 rounded-full bg-gradient-to-b from-[#d2dae6] to-[#8f9bb0] border-2 border-[#11151f] flex items-center justify-center active:translate-y-[1px]"
            >
              <span className="w-9 h-1.5 rounded-full bg-[#2f5da8]" />
            </button>

            <div className="flex gap-1">
              <button
                type="button"
                onClick={handleUp}
                aria-label="Up"
                className="w-8 h-8 rounded-full bg-[#3a4358] border-2 border-[#7b879e] text-[10px] font-pixel active:translate-y-[1px]"
              >
                ▲
              </button>
              <button
                type="button"
                onClick={handleDown}
                aria-label="Down"
                className="w-8 h-8 rounded-full bg-[#3a4358] border-2 border-[#7b879e] text-[10px] font-pixel active:translate-y-[1px]"
              >
                ▼
              </button>
            </div>
          </div>

          {/* 3x4 Classic T9 Keypad */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 px-1">
            {KEYPAD_BUTTONS.map((k) => (
              <button
                key={k.digit}
                type="button"
                onClick={() => handleDigit(k.digit)}
                className="h-8 rounded-xl bg-[#343c50] border border-[#68748c] flex items-center justify-center gap-1.5 text-[#e4e8f0] hover:bg-[#414b64] active:translate-y-[1px]"
              >
                <span className="font-pixel text-xs font-bold">{k.digit}</span>
                <span className="font-mono text-[8px] opacity-75">{k.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
