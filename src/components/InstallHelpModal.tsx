import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { GlassButton, LiquidGlass } from './LiquidGlass';

interface InstallHelpModalProps {
  isOpen: boolean;
  isIOS: boolean;
  onClose: () => void;
}

export const InstallHelpModal: React.FC<InstallHelpModalProps> = ({ isOpen, isIOS, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080a0c]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-help-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <LiquidGlass variant="strong" shape="panel" className="w-full max-w-md p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff5138]">
              Progressive Web App
            </div>
            <h2 id="install-help-title" className="mt-1 font-serif text-2xl text-[#f5f0e5]">
              Install DOJO
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#a39e95]">
              Installing places DOJO on your home screen or desktop dock. Offline availability
              activates once the production service worker has cached assets over HTTPS.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#f5f0e5]/16 bg-[#14181c] text-[#a39e95] hover:text-[#f5f0e5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5 text-sm text-[#dfd8ca]">
          {isIOS ? (
            <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
              <h3 className="text-sm font-semibold text-[#f5f0e5]">iPhone &amp; iPad (Safari)</h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#cfc8ba]">
                <li>Tap the Share button in the Safari toolbar.</li>
                <li>Scroll down and choose Add to Home Screen.</li>
                <li>Confirm the name DOJO and tap Add.</li>
              </ol>
            </div>
          ) : (
            <>
              <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
                <h3 className="text-sm font-semibold text-[#f5f0e5]">
                  Desktop (Chrome, Edge, Brave)
                </h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#cfc8ba]">
                  <li>Open the hosted production URL over HTTPS (outside an embedded preview frame).</li>
                  <li>
                    Click the install icon at the right side of the address bar, or open the
                    browser menu and select Install DOJO.
                  </li>
                </ol>
              </div>
              <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
                <h3 className="text-sm font-semibold text-[#f5f0e5]">Android &amp; iOS</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#cfc8ba]">
                  On Android Chrome, tap the menu (three dots) and choose Install app or Add to Home
                  screen. On iPhone or iPad Safari, tap Share and choose Add to Home Screen.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-5 flex justify-end">
          <GlassButton tone="vermilion" size="sm" type="button" onClick={onClose}>
            Got it
          </GlassButton>
        </div>
      </LiquidGlass>
    </div>
  );
};
