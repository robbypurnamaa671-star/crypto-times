import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router';
import { AppStoreProvider, useStore } from '@/state/AppStore';
import { AndroidBackHandler, BottomNav, ScrollToTop, Toasts, useApplyPrefs } from '@/components/layout';
import Home from '@/pages/Home';
import Onboarding from '@/pages/Onboarding';
import { Learn, PathsList, PathDetail } from '@/pages/Learn';
import LessonPage from '@/pages/Lesson';
import { Dictionary, TermPage } from '@/pages/Dictionary';
import { Practice, SimsList, SimPage } from '@/pages/Practice';
import { QuizList, QuizPage, DailyPage } from '@/pages/Quiz';
import { KnowledgeHub, KnowledgeSection } from '@/pages/Knowledge';
import { Me, ProgressPage, AchievementsPage, BookmarksPage } from '@/pages/Me';
import { SettingsPage, AboutPage } from '@/pages/Settings';
import NotFound from '@/pages/NotFound';

/** Focused screens hide the bottom bar so content has the full height. */
const FOCUS = /^\/(lesson|quiz|daily|welcome)/;

function Shell() {
  const { state } = useStore();
  const { pathname } = useLocation();
  useApplyPrefs();
  if (!state.prefs.onboarded && pathname !== '/welcome') return <Navigate to="/welcome" replace />;
  const showNav = !FOCUS.test(pathname);
  return (
    <>
      <ScrollToTop />
      <AndroidBackHandler />
      <Toasts />
      <div className={showNav ? 'pb-[calc(4rem+env(safe-area-inset-bottom,0px))]' : 'pb-safe'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/welcome" element={<Onboarding />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/paths" element={<PathsList />} />
          <Route path="/path/:id" element={<PathDetail />} />
          <Route path="/lesson/:id" element={<LessonPage />} />
          <Route path="/dictionary" element={<Dictionary />} />
          <Route path="/term/:id" element={<TermPage />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/sims" element={<SimsList />} />
          <Route path="/sim/:id" element={<SimPage />} />
          <Route path="/quizzes" element={<QuizList />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
          <Route path="/daily" element={<DailyPage />} />
          <Route path="/knowledge" element={<KnowledgeHub />} />
          <Route path="/knowledge/:section" element={<KnowledgeSection />} />
          <Route path="/me" element={<Me />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {showNav && <BottomNav />}
    </>
  );
}

export default function App() {
  return (
    <AppStoreProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </AppStoreProvider>
  );
}
