import { EditorialImage } from './EditorialImage'
import type { ReactNode } from 'react'

function WinnersBox({
  title = 'WINNERS & PODIUM',
  items,
}: {
  title?: string
  items: { rank: string; team: string; detail?: string }[]
}): JSX.Element {
  return (
    <div className="bg-notebook border-2 border-[#111111] p-5 shadow-retro space-y-3">
      <h2 className="font-pixel text-lg text-[#111111]">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        {items.map((item) => (
          <div key={`${item.rank}-${item.team}`} className="bg-white border-2 border-[#111111] p-3">
            <div className="font-mono text-[11px] font-bold uppercase text-primary">{item.rank}</div>
            <div className="font-bold text-[#111111] mt-0.5">{item.team}</div>
            {item.detail && <div className="text-xs text-[#444444] mt-1">{item.detail}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

function JourneyList({ title, items }: { title: string; items: string[] }): JSX.Element {
  return (
    <>
      <h2 className="font-pixel text-xl text-primary pt-2">{title}</h2>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 items-start bg-[#F5F0DC] border-2 border-[#111111] p-3 shadow-retro">
            <span className="bg-secondary border border-[#111111] px-2 py-0.5 font-mono text-xs font-bold">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function ArticleShell({ children }: { children: ReactNode }): JSX.Element {
  return (
    <div className="mx-auto max-w-prose space-y-5 font-body text-base leading-relaxed text-[#111111]">
      {children}
    </div>
  )
}

export function BlogArticleContent({ blogId }: { blogId: string }): JSX.Element | null {
  if (blogId === 'hacktivate-2-0-journey-and-winners') {
    return (
      <ArticleShell>
        <p>
          <strong>Hacktivate 2.0</strong> kicked off its journey on 1 June 2026 with a bold promise: <em>Build Bold. Break Limits.</em> Over the summer, more than <strong>1,000+ innovators, creators, and problem-solvers</strong> registered across 10 diverse tracks — from ASI:ONE agentic AI and n8n workflow automation to Sports-Tech, Cloud Computing, Disaster Management, Healthcare, and Open Innovation.
        </p>

        <JourneyList
          title="THE ROAD TO THE 36-HOUR FINALE"
          items={[
            'Jun 1 – Aug 26, 2026: Online registrations, team formation (2–4 members), and presentation submissions crossed 1,000+ registrations.',
            'Sep 2, 2026: Shortlisted teams were announced for the offline showdown at JIMS Engineering Management Technical Campus, Greater Noida.',
            'Partners & Sponsors: Backed by Logitech (Gold Sponsor), Major League Hacking (MLH), HackCulture, ASI:ONE by Fetch.ai, n8n, Nerds Room, Bindu, TruScholar, and 15+ community partners.',
            'Mentorship & Judging: Guided by mentors Adarsh Chauhan, Rishabh Wasan, Soni Jain, Vaibhav Chaturvedi, and Rishabh Verma, and judged by Bratati Sen (Technical Architect, TCS) and Swapnil Anand (CTO & Co-Founder, FourCore).',
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/hacktivate2-1st.webp" alt="Hacktivate 2.0 Winners - Dev Matrix" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/hacktivate2-2nd.webp" alt="Hacktivate 2.0 1st Runner Up - Subway Coders" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/hacktivate2-3rd.webp" alt="Hacktivate 2.0 2nd Runner Up - The Future" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="HACKTIVATE 2.0 CHAMPIONS"
          items={[
            { rank: '1st Place · Winners', team: 'Dev Matrix', detail: 'Mohit Mudgil & Thakurdass Sharma' },
            { rank: '2nd Place · 1st Runner Up', team: 'Subway Coders', detail: 'Aman Nishad, Aditi Tiwari, Anshika Bajpai & Divyanshi Srivastava' },
            { rank: '3rd Place · 2nd Runner Up', team: 'The Future', detail: 'Ankit Raj, Mohammad Arshal, Shubham & Utkarsh Shukla' },
          ]}
        />

        <p>
          Across 11–12 September 2026, teams coded non-stop for 36 hours, turning raw prototypes into working demos under mentor feedback. Hacktivate 2.0 stood out as one of Hashtag’s largest student-led hackathons to date.
        </p>
      </ArticleShell>
    )
  }

  if (blogId === 'troubleshoot-ideathon-2025-microsoft-noida') {
    return (
      <ArticleShell>
        <p>
          <strong>TroubleShoot Ideathon 2025</strong> gave student innovators an unforgettable stage: the chance to pitch real-world product solutions directly inside <strong>Microsoft Office, Noida</strong>. Hosted in collaboration with Microsoft Azure Developer Community, Reskilll, and Title Sponsor Softmart Solutions, the event drew <strong>1,000+ registrations</strong> from across the region.
        </p>

        <JourneyList
          title="EVENT JOURNEY & TRACKS"
          items={[
            '4 Aug – 22 Aug 2025: Online registrations and pitch deck submissions across 6 tracks — Education, Healthcare, Law/Legislation, Youth/Lifestyle, Sustainability, and Open Innovation.',
            '28 Aug 2025: Out of 1,000+ entries, the Top 20 finalist teams were shortlisted for the offline finale.',
            '30 Aug 2025: Finalists pitched at Microsoft Office, Noida before Microsoft judges Preet Kaur (Technical Consulting Manager) and Shikha Ghildiyal (Senior Consultant), alongside speakers from Softmart Solutions, Market Mafiaa, EventsInfo, LinkedOut, and Genesis.',
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/troubleshoot-1st.webp" alt="TroubleShoot Ideathon 2025 Winners - White Wings" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/troubleshoot-2nd.webp" alt="TroubleShoot Ideathon 2025 1st Runner Up - Team MEDIQ" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/troubleshoot-3rd.webp" alt="TroubleShoot Ideathon 2025 2nd Runner Up - Team 404 Founders" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="TROUBLESHOOT 2025 WINNERS & SPECIAL MENTIONS"
          items={[
            { rank: '1st Place · Winners', team: 'White Wings' },
            { rank: '2nd Place · 1st Runner Up', team: 'Team MEDIQ' },
            { rank: '3rd Place · 2nd Runner Up', team: 'Team 404 Founders' },
            { rank: 'Special Mention', team: 'Team MEDIमित्र & Team DDOS DYNAMOS', detail: 'Recognized by the judging panel for standout impact' },
          ]}
        />
      </ArticleShell>
    )
  }

  if (blogId === 'prompt-a-thon-2025-vibe-coding-showdown') {
    return (
      <ArticleShell>
        <p>
          Launched on 26 October 2025, <strong>Prompt-a-Thon 2025</strong> challenged students to turn prompts into pure code chaos — blending rapid AI-assisted prototyping, product creativity, and clean execution.
        </p>

        <JourneyList
          title="HIGHLIGHTS & JUDGING PANEL"
          items={[
            'Format: A fast-paced vibe-coding showdown focused on prompt craft, creativity, and shipping functional builds.',
            'Judges: Evaluated by Joyeta Ahuja (Founder, The Joy of Tech), Adarsh Chauhan (Founder, Events Info & MLSA Beta), and Riya Jain (Ex-Intern at Arcesium & ML Innovator).',
            'Finale (1 Nov 2025): Winning teams were celebrated for their precision, originality, and innovative approach to AI-driven development.',
          ]}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/promptathon-1st.webp" alt="Prompt-a-Thon 2025 Winners - Team AM" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/promptathon-2nd.webp" alt="Prompt-a-Thon 2025 1st Runner Up - Prompt Fusion" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/promptathon-3rd.webp" alt="Prompt-a-Thon 2025 2nd Runner Up - CodeVibe" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/promptathon-special.webp" alt="Prompt-a-Thon 2025 Special Mention - Data Crafters" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="PROMPT-A-THON 2025 WINNERS"
          items={[
            { rank: '1st Place · Winners', team: 'Team AM', detail: 'Mehul Mendiratta & Aryan Kumar Singh' },
            { rank: '2nd Place · 1st Runner Up', team: 'Prompt Fusion', detail: 'Ishan Varshney & Sanjana Kadakoti' },
            { rank: '3rd Place · 2nd Runner Up', team: 'CodeVibe', detail: 'Vanshika & Anuj Kaushik' },
            { rank: 'Special Mention', team: 'Data Crafters', detail: 'Tanvi Nagar & Purab' },
          ]}
        />
      </ArticleShell>
    )
  }

  if (blogId === 'brand-brawl-design-showdown-journey') {
    return (
      <ArticleShell>
        <p>
          <strong>Brand Brawl</strong> is Hashtag’s signature design showdown where solo creators and duos race the clock to build bold brand identities and frontend experiences on surprise themes.
        </p>

        <JourneyList
          title="TWO EDITIONS OF CREATIVE PRESSURE"
          items={[
            'Brand Brawl 2025 (19 Feb 2025): A 3.5-hour frontend web design showdown (11:00 AM – 2:30 PM) with on-spot themes, medals for winners, and e-certificates for all participants.',
            'Brand Brawl 2.0 (27 Aug 2026): Expanded into a Canva, Figma & graphic design battle on surprise themes for solo designers and 2-member teams.',
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/brandbrawl25-1st.webp" alt="Brand Brawl 2025 1st Place - Team Tech Twins" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/brandbrawl25-2nd.webp" alt="Brand Brawl 2025 2nd Place - Team Gryffin Coders" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/brandbrawl25-3rd.webp" alt="Brand Brawl 2025 3rd Place - Team Phoenix" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="BRAND BRAWL 2025 WINNERS"
          items={[
            { rank: '1st Place', team: 'Team Tech Twins', detail: 'Aastha & Khushboo Verma' },
            { rank: '2nd Place', team: 'Team Gryffin Coders', detail: 'Piyush Mishra & Nandini Bisht' },
            { rank: '3rd Place', team: 'Team Phoenix', detail: 'Aman Singh Chauhan & Vivek Bisht' },
          ]}
        />
      </ArticleShell>
    )
  }

  if (blogId === 'codetrek-competitive-coding-journey') {
    return (
      <ArticleShell>
        <p>
          <strong>CodeTrek</strong> has been Hashtag’s flagship competitive programming battleground — bringing student coders together in teams of 2–3 to solve algorithmic challenges under strict time pressure.
        </p>

        <JourneyList
          title="CODETREK AUG '24 TO JAN '25"
          items={[
            "CodeTrek Aug '24 (28 Aug 2024): A 3-hour team coding contest (10:00 AM – 1:00 PM) marking a major comeback season for Hashtag.",
            "CodeTrek Jan '25 (17 Jan 2025): Free-to-enter 3-hour coding adventure (10:00 AM – 1:00 PM) with e-certificates and intense leaderboard battles.",
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/codetrek25-1st.webp" alt="CodeTrek Jan 25 1st Place - Team Queue" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/codetrek25-2nd.webp" alt="CodeTrek Jan 25 2nd Place - Team Tech Titans & CodeBusters" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/codetrek25-3rd.webp" alt="CodeTrek Jan 25 3rd Place - Team TrioCode" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="CODETREK HALL OF FAME"
          items={[
            { rank: "Jan '25 · 1st Place", team: 'Team Queue', detail: 'Ronit Mathur & Aastha Mewar' },
            { rank: "Jan '25 · 2nd Place (Tie)", team: 'Team Tech Titans & Team CodeBusters', detail: 'Tanvi Nishad, Ayush Abhinav, Tanvi Nagar | K.S. Shreya, Aastha Madhwal, Chetan Saini' },
            { rank: "Jan '25 · 3rd Place", team: 'Team TrioCode', detail: 'Richa Aggarwal, Urvashi Jangra & Palak Gupta' },
            { rank: "Aug '24 · 1st Place", team: 'Team LateBloomers', detail: 'Gargi Shukla & Shivani Diwakar (Runners-up: Debug Divas, Spine, Spartans & Code Crafters)' },
          ]}
        />
      </ArticleShell>
    )
  }

  if (blogId === 'wizards-quest-and-campus-treasure-hunts') {
    return (
      <ArticleShell>
        <p>
          Few events capture campus energy like Hashtag’s <strong>Treasure Hunts</strong> — turning JIMS Greater Noida into a live puzzle board of riddles, aptitude challenges, and sprint checkpoints.
        </p>

        <JourneyList
          title="FROM RANDOM SQUADS TO WIZARD'S QUEST"
          items={[
            'Treasure Hunt (24 Oct 2024): Solo registrants were randomly paired into 4-member cross-year teams on the spot, forcing strangers to collaborate and crack campus-wide clues.',
            "Wizard's Quest (19 Mar 2026): Reimagined with a touch of wizardry at the Seminar Hall (11:00 AM onwards), challenging participants to see beyond what was hidden in plain sight.",
          ]}
        />

        <div className="border-2 border-[#111111] shadow-retro overflow-hidden">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/wizards-quest-winners.webp" alt="Wizard's Quest Winners" className="w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="WIZARD'S QUEST & TREASURE HUNT CHAMPIONS"
          items={[
            { rank: "Mar 2026 · Wizard's Quest", team: 'Winning Squad', detail: 'Kanishk Bainsla, Dharmik Parashar, Ishaan Yadav & Dev Kaushik' },
            { rank: 'Oct 2024 · Treasure Hunt', team: 'Winning Squad', detail: 'Ashutosh Pandey, Vani Vats, Lavanya Dhiman & Zishan Ahmad' },
          ]}
        />
      </ArticleShell>
    )
  }

  if (blogId === 'hacktivate-1-and-byteverse-2023-recap') {
    return (
      <ArticleShell>
        <p>
          2023 laid the foundation for Hashtag’s flagship hackathon and tech-fest culture — starting with <strong>Hacktivate 1.0</strong> in April and scaling up to the full-day <strong>ByteVerse</strong> extravaganza in November.
        </p>

        <JourneyList
          title="2023 MILESTONES"
          items={[
            'Hacktivate 1.0 (17 Apr 2023): Hashtag’s very first offline hackathon at JEMTEC, giving students a platform to build real-world projects for cash prizes and certificates.',
            'ByteVerse (30 Nov 2023): A 10 AM – 4 PM three-event tech fest featuring Master Mind (tech crossword), Blind Coding (sponsored by Coding Ninjas), and a ₹4,500-prize-pool Treasure Hunt.',
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/hacktivate1-1st.jpg" alt="Hacktivate 1.0 1st Place - GDEC ELITES" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/hacktivate1-2nd.jpg" alt="Hacktivate 1.0 1st Runner Up - CODE HUNTER" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/hacktivate1-3rd.jpg" alt="Hacktivate 1.0 2nd Runner Up - FARZI" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="HACKTIVATE 1.0 WINNERS"
          items={[
            { rank: '1st Place', team: 'GDEC ELITES' },
            { rank: '2nd Place', team: 'CODE HUNTER' },
            { rank: '3rd Place', team: 'FARZI' },
          ]}
        />
      </ArticleShell>
    )
  }

  if (blogId === 'welcome-to-hashtag') {
    return (
      <ArticleShell>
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
      </ArticleShell>
    )
  }

  if (blogId === 'defuse-or-die-the-ultimate-valorant-showdown') {
    return (
      <ArticleShell>
        <p>
          The HashTag Technical Society&apos;s event, <strong>&ldquo;VCT HashTag &apos;25&rdquo;</strong>, was held across elimination rounds on 23rd March and the Grand Finale on 24th March, 2025. It was a competitive 5v5 Valorant gaming event that brought squads together to battle for campus supremacy.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/vct-action.jpg" alt="VCT Action" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
          <EditorialImage sizes="(max-width: 640px) 88vw, 360px" src="/images/Blogs/players.jpg" alt="Players" className="border-2 border-[#111111] shadow-retro w-full h-auto" loading="lazy" decoding="async" />
        </div>

        <WinnersBox
          title="VCT HASHTAG '25 CHAMPIONS"
          items={[
            { rank: '1st Place · Champions', team: 'Team DFUZE', detail: 'Naman Chhabra, Aryan Kumar, Kartikey Verma, Swastik & Bhavya' },
          ]}
        />

        <JourneyList
          title="STRATEGIC OUTCOMES"
          items={[
            'Promote Esports Culture: To encourage participation in esports.',
            'Enhance Teamwork and Strategy: Real-time coordination challenges.',
            'Skill Development: Enhancing gaming and decision-making skills.',
            'Community Engagement: Fostering connections among enthusiasts.',
          ]}
        />

        <div className="bg-notebook border-2 border-[#111111] p-5 shadow-retro">
          <h2 className="font-pixel text-lg text-[#111111] mb-3">EVENT BRIEF</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              { l: 'Department', v: 'Computer Science & Engineering' },
              { l: 'Date', v: '23–24 March 2025' },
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
      </ArticleShell>
    )
  }

  return null
}
