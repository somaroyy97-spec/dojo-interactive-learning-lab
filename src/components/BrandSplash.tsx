import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MOTION_EASINGS } from '../lib/motion';

export const SPLASH_DURATION_MS = 5000;

interface BrandSplashProps {
  visible: boolean;
  mode: 'full' | 'minimal';
  reducedMotion: boolean;
  onComplete: () => void;
}

const SEQUENCE_BEATS = [
  { atMs: 0, label: '01 · Stillness' },
  { atMs: 1650, label: '02 · Discipline' },
  { atMs: 3250, label: '03 · Logic' },
] as const;

export const BrandSplash: React.FC<BrandSplashProps> = ({
  visible,
  mode,
  reducedMotion,
  onComplete,
}) => {
  const [fontsReady, setFontsReady] = useState(false);
  const [beatIndex, setBeatIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    setBeatIndex(0);

    const readyPromise =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    readyPromise.then(() => {
      if (!cancelled) setFontsReady(true);
    });

    const totalDuration = reducedMotion
      ? 1200
      : mode === 'minimal'
        ? 1500
        : SPLASH_DURATION_MS;

    const beatTimers: number[] = [];
    if (!reducedMotion && mode === 'full') {
      beatTimers.push(
        window.setTimeout(() => {
          if (!cancelled) setBeatIndex(1);
        }, SEQUENCE_BEATS[1].atMs)
      );
      beatTimers.push(
        window.setTimeout(() => {
          if (!cancelled) setBeatIndex(2);
        }, SEQUENCE_BEATS[2].atMs)
      );
    }

    const doneTimer = window.setTimeout(() => {
      if (!cancelled) onComplete();
    }, totalDuration);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelled = true;
      window.clearTimeout(doneTimer);
      for (const id of beatTimers) window.clearTimeout(id);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, mode, reducedMotion, onComplete]);

  const instant = reducedMotion || mode === 'minimal';
  const durationSec = (reducedMotion ? 1200 : mode === 'minimal' ? 1500 : SPLASH_DURATION_MS) / 1000;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dojo-brand-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.14 : 0.55, ease: MOTION_EASINGS.editorial }}
          role="dialog"
          aria-modal="true"
          aria-label="DOJO initialization"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080a0c] px-6 text-center"
        >
          {/* Subtle horizontal notebook paper ink grain */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(245,240,229,0.7) 31px, rgba(245,240,229,0.7) 32px)',
            }}
            aria-hidden="true"
          />

          {/* Soft ambient vermilion aura behind emblem (radial gradient, no expensive blur filter) */}
          <motion.div
            aria-hidden="true"
            initial={instant ? { opacity: 0.9, scale: 1 } : { opacity: 0, scale: 0.72 }}
            animate={{ opacity: 0.95, scale: 1.04 }}
            transition={{ duration: instant ? 0 : 2.2, delay: instant ? 0 : 0.7, ease: MOTION_EASINGS.editorial }}
            className="pointer-events-none absolute h-[460px] w-[460px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 81, 56, 0.22) 0%, rgba(255, 81, 56, 0.06) 42%, transparent 70%)',
            }}
          />

          {/* Skip control — always immediately accessible */}
          <div className="absolute right-5 top-5 z-10">
            <button
              type="button"
              onClick={onComplete}
              className="cursor-pointer rounded-full border border-[#f5f0e5]/18 bg-[#14181c]/85 px-4 py-1.5 font-mono text-xs text-[#a39e95] transition-colors hover:border-[#ff5138]/60 hover:text-[#f5f0e5]"
            >
              Skip intro
            </button>
          </div>

          <div className="relative z-10 flex w-full max-w-md flex-col items-center">
            {/* 5-second choreographed inline SVG sequence */}
            <svg
              viewBox="0 0 240 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-48 w-48 sm:h-56 sm:w-56"
              aria-hidden="true"
            >
              {/* Beat 2 (0.85s): Textured vermilion rising sun */}
              <motion.circle
                cx="120"
                cy="122"
                r="56"
                fill="#ff5138"
                initial={instant ? { opacity: 0.92, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.88 }}
                animate={{ opacity: 0.92, y: 0, scale: 1 }}
                transition={{ duration: instant ? 0 : 1.1, delay: instant ? 0 : 0.85, ease: MOTION_EASINGS.editorial }}
              />

              {/* Beat 2 (1.25s): Layered dark mountain silhouettes */}
              <motion.path
                d="M46 164 L88 124 L118 144 L154 116 L194 164 Z"
                fill="#14181c"
                initial={instant ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: instant ? 0 : 0.9, delay: instant ? 0 : 1.25, ease: MOTION_EASINGS.editorial }}
              />

              {/* Subtle drifting ink mist band */}
              <motion.path
                d="M52 154 C88 144 136 162 188 148 L188 164 L52 164 Z"
                fill="#f5f0e5"
                fillOpacity="0.1"
                initial={instant ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: instant ? 0 : 8 }}
                transition={{ duration: instant ? 0 : 2.8, delay: instant ? 0 : 1.4, ease: 'easeInOut' }}
              />

              {/* Beat 3 (1.75s): Lone female karate practitioner in white gi & black belt */}
              <motion.g
                initial={instant ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: instant ? 0 : 0.95, delay: instant ? 0 : 1.75, ease: MOTION_EASINGS.editorial }}
              >
                {/* Head + high tied hair */}
                <circle cx="120" cy="114" r="6.5" fill="#0d1013" />
                <circle cx="122" cy="107" r="3.6" fill="#080a0c" />
                <path
                  d="M123 110 C128 114 129 122 125 129"
                  stroke="#080a0c"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                {/* White gi silhouette */}
                <path
                  d="M106 127 C111 123 129 123 134 127 L140 140 L132 144 L133 164 L107 164 L108 144 L100 140 Z"
                  fill="#f5f0e5"
                />
                {/* Black obi belt & gently swaying tails */}
                <rect x="108" y="147" width="24" height="4.5" rx="1" fill="#080a0c" />
                <g className="dojo-belt-tail">
                  <path d="M118 151 L111 167" stroke="#080a0c" strokeWidth="3.4" strokeLinecap="round" />
                </g>
                <g className="dojo-belt-tail-secondary">
                  <path d="M122 151 L126 166" stroke="#080a0c" strokeWidth="3" strokeLinecap="round" />
                </g>
              </motion.g>

              {/* Beat 1 (0.1s -> 1.4s): Enso brush circle draws cleanly around scene */}
              <motion.path
                d="M161 38C198 58 215 103 202 146C189 188 146 214 103 208C60 202 26 166 24 121C22 76 53 37 96 28C113 24 130 26 144 31"
                stroke="#f5f0e5"
                strokeOpacity="0.94"
                strokeWidth="8"
                strokeLinecap="round"
                initial={instant ? { pathLength: 1, opacity: 0.94 } : { pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 0.94 }}
                transition={{ duration: instant ? 0 : 1.35, delay: instant ? 0 : 0.1, ease: MOTION_EASINGS.editorial }}
              />

              {/* Beat 4 (2.5s): Brush strokes lock into programming chevrons </> */}
              <motion.g
                initial={instant ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: instant ? 0 : 0.8, delay: instant ? 0 : 2.5, ease: MOTION_EASINGS.editorial }}
              >
                <path
                  d="M72 105 L56 120 L72 135"
                  stroke="#f5f0e5"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M168 105 L184 120 L168 135"
                  stroke="#f5f0e5"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>
            </svg>

            {/* Beat 5 (3.0s): Editorial wordmark & byline reveal */}
            <motion.div
              initial={instant ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: instant ? 0 : 0.9, delay: instant ? 0 : 3.0, ease: MOTION_EASINGS.editorial }}
              className="mt-4"
            >
              <div className="font-serif text-5xl tracking-[0.04em] text-[#f5f0e5] sm:text-6xl">
                DOJO<span className="text-[#ff5138]">.</span>
              </div>
              <motion.p
                initial={instant ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: instant ? 0 : 0.65, delay: instant ? 0 : 3.45 }}
                className="mt-2 font-mono text-xs uppercase tracking-[0.24em] text-[#ff5138]"
              >
                Discipline Meets Code.
              </motion.p>
              <motion.p
                initial={instant ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: instant ? 0 : 0.6, delay: instant ? 0 : 3.75 }}
                className="mt-2 text-xs text-[#a39e95]"
              >
                The Interactive Learning Lab · Soma Roy · Brainware University
                {fontsReady ? '' : ' · Preparing workspace'}
              </motion.p>
            </motion.div>

            {/* Subtle 5-second visual timeline indicator (no fake percentages) */}
            <div className="mt-7 w-full max-w-[220px]">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#a39e95]">
                <span>{SEQUENCE_BEATS[beatIndex].label}</span>
                <span>{durationSec.toFixed(0)}s</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#f5f0e5]/14">
                <motion.div
                  key={`splash-bar-${durationSec}`}
                  initial={{ scaleX: instant ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: instant ? 0 : durationSec, ease: 'linear' }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-[#ff5138]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
