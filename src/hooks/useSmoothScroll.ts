import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import type Lenis from 'lenis'
import { isEditorialRoute } from './useEditorialHistory'

// Detect touch-primary devices — on these we skip Lenis and use native scroll
const isTouchDevice = () => {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  )
}

export function useSmoothScroll(): void {
  const { pathname } = useLocation()
  const editorial = isEditorialRoute(pathname)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (editorial) {
      window.history.scrollRestoration = 'manual'
      return
    }
    const isTouch = isTouchDevice() || window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!isTouch && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    // Skip Lenis on touch/mobile — native scroll is smoother and avoids extra JS
    if (isTouch) {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto'
      }
      return
    }

    let cancelled = false
    let rafId = 0
    let cleanupListeners: (() => void) | undefined

    import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return

      const lenis = new LenisCtor({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
      })

      lenisRef.current = lenis

      const raf = (time: number) => {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)

      const handleClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement
        const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null
        if (!anchor) return

        e.preventDefault()
        const id = anchor.getAttribute('href')?.slice(1)
        if (!id) return

        const element = document.getElementById(id)
        if (!element) return

        lenis.scrollTo(element, { offset: -50 })
      }

      const handleGalleryHijack = (event: Event) => {
        const customEvent = event as CustomEvent<{ active?: boolean }>
        if (customEvent.detail?.active) {
          lenis.stop()
        } else {
          lenis.start()
        }
      }

      const handleScrollLock = (event: Event) => {
        const customEvent = event as CustomEvent<{ locked?: boolean }>
        if (customEvent.detail?.locked) {
          lenis.stop()
        } else {
          lenis.start()
        }
      }

      const onRevealed = () => {
        setTimeout(() => lenis.resize(), 100)
      }

      document.addEventListener('click', handleClick)
      window.addEventListener('horizontal-gallery-hijack', handleGalleryHijack as EventListener)
      window.addEventListener('win95-scroll-lock', handleScrollLock as EventListener)
      window.addEventListener('site-revealed', onRevealed)

      cleanupListeners = () => {
        document.removeEventListener('click', handleClick)
        window.removeEventListener('horizontal-gallery-hijack', handleGalleryHijack as EventListener)
        window.removeEventListener('win95-scroll-lock', handleScrollLock as EventListener)
        window.removeEventListener('site-revealed', onRevealed)
        cancelAnimationFrame(rafId)
        lenis.destroy()
        lenisRef.current = null
      }
    })

    return () => {
      cancelled = true
      cleanupListeners?.()
    }
  }, [editorial])

  // Reset scroll on route change
  useEffect(() => {
    if (editorial) return

    // If Lenis is active, use it to reset
    if (lenisRef.current) {
      lenisRef.current.stop()
      lenisRef.current.scrollTo(0, { immediate: true, force: true })
      window.scrollTo(0, 0)

      const timer = setTimeout(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true, force: true })
          lenisRef.current.start()
        }
        window.scrollTo(0, 0)
      }, 50)
      return () => {
        clearTimeout(timer)
        lenisRef.current?.start()
      }
    } else {
      // Native scroll reset for mobile
      window.scrollTo(0, 0)
      // Extra safety for some mobile browsers
      const timer = setTimeout(() => window.scrollTo(0, 0), 10)
      return () => clearTimeout(timer)
    }
  }, [editorial, pathname])
}

