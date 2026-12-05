/**
 * Retro Win95 blueprint cover for the "Welcome To Hashtag" blog post
 * featuring the official #HASHTAG logo.
 */
export function WelcomeHashtagArtwork(): JSX.Element {
  return (
    <div
      className="relative w-full h-full bg-[#111111] flex items-center justify-center p-5 sm:p-8 overflow-hidden select-none"
      role="img"
      aria-label="Hashtag Official Tech Society graphic"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(49, 22, 228, 0.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(49, 22, 228, 0.32) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    >
      <div className="relative w-full max-w-[82%]">
        {/* Offset brutalist shadow */}
        <div className="absolute inset-0 translate-x-2 translate-y-2 bg-primary border-2 border-[#111111]" />

        {/* Main Win95 window */}
        <div className="relative bg-[#111111] border-2 border-[#FFFDF5] overflow-hidden">
          <div className="bg-primary border-b-2 border-[#FFFDF5] px-3 py-1.5 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block flex-shrink-0" />
            <span className="font-mono text-[10px] sm:text-xs font-bold text-white truncate">
              WELCOME_TO_HASHTAG.SYS — EST. 2019
            </span>
          </div>

          <div className="px-4 py-5 sm:px-6 sm:py-7 flex flex-col items-center justify-center gap-3 sm:gap-4 text-center">
            <img
              src="/hashtag-logo.png"
              alt="Hashtag Official Logo"
              className="h-20 sm:h-28 w-auto object-contain"
              decoding="async"
            />
            <div className="bg-secondary border-2 border-[#111111] px-3 py-1 font-mono text-[10px] sm:text-xs font-extrabold text-[#111111] tracking-wider uppercase">
              CODE · DESIGN · INNOVATE · JIMS GN
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
