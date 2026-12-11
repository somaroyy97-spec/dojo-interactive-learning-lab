import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BarChart3, BookOpen, FlaskConical, Home, Menu, X } from 'lucide-react';
import type { PrimaryNavDestination } from './DesktopNavigation';
import { MOTION_SPRINGS } from '../lib/motion';

interface MobileBottomNavigationProps {
  activeDestination: PrimaryNavDestination;
  drawerOpen: boolean;
  reducedMotion: boolean;
  onNavigateHome: () => void;
  onNavigateLabs: () => void;
  onNavigateStory: () => void;
  onNavigateProgress: () => void;
  onOpenMenu: () => void;
}

function isEditableElement(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return el instanceof HTMLElement && el.isContentEditable;
}

export const MobileBottomNavigation: React.FC<MobileBottomNavigationProps> = ({
  activeDestination,
  drawerOpen,
  reducedMotion,
  onNavigateHome,
  onNavigateLabs,
  onNavigateStory,
  onNavigateProgress,
  onOpenMenu,
}) => {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  // Gracefully hide the bottom capsule when a mobile virtual keyboard shrinks the visual viewport
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let baseHeight = window.innerHeight;

    const evaluateViewport = () => {
      const vv = window.visualViewport;
      if (!vv) {
        setKeyboardOpen(false);
        return;
      }
      if (window.innerHeight > baseHeight) {
        baseHeight = window.innerHeight;
      }
      const shrunk = baseHeight - vv.height > 140;
      const focusedInput = isEditableElement(document.activeElement);
      setKeyboardOpen(shrunk && focusedInput);
    };

    const onFocusOut = () => {
      window.setTimeout(evaluateViewport, 120);
    };

    window.visualViewport?.addEventListener('resize', evaluateViewport);
    window.addEventListener('focusin', evaluateViewport);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      window.visualViewport?.removeEventListener('resize', evaluateViewport);
      window.removeEventListener('focusin', evaluateViewport);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const items: {
    id: PrimaryNavDestination;
    label: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
    action: () => void;
  }[] = [
    { id: 'home', label: 'Home', icon: Home, action: onNavigateHome },
    { id: 'labs', label: 'Labs', icon: FlaskConical, action: onNavigateLabs },
    { id: 'story', label: 'Story', icon: BookOpen, action: onNavigateStory },
    { id: 'progress', label: 'Progress', icon: BarChart3, action: onNavigateProgress },
    { id: 'more', label: 'Menu', icon: drawerOpen ? X : Menu, action: onOpenMenu },
  ];

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-200 md:hidden ${
        keyboardOpen ? 'translate-y-24 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <nav
        aria-label="Mobile navigation"
        className={`dojo-liquid-glass-strong mx-auto grid max-w-md grid-cols-5 items-center rounded-full p-1 ${
          keyboardOpen ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.id === 'more'
              ? drawerOpen || activeDestination === 'more'
              : !drawerOpen && activeDestination === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={item.action}
              whileTap={reducedMotion ? undefined : { scale: 0.92 }}
              aria-current={active && item.id !== 'more' ? 'page' : undefined}
              aria-expanded={item.id === 'more' ? drawerOpen : undefined}
              aria-controls={item.id === 'more' ? 'dojo-navigation-drawer' : undefined}
              className={`relative flex min-h-[48px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-[10px] font-medium transition-colors ${
                active ? 'text-[#f5f0e5]' : 'text-[#a39e95] hover:text-[#f5f0e5]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="dojo-mobile-bottom-pill"
                  transition={reducedMotion ? { duration: 0.01 } : MOTION_SPRINGS.navCapsule}
                  className="absolute inset-0 -z-10 rounded-full border border-[#ff5138]/45 bg-[#ff5138]/18"
                  aria-hidden="true"
                />
              )}
              <Icon
                className={`h-4 w-4 ${active ? 'text-[#ff5138]' : 'text-current'}`}
                aria-hidden={true}
              />
              <span className="leading-none">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
};
