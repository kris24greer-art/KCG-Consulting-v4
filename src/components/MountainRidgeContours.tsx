interface MountainRidgeContoursProps {
  variant?: 'hero' | 'divider' | 'footer';
  className?: string;
}

/**
 * Signature KCG Graphic Motif:
 * Sleek horizontal stacked Southern Oregon mountain ridge contour waves
 * rendered strictly in ultra-thin warm stone (#A89880) and muted mocha (#8C7260) hairlines.
 */
export function MountainRidgeContours({
  variant = 'hero',
  className = '',
}: MountainRidgeContoursProps) {
  const heightClass =
    variant === 'hero'
      ? 'h-[190px] sm:h-[240px]'
      : variant === 'footer'
        ? 'h-[150px] sm:h-[190px]'
        : 'h-[72px] sm:h-[96px]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden ${heightClass} ${className}`}
    >
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        fill="none"
        className="h-full w-full"
      >
        <path
          d="M-40 162 C 180 112, 340 148, 560 98 C 790 46, 980 128, 1210 78 C 1320 56, 1400 84, 1480 68"
          stroke="#A89880"
          strokeWidth="1"
          strokeOpacity={variant === 'divider' ? 0.34 : 0.28}
        />
        <path
          d="M-40 176 C 190 128, 360 160, 580 114 C 810 66, 1000 142, 1225 94 C 1335 72, 1405 100, 1480 86"
          stroke="#8C7260"
          strokeWidth="1"
          strokeOpacity={variant === 'divider' ? 0.28 : 0.24}
        />
        <path
          d="M-40 190 C 200 144, 380 172, 600 130 C 830 88, 1020 156, 1240 110 C 1345 90, 1410 116, 1480 104"
          stroke="#A89880"
          strokeWidth="1.1"
          strokeOpacity={variant === 'divider' ? 0.38 : 0.32}
        />
        <path
          d="M-40 202 C 210 160, 400 184, 620 146 C 850 108, 1040 170, 1255 128 C 1355 108, 1415 132, 1480 120"
          stroke="#8C7260"
          strokeWidth="1"
          strokeOpacity={variant === 'divider' ? 0.26 : 0.22}
        />
        <path
          d="M-40 212 C 220 176, 420 196, 640 162 C 870 128, 1060 184, 1270 144 C 1365 128, 1420 148, 1480 138"
          stroke="#A89880"
          strokeWidth="1.2"
          strokeOpacity={variant === 'divider' ? 0.44 : 0.36}
        />
        <path
          d="M-40 220 C 240 190, 440 206, 660 178 C 890 148, 1080 198, 1285 162 C 1375 148, 1425 164, 1480 156"
          stroke="#8C7260"
          strokeWidth="1"
          strokeOpacity="0.18"
        />
      </svg>
    </div>
  );
}

export default MountainRidgeContours;
