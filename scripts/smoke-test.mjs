// Browser smoke test. Needs playwright-core (devDependency), a Chrome/Chromium install,
// and `npm run build && npx vite preview --port 4173` running.
// Run: node scripts/smoke-test.mjs   (CHROME_PATH=/path/to/chrome, THEME=light to override)
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const base = process.env.BASE_URL ?? 'http://localhost:4173/';
const chrome = process.env.CHROME_PATH ?? '/usr/bin/google-chrome';
const theme = process.env.THEME ?? 'dark';
const out = `./e2e-output/${theme}`;
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: theme });
const page = await ctx.newPage();
const external = [];
const errors = [];
page.on('request', (r) => {
  const u = r.url();
  if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(u);
});
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
let fails = 0;
const check = (cond, msg) => {
  if (!cond) fails++;
  console.log((cond ? 'PASS ' : 'FAIL ') + msg);
};
const shot = async (n, full = false) => (await page.waitForTimeout(260), page.screenshot({ path: `${out}/${n}.png`, fullPage: full }));
const go = async (hash) => {
  await page.goto(`${base}#${hash}`);
  await page.waitForTimeout(150);
};
const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('crypto-times:state') ?? 'null'));

// Onboarding
await page.goto(base);
await page.waitForURL(/#\/welcome/);
await shot('01-welcome');
await page.getByRole('button', { name: 'Get started' }).click();
check(await page.getByRole('button', { name: 'Continue' }).isDisabled(), 'disclaimer must be accepted');
await shot('02-disclaimer');
await page.getByRole('checkbox').check();
await page.getByRole('button', { name: 'Continue' }).click();
await page.getByRole('radio', { name: /Complete beginner/ }).click();
await shot('03-level');
await page.getByRole('button', { name: 'Start learning' }).click();
await page.waitForURL((u) => u.hash === '#/');
await shot('04-home-new');
check((await state())?.prefs.onboarded === true, 'onboarding saved');

// Lesson flow
await page.getByRole('link', { name: /What money actually does/ }).first().click();
await page.waitForURL(/lesson\/fundamentals\.what-is-money/);
await shot('05-lesson-top');
await page.getByRole('button', { name: 'Numbers in banks\' ledgers are updated' }).click();
check(await page.getByText('Correct.').isVisible(), 'checkpoint feedback');
await page.getByRole('button', { name: /Complete lesson/ }).click();
await page.waitForTimeout(200);
await shot('06-lesson-complete-toast');
let s = await state();
check(!!s.progress.completedLessons['fundamentals.what-is-money'], 'lesson completion stored');
check(s.xp.total === 25, `XP after lesson + checkpoint = 25 (got ${s.xp.total})`);
check(s.streak.current === 1, 'streak started');
check(!!s.achievements['first-lesson'], 'First Step badge unlocked');
await page.getByRole('button', { name: 'Bookmark lesson' }).click();
await page.getByRole('button', { name: /Next:/ }).click();
await page.waitForURL(/what-is-crypto/);
await page.waitForTimeout(150);
await page.locator('figure').first().scrollIntoViewIfNeeded();
await shot('07-lesson-diagram');

// Reload persistence
await page.reload();
await page.waitForTimeout(200);
s = await state();
check(!!s.bookmarks['fundamentals.what-is-money'] && s.xp.total === 25, 'state persists after reload');

// Learn + path
await go('/learn');
await shot('08-learn');
await go('/path/bitcoin');
await shot('09-path');

// Dictionary
await go('/dictionary');
await shot('10-dictionary');
await page.getByRole('searchbox', { name: 'Search terms' }).fill('seed');
await page.waitForTimeout(200);
check(await page.getByRole('link', { name: /Seed phrase/ }).isVisible(), 'search finds Seed phrase');
await page.getByRole('link', { name: /Seed phrase/ }).click();
await page.getByRole('button', { name: 'Add to favorites' }).click();
await shot('11-term');
check(!!(await state()).favoriteTerms['seed-phrase'], 'favorite term stored');

// Quiz
await go('/quiz/path:fundamentals');
for (let i = 0; i < 6; i++) {
  await page.locator('main button').filter({ hasText: /^[A-D]/ }).first().click();
  if (i === 0) await shot('12-quiz-feedback');
  await page.getByRole('button', { name: /Next question|See results/ }).click();
}
await page.waitForTimeout(200);
await shot('13-quiz-results');
check(await page.getByText(/of 6 correct/).isVisible(), 'quiz results shown');

// Daily
await go('/daily');
await page.getByRole('button', { name: 'Start challenge' }).click();
for (let i = 0; i < 3; i++) {
  await page.locator('main button').filter({ hasText: /^[A-D]/ }).first().click();
  await page.getByRole('button', { name: /Next question|See results/ }).click();
}
s = await state();
check(Object.keys(s.daily.history).length === 1, 'daily challenge recorded');
await go('/');
await go('/daily');
check(await page.getByText('Challenge complete').isVisible(), 'daily locked after completion');

// Simulations
await go('/practice');
await shot('14-practice');
await go('/sim/chain');
await page.waitForTimeout(300);
await shot('15-sim-chain');
await page.locator('#blk-0').fill('Alice pays Bob 200');
await page.waitForTimeout(100);
check(await page.getByText(/Chain broken/).isVisible(), 'editing a block breaks the chain');
await shot('16-sim-chain-broken');
for (let i = 0; i < 4; i++) {
  const b = page.getByRole('button', { name: /Re-mine this block/ }).first();
  if (await b.isVisible()) await b.click();
  await page.waitForTimeout(100);
}
check(await page.getByText(/Chain valid/).isVisible(), 'chain repaired by re-mining');
check(!!(await state()).simsCompleted.chain, 'chain sim marked explored');

await go('/sim/mining');
await page.getByRole('radio', { name: '3' }).click();
await page.getByRole('button', { name: /Start mining/ }).click();
await page.getByText(/Block found/).waitFor({ timeout: 20000 });
await shot('17-sim-mining');

await go('/sim/keys');
await page.getByRole('button', { name: /Sign with private key/ }).click();
await page.getByRole('button', { name: /Verify with public key/ }).click();
check(await page.getByText('Valid signature').isVisible(), 'signature verifies');
await page.getByRole('button', { name: 'Tamper with message' }).click();
await page.getByRole('button', { name: /Verify with public key/ }).click();
check(await page.getByText('Invalid signature').isVisible(), 'tampered message fails');
await shot('18-sim-keys');

await go('/sim/wallet');
await page.getByRole('button', { name: 'Send 0.1 coins to Bob' }).click();
await page.waitForTimeout(1900);
await page.getByRole('button', { name: 'Lose the phone' }).click();
await page.getByRole('button', { name: 'Restore on a new phone' }).click();
for (const w of ['orbit', 'maple', 'canvas', 'drift', 'lemon', 'harbor']) await page.getByRole('button', { name: w, exact: true }).click();
check(await page.getByText('Wallet restored').isVisible(), 'wallet restored from seed');
await shot('19-sim-wallet');

await go('/sim/consensus');
await page.getByRole('button', { name: 'Run 20 blocks' }).click();
await page.getByRole('radio', { name: 'Proof of Stake' }).click();
await page.getByRole('button', { name: 'Run 20 blocks' }).click();
await page.getByRole('button', { name: /double-signs/ }).click();
await shot('20-sim-consensus');

await go('/sim/tx-journey');
for (let i = 0; i < 5; i++) await page.getByRole('button', { name: 'Next step' }).click();
for (let i = 0; i < 5; i++) await page.getByRole('button', { name: /Mine another block/ }).click();
check(await page.getByText(/considered final/).isVisible(), 'tx journey reaches 6 confirmations');
await shot('21-sim-tx');

// Knowledge
await go('/knowledge');
await shot('22-knowledge');
await go('/knowledge/myths');
await page.getByRole('button', { name: /completely anonymous/ }).click();
await shot('23-myths');
await go('/knowledge/research');
await shot('24-research');
await go('/knowledge/history');
await shot('25-history');

// Profile pages
for (const [h, n] of [['/', '26-home-active'], ['/me', '27-me'], ['/progress', '28-progress'], ['/achievements', '29-achievements'], ['/bookmarks', '30-bookmarks'], ['/quizzes', '31-quizzes'], ['/settings', '32-settings'], ['/about', '33-about'], ['/nope', '34-not-found']]) {
  await go(h);
  await shot(n);
}

// Settings: reset dialog cancel
await go('/settings');
await page.getByRole('button', { name: 'Reset learning progress' }).click();
check(await page.getByRole('dialog').isVisible(), 'reset confirmation dialog');
await page.getByRole('button', { name: 'Cancel' }).click();
check((await state()).xp.total > 0, 'cancel keeps progress');

// Horizontal overflow check on every main route
for (const h of ['/', '/learn', '/paths', '/dictionary', '/practice', '/sims', '/quizzes', '/me', '/progress', '/lesson/defi.dex-amm', '/sim/consensus', '/knowledge/research']) {
  await go(h);
  const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check(!over, `no horizontal overflow on ${h}`);
}

check(external.length === 0, `no external requests (${external.slice(0, 3).join(', ')})`);
check(errors.length === 0, `no console errors ${errors.slice(0, 3).join(' | ')}`);
await browser.close();
console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
