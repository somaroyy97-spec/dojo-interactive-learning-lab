import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { DojoLogoMark } from './BrandMark';
import { AnimatedHamburgerIcon } from './DesktopNavigation';

interface MobileHeaderProps {
  drawerOpen: boolean;
  searchOpen: boolean;
  reducedMotion: boolean;
  onNavigateHome: () => void;
  onOpenSearch: () => void;
  onToggleDrawer: () => void;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  drawerOpen,
  searchOpen,
  reducedMotion,
  onNavigateHome,
  onOpenSearch,
  onToggleDrawer,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-[max(0.625rem,env(safe-area-inset-top))] md:hidden">
      <div
        className={`mx-auto flex items-center justify-between gap-2 rounded-full px-3 py-1.5 transition-colors duration-200 ${
          scrolled ? 'dojo-liquid-glass-strong' : 'dojo-liquid-glass'
        }`}
      >
        <motion.button
          type="button"
          onClick={onNavigateHome}
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          aria-label="DOJO Home"
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full pr-2"
        >
          <DojoLogoMark className="h-7 w-7 shrink-0" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f0e5]">
            DOJO
          </span>
        </motion.button>

        <div className="flex items-center gap-1.5">
          <motion.button
            type="button"
            onClick={onOpenSearch}
            whileTap={reducedMotion ? undefined : { scale: 0.93 }}
            aria-expanded={searchOpen}
            aria-controls="dojo-global-search"
            aria-label="Search subjects and assignments"
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              searchOpen
                ? 'border-[#ff5138]/60 bg-[#ff5138]/16 text-[#ff5138]'
                : 'border-[#f5f0e5]/14 bg-[#14181c]/70 text-[#f5f0e5]'
            }`}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            onClick={onToggleDrawer}
            whileTap={reducedMotion ? undefined : { scale: 0.93 }}
            aria-expanded={drawerOpen}
            aria-controls="dojo-navigation-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              drawerOpen
                ? 'border-[#ff5138]/60 bg-[#ff5138]/16 text-[#ff5138]'
                : 'border-[#f5f0e5]/14 bg-[#14181c]/70 text-[#f5f0e5]'
            }`}
          >
            <AnimatedHamburgerIcon open={drawerOpen} />
          </motion.button>
        </div>
      </div>
    </header>
  );
};
