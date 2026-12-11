import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Download, Search } from 'lucide-react';
import { DojoLogoMark } from './BrandMark';
import { MOTION_SPRINGS } from '../lib/motion';

export type PrimaryNavDestination = 'home' | 'labs' | 'story' | 'progress' | 'more';

interface DesktopNavigationProps {
  activeDestination: PrimaryNavDestination;
  drawerOpen: boolean;
  searchOpen: boolean;
  reducedMotion: boolean;
  showInstallAction: boolean;
  canPromptNative: boolean;
  onNavigateHome: () => void;
  onNavigateLabs: () => void;
  onNavigateStory: () => void;
  onNavigateProgress: () => void;
  onOpenSearch: () => void;
  onInstallClick: () => void;
  onToggleDrawer: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
  searchButtonRef: React.RefObject<HTMLButtonElement | null>;
}

const DESKTOP_ITEMS: { id: 'home' | 'labs' | 'story' | 'progress'; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#/' },
  { id: 'labs', label: 'Labs', href: '#/labs' },
  { id: 'story', label: 'Story', href: '#/story' },
  { id: 'progress', label: 'Progress', href: '#/progress' },
];

export const AnimatedHamburgerIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <span className="relative flex h-4 w-4 flex-col items-center justify-center" aria-hidden="true">
    <span
      className={`block h-[1.75px] w-4 rounded-full bg-current transition-transform duration-200 ${
        open ? 'translate-y-[1.75px] rotate-45' : '-translate-y-[3.5px]'
      }`}
    />
    <span
      className={`block h-[1.75px] w-4 rounded-full bg-current transition-opacity duration-150 ${
        open ? 'opacity-0' : 'opacity-100'
      }`}
    />
    <span
      className={`block h-[1.75px] w-4 rounded-full bg-current transition-transform duration-200 ${
        open ? '-translate-y-[1.75px] -rotate-45' : 'translate-y-[3.5px]'
      }`}
    />
  </span>
);

export const DesktopNavigation: React.FC<DesktopNavigationProps> = ({
  activeDestination,
  drawerOpen,
  searchOpen,
  reducedMotion,
  showInstallAction,
  canPromptNative,
  onNavigateHome,
  onNavigateLabs,
  onNavigateStory,
  onNavigateProgress,
  onOpenSearch,
  onInstallClick,
  onToggleDrawer,
  menuButtonRef,
  searchButtonRef,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavItem = (id: 'home' | 'labs' | 'story' | 'progress') => {
    if (id === 'home') onNavigateHome();
    else if (id === 'labs') onNavigateLabs();
    else if (id === 'story') onNavigateStory();
    else onNavigateProgress();
  };

  return (
    <header className="sticky top-0 z-40 hidden w-full px-6 pt-3 md:block">
      <div
        className={`mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-full px-3 py-1.5 transition-colors duration-200 ${
          scrolled ? 'dojo-liquid-glass-strong' : 'dojo-liquid-glass'
        }`}
      >
        {/* Brand symbol & wordmark */}
        <motion.button
          type="button"
          onClick={onNavigateHome}
          aria-label="DOJO Home"
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full py-1 pl-1 pr-2.5 transition-colors hover:text-[#ff5138]"
        >
          <DojoLogoMark className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#f5f0e5] group-hover:text-[#ff5138]">
            DOJO
          </span>
        </motion.button>

        {/* Primary capsule routes with shared vermilion indicator */}
        <nav aria-label="Primary navigation" className="flex items-center gap-1">
          {DESKTOP_ITEMS.map((item) => {
            const active = activeDestination === item.id;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavItem(item.id);
                }}
                whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-[#f5f0e5]' : 'text-[#cfc8ba] hover:text-[#f5f0e5]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dojo-desktop-nav-pill"
                    transition={reducedMotion ? { duration: 0.01 } : MOTION_SPRINGS.navCapsule}
                    className="absolute inset-0 -z-10 rounded-full border border-[#ff5138]/50 bg-[#ff5138]/18"
                    aria-hidden="true"
                  />
                )}
                {item.label}
              </motion.a>
            );
          })}
        </nav>

        {/* Action controls: Search, Install, Hamburger Menu */}
        <div className="flex items-center gap-1.5">
          <motion.button
            ref={searchButtonRef}
            type="button"
            onClick={onOpenSearch}
            whileTap={reducedMotion ? undefined : { scale: 0.93 }}
            aria-expanded={searchOpen}
            aria-controls="dojo-global-search"
            aria-label="Search subjects and assignments"
            title="Search (Ctrl+K)"
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              searchOpen
                ? 'border-[#ff5138]/60 bg-[#ff5138]/16 text-[#ff5138]'
                : 'border-[#f5f0e5]/14 bg-[#14181c]/70 text-[#f5f0e5] hover:border-[#ff5138]/60 hover:text-[#ff5138]'
            }`}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          {showInstallAction && (
            <motion.button
              type="button"
              onClick={onInstallClick}
              whileTap={reducedMotion ? undefined : { scale: 0.93 }}
              aria-label={canPromptNative ? 'Install DOJO application' : 'Install DOJO guide'}
              title={canPromptNative ? 'Install DOJO app' : 'Install DOJO'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#ff5138]/45 bg-[#ff5138]/14 text-[#f5f0e5] transition-colors hover:bg-[#ff5138] hover:text-[#080a0c]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}

          <motion.button
            ref={menuButtonRef}
            type="button"
            onClick={onToggleDrawer}
            whileTap={reducedMotion ? undefined : { scale: 0.93 }}
            aria-expanded={drawerOpen}
            aria-controls="dojo-navigation-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            title="Menu"
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              drawerOpen
                ? 'border-[#ff5138]/60 bg-[#ff5138]/16 text-[#ff5138]'
                : 'border-[#f5f0e5]/14 bg-[#14181c]/70 text-[#f5f0e5] hover:border-[#ff5138]/60 hover:text-[#ff5138]'
            }`}
          >
            <AnimatedHamburgerIcon open={drawerOpen} />
          </motion.button>
        </div>
      </div>
    </header>
  );
};
