export function BlogArticleContent({ blogId }: { blogId: string }): JSX.Element | null {
  if (blogId === 'welcome-to-hashtag') {
    return (
      <div className="font-body text-base text-[#111111] leading-relaxed space-y-5 max-w-prose">
        <p>
          Founded in the year 2019, HashTag aims to nurture knowledge, opportunities, experience and collaborations within students. With a vision rooted in enriching the student coding culture, Hashtag pulses with ideas, energy and moments that unite learners.
        </p>
        <p>
          Hashtag is not just a technical society, it&apos;s a platform that welcomes students across all levels of experience, fostering a culture of peer learning and inclusive growth. The society welcomes participants from all technical domains eager to build, learn and grow.
        </p>
        <div className="bg-secondary border-2 border-[#111111] p-5 shadow-retro font-pixel font-bold text-base sm:text-lg text-[#111111]">
          &ldquo;With every passing year, Hashtag continues to grow — inspiring creativity, building a community and shaping the future of student innovation.&rdquo;
        </div>
        <p>
          The society has been actively organizing events, hackathons, and tech competitions felicitating its participants and the winners for their efforts and creativity.
        </p>
      </div>
    )
  }

  if (blogId === 'defuse-or-die-the-ultimate-valorant-showdown') {
    return (
      <div className="font-body text-base text-[#111111] leading-relaxed space-y-5 max-w-prose">
        <p>
          The HashTag Technical Society&apos;s event, <strong>&ldquo;VCT Hashtag&rdquo;</strong>, was held on 24th March, 2025. It was a competitive Valorant gaming event that brought together five teams, each consisting of five players, competing in a series of matches to determine the champion.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img src="/images/Blogs/vct-action.jpg" alt="VCT Action" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <img src="/images/Blogs/players.jpg" alt="Players" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <h3 className="font-pixel text-xl text-primary pt-2">STRATEGIC OUTCOMES</h3>
        <ul className="space-y-2.5">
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

        <div className="bg-notebook border-2 border-[#111111] p-5 shadow-retro">
          <h4 className="font-pixel text-lg text-[#111111] mb-3">EVENT BRIEF</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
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
      </div>
    )
  }

  return null
}
