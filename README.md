# Crypto Times: Learn Crypto Fundamentals

An offline-first Android app that teaches cryptocurrency and blockchain fundamentals to complete beginners: a compact crypto university in your pocket. Built with React, TypeScript, Vite, Tailwind CSS and Capacitor.

> **Education only.** No trading, no wallet connections, no deposits or withdrawals, no prices, no predictions, no investment advice. The app makes no network requests and the Android build has no `INTERNET` permission.

The full product and technical blueprint is in **[BLUEPRINT.md](BLUEPRINT.md)**.

## What's inside

| | |
|---|---|
| Learning Academy | 15 learning paths · 45 lessons (beginner → advanced) · 12 theme-aware diagrams · real-world examples · a checkpoint question in every lesson |
| Quizzes | 90 path-quiz questions, 3 mixed-level quizzes, a daily 3-question challenge |
| Crypto Dictionary | 130 searchable terms with simple definition, detailed explanation, example and related terms; favorites |
| Blockchain Explorer | 6 interactive simulations: Transaction Journey, Chain of Blocks (real SHA-256), Mining Lab, Wallet & Network, Keys & Signatures, Consensus Arena |
| Knowledge & Myth Busters | 12 myths, a 2008–2024 history timeline, famous innovations, beginner mistakes, scams with red flags, speculation vs research |
| Gamification | XP, 8 knowledge levels, daily streaks, 20 badges, quiz best scores (learning-only, no monetary value) |
| Dashboard | Level & XP, streak, continue learning, recommendations, favorite topics, 14-day activity chart, learning history |
| Other | Bookmarks, dark/light/system theme, large text, reduce motion, reset progress, Android back button, splash, edge-to-edge |

## Requirements

| Tool | Version |
|---|---|
| Node.js | 22.12 or newer (Capacitor 8 CLI needs ≥ 22) |
| npm | 10+ |
| Android Studio | Recent stable with Android SDK 36 and JDK 21 (bundled with Android Studio) |

## Run in the browser

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # 25 unit tests (Vitest)
npm run build        # type-check + production build into dist/
```

Optional browser smoke test (needs Chrome installed):

```bash
npm run build && npx vite preview --port 4173 &
node scripts/smoke-test.mjs              # dark theme, screenshots in e2e-output/dark
THEME=light node scripts/smoke-test.mjs  # light theme
```

## Build the Android app

The `android/` project is already generated and synced.

```bash
npm install
npm run build
npx cap sync android     # copies dist/ into the Android project
npx cap open android     # opens Android Studio
```

In Android Studio:

1. Wait for Gradle sync (the first time downloads Gradle and the Android libraries).
2. Plug in a phone with USB debugging on, or start an emulator, and press **Run ▶**.
3. For the Play Store: **Build → Generate Signed App Bundle / APK… → Android App Bundle**, create or choose an upload keystore, build `release`. Keep the keystore safe; every future update needs it.

After any web code change: `npm run build && npx cap sync android`.

Android configuration already applied:

- `appId` `com.cryptotimes.learn`, name "Crypto Times", `versionName 1.0.0`, `versionCode 1`, minSdk 24, target/compile SDK 36.
- `INTERNET` permission removed with `tools:node="remove"`; the bundled app is served locally by Capacitor.
- Android 12+ SplashScreen API with light and dark backgrounds; the app hides the splash after its first frame.
- Adaptive launcher icons and splash images generated from `assets/` (`npx @capacitor/assets generate --android`).
- Edge-to-edge with safe-area insets; status bar icons follow the app theme.
- Back button: closes a dialog → goes back → tab root returns Home → on Home, press twice to exit.
- Auto Backup includes WebView storage, so learning progress moves to a new phone.

## Project structure

```
src/
  content/        Learning content as typed data: paths/*.ts (lessons + quizzes), glossary-*.ts, knowledge.ts
  lib/            storage.ts (versioned localStorage + backup), gamification.ts (XP, levels, streaks, badges),
                  recommend.ts, quiz.ts (seeded shuffle, daily picks), sha256.ts, date.ts, random.ts
  state/          AppStore.tsx: React context, actions, achievements and toasts
  components/     ui.tsx primitives, layout.tsx (top bar, bottom nav, back handler, theme), Diagram.tsx, icons.tsx
  sims/           The six simulations (lazy-loaded)
  pages/          Home, Onboarding, Learn, Lesson, Dictionary, Practice, Quiz, Knowledge, Me, Settings
  __tests__/      Unit tests
assets/           Icon and splash sources
store/            Play Store icon (512×512) and feature graphic (1024×500)
scripts/          smoke-test.mjs
android/          Capacitor Android project
```

### Adding content

Add a lesson by appending to a path in `src/content/paths/*.ts` with the `lesson()` helper. Blocks: `p`, `h`, `list`, `example`, `analogy`, `info`, `warn`, `diagram`, `checkpoint`. Run `npm test`: the content tests check unique ids, valid answers, that every lesson has an example and a checkpoint, and that every linked term exists.

## Play Store checklist

- Category **Education**, content rating **Everyone**.
- Data safety: **No data collected, no data shared**.
- Listing text should state plainly: "Educational app. No trading, no wallets, no investment advice."
- A privacy policy URL is required. A one-paragraph policy is enough, for example: *"Crypto Times does not collect, store on servers, or share any personal data. All learning progress is stored only on your device. The app has no internet access, analytics, ads or accounts."*
- Upload the screenshots from the smoke test plus `store/` graphics.
- Use the internal testing track and review the pre-launch report before production.

## Licence notes

Inter typeface © The Inter Project Authors, SIL Open Font License 1.1. Icons: Lucide (ISC).
