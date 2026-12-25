import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  type AgentPrefill,
  type LeadRecord,
  type LegalTab,
  type PlanSelection,
  type ThemeMode,
} from './data/kcgSiteData';
import {
  persistLeadLocally,
  trackInitialVisit,
  trackSiteEvent,
} from './utils/siteLogic';
import { AboutFaqSection } from './components/AboutFaqSection';
import { AiFieldGuideBridge } from './components/AiFieldGuideBridge';
import { CapabilitiesBentoSection } from './components/CapabilitiesBentoSection';
import { ConciergeWidget } from './components/ConciergeWidget';
import { ContactSection } from './components/ContactSection';
import { DemosPageView } from './components/DemosPageView';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { ManifestoBand } from './components/ManifestoBand';
import { OwnerHubModal } from './components/OwnerHubModal';
import { PricingSection } from './components/PricingSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { isDemosRoute } from './utils/demoCatalog';

const THEME_STORAGE_KEY = 'kcg_theme_v1';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [attachedSelection, setAttachedSelection] =
    useState<PlanSelection | null>(null);
  const [agentPrefill, setAgentPrefill] = useState<AgentPrefill | null>(null);
  const [focusNonce, setFocusNonce] = useState(0);
  const [ownerHubOpen, setOwnerHubOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [isDemosPage, setIsDemosPage] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isDemosRoute(window.location) : false,
  );

  useEffect(() => {
    trackInitialVisit();
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setIsDemosPage(isDemosRoute(window.location));
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0A0E12' : '#F6F3EC');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        setOwnerHubOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToContact = () => {
    setFocusNonce((prev) => prev + 1);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPlan = (selection: PlanSelection) => {
    trackSiteEvent('pricing_select', selection.label);
    setAttachedSelection(selection);
    scrollToContact();
  };

  const handleConciergeJump = (prefill?: AgentPrefill) => {
    if (prefill) {
      setAgentPrefill({ ...prefill });
    }
    scrollToContact();
  };

  const handleLeadRecorded = (lead: LeadRecord) => {
    trackSiteEvent('form_submit', lead.planLabel);
    persistLeadLocally(lead);
  };

  const openDemosPage = () => {
    window.location.hash = '#/demos';
    setIsDemosPage(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeDemosPage = (goToContact = false) => {
    if (window.location.pathname.replace(/\/+$/, '') === '/demos') {
      window.history.pushState(null, '', goToContact ? '/#contact' : '/');
    } else if (goToContact) {
      window.location.hash = '#contact';
    } else {
      window.history.pushState(null, '', `${window.location.pathname}#demos`);
    }
    setIsDemosPage(false);
    window.setTimeout(() => {
      if (goToContact) {
        scrollToContact();
      } else {
        document.getElementById('demos')?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);
  };

  return (
    <MotionConfig reducedMotion="user">
      {isDemosPage ? (
        <DemosPageView
          theme={theme}
          onToggleTheme={toggleTheme}
          onBackHome={closeDemosPage}
        />
      ) : (
        <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] t-surface">
          <HeroSection theme={theme} onToggleTheme={toggleTheme} />
          <main>
            <div className="section-seam" aria-hidden="true" />
            <ManifestoBand />
            <div className="section-seam" aria-hidden="true" />
            <CapabilitiesBentoSection />
            <div className="section-seam" aria-hidden="true" />
            <SelectedWorkSection onOpenAllDemos={openDemosPage} />
            <div className="section-seam" aria-hidden="true" />
            <AiFieldGuideBridge />
            <div className="section-seam" aria-hidden="true" />
            <PricingSection onSelectPlan={handleSelectPlan} />
            <div className="section-seam" aria-hidden="true" />
            <AboutFaqSection />
            <div className="section-seam" aria-hidden="true" />
            <ContactSection
              attachedSelection={attachedSelection}
              agentPrefill={agentPrefill}
              focusNonce={focusNonce}
              onDismissSelection={() => setAttachedSelection(null)}
              onNewLeadRecorded={handleLeadRecorded}
              onOpenLegal={(tab) => setLegalTab(tab)}
            />
          </main>
          <FooterSection
            onOpenOwnerHub={() => setOwnerHubOpen(true)}
            onOpenLegal={(tab) => setLegalTab(tab)}
          />
          <ConciergeWidget onJumpToContact={handleConciergeJump} />
          <LegalModal
            openTab={legalTab}
            theme={theme}
            onChangeTab={(tab) => setLegalTab(tab)}
            onClose={() => setLegalTab(null)}
          />
          <OwnerHubModal
            open={ownerHubOpen}
            theme={theme}
            onClose={() => setOwnerHubOpen(false)}
          />
        </div>
      )}
    </MotionConfig>
  );
}
