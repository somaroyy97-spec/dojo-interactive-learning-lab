import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  RotateCcw,
  Trash2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { APP_VERSION, type AppSettingsState, type MotionPreference } from '../lib/settings';
import { GlassButton, LiquidGlass, SegmentedControl } from './LiquidGlass';

interface SettingsPanelProps {
  settings: AppSettingsState;
  reducedMotion: boolean;
  isOnline: boolean;
  isStandalone: boolean;
  canPromptNative: boolean;
  completedCount: number;
  onBackHome: () => void;
  onChangeMotionPreference: (pref: MotionPreference) => void;
  onReplayIntro: () => void;
  onInstallClick: () => void;
  onClearProgress: () => void;
}

const MOTION_OPTIONS: readonly { id: MotionPreference; label: string }[] = [
  { id: 'system', label: 'System' },
  { id: 'full', label: 'Full' },
  { id: 'reduced', label: 'Reduced' },
];

interface OfflineDiagnostics {
  swSupported: boolean;
  swActive: boolean;
  cacheCount: number;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  reducedMotion,
  isOnline,
  isStandalone,
  canPromptNative,
  completedCount,
  onBackHome,
  onChangeMotionPreference,
  onReplayIntro,
  onInstallClick,
  onClearProgress,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const [diag, setDiag] = useState<OfflineDiagnostics>({
    swSupported: typeof navigator !== 'undefined' && 'serviceWorker' in navigator,
    swActive: false,
    cacheCount: 0,
  });

  useEffect(() => {
    let active = true;
    async function inspectOffline() {
      const swSupported = typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
      let swActive = false;
      let cacheCount = 0;
      try {
        if (swSupported) {
          const regs = await navigator.serviceWorker.getRegistrations();
          swActive = regs.some((r) => Boolean(r.active));
        }
        if (typeof caches !== 'undefined') {
          const keys = await caches.keys();
          cacheCount = keys.filter((k) => k.startsWith('dojo-')).length;
        }
      } catch {
        // Ignore storage restrictions
      }
      if (active) {
        setDiag({ swSupported, swActive, cacheCount });
      }
    }
    void inspectOffline();
    return () => {
      active = false;
    };
  }, [isOnline]);

  return (
    <main className="dojo-page-bottom-pad mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-3.5 py-1.5 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to home</span>
      </button>

      <header className="mt-5 border-b border-[#f5f0e5]/12 pb-6">
        <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
          Preferences &amp; Diagnostics
        </div>
        <h1 className="mt-2 font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
          Settings
        </h1>
        <p className="mt-2 text-sm text-[#cfc8ba]">
          Stored locally in this browser. Zero accounts, telemetry, or external services.
        </p>
      </header>

      <div className="mt-7 space-y-5">
        {/* Motion Preference */}
        <section className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-[#f5f0e5]">Motion &amp; Transitions</h2>
              <p className="mt-1 text-xs text-[#a39e95]">
                Choose whether DOJO follows your operating system reduced-motion setting, runs full
                animations, or minimizes movement everywhere.
              </p>
            </div>
            <SegmentedControl
              options={MOTION_OPTIONS}
              value={settings.motionPreference}
              onChange={onChangeMotionPreference}
              ariaLabel="Motion preference"
              layoutGroupId="settings-motion-pref"
              reducedMotion={reducedMotion}
            />
          </div>
        </section>

        {/* Introduction Sequence */}
        <section className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-[#f5f0e5]">Opening Sequence</h2>
              <p className="mt-1 text-xs text-[#a39e95]">
                Replay the animated Japanese ink-brush Enso and kanji/code reveal screen on demand.
              </p>
            </div>
            <GlassButton tone="glass" size="sm" type="button" onClick={onReplayIntro}>
              <RotateCcw className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
              <span>Replay Introduction</span>
            </GlassButton>
          </div>
        </section>

        {/* Offline Asset Status & PWA Installation */}
        <section className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-[#f5f0e5]">Offline Availability &amp; Install</h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#a39e95]">
                DOJO bundles all 47 interactive assignments (C, Python, DSA, SQLite WebAssembly,
                and sandboxed Web Development playgrounds with local jQuery &amp; Bootstrap 5) plus
                fonts locally. Offline precaching activates automatically in the production build
                once the service worker registers.
              </p>
            </div>

            {!isStandalone ? (
              <GlassButton tone="vermilion" size="sm" type="button" onClick={onInstallClick}>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{canPromptNative ? 'Install DOJO' : 'Install Instructions'}</span>
              </GlassButton>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/40 bg-[#4ade80]/10 px-3.5 py-1.5 font-mono text-xs text-[#4ade80]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Installed (Standalone)
              </span>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#a39e95]">
                Network
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-[#f5f0e5]">
                {isOnline ? (
                  <>
                    <Wifi className="h-3.5 w-3.5 text-[#4ade80]" aria-hidden="true" />
                    <span>Online</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3.5 w-3.5 text-[#fbbf24]" aria-hidden="true" />
                    <span>Offline Mode</span>
                  </>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#a39e95]">
                Service Worker
              </div>
              <div className="mt-1.5 font-mono text-xs text-[#f5f0e5]">
                {diag.swActive
                  ? 'Active (Production)'
                  : import.meta.env.DEV
                    ? 'Disabled in Dev'
                    : diag.swSupported
                      ? 'Not yet active'
                      : 'Unsupported'}
              </div>
            </div>

            <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#a39e95]">
                Offline Cache
              </div>
              <div className="mt-1.5 font-mono text-xs text-[#f5f0e5]">
                {diag.cacheCount > 0 ? `${diag.cacheCount} DOJO cache ready` : 'Production cache on HTTPS'}
              </div>
            </div>
          </div>
        </section>

        {/* Data & Version */}
        <section className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl text-[#f5f0e5]">Learning Progress Data</h2>
              <p className="mt-1 text-xs text-[#a39e95]">
                Currently storing {completedCount} completed lab record
                {completedCount === 1 ? '' : 's'} locally.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#ff5138]/45 bg-[#ff5138]/10 px-4 py-2 text-xs font-medium text-[#ff8e7e] transition-colors hover:bg-[#ff5138]/20 hover:text-[#f5f0e5]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear learning progress</span>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f5f0e5]/10 pt-4 font-mono text-xs text-[#a39e95]">
            <span>DOJO — The Interactive Learning Lab</span>
            <span>Version {APP_VERSION}</span>
          </div>
        </section>
      </div>

      {/* Confirmation dialog */}
      {confirmClear && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080a0c]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-clear-title"
        >
          <LiquidGlass variant="strong" shape="panel" className="w-full max-w-md p-6">
            <h2 id="settings-clear-title" className="font-serif text-2xl text-[#f5f0e5]">
              Clear local learning progress?
            </h2>
            <p className="mt-2 text-sm text-[#cfc8ba]">
              This removes all completed records, saved favorites, and recently opened experiments
              from local storage. Your motion preference will stay intact.
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <GlassButton
                tone="glass"
                size="sm"
                type="button"
                onClick={() => setConfirmClear(false)}
              >
                Cancel
              </GlassButton>
              <GlassButton
                tone="vermilion"
                size="sm"
                type="button"
                onClick={() => {
                  onClearProgress();
                  setConfirmClear(false);
                }}
              >
                Confirm clear
              </GlassButton>
            </div>
          </LiquidGlass>
        </div>
      )}
    </main>
  );
};
