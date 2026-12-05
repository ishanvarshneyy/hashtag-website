import { useEffect, useState, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, matchPath, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'

import Navbar from './components/layout/Navbar'
import CustomCursor from './components/ui/CustomCursor'
import Footer from './components/layout/Footer'
import PageLoader from './components/ui/PageLoader'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { EventTransitionProvider } from './components/events/EventTransitionContext'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Events = lazy(() => import('./pages/Events'))
const Team = lazy(() => import('./pages/Team'))
const Blogs = lazy(() => import('./pages/Blogs'))
const Alumni = lazy(() => import('./pages/Alumni'))
const EventDetail = lazy(() => import('./pages/EventDetail'))
const BlogDetail = lazy(() => import('./pages/BlogDetail'))

const INITIAL_PATH = typeof window !== 'undefined' ? window.location.pathname : '/'

function ContactRoute(): JSX.Element {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('open-contact-modal'))
  }, [])
  return <Home />
}

function AnimatedRoutes(): JSX.Element {
  const location = useLocation()
  const [navLoading, setNavLoading] = useState(false)

  useEffect(() => {
    setNavLoading(true)
    const t = window.setTimeout(() => setNavLoading(false), 180)
    return () => clearTimeout(t)
  }, [location.pathname])

  return (
    <>
      {navLoading && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-1 z-[10000] bg-secondary animate-pulse"
        />
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
        >
        <Suspense
          fallback={
            <div className="w-full min-h-[60vh] flex items-center justify-center p-6">
              <div className="win95-window p-6 bg-[#FFFFFF] flex items-center gap-4">
                <div className="w-6 h-6 border-4 border-primary border-t-secondary animate-spin" />
                <span className="font-pixel text-sm text-[#111111]">LOADING MODULE...</span>
              </div>
            </div>
          }
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/team" element={<Team />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/blogs/:id" element={<BlogDetail />} />
            <Route path="/contact" element={<ContactRoute />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
    </>
  )
}

const BOOT_STORAGE_KEY = 'hashtag_boot_seen'
let siteRevealedOnce =
  (INITIAL_PATH !== '/' && INITIAL_PATH !== '') ||
  (typeof window !== 'undefined' && Boolean(window.localStorage.getItem(BOOT_STORAGE_KEY)))

if (typeof window !== 'undefined' && siteRevealedOnce) {
  (window as any).siteRevealedOnce = true
}

function AppInner(): JSX.Element {
  const { pathname } = useLocation()
  const isEventRoute = Boolean(matchPath('/events/:id', pathname))
  useSmoothScroll()

  useEffect(() => {
    if (isEventRoute) return
    const bar = document.getElementById('scroll-progress') as HTMLElement | null
    if (!bar) return
    let totalHeight = document.documentElement.scrollHeight - window.innerHeight
    const handleResize = () => {
      totalHeight = document.documentElement.scrollHeight - window.innerHeight
    }
    window.addEventListener('resize', handleResize, { passive: true })

    let ticking = false
    let rafId = 0
    const onScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(() => {
          const scrolled = window.scrollY
          bar.style.transform = `scaleX(${totalHeight > 0 ? scrolled / totalHeight : 0})`
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [isEventRoute])

  if (isEventRoute) {
    return (
      <div
        key="event-route-shell"
        className="w-full min-h-[100svh] flex flex-col justify-between overflow-x-clip bg-[#171322]"
      >
        <main className="w-full flex-grow">
          <Suspense fallback={<p className="sr-only" role="status">Loading event</p>}>
            <Routes>
              <Route path="/events/:id" element={<EventDetail key={pathname} />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div key="main-site-shell" className="w-full">
      <div id="scroll-progress" />
      <Navbar />
      <main className="relative z-10 w-full min-h-screen flex flex-col justify-between overflow-x-clip pt-[112px] md:pt-[118px]">
        <div className="flex-grow">
          <AnimatedRoutes />
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default function App(): JSX.Element {
  const isHomeLanding = INITIAL_PATH === '/' || INITIAL_PATH === ''
  const [loading, setLoading] = useState(isHomeLanding && !siteRevealedOnce)

  const handleLoaderComplete = () => {
    siteRevealedOnce = true
    if (typeof window !== 'undefined') {
      (window as any).siteRevealedOnce = true
      try {
        window.localStorage.setItem(BOOT_STORAGE_KEY, '1')
      } catch {
        // ignore storage restrictions
      }
    }
    setLoading(false)
    setTimeout(() => {
      window.dispatchEvent(new Event('site-revealed', { bubbles: true }))
    }, 100)
  }

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <CustomCursor />
        <EventTransitionProvider>
          <div className="relative w-full h-full">
            <AppInner />
            <AnimatePresence mode="wait">
              {loading && (
                <PageLoader key="loader" onComplete={handleLoaderComplete} />
              )}
            </AnimatePresence>
          </div>
        </EventTransitionProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
