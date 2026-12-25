import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { SectionIndexHeader } from './MotionPrimitives';

const MANIFESTO_WORDS = [
  'Most',
  'local',
  'websites',
  'look',
  'like',
  'a',
  'brochure',
  'and',
  'send',
  'missed',
  'calls',
  'straight',
  'to',
  'voicemail.',
  'We',
  'build',
  'calm,',
  'fast',
  'systems',
  'that',
  'reply',
  'in',
  'under',
  '60',
  'seconds',
  'and',
  'put',
  'every',
  'lead',
  'on',
  'your',
  'phone.',
];

interface IlluminatedWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  accent: boolean;
}

function IlluminatedWord({
  word,
  index,
  total,
  progress,
  accent,
}: IlluminatedWordProps) {
  const start = (index / total) * 0.82;
  const end = Math.min(1, start + 0.22);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] ${
        accent ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-primary)]'
      }`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Nocturno / Strata Voxel scroll-illuminated manifesto band.
 * Words progressively light up as the visitor scrolls naturally with zero scroll hijacking.
 */
export function ManifestoBand() {
  const bandRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start 86%', 'end 42%'],
  });

  const accentWords = new Set(['60', 'seconds', 'calm,', 'fast', 'every', 'lead']);

  return (
    <section
      ref={bandRef}
      aria-label="Our craft philosophy"
      className="relative bg-[var(--bg-canvas)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionIndexHeader
          index="01"
          label="Southern Oregon Craft Standard"
          className="mb-8"
        />

        <p className="font-display text-[clamp(1.75rem,4vw,3.35rem)] font-bold leading-[1.15] tracking-[-0.03em] max-w-4xl">
          {MANIFESTO_WORDS.map((word, idx) => {
            const isAccent = accentWords.has(word);
            if (prefersReduced) {
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`inline-block mr-[0.26em] ${
                    isAccent
                      ? 'text-[var(--accent-ink)]'
                      : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {word}
                </span>
              );
            }
            return (
              <IlluminatedWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={scrollYProgress}
                accent={isAccent}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
