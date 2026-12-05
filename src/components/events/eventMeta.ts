interface EventExperienceProfile {
  ctaLabel: string
  modeCode: string
  accentHex: string
  bgHex: string
  inkHex: string
  cardMotionClass: string
}

const EVENT_EXPERIENCES: Record<string, EventExperienceProfile> = {
  hacktivate2: {
    ctaLabel: 'ENTER PORTAL',
    modeCode: 'PORTAL // 36H HACKATHON',
    accentHex: '#ffc446',
    bgHex: '#1b112b',
    inkHex: '#fff4dd',
    cardMotionClass: 'event-card-anim--portal',
  },
  troubleshoot: {
    ctaLabel: 'OPEN BLUEPRINT',
    modeCode: 'CAD // IDEATHON BRIEF',
    accentHex: '#912c22',
    bgHex: '#e5e4dd',
    inkHex: '#1f2425',
    cardMotionClass: 'event-card-anim--blueprint',
  },
  'hack-battle': {
    ctaLabel: 'DROP IN ARENA',
    modeCode: 'ARENA // COMBAT HUD',
    accentHex: '#99f4d8',
    bgHex: '#10191d',
    inkHex: '#f1f9f7',
    cardMotionClass: 'event-card-anim--arena',
  },
  ideautsav: {
    ctaLabel: 'ENTER GALLERY',
    modeCode: 'EXHIBIT // INNOVATION STAGE',
    accentHex: '#6ed7ff',
    bgHex: '#081e27',
    inkHex: '#f2faff',
    cardMotionClass: 'event-card-anim--bloom',
  },
  'brand-brawl': {
    ctaLabel: 'OPEN STUDIO',
    modeCode: 'ATELIER // PASTE-UP BOARD',
    accentHex: '#ffd568',
    bgHex: '#123b3c',
    inkHex: '#fff8e3',
    cardMotionClass: 'event-card-anim--studio',
  },
  'cryptic-hunt': {
    ctaLabel: 'DECRYPT NODE',
    modeCode: 'CIPHER // DARKNET TERMINAL',
    accentHex: '#ffa4a9',
    bgHex: '#100e18',
    inkHex: '#fcf3ff',
    cardMotionClass: 'event-card-anim--cipher',
  },
  'treasure-hunt': {
    ctaLabel: 'UNFOLD MAP',
    modeCode: 'EXPEDITION // FIELD LOG',
    accentHex: '#ffd36f',
    bgHex: '#332517',
    inkHex: '#fff4d5',
    cardMotionClass: 'event-card-anim--map',
  },
  'relay-coding': {
    ctaLabel: 'START RELAY',
    modeCode: 'TRACK // VELOCITY STREAM',
    accentHex: '#88ebff',
    bgHex: '#0a1a32',
    inkHex: '#eefaff',
    cardMotionClass: 'event-card-anim--relay',
  },
  codetrek: {
    ctaLabel: 'INSERT COIN',
    modeCode: 'ARCADE // 8-BIT CABINET',
    accentHex: '#e4baff',
    bgHex: '#241342',
    inkHex: '#fcf3ff',
    cardMotionClass: 'event-card-anim--arcade',
  },
  'brand-brawl-2': {
    ctaLabel: 'OPEN DESIGN BRIEF',
    modeCode: 'DESIGN BRIEF',
    accentHex: '#bcbcff',
    bgHex: '#11132d',
    inkHex: '#f4f1ff',
    cardMotionClass: 'event-card-anim--studio',
  },
  'wizards-quest': {
    ctaLabel: 'ENTER THE QUEST',
    modeCode: 'QUEST LOG',
    accentHex: '#f5bc64',
    bgHex: '#29160e',
    inkHex: '#fff2d6',
    cardMotionClass: 'event-card-anim--map',
  },
  'prompt-a-thon': {
    ctaLabel: 'OPEN PROMPT',
    modeCode: 'PROMPT LAB',
    accentHex: '#4c2787',
    bgHex: '#eee3fb',
    inkHex: '#281346',
    cardMotionClass: 'event-card-anim--bloom',
  },
  'byteverse': {
    ctaLabel: 'EXPLORE BYTEVERSE',
    modeCode: 'EVENT PROGRAM',
    accentHex: '#f4d082',
    bgHex: '#1c1b1c',
    inkHex: '#fff9ec',
    cardMotionClass: 'event-card-anim--arcade',
  },
  'hacktivate-1': {
    ctaLabel: 'OPEN BUILD BOARD',
    modeCode: 'BUILD BOARD',
    accentHex: '#ffd64e',
    bgHex: '#101b44',
    inkHex: '#f5f7ff',
    cardMotionClass: 'event-card-anim--blueprint',
  },
}

const DEFAULT_EXPERIENCE: EventExperienceProfile = {
  ctaLabel: 'LAUNCH EVENT',
  modeCode: 'EVENT // IMMERSIVE MODE',
  accentHex: '#e5d1ff',
  bgHex: '#17182b',
  inkHex: '#fcf9ff',
  cardMotionClass: 'event-card-anim--portal',
}

export function getEventExperience(id: string): EventExperienceProfile {
  return EVENT_EXPERIENCES[id] ?? DEFAULT_EXPERIENCE
}

const BLOG_THEME_MAP: Record<string, string> = {
  'hacktivate-2-0-journey-and-winners': 'hacktivate2',
  'wizards-quest-and-campus-treasure-hunts': 'wizards-quest',
  'brand-brawl-design-showdown-journey': 'brand-brawl-2',
  'prompt-a-thon-2025-vibe-coding-showdown': 'prompt-a-thon',
  'troubleshoot-ideathon-2025-microsoft-noida': 'troubleshoot',
  'defuse-or-die-the-ultimate-valorant-showdown': 'hack-battle',
  'codetrek-competitive-coding-journey': 'codetrek',
  'hacktivate-1-and-byteverse-2023-recap': 'byteverse',
  'welcome-to-hashtag': 'default',
}

export function getBlogThemeId(blogId: string): string {
  return BLOG_THEME_MAP[blogId] ?? 'default'
}
