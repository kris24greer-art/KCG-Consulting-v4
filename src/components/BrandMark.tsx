interface BrandMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function BrandMark({
  className = 'h-8 w-8',
  variant = 'light',
}: BrandMarkProps) {
  const isDark = variant === 'dark';
  const strokePrimary = isDark ? '#F4F6F8' : '#141619';
  const frameClasses = isDark
    ? 'border-white/15 bg-[#0A0E12]'
    : 'border-[rgba(20,22,25,0.14)] bg-[#FAF8F4]';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0 rounded-md border ${frameClasses}`}
    >
      {/* Interlocking geometric KCG monogram — balanced for 32px+ legibility */}
      {/* K vertical stem & upper diagonal */}
      <path
        d="M11 18v28M11 32l11-14"
        stroke={strokePrimary}
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Single Terracotta Copper #C25E2C accent stroke: K lower diagonal into crisp architectural rule */}
      <path
        d="M15.5 28.5L23.5 46H53"
        stroke="#C25E2C"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Clean geometric C */}
      <path
        d="M36 21.5a9.5 9.5 0 1 0 0 16"
        stroke={strokePrimary}
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      {/* Clean geometric G */}
      <path
        d="M52.5 21.5a9.5 9.5 0 1 0 0 16v-7.5h-6.5"
        stroke={strokePrimary}
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
