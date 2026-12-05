export type EventTransitionKind =
  | 'portal-boom'
  | 'blueprint-scan'
  | 'cyber-slash'
  | 'sonar-bloom'
  | 'paste-peel'
  | 'rgb-glitch'
  | 'map-unfold'
  | 'hyper-streak'
  | 'arcade-drop'

export interface EventExperienceProfile {
  id: string
  ctaLabel: string
  modeCode: string
  tagline: string
  transition: EventTransitionKind
  accentHex: string
  bgHex: string
  inkHex: string
  hudStatus: string
  cardMotionClass: string
}

export const EVENT_EXPERIENCES: Record<string, EventExperienceProfile> = {
  hacktivate2: {
    id: 'hacktivate2',
    ctaLabel: 'ENTER PORTAL',
    modeCode: 'PORTAL // 24H HACKATHON',
    tagline: 'BREACH THE MAINFRAME',
    transition: 'portal-boom',
    accentHex: '#ffc446',
    bgHex: '#1b112b',
    inkHex: '#fff4dd',
    hudStatus: 'PORTAL CHARGED · 24H SPRINT',
    cardMotionClass: 'event-card-anim--portal',
  },
  troubleshoot: {
    id: 'troubleshoot',
    ctaLabel: 'OPEN BLUEPRINT',
    modeCode: 'CAD // IDEATHON BRIEF',
    tagline: 'CALIBRATING SCHEMATICS',
    transition: 'blueprint-scan',
    accentHex: '#912c22',
    bgHex: '#e5e4dd',
    inkHex: '#1f2425',
    hudStatus: 'SPEC SHEET · DRAFTING GRID',
    cardMotionClass: 'event-card-anim--blueprint',
  },
  'hack-battle': {
    id: 'hack-battle',
    ctaLabel: 'DROP IN ARENA',
    modeCode: 'ARENA // COMBAT HUD',
    tagline: 'LOCKING TARGETS',
    transition: 'cyber-slash',
    accentHex: '#99f4d8',
    bgHex: '#10191d',
    inkHex: '#f1f9f7',
    hudStatus: 'ARENA LIVE · COMBAT READY',
    cardMotionClass: 'event-card-anim--arena',
  },
  ideautsav: {
    id: 'ideautsav',
    ctaLabel: 'ENTER GALLERY',
    modeCode: 'EXHIBIT // INNOVATION STAGE',
    tagline: 'IGNITING CONCEPTS',
    transition: 'sonar-bloom',
    accentHex: '#6ed7ff',
    bgHex: '#081e27',
    inkHex: '#f2faff',
    hudStatus: 'EXHIBITION · SPOTLIGHT ON',
    cardMotionClass: 'event-card-anim--bloom',
  },
  'brand-brawl': {
    id: 'brand-brawl',
    ctaLabel: 'OPEN STUDIO',
    modeCode: 'ATELIER // PASTE-UP BOARD',
    tagline: 'UNROLLING ARTBOARD',
    transition: 'paste-peel',
    accentHex: '#ffd568',
    bgHex: '#123b3c',
    inkHex: '#fff8e3',
    hudStatus: 'STUDIO PRESS · PROOFING',
    cardMotionClass: 'event-card-anim--studio',
  },
  'cryptic-hunt': {
    id: 'cryptic-hunt',
    ctaLabel: 'DECRYPT NODE',
    modeCode: 'CIPHER // DARKNET TERMINAL',
    tagline: 'DECODING SIGNAL',
    transition: 'rgb-glitch',
    accentHex: '#ffa4a9',
    bgHex: '#100e18',
    inkHex: '#fcf3ff',
    hudStatus: 'SIGNAL ENCRYPTED · NODE 06',
    cardMotionClass: 'event-card-anim--cipher',
  },
  'treasure-hunt': {
    id: 'treasure-hunt',
    ctaLabel: 'UNFOLD MAP',
    modeCode: 'EXPEDITION // FIELD LOG',
    tagline: 'CHARTING COORDINATES',
    transition: 'map-unfold',
    accentHex: '#ffd36f',
    bgHex: '#332517',
    inkHex: '#fff4d5',
    hudStatus: 'COMPASS LOCKED · TRAIL ACTIVE',
    cardMotionClass: 'event-card-anim--map',
  },
  'relay-coding': {
    id: 'relay-coding',
    ctaLabel: 'START RELAY',
    modeCode: 'TRACK // VELOCITY STREAM',
    tagline: 'SYNCHRONIZING LANES',
    transition: 'hyper-streak',
    accentHex: '#88ebff',
    bgHex: '#0a1a32',
    inkHex: '#eefaff',
    hudStatus: 'TELEMETRY · 3-LANE RELAY',
    cardMotionClass: 'event-card-anim--relay',
  },
  codetrek: {
    id: 'codetrek',
    ctaLabel: 'INSERT COIN',
    modeCode: 'ARCADE // 8-BIT CABINET',
    tagline: 'PLAYER 1 READY',
    transition: 'arcade-drop',
    accentHex: '#e4baff',
    bgHex: '#241342',
    inkHex: '#fcf3ff',
    hudStatus: 'STAGE 01 · PRESS START',
    cardMotionClass: 'event-card-anim--arcade',
  },
}

const DEFAULT_EXPERIENCE: EventExperienceProfile = {
  id: 'default',
  ctaLabel: 'LAUNCH EVENT',
  modeCode: 'EVENT // IMMERSIVE MODE',
  tagline: 'LOADING EXPERIENCE',
  transition: 'portal-boom',
  accentHex: '#e5d1ff',
  bgHex: '#17182b',
  inkHex: '#fcf9ff',
  hudStatus: 'EXPERIENCE READY',
  cardMotionClass: 'event-card-anim--portal',
}

export function getEventExperience(id: string): EventExperienceProfile {
  return EVENT_EXPERIENCES[id] ?? { ...DEFAULT_EXPERIENCE, id }
}
