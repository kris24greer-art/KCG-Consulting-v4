/**
 * Signature Graphic Motif — Horizontal stacked Southern Oregon mountain ridge contour waves.
 * Ultra-thin Warm Stone (#9C9184) and Muted Mocha / Sand (#A68973 / #D4B483) hairlines on Obsidian.
 */
interface MountainRidgeContoursProps {
  variant?: 'hero' | 'divider' | 'footer';
  className?: string;
}

export function MountainRidgeContours({
  variant = 'divider',
  className = '',
}: MountainRidgeContoursProps) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 156 C 180 128, 320 96, 480 112 C 650 128, 760 80, 940 72 C 1110 64, 1260 116, 1440 94"
            stroke="#D4B483"
            strokeWidth="1.05"
            strokeOpacity="0.34"
          />
          <path
            d="M0 170 C 200 146, 350 116, 510 130 C 680 145, 790 98, 965 92 C 1135 86, 1280 132, 1440 114"
            stroke="#9C9184"
            strokeWidth="0.95"
            strokeOpacity="0.28"
          />
          <path
            d="M0 184 C 210 162, 370 138, 535 148 C 700 158, 825 118, 995 114 C 1160 110, 1295 148, 1440 134"
            stroke="#A68973"
            strokeWidth="0.9"
            strokeOpacity="0.30"
          />
          <path
            d="M0 198 C 225 178, 390 158, 560 166 C 725 174, 855 138, 1025 136 C 1185 134, 1315 166, 1440 154"
            stroke="#9C9184"
            strokeWidth="0.85"
            strokeOpacity="0.22"
          />
          <path
            d="M0 212 C 240 196, 420 180, 595 186 C 760 192, 895 162, 1060 160 C 1215 158, 1340 184, 1440 174"
            stroke="#D4B483"
            strokeWidth="0.8"
            strokeOpacity="0.22"
          />
          <path
            d="M0 226 C 260 214, 450 202, 630 206 C 795 210, 940 186, 1100 184 C 1250 182, 1360 202, 1440 196"
            stroke="#9C9184"
            strokeWidth="0.75"
            strokeOpacity="0.16"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 1440 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 78 C 210 56, 390 36, 590 52 C 780 68, 960 24, 1150 38 C 1280 48, 1365 64, 1440 54"
            stroke="#D4B483"
            strokeWidth="0.95"
            strokeOpacity="0.30"
          />
          <path
            d="M0 94 C 225 74, 415 58, 615 70 C 805 82, 985 46, 1175 58 C 1300 66, 1375 80, 1440 72"
            stroke="#9C9184"
            strokeWidth="0.9"
            strokeOpacity="0.22"
          />
          <path
            d="M0 110 C 245 94, 440 80, 645 90 C 835 100, 1015 68, 1205 78 C 1320 84, 1385 96, 1440 90"
            stroke="#A68973"
            strokeWidth="0.85"
            strokeOpacity="0.26"
          />
          <path
            d="M0 126 C 270 114, 470 104, 675 112 C 865 120, 1045 94, 1235 102 C 1340 106, 1395 114, 1440 110"
            stroke="#9C9184"
            strokeWidth="0.75"
            strokeOpacity="0.16"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M0 44 C 240 22, 420 12, 660 28 C 890 44, 1080 14, 1270 24 C 1355 29, 1405 38, 1440 34"
          stroke="#D4B483"
          strokeWidth="0.95"
          strokeOpacity="0.30"
        />
        <path
          d="M0 56 C 255 38, 445 28, 685 42 C 915 56, 1105 30, 1295 38 C 1370 42, 1412 50, 1440 46"
          stroke="#9C9184"
          strokeWidth="0.85"
          strokeOpacity="0.22"
        />
        <path
          d="M0 68 C 275 54, 470 46, 710 58 C 940 68, 1130 48, 1320 54 C 1385 56, 1420 62, 1440 60"
          stroke="#A68973"
          strokeWidth="0.8"
          strokeOpacity="0.24"
        />
      </svg>
    </div>
  );
}
