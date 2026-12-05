// ══════════════════════════════════════════════════════════════
//  Site Data — Hashtag Official
//  All real data sourced from To-be-added/team.json & Events.json
// ══════════════════════════════════════════════════════════════

// ── Types ──────────────────────────────────────────────────────
export interface SocialLinks {
  github?: string
  linkedin?: string
  instagram?: string
}

export interface TeamMember {
  id: string
  name: string
  title: string
  avatarUrl: string
  social: SocialLinks
  department: string
  isLeader?: boolean
}

export interface EventTimelineItem {
  date: string
  location: string
  title: string
  description: string
}

export interface EventPrizeItem {
  title: string
  amount: string
  winners: string
}

export interface EventWinnerItem {
  position: string
  team: string
  members?: string
}

export interface Event {
  id: string
  title: string
  description: string
  tag: 'Hackathon' | 'Workshop' | 'Ideathon' | 'Gaming' | 'Coding' | 'Design' | 'Hunt'
  status: 'upcoming' | 'past'
  date: string
  poster?: string
  registerUrl?: string
  gradientFrom: string
  gradientTo: string
  duration?: string
  venue?: string
  timeline?: EventTimelineItem[]
  tracks?: string[]
  prizes?: EventPrizeItem[]
  winners?: EventWinnerItem[]
  prizePool?: string
  teamSize?: string
  eligibility?: string
  officialWebsite?: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface Milestone {
  year: string
  title: string
  description: string
}

// ── Team Data ──────────────────────────────────────────────────
export const TEAM: TeamMember[] = [
  // Leadership
  {
    id: 'anwesha',
    name: 'Anwesha Sen',
    title: 'President',
    avatarUrl: '/images/Team/Anwesha.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/anwesha1367',
      linkedin: 'https://www.linkedin.com/in/anwesha-sen-97170227b',
      instagram: 'https://www.instagram.com/anwesha_sen9405',
    },
  },
  {
    id: 'abdullah',
    name: 'M. Abdullah Meraj',
    title: 'Vice President',
    avatarUrl: '/images/Team/Abdullah.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/mohdabdullahmeraj',
      linkedin: 'https://www.linkedin.com/in/mohdabdullahmeraj/',
      instagram: 'https://www.instagram.com/mohdabdullahmeraj/',
    },
  },
  {
    id: 'priyal',
    name: 'Priyal Jain',
    title: 'Secretary',
    avatarUrl: '/images/Team/Priyal.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/pihu404',
      linkedin: 'https://www.linkedin.com/in/priyal-jain-92863b282',
      instagram: 'https://www.instagram.com/priyal2936',
    },
  },
  {
    id: 'vanshika',
    name: 'Vanshika S.',
    title: 'Treasurer',
    avatarUrl: '/images/Team/Vanshika.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/Vanshika-Srivastava79',
      linkedin: 'https://www.linkedin.com/in/vanshikasrivastava79',
      instagram: 'https://www.instagram.com/vannssszzz/',
    },
  },
  // Technical
  {
    id: 'ayush-kumar',
    name: 'Ayush Kumar S.',
    title: 'Technical Head',
    avatarUrl: '/images/Team/Ayush_Kumar.png',
    department: 'Technical',
    social: {
      github: 'https://github.com/ayushkumarsingh14',
      linkedin: 'https://www.linkedin.com/in/ayush-kumar-singh-7ba5862ba',
      instagram: 'https://www.instagram.com/ayush.feb14/',
    },
  },
  {
    id: 'ankit',
    name: 'Ankit Choudhary',
    title: 'Technical Co-Head',
    avatarUrl: '/images/Team/Ankit.png',
    department: 'Technical',
    social: {
      github: 'https://github.com/ankit77003',
      linkedin: 'https://www.linkedin.com/in/ankit-choudhary-978a11266/',
      instagram: 'https://www.instagram.com/ankitchoudhary4141/',
    },
  },
  // Graphics
  {
    id: 'avishka',
    name: 'Avishka Bhardwaj',
    title: 'Graphics Head',
    avatarUrl: '/images/Team/Avishka.png',
    department: 'Graphics',
    social: {
      github: 'https://github.com/avishkabhardwaj',
      linkedin: 'https://www.linkedin.com/in/avishka-bhardwaj-091807327',
      instagram: 'https://www.instagram.com/avishka.20',
    },
  },
  {
    id: 'arin',
    name: 'Anantabh Kashyap',
    title: 'Graphics Co-Head',
    avatarUrl: '/images/Team/Arin.png',
    department: 'Graphics',
    social: {
      github: 'https://github.com/arxnkshyp/',
      linkedin: 'https://www.linkedin.com/in/arin-kashyap/',
      instagram: 'https://www.instagram.com/arxnkshyp/',
    },
  },
  // Management
  {
    id: 'atulya',
    name: 'Atulya Mukesh',
    title: 'Management Head',
    avatarUrl: '/images/Team/Atulya.png',
    department: 'Management',
    social: {
      github: 'https://github.com/atulya-mukesh',
      linkedin: 'https://www.linkedin.com/in/atulya-mukesh-12716a2ba',
      instagram: 'https://www.instagram.com/atulya.mukesh/',
    },
  },
  {
    id: 'akshat-jain',
    name: 'Akshat Jain',
    title: 'Management Co-Head',
    avatarUrl: '/images/Team/Akshat_Jain.png',
    department: 'Management',
    social: {
      github: 'https://github.com/Akshatjain2411',
      linkedin: 'https://www.linkedin.com/in/Akshatjain',
      instagram: 'https://www.instagram.com/akshatjain2411',
    },
  },
  // Content
  {
    id: 'shreya',
    name: 'Shreya Sai',
    title: 'Content Head',
    avatarUrl: '/images/Team/Shreya.png',
    department: 'Content',
    social: {
      github: 'https://github.com/sst2105',
      linkedin: 'https://www.linkedin.com/in/shreya-sai-thanikella/',
      instagram: 'https://www.instagram.com/l_.shreya._l',
    },
  },
  {
    id: 'rimi',
    name: 'Rimi Kumari',
    title: 'Content Co-Head',
    avatarUrl: '/images/Team/Rimi.png',
    department: 'Content',
    social: {
      github: 'https://github.com/rimikumari',
      linkedin: 'https://www.linkedin.com/in/rimi-kumari-technical/',
      instagram: 'https://www.instagram.com/rimikumari.tech/',
    },
  },
  // Social Media
  {
    id: 'pratyush',
    name: 'Pratyush Patwal',
    title: 'Social Media Head',
    avatarUrl: '/images/Team/Pratyush.png',
    department: 'Social Media',
    social: {
      github: 'https://github.com/pratyush1279',
      linkedin: 'https://www.linkedin.com/in/pratyush-patwal-198144333',
      instagram: 'https://www.instagram.com/ohhpratyush',
    },
  },
  {
    id: 'ayush-parashar',
    name: 'Ayush Parashar',
    title: 'Social Media Co-Head',
    avatarUrl: '/images/Team/Ayush_Parashar.png',
    department: 'Social Media',
    social: {
      github: 'https://github.com/ayushparashar91',
      linkedin: 'https://www.linkedin.com/in/ayush-parashar-49a596213',
      instagram: 'https://www.instagram.com/ayushparashar19',
    },
  },
  // Members
  {
    id: 'amisha',
    name: 'Amisha',
    title: 'Member',
    avatarUrl: '/images/Team/Amisha.png',
    department: 'Member',
    social: {
      github: 'https://github.com/Amisha1kumari',
      linkedin: 'https://www.linkedin.com/in/amisha-kumari-04bb10328',
      instagram: 'https://www.instagram.com/amixh.aa',
    },
  },
  {
    id: 'kartik',
    name: 'Kartik Mishra',
    title: 'Member',
    avatarUrl: '/images/Team/Kartik.png',
    department: 'Member',
    social: {
      github: 'https://github.com/codelawyer-max',
      linkedin: 'https://www.linkedin.com/in/kartik-mishra-6139b9335',
      instagram: 'https://www.instagram.com/kartikkmishraaa',
    },
  },
  {
    id: 'prince',
    name: 'Prince Kumar',
    title: 'Member',
    avatarUrl: '/images/Team/Prince.png',
    department: 'Member',
    social: {
      github: 'https://github.com/Princekr267',
      linkedin: 'https://www.linkedin.com/in/prince-kumar-27a12b315',
      instagram: 'https://www.instagram.com/princekrr267',
    },
  },
  {
    id: 'dilawar',
    name: 'Dilawar Ali',
    title: 'Member',
    avatarUrl: '/images/Team/Dilawar.png',
    department: 'Member',
    social: {
      github: 'https://github.com/Dilawar-ali313',
      linkedin: 'https://www.linkedin.com/in/dilawar-ali-4533ab335',
      instagram: 'https://www.instagram.com/dilawarzaidi._',
    },
  },
  {
    id: 'suhani',
    name: 'Suhani Mittal',
    title: 'Member',
    avatarUrl: '/images/Team/Suhani.png',
    department: 'Member',
    social: {
      github: 'https://github.com/suhani-ux123',
      linkedin: 'https://www.linkedin.com/in/suhani-mittal-a650a2381',
      instagram: 'https://www.instagram.com/suuhanii__m',
    },
  },
  {
    id: 'kushagra',
    name: 'Kushagra Pandey',
    title: 'Member',
    avatarUrl: '/images/Team/Kushagra.png',
    department: 'Member',
    social: {
      github: 'https://github.com/kushagra0333',
      linkedin: "https://www.linkedin.com/in/its-kushagra-pandey",
      instagram: 'https://www.instagram.com/its_kushagra_pandey',
    },
  },
  {
    id: 'tanvi',
    name: 'Tanvi Salhotra',
    title: 'Member',
    avatarUrl: '/images/Team/tanvi_salhotra.png',
    department: 'Member',
    social: {
      github: 'https://github.com/tan07vi',
      linkedin: 'http://www.linkedin.com/in/tanvi7709',
      instagram: 'https://www.instagram.com/nikoniko_7t',
    },
  },
  {
    id: 'anushka',
    name: 'Anushka Dua',
    title: 'Member',
    avatarUrl: '/images/Team/Anushka_Dua.png',
    department: 'Member',
    social: {
      github: 'https://github.com/anushkadua23',
      linkedin: 'https://www.linkedin.com/in/anushka-dua-06427131a',
      instagram: 'https://www.instagram.com/anushkaa_dua',
    },
  },
  {
    id: 'rimjhim',
    name: 'Rimjhim Shukla',
    title: 'Member',
    avatarUrl: '/images/Team/Rimjhim.png',
    department: 'Member',
    social: {
      github: 'https://github.com/shuklarimjhim87-a11y',
      linkedin: 'https://www.linkedin.com/in/rimjhim-shukla-a264203a8',
      instagram: 'https://www.instagram.com/_rimjhimshuklaa_',
    },
  },
  {
    id: 'bhumika',
    name: 'Bhumika Dobhal',
    title: 'Member',
    avatarUrl: '/images/Team/Bhumika_Dobhal.png',
    department: 'Member',
    social: {
      github: 'https://github.com/dobhalbhumikaaa',
      linkedin: 'https://www.linkedin.com/in/bhumika-dobhal-06118b381',
      instagram: 'https://www.instagram.com/bhumika_dobhal',
    },
  },
]

// ── Events Data ────────────────────────────────────────────────
export const EVENTS: Event[] = [
  {
    id: 'hacktivate2',
    title: 'Hacktivate 2.0',
    description: '36 hours. One Venue. Filled with talented builders. Hacktivate 2.0 is a 36-hour offline hackathon organized by Hashtag Technical Society, where 1,000+ registrants and shortlisted teams from across India came together at JIMS Greater Noida to stop talking about ideas and actually build them.',
    tag: 'Hackathon',
    status: 'past',
    date: '11–12 Sep 2026',
    registerUrl: 'https://hackculture.io/hackathons/hacktivate-2-0',
    officialWebsite: 'https://hacktivate-2-0-sigma.vercel.app/',
    poster: '/images/Events/posters/poster.png',
    gradientFrom: '#edac03',
    gradientTo: '#221643',
    duration: '36 Hours',
    venue: 'JIMS Greater Noida',
    teamSize: '2-4 Members required',
    prizePool: '₹15L+',
    eligibility: 'Open to all UG and PG students across India (1,000+ registrations)',
    tracks: [
      'ASI:ONE',
      'Best use of n8n',
      'Sports-Tech',
      'Cloud Computing',
      'Disaster Management',
      'Road Safety',
      'Agriculture',
      'Healthcare Management',
      'Environment Management',
      'Open Innovation'
    ],
    prizes: [
      { title: 'First Prize', amount: '₹ 15,000', winners: '1 winner' },
      { title: 'Second Prize', amount: '₹ 10,000', winners: '1 winner' },
      { title: 'Third Prize', amount: '₹ 5,000', winners: '1 winner' },
      { title: 'ASI:ONE Track Prize', amount: 'Internship Opportunity', winners: '1 winner' },
      { title: 'Best Beginners Team', amount: '₹ 1,000 in Goodies', winners: '1 winner' },
      { title: 'Best All Female Team', amount: '₹ 1,000 in Goodies', winners: '1 winner' }
    ],
    winners: [
      { position: '1st Place · Winners', team: 'Dev Matrix', members: 'Mohit Mudgil & Thakurdass Sharma' },
      { position: '2nd Place · 1st Runner Up', team: 'Subway Coders', members: 'Aman Nishad, Aditi Tiwari, Anshika Bajpai & Divyanshi Srivastava' },
      { position: '3rd Place · 2nd Runner Up', team: 'The Future', members: 'Ankit Raj, Mohammad Arshal, Shubham & Utkarsh Shukla' }
    ],
    timeline: [
      {
        date: 'Jun 1 – Aug 26, 2026',
        location: 'Online',
        title: 'Registration 📝',
        description: 'Hackathon registration period. Over 1,000 innovators registered and formed teams before Aug 26.'
      },
      {
        date: 'Jun 1 – Aug 26, 2026',
        location: 'Online',
        title: 'Team Formation 🤝',
        description: 'Form teams of 2–4 members and collaborate across 10 innovation tracks.'
      },
      {
        date: 'Jun 1 – Aug 26, 2026',
        location: 'Online',
        title: 'Presentation Submission 📊',
        description: 'Submit your project idea presentation for evaluation.'
      },
      {
        date: 'Sep 2, 2026',
        location: 'Online',
        title: 'Shortlisted Teams Announced 🎉',
        description: 'Top teams selected for the 36-hour offline finale at JEMTEC, Greater Noida were announced.'
      },
      {
        date: '11–12 Sep 2026',
        location: 'Offline at JIMS Greater Noida',
        title: 'Offline Hacking Round 🚀',
        description: '36 hours of non-stop building, mentoring by industry experts, and judging by Bratati Sen (TCS) & Swapnil Anand (FourCore).'
      }
    ]
  },
  {
    id: 'brand-brawl-2',
    title: 'Brand Brawl 2.0',
    description:
      'Think outside the box, design inside the box. Brand Brawl 2.0 challenged solo designers and duos to bring their Canva, Figma, and graphic design skills to battle it out on surprise themes under tight deadlines.',
    tag: 'Design',
    status: 'past',
    date: '27 Aug 2026',
    duration: '11:00 AM onwards',
    teamSize: '1–2 Members',
    venue: 'JIMS Greater Noida',
    eligibility: 'Open to solo participants and 2-member teams · Exciting prizes + E-certificates for all',
    poster: '/images/Events/posters/brand-brawl-2.webp',
    gradientFrom: '#ac89ff',
    gradientTo: '#ff6b9b',
  },
  {
    id: 'wizards-quest',
    title: "Wizard's Quest",
    description:
      'The campus treasure hunt returned with a touch of wizardry. Teams raced across JIMS Greater Noida decoding hidden clues, solving riddles in plain sight, and unlocking the final quest.',
    tag: 'Hunt',
    status: 'past',
    date: '19 Mar 2026',
    duration: '11:00 AM onwards',
    venue: 'Seminar Hall, JIMS Greater Noida',
    poster: '/images/Events/posters/wizards-quest.webp',
    gradientFrom: '#8ff5ff',
    gradientTo: '#ac89ff',
    winners: [
      { position: 'Champions', team: "Wizard's Quest Winners", members: 'Kanishk Bainsla, Dharmik Parashar, Ishaan Yadav & Dev Kaushik' },
    ],
  },
  {
    id: 'prompt-a-thon',
    title: 'Prompt-a-Thon 2025',
    description:
      'Hashtag turned prompts into pure code chaos. Prompt-a-Thon 2025 was a vibe-coding showdown where participants showcased creativity, precision, and AI-assisted building before an industry judging panel.',
    tag: 'Hackathon',
    status: 'past',
    date: 'Oct–Nov 2025',
    venue: 'JIMS Greater Noida',
    eligibility: 'Judged by Joyeta Ahuja (Founder, The Joy of Tech), Adarsh Chauhan (MLSA Beta), and Riya Jain (Ex-Arcesium)',
    poster: '/images/Events/posters/prompt-a-thon.webp',
    gradientFrom: '#edac03',
    gradientTo: '#8ff5ff',
    winners: [
      { position: '1st Place · Winners', team: 'Team AM', members: 'Mehul Mendiratta & Aryan Kumar Singh' },
      { position: '2nd Place · 1st Runner Up', team: 'Prompt Fusion', members: 'Ishan Varshney & Sanjana Kadakoti' },
      { position: '3rd Place · 2nd Runner Up', team: 'CodeVibe', members: 'Vanshika & Anuj Kaushik' },
      { position: 'Special Mention', team: 'Data Crafters', members: 'Tanvi Nagar & Purab' },
    ],
  },
  {
    id: 'troubleshoot',
    title: 'TroubleShoot Ideathon',
    description:
      'A flagship ideathon hosted with Microsoft Azure Developer Community and Reskilll, drawing 1,000+ registrations and 20 finalists who pitched real product ideas directly to Microsoft judges at Microsoft Office, Noida.',
    tag: 'Ideathon',
    status: 'past',
    date: '4–30 Aug 2025',
    venue: 'Microsoft Office, Noida',
    teamSize: '2–4 Members',
    eligibility: '1,000+ registrations · Top 20 finalist teams pitched at Microsoft Office, Noida',
    poster: '/images/Events/posters/troubleshoot.jpg',
    registerUrl: 'https://reskilll.com/hack/troubleshoot',
    gradientFrom: '#8ff5ff',
    gradientTo: '#00fc40',
    tracks: [
      'Education',
      'Healthcare',
      'Law / Legislation',
      'Youth / Lifestyle',
      'Sustainability',
      'Open Innovation',
    ],
    timeline: [
      {
        date: '4 Aug 2025',
        location: 'Online (Reskilll)',
        title: 'Registrations Open 📝',
        description: 'Ideation and team registrations opened across 6 real-world problem tracks.',
      },
      {
        date: '22 Aug 2025',
        location: 'Online',
        title: 'Submission Round Deadline 📊',
        description: 'Over 1,000 teams registered and submitted pitch decks before online screening.',
      },
      {
        date: '28 Aug 2025',
        location: 'Online',
        title: 'Top 20 Finalists Announced 🎉',
        description: '20 finalist teams shortlisted for the grand finale at Microsoft Office, Noida.',
      },
      {
        date: '30 Aug 2025',
        location: 'Microsoft Office, Noida',
        title: 'Grand Finale & Pitching 🚀',
        description: 'Finalists pitched to Microsoft judges Preet Kaur & Shikha Ghildiyal alongside keynote sessions.',
      },
    ],
    winners: [
      { position: '1st Place · Winners', team: 'White Wings' },
      { position: '2nd Place · 1st Runner Up', team: 'Team MEDIQ' },
      { position: '3rd Place · 2nd Runner Up', team: 'Team 404 Founders' },
      { position: 'Special Mention', team: 'Team MEDIमित्र' },
      { position: 'Special Mention', team: 'Team DDOS DYNAMOS' },
    ],
  },
  {
    id: 'cryptic-hunt',
    title: 'Cryptic Hunt',
    description:
      'Handing participants the Red Pill — a Matrix-themed multi-round puzzle and cipher challenge testing logic, pattern recognition, and rapid decryption under pressure.',
    tag: 'Hunt',
    status: 'past',
    date: 'Apr 2025',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/cryptic-hunt.jpg',
    gradientFrom: '#ff6b9b',
    gradientTo: '#ac89ff',
  },
  {
    id: 'hack-battle',
    title: "VCT HashTag '25 (Hack Battle)",
    description:
      'Lock. Load. Dominate. A high-energy 5v5 Valorant tournament that brought competitive esports culture to campus—reinforcing teamwork, tactical comms, and clutch execution.',
    tag: 'Gaming',
    status: 'past',
    date: '23–24 Mar 2025',
    duration: '2 Days (11:00 AM – 3:00 PM)',
    teamSize: '5 Players per Squad',
    venue: 'AI Lab, JIMS Greater Noida',
    poster: '/images/Events/posters/hack-battle.jpg',
    gradientFrom: '#ac89ff',
    gradientTo: '#ff6b9b',
    winners: [
      { position: '1st Place · Champions', team: 'Team DFUZE', members: 'Naman Chhabra, Aryan Kumar, Kartikey Verma, Swastik & Bhavya' },
    ],
  },
  {
    id: 'brand-brawl',
    title: 'Brand Brawl 2025',
    description:
      'The Ultimate Frontend Showdown — a high-energy web design battle where solo designers and duos crafted visually stunning, responsive webpages on on-spot themes.',
    tag: 'Design',
    status: 'past',
    date: '19 Feb 2025',
    duration: '3.5 Hours (11:00 AM – 2:30 PM)',
    teamSize: '1–2 Members (Solo or Duo)',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/brand-brawl.jpg',
    gradientFrom: '#ac89ff',
    gradientTo: '#8ff5ff',
    winners: [
      { position: '1st Place', team: 'Team Tech Twins', members: 'Aastha & Khushboo Verma' },
      { position: '2nd Place', team: 'Team Gryffin Coders', members: 'Piyush Mishra & Nandini Bisht' },
      { position: '3rd Place', team: 'Team Phoenix', members: 'Aman Singh Chauhan & Vivek Bisht' },
    ],
  },
  {
    id: 'codetrek',
    title: "CodeTrek Jan '25",
    description:
      'A flagship team coding adventure across multiple difficulty tiers where teams raced through algorithmic challenges with speed, precision, and clean execution.',
    tag: 'Coding',
    status: 'past',
    date: '17 Jan 2025',
    duration: '3 Hours (10:00 AM – 1:00 PM)',
    teamSize: '2–3 Members',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/codetrek.jpg',
    gradientFrom: '#ac89ff',
    gradientTo: '#00fc40',
    winners: [
      { position: "Jan '25 · 1st Place", team: 'Team Queue', members: 'Ronit Mathur & Aastha Mewar' },
      { position: "Jan '25 · 2nd Place (Tie)", team: 'Team Tech Titans', members: 'Tanvi Nishad, Ayush Abhinav & Tanvi Nagar' },
      { position: "Jan '25 · 2nd Place (Tie)", team: 'Team CodeBusters', members: 'K.S. Shreya, Aastha Madhwal & Chetan Saini' },
      { position: "Jan '25 · 3rd Place", team: 'Team TrioCode', members: 'Richa Aggarwal, Urvashi Jangra & Palak Gupta' },
      { position: "Aug '24 · 1st Place", team: 'Team LateBloomers', members: 'Gargi Shukla & Shivani Diwakar' },
    ],
  },
  {
    id: 'relay-coding',
    title: 'Relay Coding',
    description:
      'A fast-paced relay coding competition under CodeTrek where teammates tagged in to solve timed algorithmic challenges with speed and precision.',
    tag: 'Coding',
    status: 'past',
    date: '2025',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/relay-coding.jpg',
    gradientFrom: '#00fc40',
    gradientTo: '#ac89ff',
  },
  {
    id: 'treasure-hunt',
    title: 'Treasure Hunt',
    description:
      'An offline campus-wide detective adventure with randomly formed 4-member squads racing through aptitude puzzles, hidden clues, and campus checkpoints.',
    tag: 'Hunt',
    status: 'past',
    date: '24 Oct 2024',
    duration: '11:00 AM onwards',
    teamSize: '4 Members (Randomly Formed)',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/treasure-hunt.jpg',
    gradientFrom: '#8ff5ff',
    gradientTo: '#ac89ff',
    winners: [
      { position: 'Champions', team: 'Winning Squad', members: 'Ashutosh Pandey, Vani Vats, Lavanya Dhiman & Zishan Ahmad' },
    ],
  },
  {
    id: 'ideautsav',
    title: 'IdeaUtsav',
    description:
      'Our flagship innovation festival where cross-department teams turned raw insights into feasible tech concepts for real-world problem statements—earning trophies, fast-track pan-India ideathon entry, and mentorship.',
    tag: 'Ideathon',
    status: 'past',
    date: '22 Apr 2024',
    duration: '6 Hours (10:00 AM – 4:00 PM)',
    teamSize: '1–3 Members',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/ideautsav.jpg',
    gradientFrom: '#00fc40',
    gradientTo: '#8ff5ff',
  },
  {
    id: 'byteverse',
    title: 'ByteVerse',
    description:
      'A full-day multi-event tech extravaganza sponsored by Coding Ninjas featuring three back-to-back competitions: Master Mind (tech crossword), Blind Coding, and a campus-wide Treasure Hunt.',
    tag: 'Coding',
    status: 'past',
    date: '30 Nov 2023',
    duration: '6 Hours (10:00 AM – 4:00 PM)',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/byteverse.webp',
    gradientFrom: '#8ff5ff',
    gradientTo: '#00fc40',
    tracks: [
      'Master Mind · Tech Crossword (10:00 AM – 11:00 AM)',
      'Blind Coding · Sponsored by Coding Ninjas (11:15 AM – 1:00 PM)',
      'Treasure Hunt · ₹4,500 Prize Pool (1:30 PM – 4:00 PM)',
    ],
  },
  {
    id: 'hacktivate-1',
    title: 'Hacktivate 1.0',
    description:
      "Hashtag's first-ever offline hackathon at JIMS Engineering Management Technical Campus, where student builders teamed up to tackle real-world problem statements for cash prizes and certificates.",
    tag: 'Hackathon',
    status: 'past',
    date: '17 Apr 2023',
    duration: '10:00 AM onwards',
    venue: 'JIMS Greater Noida',
    poster: '/images/Events/posters/hacktivate-1.webp',
    gradientFrom: '#edac03',
    gradientTo: '#221643',
    winners: [
      { position: '1st Place', team: 'GDEC ELITES' },
      { position: '2nd Place', team: 'CODE HUNTER' },
      { position: '3rd Place', team: 'FARZI' },
    ],
  },
]

// ── Blogs Data ────────────────────────────────────────────────
export interface Blog {
  id: string
  title: string
  excerpt: string
  tag: string
  readTime: string
  accent: string
  date: string
  featured: boolean
  coverImage?: string
}

export const BLOGS: Blog[] = [
  {
    id: 'hacktivate-2-0-journey-and-winners',
    title: 'Hacktivate 2.0: 36 Hours of Building Bold & Breaking Limits',
    excerpt: 'From 1,000+ registrations and 10 innovation tracks to the 36-hour offline finale at JIMS Greater Noida — relive the full journey and meet the winning teams of Hacktivate 2.0.',
    tag: 'Hackathon',
    readTime: '7 min read',
    accent: '#edac03',
    date: 'September 2026',
    featured: true,
    coverImage: '/images/Blogs/hacktivate2-cover.webp',
  },
  {
    id: 'wizards-quest-and-campus-treasure-hunts',
    title: "Wizard's Quest & Campus Treasure Hunts: Decoding Clues Across JEMTEC",
    excerpt: 'From randomly formed 4-member squads in October 2024 to the wizardry-themed hunt in March 2026 — inside Hashtag’s signature campus clue-chasing adventures.',
    tag: 'Hunt',
    readTime: '5 min read',
    accent: '#8ff5ff',
    date: 'March 2026',
    featured: false,
    coverImage: '/images/Blogs/wizards-quest-cover.webp',
  },
  {
    id: 'brand-brawl-design-showdown-journey',
    title: 'Brand Brawl (2025 & 2.0): Designing Under Pressure',
    excerpt: 'How solo designers and duos battled surprise themes in Figma and Canva across Brand Brawl 2025 and Brand Brawl 2.0 — complete with winning teams and highlights.',
    tag: 'Design',
    readTime: '5 min read',
    accent: '#ac89ff',
    date: 'August 2026',
    featured: false,
    coverImage: '/images/Blogs/brandbrawl-cover.webp',
  },
  {
    id: 'prompt-a-thon-2025-vibe-coding-showdown',
    title: 'Prompt-a-Thon 2025: Turning Prompts Into Pure Code Chaos',
    excerpt: 'Creativity, precision, and AI-assisted building took center stage at Prompt-a-Thon 2025 — here is how the vibe-coding showdown unfolded with our industry judges.',
    tag: 'Hackathon',
    readTime: '4 min read',
    accent: '#ffd568',
    date: 'November 2025',
    featured: false,
    coverImage: '/images/Blogs/promptathon-cover.webp',
  },
  {
    id: 'troubleshoot-ideathon-2025-microsoft-noida',
    title: 'TroubleShoot Ideathon 2025: From 1,000+ Ideas to Microsoft Noida',
    excerpt: 'Twenty finalist teams out of 1,000+ registrations earned the chance to pitch at Microsoft Office, Noida across 6 tracks — meet the champions and special mentions.',
    tag: 'Ideathon',
    readTime: '6 min read',
    accent: '#00fc40',
    date: 'September 2025',
    featured: true,
    coverImage: '/images/Blogs/troubleshoot-cover.webp',
  },
  {
    id: 'defuse-or-die-the-ultimate-valorant-showdown',
    title: 'Defuse Or Die: The Ultimate Valorant Showdown',
    excerpt: 'A competitive Valorant event hosted by Hashtag Technical Society, showcasing team strategy, esports spirit, and campus gaming culture — crowned by Team DFUZE.',
    tag: 'Gaming',
    readTime: '6 min read',
    accent: '#ff8b5a',
    date: 'March 2025',
    featured: false,
    coverImage: '/images/Blogs/valorant-showdown.jpg',
  },
  {
    id: 'codetrek-competitive-coding-journey',
    title: "CodeTrek Journey: Competitive Coding Across Aug '24 & Jan '25",
    excerpt: 'Inside Hashtag’s flagship team coding battles — from Team LateBloomers topping CodeTrek Aug ’24 to Team Queue claiming 1st place in CodeTrek Jan ’25.',
    tag: 'Coding',
    readTime: '5 min read',
    accent: '#6f82ff',
    date: 'January 2025',
    featured: false,
    coverImage: '/images/Blogs/codetrek-cover.webp',
  },
  {
    id: 'hacktivate-1-and-byteverse-2023-recap',
    title: 'From Hacktivate 1.0 to ByteVerse: The 2023 Milestone Year',
    excerpt: 'Looking back at Hashtag’s first-ever offline hackathon (Hacktivate 1.0) and the full-day ByteVerse tech fest featuring Blind Coding, Master Mind, and Treasure Hunt.',
    tag: 'Hackathon',
    readTime: '5 min read',
    accent: '#ff6b9b',
    date: 'November 2023',
    featured: false,
    coverImage: '/images/Blogs/byteverse-cover.webp',
  },
  {
    id: 'welcome-to-hashtag',
    title: 'Welcome To Hashtag',
    excerpt: 'An introduction to HashTag Technical Society, its mission, culture, and student-led innovation at JIMS Greater Noida.',
    tag: 'Culture',
    readTime: '5 min read',
    accent: '#6f82ff',
    date: '2024',
    featured: false,
    coverImage: '/images/Blogs/welcome-to-hashtag.png',
  },
]


// ── Stats ──────────────────────────────────────────────────────
export const STATS: Stat[] = [
  { value: 7, suffix: '+ YRS', label: 'Active Since 2019' },
  { value: 500, suffix: '+', label: 'Participants Reached' },
  { value: 15, suffix: 'L+', label: 'Prize Pool Hosted (₹)' },
  { value: 17, suffix: '+', label: 'Industry Partners' },
]

// ── Timeline Milestones ────────────────────────────────────────
export const MILESTONES: Milestone[] = [
  {
    year: '2019',
    title: 'Founded',
    description: 'Hashtag Official launched at JIMS Greater Noida to bridge academics and real-world tech.',
  },
  {
    year: '2019',
    title: 'First Event — Treasure Hunt',
    description: 'Our debut campus event — a fast-paced mystery hunt that sparked a new student community.',
  },
  {
    year: '2024',
    title: 'CodeTrek & Brand Brawl',
    description: 'Expanded into competitive programming and web-design sprints with industry collaboration.',
  },
  {
    year: '2024',
    title: 'IdeaUtsav',
    description: 'Hosted our flagship campus innovation festival celebrating cross-department problem solving.',
  },
  {
    year: '2025',
    title: 'Microsoft Partnership',
    description: 'Hosted TroubleShoot Ideathon with Microsoft — students pitched product ideas live at Microsoft Office, Noida.',
  },
  {
    year: '2026',
    title: 'Hacktivate 2.0',
    description: 'Scaled to a 36-hour national offline hackathon at JIMS Greater Noida with ₹15L+ in prize pools and 10+ tracks.',
  },
]

// ── Departments ────────────────────────────────────────────────
export const DEPARTMENTS = [
  'All',
  'Leadership',
  'Technical',
  'Management',
  'Graphics',
  'Content',
  'Social Media',
  'Member',
] as const

export type Department = (typeof DEPARTMENTS)[number]

// ── About Content ──────────────────────────────────────────────

export const ABOUT_CONTENT = `Founded in 2019 at JIMS Greater Noida, Hashtag Official is a student-run technical society built on hands-on learning, peer collaboration, and inclusive tech leadership.

We exist to close the gap between classroom theory and industry practice — empowering students to ship real projects, compete in national hackathons, and lead initiatives across engineering, design, and management.`

export const JIMS_RELATION = `Hashtag is JIMS Greater Noida's premier technical society, partnering closely with the institution to bring hackathons, industry workshops, and cross-departmental tech culture to campus — preparing students for impactful careers in engineering, design, and product.`
