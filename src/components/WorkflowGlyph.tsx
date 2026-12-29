import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { KCG_EASE } from './MotionPrimitives';

const SAND = '#D4B483';
const STONE = '#9C9184';
const IVORY = '#F0ECE6';
const CARD = '#1E1B19';

interface DrawProps {
  d: string;
  delay?: number;
  color?: string;
  width?: number;
  dashed?: boolean;
}

/** A line that draws itself in. Dashed lines fade in, because pathLength overrides dashes. */
function Draw({ d, delay = 0, color = STONE, width = 1.5, dashed = false }: DrawProps) {
  const still = useReducedMotion();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? '2 6' : undefined}
      initial={still ? false : dashed ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
      animate={dashed ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.65, delay, ease: KCG_EASE }}
    />
  );
}

function Rise({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const still = useReducedMotion();
  return (
    <motion.g
      initial={still ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: KCG_EASE }}
    >
      {children}
    </motion.g>
  );
}

function Tile({ x, y, w, h, lit = false }: { x: number; y: number; w: number; h: number; lit?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="10"
      fill={CARD}
      stroke={lit ? SAND : STONE}
      strokeOpacity={lit ? 0.75 : 0.4}
      strokeWidth="1.25"
    />
  );
}

function Tick({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <>
      <Rise delay={delay}>
        <circle cx={x} cy={y} r="13" fill={SAND} />
      </Rise>
      <Draw d={`M${x - 5} ${y}l3.6 3.8 6.6-7.4`} color="#0F0E0D" width={2} delay={delay + 0.15} />
    </>
  );
}

const STAR = 'M0-9 2.6-3 9-2.6 4.1 1.6 5.7 8 0 4.5-5.7 8-4.1 1.6-9-2.6-2.6-3Z';

const GLYPHS: Record<string, ReactNode> = {
  // Inquiry arrives, reply goes back
  'lead-followup': (
    <>
      <Rise><Tile x={24} y={40} w={132} h={80} /></Rise>
      <Draw d="M42 58 90 92 138 58" delay={0.12} />
      <Draw d="M172 80H286" color={SAND} dashed delay={0.3} />
      <Rise delay={0.4}><Tile x={304} y={30} w={152} h={64} lit /></Rise>
      <Draw d="M322 52H424M322 70H390" color={IVORY} delay={0.55} />
      <Draw d="M330 94v16l18-16" color={SAND} delay={0.5} />
      <Tick x={440} y={112} delay={0.75} />
    </>
  ),
  // Scattered notes become one tidy estimate
  'quote-requests': (
    <>
      <Rise><g transform="rotate(-8 70 56)"><Tile x={28} y={30} w={84} h={44} /></g></Rise>
      <Rise delay={0.08}><g transform="rotate(6 100 112)"><Tile x={58} y={90} w={84} h={44} /></g></Rise>
      <Rise delay={0.16}><g transform="rotate(4 158 66)"><Tile x={122} y={46} w={72} h={40} /></g></Rise>
      <Draw d="M214 80H292" color={SAND} dashed delay={0.3} />
      <Rise delay={0.4}><Tile x={316} y={14} w={124} h={132} lit /></Rise>
      <Draw d="M334 38H386" color={IVORY} width={2} delay={0.5} />
      <Draw d="M334 60H382M408 60H422M334 80H376M408 80H422M334 100H386M408 100H422" delay={0.6} />
      <Draw d="M334 124H422" color={SAND} width={2} delay={0.8} />
    </>
  ),
  // Folders in a row, the incomplete one is flagged
  'file-auditing': (
    <>
      {[24, 176, 328].map((x, i) => (
        <Rise key={x} delay={i * 0.1}>
          <path
            d={`M${x} 52a8 8 0 0 1 8-8h34l12 14h62a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H${x + 8}a8 8 0 0 1-8-8Z`}
            fill={CARD}
            stroke={i === 1 ? SAND : STONE}
            strokeOpacity={i === 1 ? 0.8 : 0.4}
            strokeWidth="1.25"
          />
        </Rise>
      ))}
      <Draw d="M44 84H104M44 102H84M348 84H408M348 102H388" delay={0.35} />
      <Draw d="M196 84H256M196 102H226" color={SAND} dashed delay={0.45} />
      <Tick x={148} y={126} delay={0.6} />
      <Rise delay={0.75}>
        <circle cx={300} cy={126} r="13" fill={CARD} stroke={SAND} strokeWidth="1.5" />
        <path d="M300 119v8m0 4.5v.5" stroke={SAND} strokeWidth="2" strokeLinecap="round" />
      </Rise>
      <Tick x={452} y={126} delay={0.9} />
    </>
  ),
  // Missed call, then a text conversation
  'missed-call-textback': (
    <>
      <Rise><Tile x={40} y={12} w={76} h={136} /></Rise>
      <Draw d="M68 24H88" delay={0.1} />
      <Draw
        d="M66 70c0 14 10 24 24 24l4-8-9-5-4 4c-4-2-6-5-8-8l4-4-4-9Z"
        color={IVORY}
        delay={0.2}
      />
      <Draw d="M136 80H214" color={SAND} dashed delay={0.35} />
      <Rise delay={0.45}><Tile x={236} y={22} w={160} h={46} lit /></Rise>
      <Draw d="M254 40H360M254 52H320" color={IVORY} delay={0.6} />
      <Rise delay={0.75}><Tile x={296} y={88} w={148} h={46} /></Rise>
      <Draw d="M314 106H410M314 118H376" delay={0.9} />
    </>
  ),
  // Voice memo becomes a note, then the invoice is settled
  'invoices-job-notes': (
    <>
      <Draw
        d="M30 74V86M42 60V100M54 46V114M66 64V96M78 38V122M90 56V104M102 68V92M114 50V110M126 72V88"
        color={SAND}
        width={3}
      />
      <Draw d="M146 80H206" color={SAND} dashed delay={0.3} />
      <Rise delay={0.35}><Tile x={224} y={26} w={92} h={108} /></Rise>
      <Draw d="M240 50H298M240 68H284M240 86H298M240 104H272" delay={0.5} />
      <Draw d="M330 80H362" color={SAND} dashed delay={0.6} />
      <Rise delay={0.65}><Tile x={376} y={46} w={82} h={68} lit /></Rise>
      <Draw d="M392 68H442M392 86H420" color={IVORY} delay={0.8} />
      <Tick x={450} y={112} delay={0.95} />
    </>
  ),
  // One tap invite, five stars, approved reply
  'google-reviews': (
    <>
      <Rise><Tile x={34} y={24} w={412} h={64} lit /></Rise>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${72 + i * 44} 56)`}>
          <Rise delay={0.2 + i * 0.09}>
            <path d={STAR} transform="scale(1.45)" fill={SAND} />
          </Rise>
        </g>
      ))}
      <Draw d="M300 48H420M300 64H380" color={IVORY} delay={0.65} />
      <Draw d="M66 88v24h34" delay={0.75} />
      <Rise delay={0.85}><Tile x={104} y={100} w={236} h={42} /></Rise>
      <Draw d="M122 121H290" delay={0.95} />
      <Tick x={338} y={121} delay={1.1} />
    </>
  ),
};

/** Small self-drawing illustration for each daily workflow. Decorative only. */
export function WorkflowGlyph({ id }: { id: string }) {
  const glyph = GLYPHS[id];
  if (!glyph) return null;
  return (
    <svg
      key={id}
      viewBox="0 0 480 160"
      aria-hidden="true"
      className="block h-auto w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {glyph}
    </svg>
  );
}
