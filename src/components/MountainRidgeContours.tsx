interface MountainRidgeContoursProps {
  variant?: 'hero' | 'divider' | 'footer';
  className?: string;
}

/**
 * Signature Southern Oregon mountain ridge contour waves
 * rendered in ultra-thin pine-mineral (#6A7E75), deep evergreen (#1B4D3E),
 * and whisper-restrained Table Rock cedar (#9A5230) hairlines.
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
          stroke="#6A7E75"
          strokeWidth="1"
          strokeOpacity={variant === 'divider' ? 0.36 : 0.30}
        />
        <path
          d="M-40 176 C 190 128, 360 160, 580 114 C 810 66, 1000 142, 1225 94 C 1335 72, 1405 100, 1480 86"
          stroke="#1B4D3E"
          strokeWidth="1"
          strokeOpacity={variant === 'divider' ? 0.28 : 0.24}
        />
        <path
          d="M-40 190 C 200 144, 380 172, 600 130 C 830 88, 1020 156, 1240 110 C 1345 90, 1410 116, 1480 104"
          stroke="#6A7E75"
          strokeWidth="1.1"
          strokeOpacity={variant === 'divider' ? 0.40 : 0.34}
        />
        <path
          d="M-40 202 C 210 160, 400 184, 620 146 C 850 108, 1040 170, 1255 128 C 1355 108, 1415 132, 1480 120"
          stroke="#9A5230"
          strokeWidth="1"
          strokeOpacity={variant === 'divider' ? 0.24 : 0.20}
        />
        <path
          d="M-40 212 C 220 176, 420 196, 640 162 C 870 128, 1060 184, 1270 144 C 1365 128, 1420 148, 1480 138"
          stroke="#1B4D3E"
          strokeWidth="1.2"
          strokeOpacity={variant === 'divider' ? 0.34 : 0.28}
        />
        <path
          d="M-40 220 C 240 190, 440 206, 660 178 C 890 148, 1080 198, 1285 162 C 1375 148, 1425 164, 1480 156"
          stroke="#6A7E75"
          strokeWidth="1"
          strokeOpacity="0.22"
        />
      </svg>
    </div>
  );
}

export default MountainRidgeContours;
