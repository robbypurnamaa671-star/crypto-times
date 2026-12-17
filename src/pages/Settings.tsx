import { useState } from 'react';
import { Database, Mail, ShieldCheck, WifiOff } from 'lucide-react';
import type { Level, ThemePref } from '@/types';
import { useStore } from '@/state/AppStore';
import { LEVEL_LABEL, LEVELS, allLessons, glossary, paths } from '@/content';
import { Page } from '@/components/layout';
import { Button, Card, Dialog, SectionTitle, Segmented, Toggle } from '@/components/ui';
import { Logo } from '@/components/Logo';

export function SettingsPage() {
  const { state, setPrefs, resetProgress, notify } = useStore();
  const [confirm, setConfirm] = useState(false);
  const { prefs } = state;
  return (
    <Page title="Settings" back>
      <SectionTitle>Appearance</SectionTitle>
      <Card className="space-y-4 p-4">
        <div>
          <div className="mb-2 font-medium">Theme</div>
          <Segmented<ThemePref>
            label="Theme"
            value={prefs.theme}
            onChange={(theme) => setPrefs({ theme })}
            options={[
              { value: 'system', label: 'System' },
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
        </div>
        <div>
          <div className="mb-2 font-medium">Text size</div>
          <Segmented
            label="Text size"
            value={prefs.textSize}
            onChange={(textSize) => setPrefs({ textSize })}
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'large', label: 'Large' },
            ]}
          />
        </div>
        <Toggle checked={prefs.reduceMotion} onChange={(reduceMotion) => setPrefs({ reduceMotion })} label="Reduce motion" description="Turn off transitions and animations." />
      </Card>

      <SectionTitle>Learning</SectionTitle>
      <Card className="p-4">
        <div className="mb-2 font-medium">Starting level</div>
        <Segmented<Level> label="Starting level" value={prefs.startLevel} onChange={(startLevel) => setPrefs({ startLevel })} options={LEVELS.map((l) => ({ value: l, label: LEVEL_LABEL[l] }))} />
        <p className="mt-2 text-sm text-muted">Used for your recommended lessons. All lessons stay available.</p>
      </Card>

      <SectionTitle>Your data</SectionTitle>
      <Card className="p-4">
        <div className="flex gap-3 text-sm">
          <Database className="size-5 shrink-0 text-primary" aria-hidden />
          <p>Progress is saved only on this device. Nothing is uploaded, and there is no account. Uninstalling the app or clearing its storage removes your progress.</p>
        </div>
        <Button variant="danger" block className="mt-4" onClick={() => setConfirm(true)}>
          Reset learning progress
        </Button>
      </Card>

      <Dialog open={confirm} onClose={() => setConfirm(false)} title="Reset all progress?">
        <p className="text-sm text-muted">This permanently deletes your completed lessons, quiz results, XP, streak, badges, bookmarks and favorites on this device. Your display settings are kept. This cannot be undone.</p>
        <div className="mt-5 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setConfirm(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            onClick={() => {
              resetProgress();
              setConfirm(false);
              notify({ kind: 'info', title: 'Progress reset' });
            }}
          >
            Reset
          </Button>
        </div>
      </Dialog>
    </Page>
  );
}

export function AboutPage() {
  return (
    <Page title="About & disclaimer" back>
      <div className="flex flex-col items-center text-center">
        <Logo size={64} />
        <h2 className="mt-3 text-xl font-extrabold">Crypto Times</h2>
        <div className="text-sm text-muted">Learn Crypto Fundamentals · v{__APP_VERSION__}</div>
        <p className="mt-3 text-[0.95rem]">
          A compact crypto university in your pocket: {paths.length} learning paths, {allLessons.length} lessons and {glossary.length} dictionary terms, all available
          offline.
        </p>
      </div>

      <SectionTitle>Educational disclaimer</SectionTitle>
      <Card className="space-y-3 p-4 text-[0.95rem]">
        <p>
          Crypto Times is an <strong>educational</strong> app. Everything in it is provided for general learning purposes only and is{' '}
          <strong>not financial, investment, legal or tax advice</strong>.
        </p>
        <p>The app does not offer trading, wallets, deposits, withdrawals, price data, predictions or recommendations to buy, sell or hold any asset. No content promises or implies any financial return.</p>
        <p>Crypto assets are highly volatile and risky, and you can lose all the money you put in. Projects named in lessons are examples for learning, not endorsements.</p>
        <p>Rules about crypto differ between countries. Before making financial decisions, do your own research and consider speaking with a licensed professional.</p>
        <p className="text-sm text-muted">Facts are checked as of the content date (late 2026). Crypto changes fast, so some details may become out of date.</p>
      </Card>

      <SectionTitle>Privacy</SectionTitle>
      <Card className="space-y-3 p-4 text-sm">
        <div className="flex gap-3">
          <WifiOff className="size-5 shrink-0 text-accent" aria-hidden />
          <p>The app works fully offline and has no internet permission on Android. It makes no network requests.</p>
        </div>
        <div className="flex gap-3">
          <ShieldCheck className="size-5 shrink-0 text-accent" aria-hidden />
          <p>No account, no analytics, no ads, no tracking. Your progress stays on your device.</p>
        </div>
        <div className="flex gap-3">
          <Mail className="size-5 shrink-0 text-accent" aria-hidden />
          <p>Found an error in a lesson? Accuracy matters to us. Please report it through the app's store listing.</p>
        </div>
      </Card>
      <p className="mt-6 text-center text-xs text-muted">Inter typeface © The Inter Project Authors, SIL Open Font License 1.1.</p>
    </Page>
  );
}
