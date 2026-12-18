import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, MessageSquare, Send, X } from 'lucide-react';
import {
  CONCIERGE_KNOWLEDGE_BASE,
  CONCIERGE_STARTER_PROMPTS,
  SITE_CONFIG,
  type AgentPrefill,
} from '../data/kcgSiteData';
import { getFallbackConciergeReply, trackSiteEvent } from '../utils/siteLogic';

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
    text: 'Hi! Ask anything about our website plans, Founding Partner setup savings, Instant Auto-Follow-Up, or optional add-ons.',
  },
];

export function ConciergeWidget({ onJumpToContact }: ConciergeWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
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
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Ask KCG Assistant"
          className="mb-3 w-[min(390px,calc(100vw-2.5rem))] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-[#18181B] px-4 py-3.5 text-[#F8F6F1] border-b border-white/10">
            <div>
              <p className="font-editorial font-bold text-[17px] leading-tight">
                Ask KCG Consulting
              </p>
              <p className="text-[12px] text-[#F8F6F1]/75">
                Plans, timelines &amp; lead systems
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Ask KCG chat"
              className="rounded-md p-1.5 text-[#F8F6F1]/75 hover:bg-white/10 hover:text-[#F8F6F1] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="max-h-[320px] overflow-y-auto bg-[var(--bg-canvas)] px-4 py-4 space-y-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-lg px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[13px] text-[var(--ink-muted)]">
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
                    className="text-left rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[12.5px] font-medium text-[var(--ink-primary)] hover:border-[#C25E2C] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Handoff bar */}
          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 flex items-center justify-between gap-2">
            <span className="text-[12px] text-[var(--ink-muted)]">Ready for a free concept?</span>
            <button
              type="button"
              onClick={handleHandoff}
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--accent-ink)] hover:underline transition-colors cursor-pointer"
            >
              Jump to form
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 flex items-center gap-2"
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
              placeholder="Ask about plans or turnaround..."
              className="flex-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-[13.5px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:bg-[var(--bg-surface)] focus:border-[#C25E2C] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#C25E2C] text-white hover:bg-[#A84E22] disabled:opacity-45 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label={open ? 'Close Ask KCG assistant' : 'Open Ask KCG assistant'}
        className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--btn-contrast-bg)] px-4 py-3 text-[13.5px] font-semibold text-[var(--btn-contrast-text)] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.4)] hover:bg-[#C25E2C] hover:border-[#C25E2C] hover:text-white transition-colors cursor-pointer"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        <span>Ask KCG</span>
      </button>
    </div>
  );
}
