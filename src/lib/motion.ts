import { useEffect, useState } from 'react';
import type { Transition } from 'motion/react';
import type { MotionPreference } from './settings';

export const MOTION_DURATIONS = {
  micro: 0.14,
  control: 0.18,
  component: 0.24,
  page: 0.32,
  editorial: 0.56,
} as const;

export const MOTION_EASINGS = {
  editorial: [0.22, 1, 0.36, 1] as const,
  snappy: [0.16, 1, 0.3, 1] as const,
  subtle: [0.4, 0, 0.2, 1] as const,
};

export const MOTION_SPRINGS: Record<'navCapsule' | 'drawer' | 'sheet' | 'bar', Transition> = {
  navCapsule: { type: 'spring', stiffness: 420, damping: 34, mass: 0.85 },
  drawer: { type: 'spring', stiffness: 360, damping: 34, mass: 0.9 },
  sheet: { type: 'spring', stiffness: 340, damping: 32, mass: 0.9 },
  bar: { type: 'spring', stiffness: 380, damping: 30, mass: 0.7 },
};

export function resolveReducedMotion(
  preference: MotionPreference,
  systemPrefersReduced: boolean
): boolean {
  if (preference === 'reduced') return true;
  if (preference === 'full') return false;
  return systemPrefersReduced;
}

export function useMotionState(preference: MotionPreference): {
  reducedMotion: boolean;
  documentHidden: boolean;
} {
  const [systemReduced, setSystemReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [documentHidden, setDocumentHidden] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.hidden;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setSystemReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => setDocumentHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const reducedMotion = resolveReducedMotion(preference, systemReduced);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';
    document.documentElement.dataset.ambientPaused =
      reducedMotion || documentHidden ? 'true' : 'false';
  }, [reducedMotion, documentHidden]);

  return { reducedMotion, documentHidden };
}
