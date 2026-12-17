import { useEffect, useRef, type ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { App as CapApp } from '@capacitor/app';
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { Award, BookA, ChevronLeft, Dumbbell, GraduationCap, House, Sparkles, Trophy, CircleUser } from 'lucide-react';
import { useStore } from '@/state/AppStore';
import { cx } from './ui';

/* ---------- Top bar + page frame ---------- */

export function Page({
  title,
  back,
  action,
  children,
  wide,
}: {
  title: string;
  back?: boolean | string;
  action?: ReactNode;
  children: ReactNode;
  wide?: boolean;
}) {
  const navigate = useNavigate();
  const goBack = () => {
    if (typeof back === 'string') navigate(back);
    else if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="pt-safe sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur">
        <div className={cx('mx-auto flex h-14 w-full items-center gap-1 px-2', wide ? 'max-w-3xl' : 'max-w-2xl')}>
          {back ? (
            <button type="button" onClick={goBack} aria-label="Back" className="grid size-11 place-items-center rounded-full text-text active:bg-surface-2">
              <ChevronLeft className="size-6" />
            </button>
          ) : (
            <span className="w-2" />
          )}
          <h1 className="min-w-0 flex-1 truncate text-[1.05rem] font-bold">{title}</h1>
          {action}
        </div>
      </header>
      <main className={cx('mx-auto w-full flex-1 px-4 pb-6 pt-4', wide ? 'max-w-3xl' : 'max-w-2xl')}>{children}</main>
    </div>
  );
}

/* ---------- Bottom navigation ---------- */

const TABS = [
  { to: '/', label: 'Home', icon: House, match: (p: string) => p === '/' },
  { to: '/learn', label: 'Learn', icon: GraduationCap, match: (p: string) => /^\/(learn|paths|path|lesson|knowledge)/.test(p) },
  { to: '/dictionary', label: 'Dictionary', icon: BookA, match: (p: string) => /^\/(dictionary|term)/.test(p) },
  { to: '/practice', label: 'Practice', icon: Dumbbell, match: (p: string) => /^\/(practice|sims|sim|quizzes|quiz|daily)/.test(p) },
  { to: '/me', label: 'You', icon: CircleUser, match: (p: string) => /^\/(me|progress|achievements|bookmarks|settings|about)/.test(p) },
];

export const TAB_ROOTS = TABS.map((t) => t.to);

export function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur" aria-label="Main">
      <div className="mx-auto flex h-16 max-w-2xl">
        {TABS.map(({ to, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <NavLink
              key={to}
              to={to}
              replace={to !== '/' && active}
              className={cx('transition-soft flex flex-1 flex-col items-center justify-center gap-0.5 text-[0.7rem] font-semibold', active ? 'text-primary' : 'text-muted')}
              aria-current={active ? 'page' : undefined}
            >
              <span className={cx('transition-soft grid h-7 w-14 place-items-center rounded-full', active && 'bg-primary-soft')}>
                <Icon className="size-5" aria-hidden />
              </span>
              {label}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

/* ---------- Toasts ---------- */

export function Toasts() {
  const { toasts, dismissToast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2 px-4" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 76px)' }} aria-live="polite">
      {toasts.map((t) => {
        const Icon = t.kind === 'achievement' ? Award : t.kind === 'level' ? Trophy : Sparkles;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => dismissToast(t.id)}
            className="card animate-fade-up pointer-events-auto flex w-full max-w-sm items-center gap-3 px-3 py-2 text-left shadow-lg"
          >
            <span className={cx('grid size-9 shrink-0 place-items-center rounded-full', t.kind === 'xp' ? 'bg-primary-soft text-primary' : 'bg-warn-soft text-warn')}>
              <Icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold">{t.title}</span>
              {t.body && <span className="block text-xs text-muted">{t.body}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Theme, text size, motion, system bars ---------- */

export function useApplyPrefs() {
  const { state } = useStore();
  const { theme, textSize, reduceMotion } = state.prefs;
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      const root = document.documentElement;
      root.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0B1220' : '#F5F7FB');
      if (Capacitor.isNativePlatform()) {
        // DARK style = light icons for a dark background.
        SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {});
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
  useEffect(() => {
    document.documentElement.classList.toggle('text-large', textSize === 'large');
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  }, [textSize, reduceMotion]);
}

/* ---------- Scroll restoration ---------- */

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* ---------- Android back button ---------- */

/**
 * 1. Closes an open dialog (via Escape),
 * 2. on a tab root other than Home, goes Home,
 * 3. otherwise goes back in history,
 * 4. on Home, a second press within 2 s exits.
 */
export function AndroidBackHandler() {
  const navigate = useNavigate();
  const location = useLocation();
  const { notify } = useStore();
  const lastPress = useRef(0);
  const loc = useRef(location);
  loc.current = location;

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const handle = CapApp.addListener('backButton', () => {
      if (document.querySelector('[role="dialog"][data-open="true"]')) {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        return;
      }
      const path = loc.current.pathname;
      if (path === '/' || path === '/welcome') {
        const now = Date.now();
        if (now - lastPress.current < 2000) CapApp.exitApp();
        else {
          lastPress.current = now;
          notify({ kind: 'info', title: 'Press back again to exit' });
        }
        return;
      }
      if (TAB_ROOTS.includes(path)) navigate('/', { replace: true });
      else if (window.history.state?.idx > 0) navigate(-1);
      else navigate('/', { replace: true });
    });
    return () => {
      handle.then((h) => h.remove());
    };
  }, [navigate, notify]);
  return null;
}
