import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { DemoItem } from '../data/demos';
import { getAdjacentDemoId } from '../utils/demoCatalog';

type ViewportMode = 'desktop' | 'mobile';

interface DemoViewerModalProps {
  demo: DemoItem | null;
  demos: readonly DemoItem[];
  onSelectDemo: (id: string) => void;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function DemoViewerModal({
  demo,
  demos,
  onSelectDemo,
  onClose,
  returnFocusTo,
}: DemoViewerModalProps) {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const [showFallback, setShowFallback] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const slowTimerRef = useRef<number | null>(null);

  const isOpen = demo !== null;

  // Reset iframe loading & quiet fallback timer whenever the active demo changes
  useEffect(() => {
    if (!demo) return;
    setIsLoading(true);
    setShowFallback(false);

    if (slowTimerRef.current !== null) {
      window.clearTimeout(slowTimerRef.current);
    }

    slowTimerRef.current = window.setTimeout(() => {
      setShowFallback(true);
    }, 6500);

    return () => {
      if (slowTimerRef.current !== null) {
        window.clearTimeout(slowTimerRef.current);
        slowTimerRef.current = null;
      }
    };
  }, [demo?.id]);

  // Body scroll lock, Escape to close, Tab focus trap, and focus restoration
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (returnFocusTo && typeof returnFocusTo.focus === 'function') {
        returnFocusTo.focus();
      }
    };
  }, [isOpen, onClose, returnFocusTo]);

  if (!demo) return null;

  const prevId = demos.length > 1 ? getAdjacentDemoId(demos, demo.id, 'prev') : null;
  const nextId = demos.length > 1 ? getAdjacentDemoId(demos, demo.id, 'next') : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-viewer-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 sm:p-4 md:p-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="flex h-full w-full flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] sm:h-[92vh] sm:max-w-[1320px] sm:rounded-xl sm:border sm:border-[var(--border-hairline)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Minimal Top Bar: Title, Prev/Next, Desktop/Mobile Toggle, Open Live Site, Close */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            {demos.length > 1 && (
              <div className="inline-flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => prevId && onSelectDemo(prevId)}
                  aria-label="Previous demo"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => nextId && onSelectDemo(nextId)}
                  aria-label="Next demo"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <h2
              id="demo-viewer-title"
              className="truncate font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]"
            >
              {demo.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Preview viewport width"
              className="hidden sm:inline-flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewport === 'desktop'}
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                  viewport === 'desktop'
                    ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                aria-pressed={viewport === 'mobile'}
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                  viewport === 'mobile'
                    ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
            >
              <span>Open Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close live preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--btn-contrast-bg)] hover:text-[var(--btn-contrast-text)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Quiet Fallback Strip (only shown if iframe fails or takes too long) */}
        {showFallback && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-xs text-[var(--ink-secondary)] sm:px-5"
          >
            <span>Preview taking longer than expected or blocked by browser settings.</span>
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-semibold text-[var(--ink-primary)] hover:bg-[var(--btn-contrast-bg)] hover:text-[var(--btn-contrast-text)] t-surface"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Main Iframe Stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[var(--bg-subtle)] p-2 sm:p-5">
          <div
            data-testid="demo-viewer-frame"
            data-viewport={viewport}
            className={`relative flex h-full flex-col overflow-hidden bg-white shadow-[var(--card-shadow)] transition-[width,border-radius] duration-200 ${
              viewport === 'mobile'
                ? 'w-[390px] max-w-full rounded-[28px] border border-[var(--border-hairline)]'
                : 'w-full rounded-lg border border-[var(--border-hairline)]'
            }`}
          >
            <div className="relative flex-1 w-full bg-[var(--bg-surface)]">
              {isLoading && (
                <div
                  aria-live="polite"
                  className="absolute inset-0 z-10 flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-10"
                >
                  <div className="space-y-4">
                    <div className="h-5 w-36 rounded bg-[var(--bg-subtle)]" />
                    <div className="pt-6 space-y-3 max-w-md">
                      <div className="h-8 w-full rounded bg-[var(--bg-subtle)]" />
                      <div className="h-8 w-3/4 rounded bg-[var(--bg-subtle)]" />
                      <div className="h-4 w-5/6 rounded bg-[var(--border-hairline)]" />
                    </div>
                  </div>
                  <p className="text-xs font-medium text-[var(--ink-secondary)]">
                    Loading {demo.title}…
                  </p>
                </div>
              )}

              <iframe
                key={demo.id}
                src={demo.url}
                title={demo.title}
                loading="lazy"
                onLoad={() => {
                  if (slowTimerRef.current !== null) {
                    window.clearTimeout(slowTimerRef.current);
                    slowTimerRef.current = null;
                  }
                  setIsLoading(false);
                  setShowFallback(false);
                }}
                onError={() => {
                  if (slowTimerRef.current !== null) {
                    window.clearTimeout(slowTimerRef.current);
                    slowTimerRef.current = null;
                  }
                  setIsLoading(false);
                  setShowFallback(true);
                }}
                className="h-full w-full border-0 bg-white"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
