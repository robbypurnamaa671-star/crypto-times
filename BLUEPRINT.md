# Crypto Times: Learn Crypto Fundamentals — Product & Technical Blueprint

Version 1.0 · December 2026

> **Mission.** A compact cryptocurrency university in your pocket: structured, offline, beginner-friendly lessons that explain how crypto actually works, so people can understand it *before* they ever put money in.
>
> **Hard rule.** Education only. No trading, no wallet connections, no deposits or withdrawals, no prices, no predictions, no recommendations. Every screen that could be mistaken for advice carries the disclaimer: *"Educational content only. Not financial or investment advice."*

---

## 1. Application architecture

### 1.1 Stack

| Layer | Choice | Why |
|---|---|---|
| UI | React 19 + TypeScript (strict) | Mature, typed, fast on low-end WebViews when kept lean |
| Build | Vite 8 | Fast builds, small output, relative `base: './'` for the WebView |
| Styling | Tailwind CSS 4 + CSS variables | Zero runtime cost; dark/light themes through variables |
| Routing | `react-router` 7 (`HashRouter`) | Small, stable, works from `file`/`https://localhost` without server rewrites. No TanStack. |
| Icons | `lucide-react` (tree-shaken, ~30 icons used) | Consistent, light |
| Font | Inter variable font, latin subset bundled as one 48 KB file | Professional typography that works offline |
| Charts & diagrams | Hand-written SVG components | No chart library needed; ~1 KB per diagram |
| Hashing | Pure TypeScript SHA-256 (`src/lib/sha256.ts`) | Real hashes for the block and mining simulations, works without `crypto.subtle` |
| Native shell | Capacitor 8 (`@capacitor/android`, `@capacitor/app`, `@capacitor/splash-screen`) | Android Studio compatible project, back button, splash control |
| Tests | Vitest + jsdom | Unit tests for storage, gamification, content integrity, hashing |

Total runtime dependencies: 7 (react, react-dom, react-router, lucide-react, and 3 Capacitor packages: core, app, splash-screen, plus the android platform package). No backend, no analytics, no remote fonts, no API keys.

### 1.2 Layers

```
src/
  content/        ← All learning material as typed TS data (paths, lessons, quizzes, glossary, knowledge)
  types.ts        ← Content + storage types (single source of truth)
  lib/
    storage.ts    ← Versioned, validated localStorage persistence with backup copy & migration
    gamification.ts ← XP rules, levels, streaks, achievements (pure functions, unit-tested)
    recommend.ts  ← "Recommended next lesson" logic (pure)
    quiz.ts       ← Seeded shuffling, quiz builders, daily challenge selection (pure)
    sha256.ts     ← Simulation hashing
    date.ts       ← Local-date helpers (streaks use the device's local day)
  state/
    AppStore.tsx  ← React context: state + actions; every action persists immediately
  components/     ← UI primitives (Card, Button, ProgressRing, Segmented…), layout, diagrams
  pages/          ← One file per screen
  sims/           ← Six interactive simulations
```

Principles:
- **Content is data.** Lessons are structured blocks (`paragraph`, `list`, `example`, `analogy`, `diagram`, `callout`, `checkpoint`), so adding a lesson never touches UI code.
- **Logic is pure.** XP, streaks, levels, achievements and recommendations are pure functions of the stored state. The UI only dispatches events (`completeLesson`, `finishQuiz`, …).
- **One persistence gateway.** Only `storage.ts` touches `localStorage`.
- **Offline by construction.** The Android manifest removes the `INTERNET` permission, so the app physically cannot make network requests.

### 1.3 Why localStorage (not IndexedDB)

Total user data is small (a few KB to ~60 KB even after years: IDs, dates, scores). localStorage is synchronous, simple, survives app restarts inside the Capacitor WebView and needs no async loading state. IndexedDB would add complexity without benefit at this size. The storage service is isolated, so a future switch only changes one file.

---

## 2. Feature breakdown

### 2.1 Crypto Learning Academy
15 learning paths, each with 3 lessons (45 lessons) plus a 6‑question path quiz (90 questions):

| # | Path | Level |
|---|---|---|
| 1 | Cryptocurrency Fundamentals | Beginner |
| 2 | Blockchain Technology | Beginner |
| 3 | Bitcoin Fundamentals | Beginner |
| 4 | Crypto Wallets & Private Keys | Beginner |
| 5 | Crypto Security & Common Scams | Beginner |
| 6 | Crypto Terminology Essentials | Beginner |
| 7 | Ethereum & Smart Contracts | Intermediate |
| 8 | Altcoins & Tokens | Intermediate |
| 9 | Stablecoins | Intermediate |
| 10 | Decentralization | Intermediate |
| 11 | Mining & Staking | Intermediate |
| 12 | Market Cycles & Volatility | Intermediate |
| 13 | DeFi Fundamentals | Advanced |
| 14 | NFTs & Digital Ownership | Advanced |
| 15 | Tokenomics | Advanced |

Each lesson also carries its own level, so a path can step up from beginner to intermediate inside it.

### 2.2 Interactive learning
- **Levels:** Beginner / Intermediate / Advanced tracks on the Learn screen.
- **Short lessons:** 3–6 minute reads, 250–450 words, split into small blocks.
- **Illustrations & diagrams:** 12 theme-aware SVG diagrams (centralized vs decentralized, chained blocks, transaction lifecycle, key pair, halving schedule, PoW vs PoS, stablecoin types, AMM pool, market cycle, token supply, wallet types, L1/L2 layers).
- **Real-world examples** in every lesson (e.g., the 2010 pizza purchase, the 2022 Terra/UST collapse, the 2016 DAO exploit).
- **Knowledge checkpoints:** one inline question per lesson with instant explanation.
- **Multiple-choice quizzes:** per path, plus mixed-level quizzes.
- **Daily challenge:** 3 questions chosen deterministically from the date, once per day.
- **Completion tracking** and a **progress dashboard**.

### 2.3 Crypto Dictionary
130 offline terms, searchable (name, synonyms, definition), filterable by category (Basics, Bitcoin, Ethereum, Security, DeFi, Markets, Tokens & NFTs, Technology). Each term: name, simple definition, detailed explanation, practical example, related terms (tappable). Terms can be favorited.

### 2.4 Bitcoin & Blockchain Explorer (educational simulations)
All simulations run locally on fake data. None touch a real network.

| Simulation | What the user does | Concept |
|---|---|---|
| Transaction Journey | Steps Alice → Bob through create, sign, broadcast, mempool, block, confirmations | How transactions work |
| Chain of Blocks | Edits a block's data and watches its SHA-256 hash change and later blocks turn invalid; re-mines to fix | How blocks are linked; immutability |
| Mining Lab | Picks a difficulty and mines: the app tries nonces until the hash starts with N zeros, showing attempts | Proof of Work conceptually |
| Wallet & Network | Sees that a wallet holds keys, not coins; "loses" a phone and restores from a seed phrase; sends and watches nodes verify | How wallets interact with networks |
| Keys & Signatures | Signs a message with a toy private key, verifies with the public key, tampers and sees verification fail (small-number RSA, clearly labelled as a toy; Bitcoin uses elliptic-curve signatures) | Public / private keys |
| Consensus Arena | Runs rounds of Proof of Work vs Proof of Stake block-producer selection with weighted chances, plus a comparison table | Consensus mechanisms |

### 2.5 Knowledge & Myth Busters
Six sections: Myths vs Reality (12 myths, tap to reveal), Crypto History Timeline (2008–2024 key events), Famous Innovations, Common Beginner Mistakes, Security Threats & Scams (with red flags), Speculation vs Fundamental Research (side-by-side comparison + research checklist).

### 2.6 Gamification (educational, never financial)
XP, daily streaks, 20 achievement badges, lesson milestones, quiz scores, 8 knowledge levels. XP is a learning score only: it cannot be bought, traded or redeemed.

### 2.7 Personal dashboard
Completed lessons, streak, quiz average, current level with progress to next, favorite topics, recent learning history, and up to three recommended next lessons.

---

## 3. Page-by-page UI specifications

Global frame: top app bar (title, optional back arrow, optional action), scrolling content, bottom navigation bar (5 tabs), safe-area padding top and bottom. Max content width 640 px so tablets stay readable.

| Screen | Route | Contents |
|---|---|---|
| Onboarding | `/welcome` | 3 slides: what you'll learn · education-only disclaimer (must tick "I understand" to continue) · pick starting level. Shown once. |
| Home Dashboard | `/` | Greeting + level badge and XP bar · streak card · "Continue learning" card · Daily Challenge card · 3 recommended lessons · quick grid (Paths, Dictionary, Simulations, Myth Busters) · disclaimer footer |
| Learn | `/learn` | Level segmented control (All / Beginner / Intermediate / Advanced) · overall progress · path cards with progress bars · link to Knowledge hub |
| Learning Path | `/path/:id` | Header (icon, title, tagline, level, progress ring, favorite star) · ordered lesson list with status (done / next / not started) · path quiz card with best score |
| Lesson | `/lesson/:id` | Level + minutes · title · content blocks · diagrams · example and analogy cards · checkpoint question · key takeaways · related terms chips · bookmark button · "Complete lesson" (+XP) · next lesson |
| Learning Paths list | `/paths` | All 15 paths, grouped by level |
| Dictionary | `/dictionary` | Search field · category chips · "Favorites only" toggle · A–Z list (term + short definition) |
| Term | `/term/:id` | Term · simple definition · detailed explanation · example card · related terms · favorite star |
| Practice hub | `/practice` | Daily challenge · Simulations grid · Quizzes link |
| Simulations | `/sims`, `/sim/:id` | Grid of 6 simulations with completion check; each simulation page has an intro, the interactive area, "what just happened" explanation, and "Mark as explored" |
| Quizzes | `/quizzes` | Mixed quizzes per level · path quizzes with best score |
| Quiz runner | `/quiz/:id` | One question per screen · progress bar · options · instant feedback with explanation · results screen with score, XP gained, review list, retry |
| Daily Challenge | `/daily` | Same runner with 3 date-seeded questions; locked once completed today with a countdown to tomorrow |
| Knowledge hub | `/knowledge`, `/knowledge/:section` | Six section cards; section pages as described in 2.5 |
| Achievements | `/achievements` | Earned / locked badges with unlock rules and dates |
| Bookmarks | `/bookmarks` | Bookmarked lessons and favorite terms (two tabs) |
| Learning Progress | `/progress` | Level card · stats grid · 14-day activity bar chart · per-path progress · quiz history · learning history timeline |
| You (profile) | `/me` | Level summary · links to Progress, Achievements, Bookmarks, Settings, About |
| Settings | `/settings` | Theme (System / Light / Dark) · text size · reduce motion · starting level · reset progress (confirm dialog) · about & disclaimer |
| About & Disclaimer | `/about` | Purpose, full disclaimer, privacy (no data leaves the device), version |

### Visual direction
- Fintech-inspired but calm: deep navy (`#0B1220`) dark theme, soft off-white light theme, indigo primary (`#5B6CFF`), teal accent (`#14B8A6`), amber for streaks.
- Deliberately **no** red/green price colors, no candlestick charts, no tickers, no "buy" language.
- Inter variable font, 16 px base (18 px in Large text mode), 1.6 line height for lessons.
- Rounded 16 px cards, 1 px hairline borders, subtle shadows in light mode only.
- Transitions: 150 ms color/opacity only; turned off with *Reduce motion* or the OS setting.

---

## 4. Navigation structure

```
Bottom tabs:  Home · Learn · Dictionary · Practice · You

Home ─┬─ Continue → Lesson
      ├─ Daily Challenge
      ├─ Recommended → Lesson
      └─ Quick grid → Paths / Dictionary / Simulations / Knowledge
Learn ─┬─ Path → Lesson → (next lesson | path quiz)
       └─ Knowledge hub → section
Dictionary → Term → related Term
Practice ─┬─ Daily Challenge
          ├─ Simulations → Simulation
          └─ Quizzes → Quiz runner → Results
You ─┬─ Progress · Achievements · Bookmarks · Settings · About
```

**Android back button** (via `@capacitor/app`): closes an open dialog → otherwise goes back in history → on a tab root other than Home, returns to Home → on Home, a second press within 2 s exits. Scroll position resets to top on navigation.

---

## 5. Local storage schemas

Key: `crypto-times:state` (with `crypto-times:state:backup`, the last good copy). Shape (`schemaVersion: 1`):

```ts
interface AppState {
  schemaVersion: 1;
  prefs: {
    theme: 'system' | 'light' | 'dark';
    textSize: 'normal' | 'large';
    reduceMotion: boolean;
    onboarded: boolean;
    disclaimerAcceptedAt: string | null;   // ISO
    startLevel: 'beginner' | 'intermediate' | 'advanced';
  };
  progress: {
    completedLessons: Record<LessonId, string>;   // ISO completion time
    checkpointsCorrect: LessonId[];                // first-try correct checkpoints
    lastLessonId: LessonId | null;
    lessonOpenedAt: Record<LessonId, string>;
    favoritePaths: PathId[];
  };
  quizzes: {
    attempts: { quizId; score; total; date }[];    // newest first, capped at 100
    best: Record<QuizId, { score; total; date }>;
    correctQuestionIds: QuestionId[];              // XP is awarded once per question
  };
  daily: { history: Record<'YYYY-MM-DD', { score; total }> };
  bookmarks: Record<LessonId, string>;
  favoriteTerms: Record<TermId, string>;
  simsCompleted: Record<SimId, string>;
  mythsRead: MythId[];
  streak: { current; longest; lastActiveDay: 'YYYY-MM-DD' | null; activeDays: string[] }; // last 90 days
  xp: { total: number; log: { at; amount; reason; ref }[] };   // log capped at 200
  achievements: Record<AchievementId, string>;     // unlock time
}
```

Reliability:
1. Every action writes the full state synchronously (state is small).
2. Before overwriting, the previous value is copied to the backup key.
3. On load: parse → validate → migrate. If the main copy is corrupt, the backup is used; if both fail, defaults are used and the corrupt text is kept under `crypto-times:state:corrupt` for diagnosis.
4. `schemaVersion` enables forward migrations; unknown fields are dropped, missing fields filled from defaults.
5. Learning progress is not sensitive, so Android Auto Backup stays **on** (`allowBackup="true"` plus `data_extraction_rules.xml` including the WebView storage), so progress survives a phone change.

---

## 6. Learning content structure

```ts
LearningPath { id, title, tagline, description, level, icon, color, lessons: Lesson[], quiz: Question[] }
Lesson { id, pathId, title, summary, level, minutes, blocks: Block[], takeaways: string[], terms: TermId[] }
Block = paragraph | heading | list | example{title,text} | analogy | callout{tone} | diagram{id,caption} | checkpoint{question}
Question { id, prompt, options[4], answer, explanation }
GlossaryTerm { id, term, aka?, category, short, detail, example, related: TermId[] }
Myth { id, myth, reality, detail } · HistoryEvent { year, date, title, text } · Innovation, Mistake, Scam { title, text, redFlags? }
```

Editorial rules: plain English at about a 9th-grade reading level; every lesson has at least one real-world example and a checkpoint; facts are stated with dates where they could age ("as of 2024"); no price figures except well-documented historical ones (e.g., 10,000 BTC for two pizzas in 2010); no named "coins to buy". Content integrity is checked by unit tests (unique IDs, valid answer indexes, all related terms and lesson term links resolve).

---

## 7. Quiz and gamification logic

**XP rules**

| Event | XP | Limit |
|---|---|---|
| Complete a lesson | 20 beginner · 30 intermediate · 40 advanced | Once per lesson |
| Checkpoint correct on first try | 5 | Once per lesson |
| Quiz question answered correctly | 10 | Once per question, ever (retakes improve scores, not XP) |
| Perfect quiz bonus | 20 | Once per quiz |
| Daily challenge completed | 15 + 5 per correct | Once per day |
| Simulation explored | 15 | Once per simulation |

**Knowledge levels:** Newcomer (0) → Curious Mind (100) → Explorer (250) → Learner (500) → Practitioner (900) → Analyst (1,400) → Scholar (2,000) → Mentor (2,800).

**Streak:** a day counts when the user completes a lesson, a quiz, the daily challenge or a simulation (local device date). Same day: unchanged. Yesterday → today: +1. Gap of 2+ days: reset to 1. Longest streak is kept.

**Quizzes:** options are shuffled with a seeded shuffle (seed = quiz id + attempt number), so retakes differ but each attempt is reproducible. Mixed-level quizzes draw 10 questions from all path quizzes of that level. **Daily challenge** picks 3 questions with a seed from the date, so everyone gets a stable set for the day.

**Achievements (20):** First Step, Getting Serious (5 lessons), Dedicated Learner (20), Graduate (all lessons), Path Finisher, Triple Path (3 paths), Quiz Rookie, Perfect Score, Quiz Master (5 perfect), Streak 3 / 7 / 30, Daily Habit (first daily), Daily Devotee (10 dailies), Simulation Starter, Chain Explorer (all sims), Myth Buster (all myths), Word Collector (10 favorite terms), Security Minded (Security path complete + its quiz ≥ 80%), Scholar (reach level 7).

**Recommendations:** (1) the next unfinished lesson in the last-opened path; (2) next unfinished lessons from favorite paths; (3) first unfinished lesson of paths at the user's starting level, then the next level up, in curriculum order. De-duplicated, max 3.

---

## 8. Android & Capacitor compatibility

- `appId: com.cryptotimes.learn`, `appName: Crypto Times`, `webDir: dist`, no `server.url` (bundled assets only).
- Manifest: `INTERNET` permission removed with `tools:node="remove"`; `launchMode="singleTask"`; `adjustResize`.
- Edge-to-edge with Capacitor 8 SystemBars (`insetsHandling: 'css'`); the UI pads with `env(safe-area-inset-*)`; status bar icon style follows the theme.
- Splash: Android 12+ SplashScreen API via Capacitor theme, `launchAutoHide: false`, hidden by the app after first render (no white flash).
- Adaptive launcher icons and splash images generated from `assets/`.
- Hardware back button as described in §4.
- Performance on low-end devices: no heavy libraries, content in a separate chunk, mining simulation runs in time-sliced batches (never blocks the UI thread for more than ~12 ms), `content-visibility` for long lists, no large images (SVG only).
- minSdk 24 (Android 7.0, Capacitor 8 default), target/compile SDK 36.

---

## 9. Testing requirements

| Type | Scope |
|---|---|
| Unit (Vitest, 25 tests) | storage load/save/migrate/corruption fallback; XP rules; streak transitions across days; level thresholds; achievement unlocks; recommendations; seeded shuffle; SHA-256 against known vectors; content integrity (unique IDs, valid answers, links resolve) |
| Type checks | `tsc -b` strict, no unused code |
| Browser smoke test (`scripts/smoke-test.mjs`, 36 checks) | Headless Chrome walk-through of every route at 360×740 in dark and light themes: onboarding, lesson completion and XP, persistence after reload, search, favorites, quiz, daily lock, all 6 simulations, reset dialog, no horizontal overflow, zero console errors, zero external requests; saves screenshots |
| Manual device test | Android 8, 11, 14 devices or emulators: install, onboarding, kill and reopen (data persists), back button paths, airplane mode, large font, rotate, dark/light system switch |
| Accessibility | Tap targets ≥ 44 px, contrast AA, labels on icon buttons, works with TalkBack basic navigation |

---

## 10. Google Play Store deployment readiness

- **Signed App Bundle** (`.aab`) from Android Studio with an upload keystore; enrol in Play App Signing.
- **Version:** `versionCode 1`, `versionName "1.0.0"`; bump `versionCode` every upload.
- **Target API:** Play requires target API 35+ for new apps (from Aug 2025); project targets 36.
- **Data safety form:** "No data collected, no data shared." No network permission.
- **Content rating:** Everyone (educational, no user content, no purchases).
- **Category:** Education. **Policy note:** Play's *Financial Services* policy covers apps offering crypto exchange/wallet features; this app has none, and its listing should say so plainly ("Educational app. No trading, no wallets, no investment advice.").
- **Store listing assets:** 512×512 icon, 1024×500 feature graphic, 4–8 phone screenshots (the smoke test produces them), short description (80 chars), full description (4,000 chars) with the disclaimer.
- **Privacy policy URL:** required by Play; a simple page stating no data is collected (template in README).
- **Pre-launch report:** run Play's automated tests on the internal testing track before production.
