/** Wardell mark: a bold geometric W on a yellow tile. */
export function LogoW({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} role="img" aria-label="Wardell">
      <defs>
        <linearGradient id="w-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE047" />
          <stop offset="1" stopColor="#FACC15" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#w-tile)" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="10.5" fill="none" stroke="#000" strokeOpacity="0.08" />
      <path
        d="M9.5 12.5 L14.8 27.5 L20 16.8 L25.2 27.5 L30.5 12.5"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
