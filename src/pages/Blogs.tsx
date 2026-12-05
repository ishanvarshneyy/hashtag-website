import { useRef } from 'react'
import { ArrowRight, PenSquare, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { BLOGS } from '../constants/data'
import { EditorialImage } from '../components/ui/EditorialImage'
import { getBlogThemeId, getEventExperience } from '../components/events/eventMeta'
import { useEditorialHistory } from '../hooks/useEditorialHistory'
import '../styles/event-themes.css'
import '../styles/event-cards.css'
import { WelcomeHashtagArtwork } from '../components/ui/BrandLogos'
import { Win95WindowControls } from '../components/ui/Win95Controls'
import {
  AsteriskPinSticker,
  DocumentItSticker,
  DraggableSticker,
  PixelCursorSticker,
  PixelFolderSticker,
  StarSticker,
  Win95StatusBar,
} from '../components/ui/RetroStickers'

export default function Blogs(): JSX.Element {
  const navigate = useNavigate()
  const heading = useRef<HTMLHeadingElement>(null)
  useEditorialHistory(heading)

  return (
    <div className="w-full px-4 sm:px-6 py-5 sm:py-7 max-w-7xl mx-auto space-y-6 sm:space-y-7">
      {/* Hero */}
      <section className="win95-window overflow-hidden">
        <div className="win95-titlebar bg-tertiary text-[#111111] flex-shrink-0">
          <span className="truncate">THE_HASHTAG_JOURNAL.EXE</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>{BLOGS.length} ARTICLES</span>
          </div>
        </div>
        <div className="relative bg-[#FFFDF5] p-5 sm:p-8 text-center overflow-hidden">
          <DraggableSticker rotate={-8} className="hidden md:block absolute top-4 left-6 z-10">
            <StarSticker color="lime" size={38} />
          </DraggableSticker>
          <DraggableSticker rotate={-6} className="hidden md:block absolute top-4 right-8 z-10">
            <DocumentItSticker />
          </DraggableSticker>
          <DraggableSticker rotate={-5} className="hidden md:block absolute bottom-4 left-10 z-10">
            <PixelFolderSticker />
          </DraggableSticker>
          <DraggableSticker rotate={6} className="hidden md:block absolute bottom-4 right-10 z-10">
            <PixelCursorSticker />
          </DraggableSticker>

          <span className="inline-block bg-secondary border-2 border-[#111111] px-3 py-0.5 font-mono text-xs font-bold uppercase shadow-retro mb-2.5">
            [ STORIES &amp; WRITE-UPS ]
          </span>
          <h1 ref={heading} tabIndex={-1} className="font-hero text-3xl sm:text-5xl text-primary drop-shadow-[3px_3px_0px_#111111] sm:drop-shadow-[4px_4px_0px_#111111]">
            THE HASHTAG JOURNAL
          </h1>
          <p className="mt-2.5 sm:mt-3 max-w-2xl mx-auto font-body text-sm sm:text-[15px] bg-white text-[#111111] border-2 border-[#111111] px-4 py-2.5 shadow-retro">
            Technical deep-dives, community culture, event recaps, and campus innovation.
          </p>
        </div>
        <Win95StatusBar
          left="File Saved"
          center={`HASHTAG JOURNAL • ${BLOGS.length} ARTICLES`}
          right="Internet"
        />
      </section>

      {/* Posts Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
        {BLOGS.map((blog, idx) => {
          const themeId = getBlogThemeId(blog.id)
          const exp = getEventExperience(themeId)
          return (
          <article
            key={blog.id}
            data-event-theme={themeId}
            className={`win95-window bg-white flex flex-col justify-between overflow-hidden event-directory-card brutal-card ${exp.cardMotionClass}`}
          >
              <div className="win95-titlebar event-card-titlebar flex-shrink-0">
                <span className="truncate">{blog.tag.toUpperCase()}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span>{blog.readTime}</span>
                  <Win95WindowControls
                    windowName={blog.title}
                    onMaximize={() => navigate(`/blogs/${blog.id}`, { state: { journal: true } })}
                  />
                </div>
              </div>

            <div className="flex-1 flex flex-col justify-between">
            <div>

              {blog.coverImage && (
                <Link
                  to={`/blogs/${blog.id}`}
                  state={{ journal: true }}
                  id={`story-cover-${blog.id}`}
                  data-restore-focus
                  aria-label={`Read ${blog.title}`}
                  className={`group relative block border-b-2 border-[#111111] overflow-hidden bg-[#111111] event-directory-poster-wrap ${blog.id === 'welcome-to-hashtag' ? 'aspect-[16/10]' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 z-10 pointer-events-none transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110"
                  >
                    <AsteriskPinSticker color={idx % 2 === 0 ? 'lime' : 'pink'} size={20} />
                  </span>
                  {blog.id === 'welcome-to-hashtag' ? (
                    <WelcomeHashtagArtwork />
                  ) : (
                    <EditorialImage
                      src={blog.coverImage}
                      sizes="(max-width: 767px) calc(100vw - 2rem), 580px"
                      alt={blog.title}
                      className="w-full h-auto block motion-safe:group-hover:scale-[1.03] motion-safe:transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div className="event-directory-fx" aria-hidden="true" />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 text-xs font-mono font-bold uppercase border border-[#111111] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ backgroundColor: exp.bgHex, color: exp.inkHex }}>{exp.modeCode}</span>
                </Link>
              )}

              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#111111] uppercase">
                      <Sparkles size={12} style={{ color: exp.bgHex === '#e5e4dd' ? '#912c22' : exp.bgHex }} /> {blog.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#111111] uppercase">{blog.date}</span>
                  </div>
                  <h2 className="font-pixel text-2xl text-[#111111] mt-1 mb-3 leading-snug">
                    {blog.title}
                  </h2>
                  <p className="font-body text-[15px] text-[#111111] leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6">
              <Link to={`/blogs/${blog.id}`} state={{ journal: true }} id={`story-${blog.id}`} data-restore-focus className="btn-primary event-card-enter w-full py-2.5 text-xs">
                READ STORY <ArrowRight size={14} />
              </Link>
            </div>
            </div>
          </article>
          )
        })}

        {/* More Coming Soon / Pitch a Story Card */}
        <article className="md:col-span-2 win95-window bg-notebook overflow-hidden">
          <div className="win95-titlebar bg-[#111111] text-secondary flex-shrink-0">
            <span className="truncate">COMING_SOON.TXT — EDITORIAL QUEUE</span>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="hidden sm:inline">OPEN FOR SUBMISSIONS</span>
            </div>
          </div>
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block bg-secondary text-[#111111] border border-[#111111] px-2.5 py-0.5 font-mono text-xs font-bold">
                MORE ARTICLES COMING SOON
              </span>
              <h2 className="font-pixel text-xl sm:text-2xl text-[#111111]">
                GOT A TECH STORY OR EVENT RECAP TO SHARE?
              </h2>
              <p className="font-body text-[15px] text-[#111111] max-w-2xl">
                Our Content &amp; Technical teams publish student tutorials, Hacktivate 2.0 breakdowns, and project spotlights. Pitch your article idea!
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-contact-modal'))}
              className="btn-primary px-5 py-3 text-xs flex-shrink-0"
            >
              <PenSquare size={15} />
              PITCH A STORY IDEA
            </button>
          </div>
          <Win95StatusBar
            left="File Saved"
            center="EDITORIAL QUEUE • OPEN"
            right="Internet"
          />
        </article>
      </section>
    </div>
  )
}
