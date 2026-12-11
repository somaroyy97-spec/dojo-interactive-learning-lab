import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BarChart3,
  BookOpen,
  Clock,
  Download,
  ExternalLink,
  Home,
  Info,
  RotateCcw,
  Settings,
  Star,
  User,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import type { ProgramDef, SubjectId } from '../types/lab';
import { SUBJECTS, getSubjectById } from '../data/subjects';
import { MOTION_SPRINGS } from '../lib/motion';
import { DojoLogoMark } from './BrandMark';

export type DrawerInfoDestination = 'about-creator' | 'academic-references' | 'about-dojo';

interface HamburgerMenuProps {
  isOpen: boolean;
  activeRouteKey: string;
  reducedMotion: boolean;
  isOnline: boolean;
  isStandalone: boolean;
  canPromptNative?: boolean;
  favoriteCount: number;
  recentPrograms: ProgramDef[];
  onClose: () => void;
  onNavigateHome: () => void;
  onNavigateLabs: () => void;
  onNavigateStory: () => void;
  onNavigateProgress: () => void;
  onNavigateFavorites: () => void;
  onNavigateSettings: () => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenInfoPage: (page: DrawerInfoDestination) => void;
  onOpenProgram: (program: ProgramDef) => void;
  onInstallClick: () => void;
  onReplayIntro: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

const GITHUB_URL = 'https://github.com/somaroyy97-spec';
const LINKEDIN_URL = 'https://www.linkedin.com/in/soma-roy009/';

export const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  isOpen,
  activeRouteKey,
  reducedMotion,
  isOnline,
  isStandalone,
  canPromptNative = false,
  favoriteCount,
  recentPrograms,
  onClose,
  onNavigateHome,
  onNavigateLabs,
  onNavigateStory,
  onNavigateProgress,
  onNavigateFavorites,
  onNavigateSettings,
  onSelectSubject,
  onOpenInfoPage,
  onOpenProgram,
  onInstallClick,
  onReplayIntro,
  returnFocusRef,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const focusable = panelRef.current?.querySelector<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  const runAndClose = (fn: () => void) => {
    onClose();
    fn();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="dojo-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="DOJO navigation menu"
          className="fixed inset-0 z-50 flex items-end justify-center md:items-start md:px-6 md:pt-20"
        >
          {/* Backdrop click dismissal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.08 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080a0c]/75"
            aria-hidden="true"
          />

          {/* Responsive Glass Panel (Desktop floating panel / Mobile bottom sheet) */}
          <motion.div
            ref={panelRef}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            transition={reducedMotion ? { duration: 0.1 } : MOTION_SPRINGS.drawer}
            className="dojo-liquid-glass-strong relative z-10 max-h-[86vh] w-full overflow-y-auto rounded-t-3xl p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 md:max-h-[82vh] md:max-w-4xl md:rounded-3xl"
          >
            {/* Mobile sheet handle */}
            <div
              className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#f5f0e5]/20 md:hidden"
              aria-hidden="true"
            />

            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#f5f0e5]/10 pb-3.5">
              <button
                type="button"
                onClick={() => runAndClose(onNavigateHome)}
                aria-label="DOJO Home"
                className="group flex cursor-pointer items-center gap-3 text-left"
              >
                <DojoLogoMark className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f5f0e5] group-hover:text-[#ff5138]">
                      DOJO
                    </span>
                    <span className="font-mono text-[11px] text-[#ff5138]">
                      Learn. Build. Evolve.
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#a39e95]">
                    The Interactive Learning Lab · Discipline Meets Code
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#f5f0e5]/16 bg-[#14181c]/80 text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {/* Column 1: EXPLORE */}
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a39e95]">
                  Explore
                </h2>
                <ul className="mt-2.5 space-y-1">
                  {[
                    {
                      key: 'home',
                      label: 'Home',
                      icon: Home,
                      action: () => runAndClose(onNavigateHome),
                    },
                    {
                      key: 'story',
                      label: 'The Story',
                      icon: BookOpen,
                      action: () => runAndClose(onNavigateStory),
                    },
                    {
                      key: 'progress',
                      label: 'My Progress',
                      icon: BarChart3,
                      action: () => runAndClose(onNavigateProgress),
                    },
                    {
                      key: 'favorites',
                      label: `Favorites (${favoriteCount})`,
                      icon: Star,
                      action: () => runAndClose(onNavigateFavorites),
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = activeRouteKey === item.key;
                    return (
                      <li key={item.key}>
                        <button
                          type="button"
                          onClick={item.action}
                          className={`flex min-h-[42px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                            active
                              ? 'border border-[#ff5138]/40 bg-[#ff5138]/14 text-[#f5f0e5]'
                              : 'text-[#f5f0e5]/90 hover:bg-[#f5f0e5]/8'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              active ? 'text-[#ff5138]' : 'text-[#a39e95]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Recently Opened */}
                <div className="mt-4 border-t border-[#f5f0e5]/10 pt-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a39e95]">
                    <Clock className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                    <span>Recently Opened</span>
                  </div>
                  {recentPrograms.length === 0 ? (
                    <p className="mt-2 px-1 text-xs text-[#a39e95]">
                      Open any lab experiment to see quick-resume links here.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1">
                      {recentPrograms.slice(0, 3).map((prog) => (
                        <li key={prog.id}>
                          <button
                            type="button"
                            onClick={() => runAndClose(() => onOpenProgram(prog))}
                            className="flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs text-[#f5f0e5] transition-colors hover:bg-[#f5f0e5]/8"
                          >
                            <span className="truncate">{prog.title}</span>
                            <span className="shrink-0 font-mono text-[10px] uppercase text-[#a39e95]">
                              {getSubjectById(prog.subjectId)?.shortTitle ?? prog.subjectId}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Column 2: PRACTICE LABS */}
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a39e95]">
                    Practice Labs
                  </h2>
                  <button
                    type="button"
                    onClick={() => runAndClose(onNavigateLabs)}
                    className="cursor-pointer font-mono text-[10px] text-[#ff5138] hover:underline"
                  >
                    All 47
                  </button>
                </div>
                <ul className="mt-2.5 space-y-1">
                  {SUBJECTS.map((subj) => {
                    const active = activeRouteKey === `subject-${subj.id}`;
                    return (
                      <li key={subj.id}>
                        <button
                          type="button"
                          onClick={() => runAndClose(() => onSelectSubject(subj.id))}
                          className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                            active
                              ? 'border border-[#ff5138]/40 bg-[#ff5138]/14 text-[#f5f0e5]'
                              : 'text-[#f5f0e5]/90 hover:bg-[#f5f0e5]/8'
                          }`}
                        >
                          <span className="truncate">{subj.title}</span>
                          <span className="shrink-0 font-mono text-[10px] text-[#a39e95]">
                            {subj.courseCode}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 border-t border-[#f5f0e5]/10 pt-3.5">
                  <ul className="space-y-1">
                    <li>
                      <button
                        type="button"
                        onClick={() => runAndClose(() => onOpenInfoPage('academic-references'))}
                        className={`flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                          activeRouteKey === 'academic-references'
                            ? 'border border-[#ff5138]/40 bg-[#ff5138]/14 text-[#f5f0e5]'
                            : 'text-[#cfc8ba] hover:bg-[#f5f0e5]/8 hover:text-[#f5f0e5]'
                        }`}
                      >
                        <Award className="h-3.5 w-3.5 shrink-0 text-[#a39e95]" aria-hidden="true" />
                        <span>Academic References</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => runAndClose(() => onOpenInfoPage('about-dojo'))}
                        className={`flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                          activeRouteKey === 'about-dojo'
                            ? 'border border-[#ff5138]/40 bg-[#ff5138]/14 text-[#f5f0e5]'
                            : 'text-[#cfc8ba] hover:bg-[#f5f0e5]/8 hover:text-[#f5f0e5]'
                        }`}
                      >
                        <Info className="h-3.5 w-3.5 shrink-0 text-[#a39e95]" aria-hidden="true" />
                        <span>About DOJO</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Column 3: APPLICATION & CREATOR */}
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a39e95]">
                    Application
                  </h2>
                  <ul className="mt-2.5 space-y-1">
                    <li>
                      <button
                        type="button"
                        onClick={() => runAndClose(onInstallClick)}
                        className="flex min-h-[42px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#f5f0e5]/90 transition-colors hover:bg-[#f5f0e5]/8"
                      >
                        <Download className="h-4 w-4 shrink-0 text-[#ff5138]" aria-hidden="true" />
                        <span>
                          {isStandalone
                            ? 'Installed (Standalone)'
                            : canPromptNative
                              ? 'Install DOJO'
                              : 'Install DOJO'}
                        </span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => runAndClose(onNavigateSettings)}
                        className="flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#f5f0e5]/90 transition-colors hover:bg-[#f5f0e5]/8"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {isOnline ? (
                            <Wifi className="h-4 w-4 shrink-0 text-[#4ade80]" aria-hidden="true" />
                          ) : (
                            <WifiOff className="h-4 w-4 shrink-0 text-[#fbbf24]" aria-hidden="true" />
                          )}
                          <span>Offline availability</span>
                        </span>
                        <span className="font-mono text-[11px] text-[#a39e95]">
                          {isOnline ? 'Ready' : 'Offline'}
                        </span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => runAndClose(onNavigateSettings)}
                        className={`flex min-h-[42px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                          activeRouteKey === 'settings'
                            ? 'border border-[#ff5138]/40 bg-[#ff5138]/14 text-[#f5f0e5]'
                            : 'text-[#f5f0e5]/90 hover:bg-[#f5f0e5]/8'
                        }`}
                      >
                        <Settings className="h-4 w-4 shrink-0 text-[#a39e95]" aria-hidden="true" />
                        <span>Settings</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => runAndClose(() => onOpenInfoPage('about-creator'))}
                        className={`flex min-h-[42px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                          activeRouteKey === 'about-creator'
                            ? 'border border-[#ff5138]/40 bg-[#ff5138]/14 text-[#f5f0e5]'
                            : 'text-[#f5f0e5]/90 hover:bg-[#f5f0e5]/8'
                        }`}
                      >
                        <User className="h-4 w-4 shrink-0 text-[#a39e95]" aria-hidden="true" />
                        <span>About the Creator</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => runAndClose(onReplayIntro)}
                        className="flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-1.5 text-left text-xs font-medium text-[#cfc8ba] transition-colors hover:bg-[#f5f0e5]/8 hover:text-[#f5f0e5]"
                      >
                        <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#a39e95]" aria-hidden="true" />
                        <span>Replay Introduction</span>
                      </button>
                    </li>
                  </ul>
                </div>

                {/* Creator signature card */}
                <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#080a0c]/75 p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ff5138]">
                    Learn. Build. Evolve.
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#f5f0e5]">Soma Roy</div>
                  <div className="text-xs text-[#a39e95]">BCA · Brainware University</div>
                  <div className="mt-2.5 flex items-center gap-3 border-t border-[#f5f0e5]/10 pt-2.5 font-mono text-[11px]">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#cfc8ba] transition-colors hover:text-[#ff5138]"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#cfc8ba] transition-colors hover:text-[#ff5138]"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
