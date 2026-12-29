/**
 * Swappable typographic wordmark slot for KCG Consulting.
 * Warm Obsidian Dark Theme: #F0ECE6 warm ivory, #D4B483 brushed sand hairline, #9C9184 warm stone.
 */
interface BrandMarkProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center select-none ${className}`}
      data-logo-slot="kcg-wordmark"
    >
      <svg
        viewBox="0 0 214 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[23px] w-auto"
        role="img"
        aria-label="KCG Consulting"
      >
        <text
          x="0"
          y="21"
          fill="#F0ECE6"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="23"
          fontWeight="600"
          letterSpacing="1.6"
        >
          KCG
        </text>
        <line
          x1="60"
          y1="6.5"
          x2="60"
          y2="21.5"
          stroke="#D4B483"
          strokeWidth="1.25"
        />
        <text
          x="70"
          y="18.2"
          fill="#9C9184"
          fontFamily="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="2.8"
        >
          CONSULTING
        </text>
      </svg>
    </span>
  );
}
