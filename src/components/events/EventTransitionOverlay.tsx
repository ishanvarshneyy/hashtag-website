import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { getEventExperience } from './eventMeta'

export interface ActiveEventTransition {
  eventId: string
  title: string
  originX: number
  originY: number
}

interface Props {
  transition: ActiveEventTransition
  onCommitNavigation: () => void
  onComplete: () => void
}

export default function EventTransitionOverlay({
  transition,
  onCommitNavigation,
  onComplete,
}: Props): JSX.Element {
  const profile = getEventExperience(transition.eventId)
  const { originX, originY } = transition
  const originPctX = typeof window !== 'undefined' ? `${(originX / window.innerWidth) * 100}%` : '50%'
  const originPctY = typeof window !== 'undefined' ? `${(originY / window.innerHeight) * 100}%` : '50%'

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      onCommitNavigation()
      onComplete()
      return
    }

    const navTimer = window.setTimeout(onCommitNavigation, 460)
    const doneTimer = window.setTimeout(onComplete, 920)
    return () => {
      window.clearTimeout(navTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onCommitNavigation, onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 1, 0] }}
      transition={{ duration: 0.92, times: [0, 0.5, 0.72, 1], ease: 'easeOut' }}
      aria-hidden="true"
    >
      {/* 1. HACKTIVATE 2.0: Expanding golden shockwave + twin blast doors */}
      {profile.transition === 'portal-boom' && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${originPctX} ${originPctY}, ${profile.accentHex} 0%, #3a1960 35%, ${profile.bgHex} 72%)`,
            }}
            initial={{ clipPath: `circle(0% at ${originPctX} ${originPctY})` }}
            animate={{ clipPath: `circle(160% at ${originPctX} ${originPctY})` }}
            transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute rounded-full border-4"
            style={{
              left: originX,
              top: originY,
              width: 80,
              height: 80,
              marginLeft: -40,
              marginTop: -40,
              borderColor: profile.accentHex,
              boxShadow: `0 0 40px ${profile.accentHex}`,
            }}
            initial={{ scale: 0.2, opacity: 1 }}
            animate={{ scale: 26, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.12, 0.8, 0.2, 1] }}
          />
        </>
      )}

      {/* 2. TROUBLESHOOT: Blueprint drafting sheet & laser scanner */}
      {profile.transition === 'blueprint-scan' && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundColor: profile.bgHex,
              backgroundImage:
                'linear-gradient(90deg, rgba(31,36,37,0.14) 1px, transparent 1px), linear-gradient(rgba(31,36,37,0.14) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 h-1.5"
            style={{
              backgroundColor: profile.accentHex,
              boxShadow: `0 0 24px ${profile.accentHex}`,
            }}
            initial={{ top: '100%' }}
            animate={{ top: '-4%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          />
        </>
      )}

      {/* 3. HACK BATTLE: Diagonal neon arena slash */}
      {profile.transition === 'cyber-slash' && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundColor: '#17282c',
              clipPath: 'polygon(0 0, 100% 0, 100% 44%, 0 68%)',
            }}
            initial={{ x: '-105%', y: '-12%' }}
            animate={{ x: '0%', y: '0%' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundColor: profile.bgHex,
              clipPath: 'polygon(0 67%, 100% 43%, 100% 100%, 0 100%)',
            }}
            initial={{ x: '105%', y: '12%' }}
            animate={{ x: '0%', y: '0%' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute inset-x-[-15%] h-1.5 origin-center"
            style={{
              top: '55%',
              rotate: '-13deg',
              backgroundColor: profile.accentHex,
              boxShadow: `0 0 32px ${profile.accentHex}, 0 0 8px #ffffff`,
            }}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: [0, 1.15, 1], opacity: [1, 1, 0] }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        </>
      )}

      {/* 4. IDEAUTSAV: Concentric sonar rings & ocean bloom */}
      {profile.transition === 'sonar-bloom' && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${originPctX} ${originPctY}, #1b5c76 0%, ${profile.bgHex} 68%)`,
            }}
            initial={{ clipPath: `circle(0% at ${originPctX} ${originPctY})` }}
            animate={{ clipPath: `circle(155% at ${originPctX} ${originPctY})` }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          />
          {[0, 0.08, 0.16].map((delay, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border-2"
              style={{
                left: originX,
                top: originY,
                width: 60,
                height: 60,
                marginLeft: -30,
                marginTop: -30,
                borderColor: profile.accentHex,
              }}
              initial={{ scale: 0.2, opacity: 0.9 }}
              animate={{ scale: 28, opacity: 0 }}
              transition={{ duration: 0.72, delay, ease: 'easeOut' }}
            />
          ))}
        </>
      )}

      {/* 5. BRAND BRAWL: Tactile studio sheet slam */}
      {profile.transition === 'paste-peel' && (
        <motion.div
          className="absolute inset-[-8%]"
          style={{
            backgroundColor: profile.bgHex,
            backgroundImage: 'radial-gradient(rgba(241,239,195,0.22) 1px, transparent 1px)',
            backgroundSize: '10px 10px',
            borderBottom: `10px solid ${profile.accentHex}`,
          }}
          initial={{ y: '-110%', rotate: -6 }}
          animate={{ y: '0%', rotate: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* 6. CRYPTIC HUNT: RGB horizontal cipher bars */}
      {profile.transition === 'rgb-glitch' && (
        <>
          {[
            { top: '0%', height: '34%', from: '-100%', bg: '#161124', border: '#5366a4' },
            { top: '33%', height: '35%', from: '100%', bg: '#100e18', border: '#ffa4a9' },
            { top: '67%', height: '34%', from: '-100%', bg: '#1e1022', border: '#a44d52' },
          ].map((bar, idx) => (
            <motion.div
              key={idx}
              className="absolute inset-x-0"
              style={{
                top: bar.top,
                height: bar.height,
                backgroundColor: bar.bg,
                borderBottom: `2px solid ${bar.border}`,
              }}
              initial={{ x: bar.from }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.34, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </>
      )}

      {/* 7. TREASURE HUNT: Twin parchment map doors closing/unfolding */}
      {profile.transition === 'map-unfold' && (
        <>
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2"
            style={{
              backgroundColor: profile.bgHex,
              borderRight: `3px dashed ${profile.accentHex}`,
              transformOrigin: 'left center',
            }}
            initial={{ rotateY: 92, opacity: 0.7 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2"
            style={{
              backgroundColor: '#3f2e1d',
              borderLeft: `3px dashed ${profile.accentHex}`,
              transformOrigin: 'right center',
            }}
            initial={{ rotateY: -92, opacity: 0.7 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          />
        </>
      )}

      {/* 8. RELAY CODING: High-speed 3-lane cyan streaks */}
      {profile.transition === 'hyper-streak' && (
        <>
          {[0, 1, 2].map((lane) => (
            <motion.div
              key={lane}
              className="absolute inset-x-0"
              style={{
                top: `${lane * 33.33}%`,
                height: '34%',
                backgroundColor: lane === 1 ? '#10294a' : profile.bgHex,
                borderLeft: `8px solid ${profile.accentHex}`,
              }}
              initial={{ x: '-105%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.32, delay: lane * 0.06, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </>
      )}

      {/* 9. CODETREK: 8-bit stepped arcade wipe */}
      {profile.transition === 'arcade-drop' && (
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundColor: profile.bgHex,
            backgroundImage:
              'linear-gradient(90deg, rgba(228,186,255,0.14) 1px, transparent 1px), linear-gradient(rgba(228,186,255,0.14) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            borderBottom: `6px solid ${profile.accentHex}`,
          }}
          initial={{ y: '-100%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
        />
      )}

      {/* Center Dramatic HUD Flash */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1.03, 1.08] }}
        transition={{ duration: 0.85, times: [0, 0.28, 0.65, 1], ease: 'easeOut' }}
      >
        <span
          className="font-mono text-xs sm:text-sm tracking-[0.26em] uppercase px-3 py-1 border mb-3"
          style={{
            color: profile.accentHex,
            borderColor: profile.accentHex,
            backgroundColor: 'rgba(0,0,0,0.35)',
          }}
        >
          {profile.modeCode}
        </span>
        <p
          className="font-hero text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight"
          style={{
            color: profile.inkHex,
            textShadow: `0 0 28px ${profile.accentHex}55`,
          }}
        >
          {transition.title}
        </p>
        <p
          className="mt-2 font-mono text-xs sm:text-sm tracking-[0.2em] uppercase"
          style={{ color: profile.accentHex }}
        >
          {profile.tagline}...
        </p>
      </motion.div>
    </motion.div>
  )
}
