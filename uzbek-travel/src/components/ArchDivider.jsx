// Decorative section divider: a nested Timurid arch flanked by gilded
// hairlines and diamond studs — echoes the iwan motif of the city cards.
export default function ArchDivider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-5 py-10">
      <div className="rule-gold h-px w-20 sm:w-44" />
      <span className="h-1.5 w-1.5 rotate-45 border border-gold/60" />
      <svg viewBox="0 0 40 44" className="h-9 w-9 flex-shrink-0">
        <path
          d="M6,44 L6,17 C6,8.5 13,3.5 20,1.5 C27,3.5 34,8.5 34,17 L34,44"
          fill="none"
          stroke="#D6A73C"
          strokeWidth="1.6"
          opacity="0.8"
        />
        <path
          d="M12,44 L12,19 C12,13 16,9.5 20,8 C24,9.5 28,13 28,19 L28,44"
          fill="none"
          stroke="#2C9B96"
          strokeWidth="1.4"
          opacity="0.7"
        />
      </svg>
      <span className="h-1.5 w-1.5 rotate-45 border border-gold/60" />
      <div className="rule-gold h-px w-20 sm:w-44" />
    </div>
  )
}
