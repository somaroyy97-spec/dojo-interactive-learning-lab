import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Play,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type { LabProgressState, ProgramDef, SubjectId } from './types/lab';
import { SUBJECTS, getSubjectById } from './data/subjects';
import {
  ALL_PROGRAMS,
  IMPLEMENTED_PROGRAMS,
  getAdjacentPrograms,
  getImplementedProgramsBySubject,
  getProgramById,
  getProgramsBySubject,
  isProgramImplemented,
} from './labs/registry';
import {
  clearAllProgress,
  loadProgress,
  markProgramCompleted,
  recordProgramVisit,
  toggleFavoriteProgram,
} from './lib/storage';
import {
  loadSettings,
  updateSettings,
  type AppSettingsState,
  type MotionPreference,
} from './lib/settings';
import { MOTION_DURATIONS, MOTION_EASINGS, useMotionState } from './lib/motion';
import { useOnlineStatus, usePWAInstall, useServiceWorkerUpdate } from './lib/pwa';
import { BrandSplash } from './components/BrandSplash';
import { AppShell } from './components/AppShell';
import type { PrimaryNavDestination } from './components/DesktopNavigation';
import type { DrawerInfoDestination } from './components/HamburgerMenu';
import { CinematicHero } from './components/CinematicHero';
import { SubjectCard } from './components/SubjectCard';
import { HomeAlgorithmDemo } from './components/HomeAlgorithmDemo';
import { InstallHelpModal } from './components/InstallHelpModal';
import { GlassButton, LiquidGlass, ProgressBar, SkeletonLoader } from './components/LiquidGlass';

// Code-split secondary views so initial homepage JS remains lean and SQLite WASM stays lazy
const StoryExperience = lazy(() =>
  import('./components/StoryExperience').then((m) => ({ default: m.StoryExperience }))
);
const LabsOverviewView = lazy(() =>
  import('./components/LabsOverviewView').then((m) => ({ default: m.LabsOverviewView }))
);
const ChapterLibraryView = lazy(() =>
  import('./components/ChapterLibraryView').then((m) => ({ default: m.ChapterLibraryView }))
);
const ExperimentWorkspace = lazy(() =>
  import('./components/ExperimentWorkspace').then((m) => ({ default: m.ExperimentWorkspace }))
);
const ProgressDashboard = lazy(() =>
  import('./components/ProgressDashboard').then((m) => ({ default: m.ProgressDashboard }))
);
const SettingsPanel = lazy(() =>
  import('./components/SettingsPanel').then((m) => ({ default: m.SettingsPanel }))
);
const InfoPages = lazy(() =>
  import('./components/InfoPages').then((m) => ({ default: m.InfoPages }))
);

type RouteState =
  | { view: 'home' }
  | { view: 'labs' }
  | { view: 'story' }
  | { view: 'subject'; subjectId: SubjectId }
  | { view: 'program'; subjectId: SubjectId; programId: string }
  | { view: 'progress'; focus: 'overview' | 'favorites' }
  | { view: 'settings' }
  | { view: 'info'; page: DrawerInfoDestination };

function parseHashRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { view: 'home' };

  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'labs') return { view: 'labs' };
  if (parts[0] === 'story') return { view: 'story' };
  if (parts[0] === 'settings') return { view: 'settings' };
  if (parts[0] === 'progress') {
    return {
      view: 'progress',
      focus: parts[1] === 'favorites' ? 'favorites' : 'overview',
    };
  }
  if (parts[0] === 'info') {
    if (parts[1] === 'references') return { view: 'info', page: 'academic-references' };
    if (parts[1] === 'about') return { view: 'info', page: 'about-dojo' };
    return { view: 'info', page: 'about-creator' };
  }
  if (parts[0] === 'subject' && parts[1]) {
    const subj = getSubjectById(parts[1]);
    if (subj) {
      if (parts[2]) {
        const prog = getProgramById(parts[2]);
        if (prog && prog.subjectId === subj.id) {
          return { view: 'program', subjectId: subj.id, programId: prog.id };
        }
      }
      return { view: 'subject', subjectId: subj.id };
    }
  }
  return { view: 'home' };
}

function setHash(targetHash: string) {
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  }
}

function shouldBypassInitialSplash(initialRoute: RouteState): boolean {
  if (initialRoute.view !== 'home') return true;
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1' || params.get('skipIntro') === '1';
}

const VERIFIED_CREATOR_FACTS = [
  'BCA student at Brainware University',
  'International Karate Medalist',
  'State Champion',
  '1st Dan Black Belt',
  'District Karate Judge',
];

export default function App() {
  const initialRoute = parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '');
  const [route, setRoute] = useState<RouteState>(initialRoute);
  const [progress, setProgress] = useState<LabProgressState>(() => loadProgress());
  const [settings, setSettings] = useState<AppSettingsState>(() => loadSettings());

  const [splashVisible, setSplashVisible] = useState<boolean>(
    () => !shouldBypassInitialSplash(initialRoute)
  );
  const [splashMode, setSplashMode] = useState<'full' | 'minimal'>('full');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [installHelpOpen, setInstallHelpOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const searchButtonRef = useRef<HTMLButtonElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const { reducedMotion } = useMotionState(settings.motionPreference);
  const pwaInstall = usePWAInstall();
  const { updateReady, applyUpdate } = useServiceWorkerUpdate();
  const isOnline = useOnlineStatus();

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      setDrawerOpen(false);
      setSearchOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Record visited program without ever auto-crediting completion
  useEffect(() => {
    if (route.view === 'program') {
      setProgress((prev) => recordProgramVisit(prev, route.programId));
    }
  }, [route]);

  // Global keyboard shortcut (Ctrl+K / Cmd+K) opens Global Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (splashVisible) return;
        e.preventDefault();
        setDrawerOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [splashVisible]);

  const handleSplashComplete = useCallback(() => {
    setSplashVisible(false);
    setSettings((prev) => (prev.hasSeenIntro ? prev : updateSettings(prev, { hasSeenIntro: true })));
  }, []);

  const handleReplayIntro = useCallback(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
    setSplashMode('full');
    setSplashVisible(true);
  }, []);

  const navigateHome = useCallback(() => {
    setRoute({ view: 'home' });
    setHash('#/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateLabs = useCallback(() => {
    setRoute({ view: 'labs' });
    setHash('#/labs');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateStory = useCallback(() => {
    setRoute({ view: 'story' });
    setHash('#/story');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateSubject = useCallback((subjectId: SubjectId) => {
    setRoute({ view: 'subject', subjectId });
    setHash(`#/subject/${subjectId}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateProgram = useCallback((program: ProgramDef) => {
    setRoute({ view: 'program', subjectId: program.subjectId, programId: program.id });
    setHash(`#/subject/${program.subjectId}/${program.id}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateProgress = useCallback((focus: 'overview' | 'favorites' = 'overview') => {
    setRoute({ view: 'progress', focus });
    setHash(focus === 'favorites' ? '#/progress/favorites' : '#/progress');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateSettings = useCallback(() => {
    setRoute({ view: 'settings' });
    setHash('#/settings');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateInfo = useCallback((page: DrawerInfoDestination) => {
    setRoute({ view: 'info', page });
    const slug =
      page === 'academic-references'
        ? 'references'
        : page === 'about-dojo'
          ? 'about'
          : 'creator';
    setHash(`#/info/${slug}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleEnterLabFromHero = useCallback(() => {
    const el = document.getElementById('labs-section');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      navigateLabs();
    }
  }, [reducedMotion, navigateLabs]);

  const handleInstallClick = async () => {
    if (pwaInstall.canPromptNative) {
      const accepted = await pwaInstall.installNative();
      if (accepted) {
        notify('DOJO installation started.');
      } else {
        setInstallHelpOpen(true);
      }
    } else {
      setInstallHelpOpen(true);
    }
  };

  const handleToggleFavorite = useCallback(
    (programId: string) => {
      setProgress((prev) => {
        const wasFav = prev.favoriteIds.includes(programId);
        notify(wasFav ? 'Removed from saved programs.' : 'Saved to favorites.');
        return toggleFavoriteProgram(prev, programId);
      });
    },
    [notify]
  );

  const handleMarkCompleted = useCallback((programId: string) => {
    setProgress((prev) => markProgramCompleted(prev, programId));
  }, []);

  const handleResetAllProgress = useCallback(() => {
    setProgress(clearAllProgress());
    notify('Local learning progress cleared.');
  }, [notify]);

  const handleChangeMotionPreference = useCallback(
    (pref: MotionPreference) => {
      setSettings((prev) => updateSettings(prev, { motionPreference: pref }));
      notify(`Motion preference set to ${pref}.`);
    },
    [notify]
  );

  const handleToggleCompactView = useCallback(() => {
    setSettings((prev) => updateSettings(prev, { libraryCompactView: !prev.libraryCompactView }));
  }, []);

  const recentPrograms = useMemo(
    () =>
      progress.recentProgramIds
        .map((id) => getProgramById(id))
        .filter((p): p is ProgramDef => Boolean(p)),
    [progress.recentProgramIds]
  );

  const activeNavDestination: PrimaryNavDestination =
    route.view === 'home'
      ? 'home'
      : route.view === 'story'
        ? 'story'
        : route.view === 'progress'
          ? 'progress'
          : route.view === 'labs' || route.view === 'subject' || route.view === 'program'
            ? 'labs'
            : 'more';

  const activeRouteKey =
    route.view === 'progress'
      ? route.focus === 'favorites'
        ? 'favorites'
        : 'progress'
      : route.view === 'subject' || route.view === 'program'
        ? `subject-${route.subjectId}`
        : route.view === 'info'
          ? route.page
          : route.view;

  const activeSubject =
    route.view === 'subject' || route.view === 'program'
      ? getSubjectById(route.subjectId)
      : undefined;
  const activeProgram = route.view === 'program' ? getProgramById(route.programId) : undefined;
  const adjacent = activeProgram
    ? getAdjacentPrograms(activeProgram.id)
    : { previous: null, next: null };

  const routeTransitionKey =
    route.view === 'subject'
      ? `subject-${route.subjectId}`
      : route.view === 'program'
        ? `program-${route.programId}`
        : route.view === 'info'
          ? `info-${route.page}`
          : route.view === 'progress'
            ? `progress-${route.focus}`
            : route.view;

  const totalCompleted = progress.completedIds.filter((id) => {
    const prog = getProgramById(id);
    return prog ? isProgramImplemented(prog) : false;
  }).length;
  const overallPct =
    IMPLEMENTED_PROGRAMS.length > 0
      ? Math.round((totalCompleted / IMPLEMENTED_PROGRAMS.length) * 100)
      : 0;
  const bubbleSortProgram = getProgramById('dsa-bubble-sort');

  return (
    <div className="flex min-h-screen flex-col bg-[#0d1013] text-[#f5f0e5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-[#ff5138] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#080a0c]"
      >
        Skip to main content
      </a>

      {/* Branded Opening Sequence (never blocks deep links or ?autostart=1) */}
      <BrandSplash
        visible={splashVisible}
        mode={splashMode}
        reducedMotion={reducedMotion}
        onComplete={handleSplashComplete}
      />

      {/* Persistent Global AppShell (DesktopNavigation, MobileHeader, MobileBottomNavigation, HamburgerMenu, GlobalSearch, MainContent) */}
      <AppShell
        activeDestination={activeNavDestination}
        activeRouteKey={activeRouteKey}
        drawerOpen={drawerOpen}
        searchOpen={searchOpen}
        reducedMotion={reducedMotion}
        isOnline={isOnline}
        updateReady={updateReady}
        isStandalone={pwaInstall.isStandalone}
        canPromptNative={pwaInstall.canPromptNative}
        completedIds={progress.completedIds}
        favoriteCount={progress.favoriteIds.length}
        recentPrograms={recentPrograms}
        menuButtonRef={menuButtonRef}
        searchButtonRef={searchButtonRef}
        onApplyUpdate={applyUpdate}
        onToggleDrawer={() => {
          setSearchOpen(false);
          setDrawerOpen((prev) => !prev);
        }}
        onCloseDrawer={() => setDrawerOpen(false)}
        onOpenSearch={() => {
          setDrawerOpen(false);
          setSearchOpen(true);
        }}
        onCloseSearch={() => setSearchOpen(false)}
        onNavigateHome={navigateHome}
        onNavigateLabs={navigateLabs}
        onNavigateStory={navigateStory}
        onNavigateProgress={() => navigateProgress('overview')}
        onNavigateFavorites={() => navigateProgress('favorites')}
        onNavigateSettings={navigateSettings}
        onSelectSubject={navigateSubject}
        onOpenInfoPage={navigateInfo}
        onOpenProgram={navigateProgram}
        onInstallClick={() => void handleInstallClick()}
        onReplayIntro={handleReplayIntro}
      >
        <motion.div
          key={routeTransitionKey}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION_DURATIONS.page, ease: MOTION_EASINGS.editorial }}
        >
            {route.view === 'home' && (
              <main className="dojo-page-bottom-pad">
                {/* 1. Cinematic Hero */}
                <CinematicHero
                  reducedMotion={reducedMotion}
                  onEnterLab={handleEnterLabFromHero}
                  onDiscoverStory={navigateStory}
                />

                {/* 2. Subject Laboratories */}
                <section
                  id="labs-section"
                  aria-labelledby="home-labs-heading"
                  className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
                        Curriculum Laboratories · {SUBJECTS.length} Subjects ·{' '}
                        {IMPLEMENTED_PROGRAMS.length} Interactive Assignments
                      </div>
                      <h2
                        id="home-labs-heading"
                        className="mt-2 font-serif text-3xl leading-tight text-[#f5f0e5] sm:text-4xl"
                      >
                        Practice every manual experiment hands-on.
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={navigateLabs}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#a39e95] transition-colors hover:text-[#ff5138]"
                    >
                      <span>Search all {ALL_PROGRAMS.length} assignments</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {SUBJECTS.map((subject, idx) => {
                      const items = getProgramsBySubject(subject.id);
                      const implementedItems = getImplementedProgramsBySubject(subject.id);
                      const done = implementedItems.filter((p) =>
                        progress.completedIds.includes(p.id)
                      ).length;
                      return (
                        <SubjectCard
                          key={subject.id}
                          subject={subject}
                          programCount={items.length}
                          implementedCount={implementedItems.length}
                          completedCount={done}
                          index={idx}
                          reducedMotion={reducedMotion}
                          onSelect={navigateSubject}
                        />
                      );
                    })}
                  </div>
                </section>

                {/* 3. Continue Learning (shown when user has real progress or recent history) */}
                {(recentPrograms.length > 0 || totalCompleted > 0) && (
                  <section
                    aria-labelledby="continue-learning-heading"
                    className="mx-auto max-w-6xl px-4 pb-6 sm:px-6 lg:px-8"
                  >
                    <div className="rounded-2xl border border-[#ff5138]/28 bg-[#14181c] p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="max-w-xl">
                          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#ff5138]">
                            Continue Learning
                          </div>
                          <h2
                            id="continue-learning-heading"
                            className="mt-1 font-serif text-2xl text-[#f5f0e5] sm:text-3xl"
                          >
                            {recentPrograms[0]
                              ? `Resume ${recentPrograms[0].title}`
                              : `${totalCompleted} of ${IMPLEMENTED_PROGRAMS.length} interactive labs completed`}
                          </h2>
                          <div className="mt-3 max-w-xs">
                            <div className="mb-1.5 flex justify-between font-mono text-xs text-[#a39e95]">
                              <span>Interactive Mastery</span>
                              <span className="text-[#f5f0e5]">
                                {totalCompleted}/{IMPLEMENTED_PROGRAMS.length} ({overallPct}%)
                              </span>
                            </div>
                            <ProgressBar
                              value={overallPct}
                              label="Overall progress"
                              reducedMotion={reducedMotion}
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {recentPrograms[0] && (
                            <GlassButton
                              tone="vermilion"
                              size="sm"
                              type="button"
                              onClick={() => navigateProgram(recentPrograms[0])}
                            >
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Resume lab</span>
                            </GlassButton>
                          )}
                          <GlassButton
                            tone="glass"
                            size="sm"
                            type="button"
                            onClick={() => navigateProgress('overview')}
                          >
                            <span>View full ledger</span>
                          </GlassButton>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* 4. Interactive Algorithm Demo */}
                <HomeAlgorithmDemo
                  reducedMotion={reducedMotion}
                  onOpenFullDsaLab={() => {
                    if (bubbleSortProgram) navigateProgram(bubbleSortProgram);
                    else navigateSubject('dsa');
                  }}
                />

                {/* 5. Creator & Project Introduction (verified facts only) */}
                <section
                  aria-labelledby="creator-intro-heading"
                  className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
                >
                  <div className="grid gap-6 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                      <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
                        Built by Soma Roy
                      </div>
                      <h2
                        id="creator-intro-heading"
                        className="mt-2 font-serif text-3xl leading-tight text-[#f5f0e5] sm:text-4xl"
                      >
                        Where martial arts discipline meets computer science rigor.
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#cfc8ba]">
                        DOJO brings the repeatable clarity of karate kata to undergraduate software
                        engineering—turning static BCA lab manuals into interactive experiments,
                        step-by-step traces, and local SQLite workspaces.
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <GlassButton tone="vermilion" size="sm" type="button" onClick={navigateStory}>
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Read the 5-Chapter Story</span>
                        </GlassButton>
                        <a
                          href="https://github.com/somaroyy97-spec"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#0d1013] px-4 py-1.5 font-mono text-xs text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
                        >
                          <span>GitHub</span>
                          <ExternalLink className="h-3 w-3 text-[#ff5138]" aria-hidden="true" />
                        </a>
                        <a
                          href="https://www.linkedin.com/in/soma-roy009/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#0d1013] px-4 py-1.5 font-mono text-xs text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
                        >
                          <span>LinkedIn</span>
                          <ExternalLink className="h-3 w-3 text-[#ff5138]" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-5 lg:col-span-5">
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a39e95]">
                        Creator Profile · Verified
                      </div>
                      <ul className="mt-3 space-y-2 text-sm text-[#f5f0e5]">
                        {VERIFIED_CREATOR_FACTS.map((fact) => (
                          <li key={fact} className="flex items-center gap-2.5">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5138]"
                              aria-hidden="true"
                            />
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>

                {/* 6. PWA Installation & Offline Readiness */}
                <section
                  aria-labelledby="pwa-readiness-heading"
                  className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-6">
                    <div className="max-w-xl">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#ff5138]">
                        {isOnline ? (
                          <Wifi className="h-3.5 w-3.5 text-[#4ade80]" aria-hidden="true" />
                        ) : (
                          <WifiOff className="h-3.5 w-3.5 text-[#fbbf24]" aria-hidden="true" />
                        )}
                        <span>Installable Local-First PWA</span>
                      </div>
                      <h2
                        id="pwa-readiness-heading"
                        className="mt-1.5 font-serif text-2xl text-[#f5f0e5] sm:text-3xl"
                      >
                        Study without a server, login, or network dependency.
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#a39e95]">
                        All fonts, {IMPLEMENTED_PROGRAMS.length} interactive labs and Web
                        Development playgrounds (including local jQuery &amp; Bootstrap 5), and the
                        sql.js WebAssembly engine bundle directly with DOJO. Production HTTPS builds
                        precache assets automatically for offline use.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {pwaInstall.isStandalone ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/40 bg-[#4ade80]/10 px-4 py-2 font-mono text-xs text-[#4ade80]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Installed
                        </span>
                      ) : (
                        <GlassButton
                          tone="vermilion"
                          size="sm"
                          type="button"
                          onClick={() => void handleInstallClick()}
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{pwaInstall.canPromptNative ? 'Install DOJO' : 'Install Guide'}</span>
                        </GlassButton>
                      )}
                      <GlassButton tone="glass" size="sm" type="button" onClick={navigateSettings}>
                        <span>Offline &amp; Motion Settings</span>
                      </GlassButton>
                    </div>
                  </div>
                </section>
              </main>
            )}

            {route.view === 'labs' && (
              <Suspense fallback={<SkeletonLoader variant="library" />}>
                <LabsOverviewView
                  progress={progress}
                  reducedMotion={reducedMotion}
                  onSelectSubject={navigateSubject}
                  onOpenProgram={navigateProgram}
                />
              </Suspense>
            )}

            {route.view === 'story' && (
              <Suspense fallback={<SkeletonLoader variant="story" />}>
                <StoryExperience
                  reducedMotion={reducedMotion}
                  onStartPracticing={navigateLabs}
                  onSkipToHome={navigateHome}
                />
              </Suspense>
            )}

            {route.view === 'subject' && activeSubject && (
              <Suspense fallback={<SkeletonLoader variant="library" />}>
                <ChapterLibraryView
                  subject={activeSubject}
                  programs={getProgramsBySubject(activeSubject.id)}
                  progress={progress}
                  compactView={settings.libraryCompactView}
                  reducedMotion={reducedMotion}
                  onBack={navigateLabs}
                  onSelectProgram={navigateProgram}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompactView={handleToggleCompactView}
                />
              </Suspense>
            )}

            {route.view === 'program' && activeSubject && activeProgram && (
              <Suspense fallback={<SkeletonLoader variant="workspace" />}>
                <ExperimentWorkspace
                  subject={activeSubject}
                  subjectPrograms={getProgramsBySubject(activeSubject.id)}
                  program={activeProgram}
                  previousProgram={adjacent.previous}
                  nextProgram={adjacent.next}
                  completedIds={progress.completedIds}
                  isCompleted={progress.completedIds.includes(activeProgram.id)}
                  isFavorite={progress.favoriteIds.includes(activeProgram.id)}
                  reducedMotion={reducedMotion}
                  onBackToSubject={() => navigateSubject(activeSubject.id)}
                  onSelectProgram={navigateProgram}
                  onToggleFavorite={handleToggleFavorite}
                  onMarkCompleted={handleMarkCompleted}
                  onNotify={notify}
                />
              </Suspense>
            )}

            {route.view === 'progress' && (
              <Suspense fallback={<SkeletonLoader variant="library" />}>
                <ProgressDashboard
                  progress={progress}
                  initialFocus={route.focus}
                  reducedMotion={reducedMotion}
                  onBackHome={navigateHome}
                  onSelectSubject={navigateSubject}
                  onOpenProgram={navigateProgram}
                  onResetAllProgress={handleResetAllProgress}
                />
              </Suspense>
            )}

            {route.view === 'settings' && (
              <Suspense fallback={<SkeletonLoader variant="library" />}>
                <SettingsPanel
                  settings={settings}
                  reducedMotion={reducedMotion}
                  isOnline={isOnline}
                  isStandalone={pwaInstall.isStandalone}
                  canPromptNative={pwaInstall.canPromptNative}
                  completedCount={totalCompleted}
                  onBackHome={navigateHome}
                  onChangeMotionPreference={handleChangeMotionPreference}
                  onReplayIntro={handleReplayIntro}
                  onInstallClick={() => void handleInstallClick()}
                  onClearProgress={handleResetAllProgress}
                />
              </Suspense>
            )}

            {route.view === 'info' && (
              <Suspense fallback={<SkeletonLoader variant="library" />}>
                <InfoPages
                  page={route.page}
                  onBackHome={navigateHome}
                  onOpenStory={navigateStory}
                  onOpenLabs={navigateLabs}
                />
              </Suspense>
            )}
          </motion.div>
      </AppShell>

      <InstallHelpModal
        isOpen={installHelpOpen}
        isIOS={pwaInstall.isIOS}
        onClose={() => setInstallHelpOpen(false)}
      />

      {/* Lightweight Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 md:bottom-6"
          >
            <LiquidGlass
              variant="strong"
              shape="capsule"
              className="px-4 py-2 font-mono text-xs text-[#f5f0e5]"
            >
              {toastMessage}
            </LiquidGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
