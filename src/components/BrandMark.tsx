import type { ReactNode } from 'react';

interface BrandMarkProps {
  className?: string;
  /** Optional swappable icon mark slot so a final icon mark can be dropped in later. */
  iconSlot?: ReactNode;
  variant?: 'light' | 'dark';
}

/**
 * Refined typographic "KCG Consulting" SVG wordmark slot.
 * Grounded Southern Oregon palette: Deep Basalt serif KCG, Table Rock Cedar hairline, Slate Pine CONSULTING.
 */
export function BrandMark({
  className = '',
  iconSlot,
}: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {iconSlot && <span className="inline-flex shrink-0">{iconSlot}</span>}
      <svg
        viewBox="0 0 198 28"
        fill="none"
        role="img"
        aria-label="KCG Consulting"
        className="h-[22px] w-auto sm:h-[24px] shrink-0"
      >
        <text
          x="0"
          y="21"
          fontFamily='"Cormorant Garamond", Georgia, "Times New Roman", serif'
          fontSize="24"
          fontWeight="600"
          letterSpacing="0.06em"
          fill="#131D19"
        >
          KCG
        </text>
        <line
          x1="67"
          y1="6"
          x2="67"
          y2="22"
          stroke="#9A5230"
          strokeWidth="1.5"
        />
        <text
          x="78"
          y="18.5"
          fontFamily='"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
          fontSize="12"
          fontWeight="600"
          letterSpacing="0.16em"
          fill="#3A4B44"
        >
          CONSULTING
        </text>
      </svg>
    </span>
  );
}

export const KcgWordmark = BrandMark;
export default BrandMark;
