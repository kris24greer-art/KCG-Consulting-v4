import { SITE_CONFIG } from '../data/kcgSiteData';

/** Text links to KCG's confirmed social pages. */
export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <span className={`flex flex-wrap gap-x-5 gap-y-1 ${className}`}>
      {SITE_CONFIG.socialLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${SITE_CONFIG.name} on ${link.label}`}
          className="inline-block py-1 hover:text-[var(--accent-mocha-deep)] t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)]"
        >
          {link.label}
        </a>
      ))}
    </span>
  );
}
