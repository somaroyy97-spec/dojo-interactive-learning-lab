import React from 'react';
import { RefreshCw, WifiOff } from 'lucide-react';
import type { ProgramDef, SubjectId } from '../types/lab';
import { APP_VERSION } from '../lib/settings';
import { IMPLEMENTED_PROGRAMS } from '../labs/registry';
import { DesktopNavigation, type PrimaryNavDestination } from './DesktopNavigation';
import { MobileHeader } from './MobileHeader';
import { MobileBottomNavigation } from './MobileBottomNavigation';
import { HamburgerMenu, type DrawerInfoDestination } from './HamburgerMenu';
import { GlobalSearch } from './GlobalSearch';

interface AppShellProps {
  activeDestination: PrimaryNavDestination;
  activeRouteKey: string;
  drawerOpen: boolean;
  searchOpen: boolean;
  reducedMotion: boolean;
  isOnline: boolean;
  updateReady: boolean;
  isStandalone: boolean;
  canPromptNative: boolean;
  completedIds: string[];
  favoriteCount: number;
  recentPrograms: ProgramDef[];
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
  searchButtonRef: React.RefObject<HTMLButtonElement | null>;
  onApplyUpdate: () => void;
  onToggleDrawer: () => void;
  onCloseDrawer: () => void;
  onOpenSearch: () => void;
  onCloseSearch: () => void;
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
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeDestination,
  activeRouteKey,
  drawerOpen,
  searchOpen,
  reducedMotion,
  isOnline,
  updateReady,
  isStandalone,
  canPromptNative,
  completedIds,
  favoriteCount,
  recentPrograms,
  menuButtonRef,
  searchButtonRef,
  onApplyUpdate,
  onToggleDrawer,
  onCloseDrawer,
  onOpenSearch,
  onCloseSearch,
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
  children,
}) => {
  return (
    <>
      {/* Persistent Desktop Floating Liquid Glass Navigation */}
      <DesktopNavigation
        activeDestination={activeDestination}
        drawerOpen={drawerOpen}
        searchOpen={searchOpen}
        reducedMotion={reducedMotion}
        showInstallAction={!isStandalone}
        canPromptNative={canPromptNative}
        onNavigateHome={onNavigateHome}
        onNavigateLabs={onNavigateLabs}
        onNavigateStory={onNavigateStory}
        onNavigateProgress={onNavigateProgress}
        onOpenSearch={onOpenSearch}
        onInstallClick={onInstallClick}
        onToggleDrawer={onToggleDrawer}
        menuButtonRef={menuButtonRef}
        searchButtonRef={searchButtonRef}
      />

      {/* Persistent Compact Mobile Header */}
      <MobileHeader
        drawerOpen={drawerOpen}
        searchOpen={searchOpen}
        reducedMotion={reducedMotion}
        onNavigateHome={onNavigateHome}
        onOpenSearch={onOpenSearch}
        onToggleDrawer={onToggleDrawer}
      />

      {/* Quiet PWA update or offline notices */}
      {updateReady && (
        <div role="status" className="mt-2 px-4 text-center text-xs text-[#f5f0e5]">
          <span className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#ff5138]/40 bg-[#14181c] px-4 py-1.5">
            <span>A newer offline version of DOJO is ready.</span>
            <button
              type="button"
              onClick={onApplyUpdate}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#ff5138] underline underline-offset-4 hover:text-[#ff6954]"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              Reload to update
            </button>
          </span>
        </div>
      )}

      {!isOnline && (
        <div role="status" className="mt-2 px-4 text-center text-xs text-[#cfc8ba]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-4 py-1.5">
            <WifiOff className="h-3.5 w-3.5 text-[#fbbf24]" aria-hidden="true" />
            Offline mode — all {IMPLEMENTED_PROGRAMS.length} interactive simulations, SQLite labs,
            and sandboxed Web Development playgrounds remain accessible locally.
          </span>
        </div>
      )}

      {/* MainContent slot */}
      <div id="main-content" className="flex-1">
        {children}
      </div>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-[#f5f0e5]/10 bg-[#080a0c] pb-24 md:pb-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-[#a39e95] sm:px-6 lg:px-8">
          <div>
            <button
              type="button"
              onClick={onNavigateHome}
              className="cursor-pointer font-mono text-[#f5f0e5] transition-colors hover:text-[#ff5138]"
            >
              DOJO
            </button>{' '}
            · Learn. Build. Evolve. · Soma Roy · Brainware University
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a
              href="https://github.com/somaroyy97-spec"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ff5138]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/soma-roy009/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ff5138]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={onNavigateSettings}
              className="cursor-pointer hover:text-[#ff5138]"
            >
              Settings
            </button>
            <span>v{APP_VERSION}</span>
          </div>
        </div>
      </footer>

      {/* Persistent Mobile Floating Bottom Navigation Capsule */}
      <MobileBottomNavigation
        activeDestination={activeDestination}
        drawerOpen={drawerOpen}
        reducedMotion={reducedMotion}
        onNavigateHome={onNavigateHome}
        onNavigateLabs={onNavigateLabs}
        onNavigateStory={onNavigateStory}
        onNavigateProgress={onNavigateProgress}
        onOpenMenu={onToggleDrawer}
      />

      {/* Persistent Hamburger Menu Drawer */}
      <HamburgerMenu
        isOpen={drawerOpen}
        activeRouteKey={activeRouteKey}
        reducedMotion={reducedMotion}
        isOnline={isOnline}
        isStandalone={isStandalone}
        canPromptNative={canPromptNative}
        favoriteCount={favoriteCount}
        recentPrograms={recentPrograms}
        onClose={onCloseDrawer}
        onNavigateHome={onNavigateHome}
        onNavigateLabs={onNavigateLabs}
        onNavigateStory={onNavigateStory}
        onNavigateProgress={onNavigateProgress}
        onNavigateFavorites={onNavigateFavorites}
        onNavigateSettings={onNavigateSettings}
        onSelectSubject={onSelectSubject}
        onOpenInfoPage={onOpenInfoPage}
        onOpenProgram={onOpenProgram}
        onInstallClick={onInstallClick}
        onReplayIntro={onReplayIntro}
        returnFocusRef={menuButtonRef}
      />

      {/* Persistent Global Search Dialog */}
      <GlobalSearch
        isOpen={searchOpen}
        reducedMotion={reducedMotion}
        completedIds={completedIds}
        recentPrograms={recentPrograms}
        onClose={onCloseSearch}
        onSelectSubject={onSelectSubject}
        onSelectProgram={onOpenProgram}
        returnFocusRef={searchButtonRef}
      />
    </>
  );
};
