interface Win95WindowControlsProps {
  /** Optional className for the wrapper */
  className?: string
}

/**
 * Classic Windows 95 titlebar control buttons: Minimize (_), Maximize (□), Close (×).
 * Decorative chrome (`aria-hidden="true"`) used across section titlebars.
 */
export function Win95WindowControls({ className = '' }: Win95WindowControlsProps): JSX.Element {
  return (
    <div className={`flex items-center gap-1 flex-shrink-0 select-none ${className}`} aria-hidden="true">
      <span className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center font-mono text-xs font-bold shadow-win95 leading-none">
        _
      </span>
      <span className="w-5 h-5 bg-[#D4D0C8] text-[#111111] border border-[#111111] flex items-center justify-center font-mono text-[10px] font-bold shadow-win95 leading-none">
        □
      </span>
      <span className="w-5 h-5 bg-[#D92B04] text-white border border-[#111111] flex items-center justify-center font-mono text-xs font-bold shadow-win95 leading-none">
        ×
      </span>
    </div>
  )
}
