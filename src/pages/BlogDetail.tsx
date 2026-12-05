import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams, Link, type LinkProps } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BLOGS } from '../constants/data'
import { EditorialImage } from '../components/ui/EditorialImage'
import { useEditorialHistory } from '../hooks/useEditorialHistory'
import { isPlainLinkClick } from '../components/events/EventTransitionContext'
import { getBlogThemeId, getEventExperience } from '../components/events/eventMeta'
import { WelcomeHashtagArtwork } from '../components/ui/BrandLogos'
import { Win95WindowControls, useWindowState } from '../components/ui/Win95Controls'
import { BlogArticleContent } from '../components/ui/BlogArticleContent'
import '../styles/event-themes.css'
import '../styles/event-cards.css'

export default function BlogDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const blog = BLOGS.find((b) => b.id === id)
  const heading = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const { state } = useLocation()
  const navigate = useNavigate()
  useEditorialHistory(heading)
  const backToJournal: LinkProps['onClick'] = event => {
    if (!state?.journal || !isPlainLinkClick(event)) return
    event.preventDefault()
    navigate(-1)
  }
  const [readProgress, setReadProgress] = useState(0)
  const readerWin = useWindowState(false, false, { minimize: false, close: false })

  useEffect(() => {
    const body = bodyRef.current
    if (!body) return
    let frame = 0
    const measure = () => {
      frame = 0
      const { top, height } = body.getBoundingClientRect()
      const start = Math.min(innerHeight / 2, 420)
      const distance = Math.max(1, height - (innerHeight - start - 96))
      setReadProgress(Math.round(100 * Math.min(1, Math.max(0, (start - top) / distance))))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    measure()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [id])

  if (!blog) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="win95-window bg-white p-8 text-center max-w-md">
          <h1 ref={heading} tabIndex={-1} className="font-hero text-2xl text-[#111111] mb-4">BLOG POST NOT FOUND</h1>
          <Link to="/blogs" className="btn-primary text-xs">
            RETURN TO BLOGS
          </Link>
        </div>
      </div>
    )
  }

  const themeId = getBlogThemeId(blog.id)
  const exp = getEventExperience(themeId)
  const next = BLOGS[(BLOGS.indexOf(blog) + 1) % BLOGS.length]

  return (
    <div
      data-event-theme={themeId}
      className="relative min-h-[100svh] w-full overflow-x-clip px-4 sm:px-6 py-5 sm:py-8"
      style={{ backgroundColor: 'var(--event-bg)' }}
    >
      <div className="relative z-[1] max-w-4xl mx-auto space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to="/blogs" onClick={backToJournal} className="win95-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-bold">
          <ArrowLeft size={14} /> BACK TO STORIES
        </Link>
        <span
          className="px-2.5 py-1 border-2 border-[#111111] font-mono text-xs font-bold uppercase shadow-retro"
          style={{ backgroundColor: exp.bgHex, color: exp.accentHex }}
        >
          {exp.modeCode}
        </span>
      </div>

      <article className={`win95-window bg-white overflow-hidden ${readerWin.windowClassName}`}>
        <div className="win95-titlebar event-card-titlebar flex-shrink-0">
          <span className="truncate">{blog.tag.toUpperCase()} — READER.EXE</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="tabular-nums">{readProgress}% READ</span>
            <span>·</span>
            <span>{blog.readTime}</span>
            <Win95WindowControls
              windowName={`${blog.title} — READER.EXE`}
              {...readerWin.controlsProps}
            />
          </div>
        </div>

        {!readerWin.isMinimized && (
        <div className={readerWin.bodyClassName}>
          <header
            className="p-5 sm:p-7 space-y-3 border-b-2 border-[#111111]"
            style={{
              backgroundColor: 'var(--event-bg)',
              color: 'var(--event-ink)',
              backgroundImage: 'var(--event-light), var(--event-pattern)',
              backgroundSize: 'auto, var(--event-pattern-size)',
            }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold uppercase"
                style={{
                  backgroundColor: 'var(--event-accent)',
                  color: 'var(--event-on-accent)',
                }}
              >
                {blog.tag}
              </span>
              <span className="font-mono text-xs font-bold uppercase opacity-90">
                {blog.date} · {blog.readTime}
              </span>
            </div>

            <h1 ref={heading} tabIndex={-1} className="font-hero text-2xl min-[380px]:text-3xl sm:text-5xl uppercase leading-tight break-words">
              {blog.title}
            </h1>

            <p
              className="font-body text-lg leading-relaxed border-l-4 pl-4 py-2 pr-3"
              style={{
                backgroundColor: 'var(--event-panel)',
                color: 'var(--event-copy)',
                borderColor: 'var(--event-accent)',
              }}
            >
              {blog.excerpt}
            </p>
          </header>

          <div ref={bodyRef} className="p-5 sm:p-7 space-y-6">
          {blog.coverImage && (
            <div className={`border-2 border-[#111111] shadow-retro overflow-hidden bg-[#111111] ${blog.id === 'welcome-to-hashtag' ? 'aspect-[16/10]' : 'mx-auto w-fit max-w-full'}`}>
              {blog.id === 'welcome-to-hashtag' ? (
                <WelcomeHashtagArtwork />
              ) : (
                <EditorialImage src={blog.coverImage} sizes="(max-width: 768px) 86vw, 630px" alt={blog.title} className="block max-h-[560px] w-auto max-w-full object-contain" decoding="async" />
              )}
            </div>
          )}

          <BlogArticleContent blogId={blog.id} />
          </div>

          {/* Next Story / Back to Journal Footer */}
          <footer
            className="p-5 sm:px-7 border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-3"
            style={{
              backgroundColor: 'var(--event-bg)',
              color: 'var(--event-ink)',
            }}
          >
            <Link to="/blogs" onClick={backToJournal} className="win95-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-2">
              <ArrowLeft size={14} /> ALL STORIES
            </Link>
            <Link
              id="next-story" data-restore-focus
              to={`/blogs/${next.id}`}
              className="btn-primary event-card-enter px-4 py-2 text-xs inline-flex items-center gap-2"
            >
              NEXT: {next.tag.toUpperCase()} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </footer>
        </div>
        )}
      </article>
      </div>
    </div>
  )
}
