interface LotusKalashEmblemProps {
  className?: string;
}

export function LotusKalashEmblem({ className = 'w-9 h-9' }: LotusKalashEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mmbGold" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DC93" />
          <stop offset="50%" stopColor="#C59638" />
          <stop offset="100%" stopColor="#9A6B16" />
        </linearGradient>
      </defs>
      {/* Outer scalloped mandala halo */}
      <circle cx="32" cy="32" r="29" stroke="url(#mmbGold)" strokeWidth="1.75" />
      <circle cx="32" cy="32" r="25" stroke="url(#mmbGold)" strokeWidth="0.8" strokeDasharray="2 3" />

      {/* Sacred Lotus Crown */}
      <path
        d="M32 10C29.2 15.5 28.5 20.5 32 25C35.5 20.5 34.8 15.5 32 10Z"
        fill="url(#mmbGold)"
      />
      <path
        d="M21 15C21.8 20.2 24.8 23.8 29.8 25.5C27.8 20.6 25 17 21 15Z"
        fill="url(#mmbGold)"
        fillOpacity="0.9"
      />
      <path
        d="M43 15C42.2 20.2 39.2 23.8 34.2 25.5C36.2 20.6 39 17 43 15Z"
        fill="url(#mmbGold)"
        fillOpacity="0.9"
      />

      {/* Mango Leaves */}
      <path
        d="M17 26C20 24.5 23.5 25.5 26 28.5C22.2 29.2 19 28.2 17 26Z"
        stroke="url(#mmbGold)"
        strokeWidth="1.5"
        fill="url(#mmbGold)"
        fillOpacity="0.45"
      />
      <path
        d="M47 26C44 24.5 40.5 25.5 38 28.5C41.8 29.2 45 28.2 47 26Z"
        stroke="url(#mmbGold)"
        strokeWidth="1.5"
        fill="url(#mmbGold)"
        fillOpacity="0.45"
      />

      {/* Kalash Rim & Neck */}
      <rect x="23" y="27.5" width="18" height="3.2" rx="1.6" fill="url(#mmbGold)" />

      {/* Kalash Pot Body */}
      <path
        d="M25.5 31C21.2 33.8 19.5 38.6 21.5 43.2C23.2 47.2 27.3 49.5 32 49.5C36.7 49.5 40.8 47.2 42.5 43.2C44.5 38.6 42.8 33.8 38.5 31H25.5Z"
        stroke="url(#mmbGold)"
        strokeWidth="1.8"
        fill="url(#mmbGold)"
        fillOpacity="0.18"
      />

      {/* Inner Swastik / Sacred Diamond Motif */}
      <path
        d="M32 35L35.8 40L32 45L28.2 40L32 35Z"
        fill="url(#mmbGold)"
      />

      {/* Kalash Pedestal Base */}
      <path d="M24 51.5H40L38 54.5H26L24 51.5Z" fill="url(#mmbGold)" />
    </svg>
  );
}
