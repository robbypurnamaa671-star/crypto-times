/** App mark: a block (hexagon) with clock hands — "Crypto Times". Same artwork as public/icon.svg. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id="ct-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5B6CFF" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#ct-g)" />
      <path d="M32 12 L49.3 22 V42 L32 52 L14.7 42 V22 Z" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <path d="M32 22 V32 L39 36" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
