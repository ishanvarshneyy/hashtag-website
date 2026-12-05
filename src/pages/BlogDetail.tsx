import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { BLOGS } from '../constants/data'
import { WelcomeHashtagArtwork } from '../components/ui/BrandLogos'
import { Win95WindowControls } from '../components/ui/Win95Controls'

export default function BlogDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const blog = BLOGS.find((b) => b.id === id)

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
    <div className="w-full px-4 sm:px-6 py-8 max-w-4xl mx-auto space-y-8">
      <div>
        <Link to="/blogs" className="win95-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-bold">
          <ArrowLeft size={14} /> BACK TO STORIES
        </Link>
      </div>

      <article className="win95-window bg-white overflow-hidden">
        <div className="win95-titlebar bg-primary">
          <span className="truncate">{blog.tag.toUpperCase()} — READER.EXE</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span>{blog.readTime}</span>
            <Win95WindowControls />
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <header className="space-y-4 border-b-2 border-[#111111] pb-6">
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

          <div className="font-body text-base text-[#111111] leading-relaxed space-y-6">
            {blog.id === 'welcome-to-hashtag' && (
              <>
                <p>
                  Founded in the year 2019, HashTag aims to nurture knowledge, opportunities, experience and collaborations within students. With a vision rooted in enriching the student coding culture, Hashtag pulses with ideas, energy and moments that unite learners.
                </p>
                <p>
                  Hashtag is not just a technical society, it&apos;s a platform that welcomes students across all levels of experience, fostering a culture of peer learning and inclusive growth. The society welcomes participants from all technical domains eager to build, learn and grow.
                </p>
                <div className="bg-secondary border-2 border-[#111111] p-6 shadow-retro font-pixel font-bold text-lg text-[#111111]">
                  &ldquo;With every passing year, Hashtag continues to grow — inspiring creativity, building a community and shaping the future of student innovation.&rdquo;
                </div>
                <p>
                  The society has been actively organizing events, hackathons, and tech competitions felicitating its participants and the winners for their efforts and creativity.
                </p>
              </>
            )}

            {blog.id === 'defuse-or-die-the-ultimate-valorant-showdown' && (
              <>
                <p>
                  The HashTag Technical Society&apos;s event, <strong>&ldquo;VCT Hashtag&rdquo;</strong>, was held on 24th March, 2025. It was a competitive Valorant gaming event that brought together five teams, each consisting of five players, competing in a series of matches to determine the champion.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <img src="/images/Blogs/vct-action.jpg" alt="VCT Action" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
                  <img src="/images/Blogs/players.jpg" alt="Players" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
                </div>

                <h2 className="font-pixel text-2xl text-primary pt-4">STRATEGIC OUTCOMES</h2>
                <ul className="space-y-3">
                  {[
                    'Promote Esports Culture: To encourage participation in esports.',
                    'Enhance Teamwork and Strategy: Real-time coordination challenges.',
                    'Skill Development: Enhancing gaming and decision-making skills.',
                    'Community Engagement: Fostering connections among enthusiasts.',
                  ].map((item) => (
                    <li key={item} className="flex gap-3 items-start bg-[#F5F0DC] border-2 border-[#111111] p-3 shadow-retro">
                      <span className="bg-secondary border border-[#111111] px-2 py-0.5 font-mono text-xs font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-notebook border-2 border-[#111111] p-6 shadow-retro">
                  <h3 className="font-pixel text-lg text-[#111111] mb-4">EVENT BRIEF</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    {[
                      { l: 'Department', v: 'Computer Science & Engineering' },
                      { l: 'Date', v: '24 March 2025' },
                      { l: 'Venue', v: 'AI Lab' },
                      { l: 'Students', v: '50+ Participants' },
                    ].map((item) => (
                      <div key={item.l} className="bg-white border-2 border-[#111111] p-3">
                        <div className="font-mono text-[10px] uppercase text-[#555555]">{item.l}</div>
                        <div className="font-bold text-[#111111]">{item.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <p>
                  Participants and spectators praised the event for its smooth execution and competitive spirit. The HashTag Technical Society looks forward to organizing more engaging and inclusive events in the future.
                </p>
              </>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
