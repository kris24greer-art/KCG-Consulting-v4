import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageSquare, Send, X } from 'lucide-react';
import {
  CONCIERGE_KNOWLEDGE_BASE,
  CONCIERGE_STARTER_PROMPTS,
  SITE_CONFIG,
  type AgentPrefill,
} from '../data/kcgSiteData';
import { getFallbackConciergeReply, trackSiteEvent } from '../utils/siteLogic';
import { BUBBLE_SPRING, LIFT_SPRING } from './MotionPrimitives';

interface ConciergeWidgetProps {
  onJumpToContact: (prefill?: AgentPrefill) => void;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: 'Hi! Ask anything about our $295 Core-Team Pilot, per-seat AI implementation & team training, optional Growth Multipliers, Founding Partner All-In Bundle, or data privacy.',
  },
];

export function ConciergeWidget({ onJumpToContact }: ConciergeWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [compact, setCompact] = useState(false);
  const prefersReduced = useReducedMotion();

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  // On phones the label folds away while reading down the page, so it never covers copy
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 12) return;
      setCompact(y > lastY && y > 240);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) trackSiteEvent('concierge_open');
      return next;
    });
  };

  const sendPrompt = async (rawPrompt: string) => {
    const trimmed = rawPrompt.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    let replyText = '';
    try {
      const response = await fetch(SITE_CONFIG.workerEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.slice(-6).map((m) => ({
            role: m.role,
            content: m.text,
          })),
          knowledgeBase: CONCIERGE_KNOWLEDGE_BASE,
        }),
      });
      if (response.ok) {
        const data = (await response.json()) as {
          reply?: string;
          answer?: string;
          message?: string;
        };
        replyText = (data.reply ?? data.answer ?? data.message ?? '').trim();
      }
    } catch {
      replyText = '';
    }

    if (!replyText) {
      replyText = getFallbackConciergeReply(trimmed);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `a_${Date.now()}`,
        role: 'assistant',
        text: replyText,
      },
    ]);
    setLoading(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendPrompt(input);
  };

  const handleHandoff = () => {
    const userSummary = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.text)
      .slice(-2)
      .join(' | ');
    setOpen(false);
    onJumpToContact(userSummary ? { notes: `From KCG Assistant: ${userSummary}` } : undefined);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Ask KCG Assistant"
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }
            }
            transition={BUBBLE_SPRING}
            className="glass-drawer mb-3 w-[min(390px,calc(100vw-2rem))] rounded-[24px] overflow-hidden flex flex-col origin-bottom-right"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-[#161413]/92 px-5 py-4 text-[#F0ECE6] border-b border-white/10">
              <div>
                <p className="font-display font-bold text-[16px] leading-tight tracking-[-0.02em]">
                  Ask KCG Consulting
                </p>
                <p className="text-[12px] text-[#EAE5DF] mt-0.5">
                  Websites, automation &amp; AI training
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask KCG chat"
                className="rounded-full p-1.5 text-[#EAE5DF] hover:bg-white/10 hover:text-[#F0ECE6] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="max-h-[320px] overflow-y-auto bg-[var(--bg-canvas)]/75 px-4 py-4 space-y-3"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 text-[var(--ink-primary)]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[13px] text-[var(--ink-muted)]">
                    Checking details...
                  </div>
                </div>
              )}

              {messages.length === 1 && !loading && (
                <div className="pt-1 flex flex-col gap-1.5">
                  {CONCIERGE_STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendPrompt(prompt)}
                      className="text-left rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-2 text-[12.5px] font-medium text-[var(--ink-primary)] hover:border-[#1E1B18] hover:text-[var(--accent-ink)] t-surface cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Handoff bar */}
            <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-4 py-2.5 flex items-center justify-between gap-2">
              <span className="text-[12px] text-[var(--ink-muted)]">Ready for a live demo?</span>
              <button
                type="button"
                onClick={handleHandoff}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--accent-ink)] hover:underline transition-colors cursor-pointer"
              >
                Jump to form
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-3 flex items-center gap-2"
            >
              <label htmlFor="kcg-concierge-input" className="sr-only">
                Ask a question
              </label>
              <input
                ref={inputRef}
                id="kcg-concierge-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about plans, AI training, or timing..."
                className="apple-glass-input flex-1 rounded-full px-4 py-2 text-[13.5px]"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4B483] text-[#0F0E0D] hover:bg-[#E3C79A] disabled:opacity-45 t-surface cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Frosted-Glass Ask KCG Bubble Trigger */}
      <motion.button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label={open ? 'Close Ask KCG assistant' : 'Open Ask KCG assistant'}
        whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
        transition={LIFT_SPRING}
        className="group glass-nav glass-sheen inline-flex items-center gap-2 rounded-full px-4 py-3 text-[13.5px] font-semibold text-[var(--ink-primary)] hover:border-[#1E1B18] hover:bg-[#D4B483] hover:text-[#0F0E0D] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18]"
      >
        <MessageSquare className="h-4 w-4 text-[var(--accent-ink)] group-hover:text-[#0F0E0D]" aria-hidden="true" />
        <span
          className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin] duration-300 sm:max-w-24 sm:opacity-100 sm:ml-0 ${
            compact ? 'max-w-0 opacity-0 -ml-2' : 'max-w-24 opacity-100'
          }`}
        >
          Ask KCG
        </span>
      </motion.button>
    </div>
  );
}
