import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Lock, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG, type ThemeMode } from '../data/kcgSiteData';

interface OwnerHubModalProps {
  open: boolean;
  theme: ThemeMode;
  onClose: () => void;
}

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 30_000;

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function OwnerHubModal({ open, theme, onClose }: OwnerHubModalProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setPin('');
    setError(null);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!lockedUntil) return;
    const interval = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= lockedUntil) {
        setLockedUntil(null);
        setFailedAttempts(0);
        setError(null);
      }
    }, 500);
    return () => window.clearInterval(interval);
  }, [lockedUntil]);

  if (!open) return null;

  const isLocked = lockedUntil !== null && now < lockedUntil;
  const remainingSec = isLocked ? Math.ceil((lockedUntil - now) / 1000) : 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLocked || checking) return;

    const trimmed = pin.trim();
    if (!trimmed) {
      setError('Enter your Owner Hub PIN to continue.');
      return;
    }

    setChecking(true);
    setError(null);

    try {
      const digest = await sha256Hex(`${SITE_CONFIG.ownerPinSalt}${trimmed}`);
      if (digest === SITE_CONFIG.ownerPinHash) {
        window.location.assign(SITE_CONFIG.ownerHubUrl);
        return;
      }

      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      setPin('');
      if (nextAttempts >= MAX_ATTEMPTS) {
        const until = Date.now() + LOCKOUT_MS;
        setLockedUntil(until);
        setNow(Date.now());
        setError('Too many attempts. Locked for 30 seconds.');
      } else {
        setError(`Incorrect PIN. ${MAX_ATTEMPTS - nextAttempts} attempts remaining.`);
      }
    } catch {
      setError('Could not verify PIN in this browser context.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="KCG Owner Hub Sign In"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[400px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4">
          <div className="flex items-center gap-3">
            <BrandMark variant={theme === 'dark' ? 'dark' : 'light'} className="h-8 w-8" />
            <div>
              <h2 className="font-editorial font-bold text-[18px] leading-tight text-[var(--ink-primary)]">
                Owner Hub
              </h2>
              <p className="text-[12px] text-[var(--ink-muted)]">
                Private workspace for Kris Greer
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Owner Hub modal"
            className="rounded-md p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <label
            htmlFor="owner-hub-pin"
            className="block text-[13px] font-semibold text-[var(--ink-primary)] mb-2"
          >
            Access PIN
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="owner-hub-pin"
              type="password"
              inputMode="numeric"
              autoComplete="current-password"
              disabled={isLocked || checking}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN"
              className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] pl-9 pr-3.5 py-2.5 text-[15px] font-mono-num text-[var(--ink-primary)] placeholder:font-sans placeholder:text-[var(--ink-muted)] focus:bg-[var(--bg-surface)] focus:border-[#C25E2C] focus:outline-none focus:ring-2 focus:ring-[#C25E2C]/20 disabled:opacity-50"
            />
          </div>

          {error && (
            <p role="alert" className="mt-3 text-[13px] font-medium text-[var(--accent-ink)]">
              {isLocked ? `Too many attempts. Try again in ${remainingSec}s.` : error}
            </p>
          )}

          <div className="mt-5 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-[13.5px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLocked || checking}
              className="rounded-md bg-[#C25E2C] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#A84E22] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {checking ? 'Verifying...' : 'Open Owner Hub'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
