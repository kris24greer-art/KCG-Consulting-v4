import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS, SITE_CONFIG, type LegalTab } from '../data/kcgSiteData';
import { StrataWordmarkFooter } from './StrataWordmarkFooter';

interface FooterSectionProps {
  onOpenOwnerHub: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function FooterSection({ onOpenOwnerHub, onOpenLegal }: FooterSectionProps) {
  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-text)] border-t border-white/10 overflow-x-clip t-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-8 sm:pt-16 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand block */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3 group">
              <BrandMark variant="dark" className="h-9 w-9 rounded-full" />
              <div>
                <span className="block font-display font-bold text-[19px] leading-none tracking-[-0.025em] text-[#F4F6F8]">
                  {SITE_CONFIG.name}
                </span>
                <span className="mt-1 block text-xs text-[var(--footer-muted)]">
                  {SITE_CONFIG.city} · {SITE_CONFIG.region}
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-[360px] text-[14px] leading-relaxed text-[var(--footer-muted)]">
              Custom mobile-first websites, automatic 60-second missed-call text-back, and
              practical AI team training crafted in Southern Oregon.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[var(--footer-subtle)]">
              Navigation
            </p>
            <ul className="mt-3.5 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1 text-[14px] font-medium text-[#F4F6F8]/85 hover:text-[#D47243] transition-colors"
                  >
                    <span>{link.label}</span>
                    {link.external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#/demos"
                  className="text-[14px] font-medium text-[#F4F6F8]/85 hover:text-[#D47243] transition-colors"
                >
                  Live Demo Catalog
                </a>
              </li>
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[var(--footer-subtle)]">
              Direct Contact
            </p>
            <div className="mt-3.5 space-y-2.5 text-[14px]">
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-mono-num font-medium text-[#F4F6F8] hover:text-[#D47243] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay} · Call or text
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="font-medium text-[#F4F6F8]/90 hover:text-[#D47243] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="text-[13px] text-[var(--footer-muted)]">{SITE_CONFIG.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom legal & utility bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[var(--footer-muted)]">
          <p>© 2026 {SITE_CONFIG.name}</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#D47243] transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#D47243] transition-colors cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={onOpenOwnerHub}
              className="hover:text-[#D47243] transition-colors cursor-pointer"
            >
              Owner Hub
            </button>
          </div>
        </div>
      </div>

      {/* Monumental Interactive 3D Architectural Wordmark */}
      <StrataWordmarkFooter />
    </footer>
  );
}
