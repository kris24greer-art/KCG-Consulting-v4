import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Compass, Cpu, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/kcgSiteData';
import {
  GlassTiltCard,
  LIFT_SPRING,
  OpticalReveal,
  ViewfinderCorners,
} from './MotionPrimitives';

/**
 * Cubo Agency-inspired sculptural obsidian glass portal bridging
 * kcgconsultingor.com directly to the interactive KCG AI Field Guide.
 */
export function AiFieldGuideBridge() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portalScale = useTransform(scrollYProgress, [0, 0.35, 0.75], [0.955, 1, 0.99]);
  const portalRotateX = useTransform(scrollYProgress, [0, 0.38], [6, 0]);

  return (
    <section
      ref={sectionRef}
      id="ai-guide"
      className="relative overflow-hidden bg-[var(--bg-canvas)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  scale: portalScale,
                  rotateX: portalRotateX,
                  transformPerspective: 1200,
                }
          }
          className="relative overflow-hidden rounded-[32px] border border-white/15 bg-[#0A0E12] text-[#F4F7FA] p-7 sm:p-11 lg:p-14 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.65)]"
        >
          <ViewfinderCorners />

          {/* Dual Oregon river ambient glow (Copper + Alpine) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(224,99,60,0.48) 0%, rgba(224,99,60,0.08) 52%, transparent 74%)',
              filter: 'blur(26px)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-24 h-96 w-96 rounded-full opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(58,167,214,0.48) 0%, rgba(58,167,214,0.08) 52%, transparent 74%)',
              filter: 'blur(26px)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#DCE5EE] backdrop-blur-md">
                <Compass className="h-3.5 w-3.5 text-[#64C8F0]" aria-hidden="true" />
                <span>Companion Interactive Site</span>
              </div>

              <OpticalReveal delay={0.05}>
                <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F4F7FA]">
                  Step into the KCG AI Field Guide.
                </h2>
              </OpticalReveal>

              <p className="mt-4 max-w-xl text-[16px] leading-[1.68] text-[#C4D2DF]">
                Not sure whether your business needs practical AI team training or a connected
                website and automation build? Take the guided visual walkthrough, check real 2026
                data, and run our 60-second fit diagnostic.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.a
                  href={SITE_CONFIG.aiFieldGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={LIFT_SPRING}
                  className="glass-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4F7FA] px-6 py-3 text-sm font-semibold text-[#0A0E12] hover:bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_30px_rgba(0,0,0,0.4)] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                >
                  <span>Explore AI Field Guide</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <a
                  href="#pricing"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-[#F4F7FA] backdrop-blur-md hover:bg-white/[0.14] t-surface whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                >
                  Compare pricing here
                </a>
              </div>
            </div>

            {/* Dual Translucent River Path Glass Preview Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <GlassTiltCard
                accent="copper"
                className="rounded-[24px] p-6 !bg-[#12181f]/70 !border-white/18 text-[#F4F7FA]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E0633C]/45 bg-[#E0633C]/18 text-[#F2845C]">
                  <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono-num text-xs font-semibold text-[#F2845C]">
                  Path 1
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#F4F7FA]">
                  AI Team Training
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#C4D2DF]">
                  1-Week Launch Sprints, company prompt playbooks, and monthly hands-on advisory
                  for your crew.
                </p>
              </GlassTiltCard>

              <GlassTiltCard
                accent="alpine"
                className="rounded-[24px] p-6 !bg-[#12181f]/70 !border-white/18 text-[#F4F7FA]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3AA7D6]/45 bg-[#3AA7D6]/18 text-[#64C8F0]">
                  <Cpu className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono-num text-xs font-semibold text-[#64C8F0]">
                  Path 2
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#F4F7FA]">
                  Website + AI Automation
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#C4D2DF]">
                  Custom mobile-first site paired with 60-second missed-call text-back and
                  Operations Autopilot.
                </p>
              </GlassTiltCard>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
