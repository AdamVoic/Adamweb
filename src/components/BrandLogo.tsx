interface BrandLogoProps {
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({ showWordmark = true, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brandAGrad" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5B8CFF" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#0B0F1A" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="12"
          stroke="url(#brandAGrad)"
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
        <path d="M32 11L52 51H41.5L32 30.5L22.5 51H12L32 11Z" fill="#F5F7FF" />
        <path d="M23.5 39H40.5L36.5 47H27.5L23.5 39Z" fill="url(#brandAGrad)" />
      </svg>
      {showWordmark && (
        <span className="font-display text-[17px] font-bold tracking-tight text-[#F5F7FF] whitespace-nowrap">
          Adam Studija
        </span>
      )}
    </span>
  );
}
