import { useEffect, useRef, useState, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, matchPath, useLocation, Link } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'

import Navbar from './components/layout/Navbar'
import CustomCursor from './components/ui/CustomCursor'
import Footer from './components/layout/Footer'
import PageLoader from './components/ui/PageLoader'
import AmbientRetroLayer from './components/ui/AmbientRetroLayer'
import { isEditorialRoute } from './hooks/useEditorialHistory'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { EventTransitionProvider } from './components/events/EventTransitionContext'
import { getBlogThemeId } from './components/events/eventMeta'
import './styles/event-themes.css'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Events = lazy(() => import('./pages/Events'))
const Team = lazy(() => import('./pages/Team'))
const Blogs = lazy(() => import('./pages/Blogs'))
const Alumni = lazy(() => import('./pages/Alumni'))
const EventDetail = lazy(() => import('./pages/EventDetail'))
const BlogDetail = lazy(() => import('./pages/BlogDetail'))

function ContactRoute(): JSX.Element {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('open-contact-modal'))
  }, [])
  return <Home />
}

function NotFound(): JSX.Element {
  return (
    <section className="w-full px-3 sm:px-6 py-12 sm:py-20 max-w-2xl mx-auto">
      <div className="win95-window bg-[#FFFDF5] overflow-hidden">
        <div className="win95-titlebar bg-accent-red text-white">
          <span>404.EXE — FILE NOT FOUND</span>
          <span>ERR_404</span>
        </div>
        <div className="p-6 sm:p-10 text-center space-y-5">
          <div className="inline-block bg-secondary border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold uppercase shadow-retro">
            [ SYSTEM ALERT ]
          </div>
          <h1 className="font-hero text-4xl sm:text-6xl text-primary drop-shadow-[3px_3px_0px_#111111]">
            404
          </h1>
          <p className="font-body text-[15px] sm:text-base text-[#111111] max-w-md mx-auto">
            The module or page you requested could not be located on the Hashtag server.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/" className="btn-primary px-5 py-2.5 text-xs">
              RETURN HOME
            </Link>
            <Link to="/events" className="btn-ghost px-5 py-2.5 text-xs">
              EXPLORE EVENTS
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function RouteModuleFallback({ label = 'MODULE' }: { label?: string }): JSX.Element {
  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center p-6">
      <div className="win95-window w-full max-w-xs bg-[#FFFDF5] overflow-hidden">
        <div className="win95-titlebar bg-primary">
          <span>HASHTAG_OS — LOADER</span>
          <span>WAIT</span>
        </div>
        <div className="p-5 flex items-center gap-4">
          <div className="w-6 h-6 border-4 border-primary border-t-secondary animate-spin flex-shrink-0" />
          <div className="min-w-0">
            <p className="font-pixel text-xs text-[#111111] truncate">LOADING {label}...</p>
            <p className="font-mono text-[11px] text-[#555555] truncate">FETCHING CHUNK.JS</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function AnimatedRoutes(): JSX.Element {
  const location = useLocation()
  const [navLoading, setNavLoading] = useState(false)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isEditorialRoute(location.pathname)) {
      isFirstRender.current = false
      setNavLoading(false)
      return
    }
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    setNavLoading(true)
    const t = window.setTimeout(() => setNavLoading(false), 260)
    return () => clearTimeout(t)
  }, [location.pathname])

  const routeLabel =
    location.pathname === '/'
      ? 'HOME'
      : location.pathname.replace(/^\//, '').toUpperCase()

  return (
    <>
      <AnimatePresence>
        {navLoading && (
          <>
            <motion.div
              key="nav-bar"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '0% 50%' }}
              className="fixed top-0 left-0 right-0 h-1.5 z-[10000] bg-gradient-to-r from-primary via-tertiary to-secondary border-b border-[#111111]"
            />
            <motion.div
              key="nav-pill"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16 }}
              className="fixed bottom-4 right-4 z-[9999] win95-window bg-[#FFFDF5] px-3 py-2 flex items-center gap-2.5 pointer-events-none"
            >
              <span className="w-3.5 h-3.5 border-2 border-primary border-t-secondary animate-spin flex-shrink-0" />
              <span className="font-pixel text-[11px] text-[#111111] tracking-wide">
                OPENING // {routeLabel}
              </span>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={isEditorialRoute(location.pathname) ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: isEditorialRoute(location.pathname) ? 0 : 0.15, ease: 'easeOut' }}
        >
        <Suspense fallback={<RouteModuleFallback label={routeLabel} />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/team" element={<Team />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/blogs/:id" element={<BlogDetail />} />
            <Route path="/contact" element={<ContactRoute />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
    </>
  )
}

let siteRevealedOnce = false

function AppInner(): JSX.Element {
  const { pathname } = useLocation()
  const isEventRoute = Boolean(matchPath('/events/:id', pathname))
  const blogId = matchPath('/blogs/:id', pathname)?.params.id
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
        <a href="#main-content" className="skip-link">
          SKIP TO MAIN CONTENT
        </a>
        <main id="main-content" tabIndex={-1} className="w-full flex-grow outline-none">
          <Suspense fallback={<RouteModuleFallback label="EVENT" />}>
            <Routes>
              <Route path="/events/:id" element={<EventDetail key={pathname} />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    )
  }

  return (
    <div
      key="main-site-shell"
      className="w-full"
      data-event-theme={blogId ? getBlogThemeId(blogId) : undefined}
    >
      <AmbientRetroLayer />
      <a href="#main-content" className="skip-link">
        SKIP TO MAIN CONTENT
      </a>
      <div id="scroll-progress" />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative z-10 w-full min-h-[100dvh] flex flex-col justify-between overflow-x-clip pt-[56px] md:pt-[86px] outline-none">
        <div className="flex-grow">
          <AnimatedRoutes />
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default function App(): JSX.Element {
  const [loading, setLoading] = useState(() =>
    !siteRevealedOnce && !matchPath('/events/:id', window.location.pathname)
  )

  const handleLoaderComplete = () => {
    siteRevealedOnce = true
    if (typeof window !== 'undefined') {
      (window as any).siteRevealedOnce = true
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
