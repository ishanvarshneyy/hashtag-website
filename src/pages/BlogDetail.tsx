import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BLOGS } from '../constants/data'
import { WelcomeHashtagArtwork } from '../components/ui/BrandLogos'
import { Win95WindowControls, useWindowState } from '../components/ui/Win95Controls'
import { BlogArticleContent } from '../components/ui/BlogArticleContent'

export default function BlogDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const blog = BLOGS.find((b) => b.id === id)
  const [readProgress, setReadProgress] = useState(0)
  const readerWin = useWindowState(false, false, { minimize: false, close: false })

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setReadProgress(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [id])

  if (!blog) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="win95-window bg-white p-8 text-center max-w-md">
          <h1 className="font-hero text-2xl text-[#111111] mb-4">BLOG POST NOT FOUND</h1>
          <Link to="/blogs" className="btn-primary text-xs">
            RETURN TO BLOGS
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full px-4 sm:px-6 py-5 sm:py-6 max-w-4xl mx-auto space-y-5 sm:space-y-6">
      <div>
        <Link to="/blogs" className="win95-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-bold">
          <ArrowLeft size={14} /> BACK TO STORIES
        </Link>
      </div>

      <article className={`win95-window bg-white overflow-hidden ${readerWin.windowClassName}`}>
        <div className="win95-titlebar bg-primary flex-shrink-0">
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
        <div className={`p-5 sm:p-7 space-y-6 ${readerWin.bodyClassName}`}>
          <header className="space-y-3 border-b-2 border-[#111111] pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-secondary text-[#111111] border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold uppercase">
                {blog.tag}
              </span>
              <span className="font-mono text-xs font-bold text-[#555555] uppercase">
                {blog.date} · {blog.readTime}
              </span>
            </div>

            <h1 className="font-hero text-2xl min-[380px]:text-3xl sm:text-5xl text-[#111111] uppercase leading-tight break-words">
              {blog.title}
            </h1>

            <p className="font-body text-lg text-[#2B2B2B] leading-relaxed border-l-4 border-primary pl-4 bg-[#F5F0DC] py-2 pr-3">
              {blog.excerpt}
            </p>
          </header>

          {blog.coverImage && (
            <div className="border-2 border-[#111111] shadow-retro overflow-hidden bg-[#111111] aspect-[16/10]">
              {blog.id === 'welcome-to-hashtag' ? (
                <WelcomeHashtagArtwork />
              ) : (
                <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" decoding="async" />
              )}
            </div>
          )}

          <BlogArticleContent blogId={blog.id} />

          {/* Next Story / Back to Journal */}
          <div className="pt-6 border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-3">
            <Link to="/blogs" className="win95-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-2">
              <ArrowLeft size={14} /> ALL STORIES
            </Link>
            {BLOGS.filter((b) => b.id !== blog.id).slice(0, 1).map((nextBlog) => (
              <Link
                key={nextBlog.id}
                to={`/blogs/${nextBlog.id}`}
                className="btn-primary px-4 py-2 text-xs inline-flex items-center gap-2"
              >
                NEXT: {nextBlog.tag.toUpperCase()} <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
        )}
      </article>
    </div>
  )
}
