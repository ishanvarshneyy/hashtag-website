import { useEffect, useRef, useState } from 'react'

export default function CustomCursor(): JSX.Element | null {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isHover, setIsHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const visibleRef = useRef(false)
  const hoverRef = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const onMouseMove = (e: MouseEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
        document.documentElement.classList.add('no-cursor')
      }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      }
    }

    const onTouchStart = () => {
      if (visibleRef.current) {
        visibleRef.current = false
        setVisible(false)
        document.documentElement.classList.remove('no-cursor')
      }
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const nextHover =
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.closest('[data-cursor]') !== null

      if (hoverRef.current !== nextHover) {
        hoverRef.current = nextHover
        setIsHover(nextHover)
      }
    }

    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('touchstart', onTouchStart, { passive: true })
    document.addEventListener('mouseover', onMouseOver, { passive: true })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('mouseover', onMouseOver)
      document.documentElement.classList.remove('no-cursor')
    }
  }, [])

  if (!visible) return null

  return (
    <div
      ref={cursorRef}
      className="custom-cursor fixed pointer-events-none z-[99999] top-0 left-0"
      style={{ willChange: 'transform' }}
    >
      {/* Classic Pixelated Retro Arrow Cursor */}
      <svg
        width={isHover ? 30 : 26}
        height={isHover ? 30 : 26}
        viewBox="0 0 24 24"
        fill="none"
        className="transition-transform duration-100 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.4)]"
        style={{ transform: isHover ? 'scale(1.12)' : 'scale(1)' }}
      >
        <path
          d="M3 2L3 19L8 14L12 21L15 19.5L11 12.5L18 12.5L3 2Z"
          fill={isHover ? 'var(--secondary)' : '#FFFFFF'}
          stroke="#111111"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
      </svg>
    </div>
  )
}
