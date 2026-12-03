import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

const INTRO_KEY = 'portfolio_intro_seen';
const WORD = 'Welcome';
const INITIAL_DELAY_MS = 60;
const TYPE_MS = 85;
const HOLD_MS = 1100;
const FADE_MS = 520;

const shouldShowIntro = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.location.hash) return false;

  try {
    return window.sessionStorage.getItem(INTRO_KEY) !== '1';
  } catch {
    return true;
  }
};

export function WelcomeIntro() {
  const [visible, setVisible] = useState(shouldShowIntro);
  const [leaving, setLeaving] = useState(false);
  const [typed, setTyped] = useState('');
  const leavingRef = useRef(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const dismiss = useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);

    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    overlayRef.current?.focus({ preventScroll: true });

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    const stopLenis = () => window.__lenis?.stop();
    const frame = window.requestAnimationFrame(() => window.requestAnimationFrame(stopLenis));

    const preventScroll = (event: Event) => event.preventDefault();
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });

    const timers: number[] = [];
    let index = 0;

    const typeNext = () => {
      if (leavingRef.current) return;

      index += 1;
      setTyped(WORD.slice(0, index));

      if (index < WORD.length) {
        timers.push(window.setTimeout(typeNext, TYPE_MS));
      } else {
        timers.push(window.setTimeout(dismiss, HOLD_MS));
      }
    };

    timers.push(window.setTimeout(typeNext, INITIAL_DELAY_MS));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.cancelAnimationFrame(frame);
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('keydown', handleKeyDown);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      window.__lenis?.start();
    };
  }, [visible, dismiss]);

  useEffect(() => {
    if (!leaving) return;

    const timer = window.setTimeout(() => setVisible(false), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (!visible) return null;

  const complete = typed.length === WORD.length;

  return (
    <div
      ref={overlayRef}
      className={`welcome-intro${leaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Abhinav Jadhav's portfolio"
      tabIndex={-1}
      onClick={dismiss}
    >
      <div className="welcome-intro__grid grid-overlay" aria-hidden="true" />

      <div className="welcome-intro__content">
        <p className="eyebrow welcome-intro__eyebrow text-accent">Portfolio</p>

        <p className="welcome-intro__title" aria-hidden="true">
          <span className="welcome-intro__title-ghost">{WORD}</span>
          <span className="welcome-intro__title-live">
            {typed}
            <span className={`welcome-intro__caret${complete ? ' is-idle' : ''}`} />
          </span>
        </p>

        <p className="sr-only">Welcome to Abhinav Jadhav&apos;s portfolio.</p>

        <p className={`welcome-intro__subtitle${complete ? ' is-visible' : ''}`}>
          <span>{profile.name}</span>
          <span className="welcome-intro__dot" aria-hidden="true">
            ·
          </span>
          <span>{profile.role}</span>
        </p>

        <div className="welcome-intro__progress" aria-hidden="true">
          <span />
        </div>

        <p className="welcome-intro__hint">Click anywhere or press Esc to skip</p>
      </div>

      <button
        type="button"
        className="welcome-intro__skip"
        onClick={(event) => {
          event.stopPropagation();
          dismiss();
        }}
      >
        Skip
      </button>
    </div>
  );
}
