import { useEffect, useState } from 'react';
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
import { ConciergeWidget } from './components/ConciergeWidget';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { LeadLossAndAgentSection } from './components/LeadLossAndAgentSection';
import { LegalModal } from './components/LegalModal';
import { OwnerHubModal } from './components/OwnerHubModal';
import { PricingSection } from './components/PricingSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';

const THEME_STORAGE_KEY = 'kcg_theme_v1';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [attachedSelection, setAttachedSelection] =
    useState<PlanSelection | null>(null);
  const [agentPrefill, setAgentPrefill] = useState<AgentPrefill | null>(null);
  const [focusNonce, setFocusNonce] = useState(0);
  const [ownerHubOpen, setOwnerHubOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  useEffect(() => {
    trackInitialVisit();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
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

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] t-surface">
      <HeroSection theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <LeadLossAndAgentSection />
        <SelectedWorkSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <AboutFaqSection />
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
  );
}
