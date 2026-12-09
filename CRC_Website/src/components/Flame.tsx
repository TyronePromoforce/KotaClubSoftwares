export function Flame({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="flame-outer" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#c8501e" />
          <stop offset="1" stopColor="#e0a43a" />
        </linearGradient>
      </defs>
      <g className="flame">
        <path
          d="M32 2c4 14 22 24 22 46 0 16-10 28-22 28S10 64 10 48c0-10 5-17 10-22 0 8 4 13 8 14-3-12 0-26 4-38z"
          fill="url(#flame-outer)"
        />
        <path d="M32 40c3 7 11 11 11 21 0 8-5 13-11 13s-11-5-11-13c0-8 7-12 11-21z" fill="#fbe3b0" />
      </g>
    </svg>
  );
}
