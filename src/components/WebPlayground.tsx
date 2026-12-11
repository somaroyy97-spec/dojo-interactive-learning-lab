import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Maximize2,
  Minimize2,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  Tablet,
  Terminal,
  Trash2,
} from 'lucide-react';
import type { WebPlaygroundProgramDef } from '../types/lab';
import {
  MAX_CONSOLE_ENTRIES,
  buildDownloadableHtml,
  buildPlaygroundSrcDoc,
  validateConsoleBridgeMessage,
  type PlaygroundConsoleEntry,
} from '../labs/webPlaygroundBuilder';
import type { ResolvedVendorBundles } from '../labs/webVendorBundles';

export type WebPlaygroundMobileTab = 'code' | 'preview' | 'console' | 'explanation';
type EditorFileTab = 'html' | 'css' | 'js';
type PreviewViewport = 'desktop' | 'tablet' | 'mobile';

interface WebPlaygroundProps {
  program: WebPlaygroundProgramDef;
  isDesktop: boolean;
  mobileTab: WebPlaygroundMobileTab;
  onSwitchMobileTab: (tab: WebPlaygroundMobileTab) => void;
  onSuccessfulRun: () => void;
  onNotify: (message: string) => void;
}

function makeRunId(programId: string, seq: number): string {
  return `${programId}::run-${seq}-${Date.now()}`;
}

export const WebPlayground: React.FC<WebPlaygroundProps> = ({
  program,
  isDesktop,
  mobileTab,
  onSwitchMobileTab,
  onSuccessfulRun,
  onNotify,
}) => {
  const [html, setHtml] = useState(program.starterHtml);
  const [css, setCss] = useState(program.starterCss);
  const [js, setJs] = useState(program.starterJs);
  const [activeFile, setActiveFile] = useState<EditorFileTab>('html');
  const [viewportMode, setViewportMode] = useState<PreviewViewport>('desktop');
  const [fullscreen, setFullscreen] = useState(false);
  const [consoleEntries, setConsoleEntries] = useState<PlaygroundConsoleEntry[]>([]);
  const [srcDoc, setSrcDoc] = useState('');
  const [iframeKey, setIframeKey] = useState(0);
  const [vendorsReady, setVendorsReady] = useState(program.libraries.length === 0);
  const [copied, setCopied] = useState(false);
  const [dirty, setDirty] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const vendorsRef = useRef<ResolvedVendorBundles>({});
  const runSeqRef = useRef(0);
  const activeRunIdRef = useRef('');

  const compileAndMount = useCallback(
    (nextHtml: string, nextCss: string, nextJs: string, vendors: ResolvedVendorBundles) => {
      runSeqRef.current += 1;
      const runId = makeRunId(program.id, runSeqRef.current);
      activeRunIdRef.current = runId;
      const compiled = buildPlaygroundSrcDoc({
        html: nextHtml,
        css: nextCss,
        js: nextJs,
        runId,
        vendors,
        title: `${program.title} — DOJO Playground`,
      });
      setConsoleEntries([]);
      setSrcDoc(compiled);
      setIframeKey((prev) => prev + 1);
    },
    [program.id, program.title]
  );

  // Reset source and load local offline vendor bundles when switching programs.
  // Never marks completion on initial open — student must actively click Run Code.
  useEffect(() => {
    let cancelled = false;
    setHtml(program.starterHtml);
    setCss(program.starterCss);
    setJs(program.starterJs);
    setActiveFile('html');
    setViewportMode('desktop');
    setFullscreen(false);
    setCopied(false);
    setDirty(false);
    setConsoleEntries([]);

    const initialize = async () => {
      let resolved: ResolvedVendorBundles = {};
      if (program.libraries.length > 0) {
        setVendorsReady(false);
        const mod = await import('../labs/webVendorBundles');
        resolved = mod.resolveVendorBundles(program.libraries);
      }
      if (cancelled) return;
      vendorsRef.current = resolved;
      setVendorsReady(true);
      compileAndMount(program.starterHtml, program.starterCss, program.starterJs, resolved);
    };

    void initialize();
    return () => {
      cancelled = true;
    };
  }, [program, compileAndMount]);

  // Listen to strictly validated console / error messages from the sandboxed iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) return;
      const validated = validateConsoleBridgeMessage(event.data, activeRunIdRef.current);
      if (!validated) return;
      if (validated.type === 'ready') return;

      setConsoleEntries((prev) => {
        const nextEntry: PlaygroundConsoleEntry = {
          id: `${activeRunIdRef.current}-${prev.length + 1}-${Math.random().toString(36).slice(2, 6)}`,
          level: validated.level,
          messages: validated.messages,
          timestamp: validated.timestamp,
        };
        const next = [...prev, nextEntry];
        return next.length > MAX_CONSOLE_ENTRIES ? next.slice(next.length - MAX_CONSOLE_ENTRIES) : next;
      });
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Escape exits fullscreen preview cleanly
  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen]);

  const handleRunCode = useCallback(() => {
    compileAndMount(html, css, js, vendorsRef.current);
    onSuccessfulRun();
    if (!isDesktop && mobileTab === 'code') {
      onSwitchMobileTab('preview');
    }
  }, [compileAndMount, html, css, js, onSuccessfulRun, isDesktop, mobileTab, onSwitchMobileTab]);

  const handleReset = useCallback(() => {
    setHtml(program.starterHtml);
    setCss(program.starterCss);
    setJs(program.starterJs);
    setDirty(false);
    compileAndMount(program.starterHtml, program.starterCss, program.starterJs, vendorsRef.current);
    onNotify('Restored original assignment source code.');
  }, [program, compileAndMount, onNotify]);

  const handleCopySource = async () => {
    try {
      const fullDoc = buildDownloadableHtml(program, html, css, js);
      await navigator.clipboard.writeText(fullDoc);
      setCopied(true);
      onNotify('Copied HTML/CSS/JS source to clipboard.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Clipboard access was blocked by the browser.');
    }
  };

  const handleDownloadSource = () => {
    try {
      const fullDoc = buildDownloadableHtml(program, html, css, js);
      const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${program.id}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      onNotify(`Downloaded ${program.id}.html`);
    } catch {
      onNotify('Unable to download file in this browser.');
    }
  };

  const activeCode = activeFile === 'html' ? html : activeFile === 'css' ? css : js;
  const setActiveCode = (value: string) => {
    setDirty(true);
    if (activeFile === 'html') setHtml(value);
    else if (activeFile === 'css') setCss(value);
    else setJs(value);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunCode();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${activeCode.slice(0, start)}  ${activeCode.slice(end)}`;
      setActiveCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  };

  const errorCount = consoleEntries.filter((entry) => entry.level === 'error').length;
  const lineCount = activeCode.split('\n').length;

  const previewFrameWidthClass =
    viewportMode === 'mobile'
      ? 'mx-auto w-full max-w-[375px]'
      : viewportMode === 'tablet'
        ? 'mx-auto w-full max-w-[768px]'
        : 'w-full';

  const renderViewportControls = () => (
    <div
      className="inline-flex items-center rounded-full border border-[#f5f0e5]/14 bg-[#0d1013] p-0.5"
      role="group"
      aria-label="Preview viewport size"
    >
      {(
        [
          { id: 'desktop', label: 'Desktop', icon: Monitor },
          { id: 'tablet', label: 'Tablet', icon: Tablet },
          { id: 'mobile', label: 'Mobile', icon: Smartphone },
        ] as const
      ).map(({ id, label, icon: Icon }) => {
        const active = viewportMode === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setViewportMode(id)}
            aria-pressed={active}
            title={`${label} preview`}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
              active
                ? 'bg-[#ff5138] text-[#080a0c]'
                : 'text-[#a39e95] hover:text-[#f5f0e5]'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );

  const renderEditorPanel = () => (
    <section
      aria-label="Source code editor"
      className="flex flex-col overflow-hidden rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c]"
    >
      {/* File Tabs + Line Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f0e5]/10 bg-[#111519] px-3 py-2.5">
        <div className="inline-flex items-center gap-1" role="tablist" aria-label="Source files">
          {(
            [
              { id: 'html', label: 'index.html' },
              { id: 'css', label: 'styles.css' },
              { id: 'js', label: 'script.js' },
            ] as const
          ).map((tab) => {
            const active = activeFile === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFile(tab.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border border-[#ff5138]/50 bg-[#ff5138]/14 text-[#f5f0e5]'
                    : 'border border-transparent text-[#a39e95] hover:bg-[#1a2027] hover:text-[#f5f0e5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-[#a39e95]">
          {dirty && <span className="text-[#fbbf24]">Modified</span>}
          <span>{lineCount} lines</span>
        </div>
      </div>

      {/* Code Textarea */}
      <div className="relative flex-1 bg-[#0b0e11]">
        <label htmlFor={`dojo-editor-${program.id}-${activeFile}`} className="sr-only">
          Edit {activeFile.toUpperCase()} source code
        </label>
        <textarea
          id={`dojo-editor-${program.id}-${activeFile}`}
          value={activeCode}
          onChange={(e) => setActiveCode(e.target.value)}
          onKeyDown={handleEditorKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          className="h-[420px] w-full resize-none bg-transparent p-4 font-mono text-xs leading-relaxed text-[#f5f0e5] focus:outline-none lg:h-[520px]"
        />
      </div>

      {/* Editor Footer Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#f5f0e5]/10 bg-[#111519] px-4 py-2 font-mono text-[11px] text-[#a39e95]">
        <span>Press Ctrl+Enter / Cmd+Enter to run</span>
        <span>
          {program.libraries.length > 0
            ? `Offline bundle: ${program.libraries.map((l) => (l === 'jquery' ? 'jQuery' : 'Bootstrap 5')).join(' + ')}`
            : 'Pure HTML5 · CSS3 · JavaScript'}
        </span>
      </div>
    </section>
  );

  const renderConsolePanel = () => (
    <section
      aria-label="Playground console output"
      className="overflow-hidden rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c]"
    >
      <div className="flex items-center justify-between border-b border-[#f5f0e5]/10 bg-[#111519] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-[#f5f0e5]">
          <Terminal className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
          <span>Console</span>
          <span className="rounded-full border border-[#f5f0e5]/14 bg-[#0d1013] px-2 py-0.5 text-[10px] text-[#a39e95]">
            {consoleEntries.length}
          </span>
          {errorCount > 0 && (
            <span className="rounded-full border border-[#ff5138]/45 bg-[#ff5138]/14 px-2 py-0.5 text-[10px] text-[#ff8e7e]">
              {errorCount} {errorCount === 1 ? 'error' : 'errors'}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setConsoleEntries([])}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#f5f0e5]/14 bg-[#0d1013] px-2.5 py-1 text-[11px] text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
        >
          <Trash2 className="h-3 w-3" aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

      <div
        role="log"
        aria-live="polite"
        className="max-h-48 min-h-[112px] overflow-y-auto bg-[#0b0e11] p-3 font-mono text-xs"
      >
        {consoleEntries.length === 0 ? (
          <p className="text-[#a39e95]/80">
            Console output and runtime errors from the preview appear here.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {consoleEntries.map((entry) => {
              const toneClass =
                entry.level === 'error'
                  ? 'border-[#ff5138]/40 bg-[#ff5138]/10 text-[#ff9b8e]'
                  : entry.level === 'warn'
                    ? 'border-[#fbbf24]/35 bg-[#fbbf24]/10 text-[#fcd34d]'
                    : 'border-[#f5f0e5]/8 bg-[#14181c]/70 text-[#dfd8ca]';
              return (
                <li
                  key={entry.id}
                  className={`flex items-start gap-2 rounded-lg border px-2.5 py-1.5 ${toneClass}`}
                >
                  <span className="shrink-0 text-[10px] uppercase opacity-75">
                    [{entry.level}]
                  </span>
                  <span className="min-w-0 flex-1 break-words whitespace-pre-wrap">
                    {entry.messages.join(' ')}
                  </span>
                  {entry.timestamp && (
                    <span className="shrink-0 text-[10px] opacity-60">{entry.timestamp}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );

  const renderExplanationCard = () => (
    <section
      aria-label="Assignment question and explanation"
      className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f0e5]/10 pb-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-[#ff5138]" aria-hidden="true" />
          <h2 className="font-serif text-xl text-[#f5f0e5]">Assignment Brief &amp; Explanation</h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#ff5138]">
          {program.category}
        </span>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#ff5138]">
            Assignment Question
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#f5f0e5]">
            {program.assignmentQuestion}
          </p>
        </div>

        <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#a39e95]">
            Technical Concept
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#cfc8ba]">{program.conceptNote}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {program.focusTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#f5f0e5]/14 bg-[#0d1013] px-2.5 py-1 font-mono text-[11px] text-[#cfc8ba]"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-[11px] text-[#a39e95]">{program.sourceNote}</p>
      </div>
    </section>
  );

  const previewContainerClass = fullscreen
    ? 'fixed inset-0 z-50 flex flex-col bg-[#080a0c] p-3 sm:p-5'
    : 'flex flex-col overflow-hidden rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c]';

  const previewVisible = fullscreen || isDesktop || mobileTab === 'preview';

  return (
    <div className="space-y-4">
      {/* Unified Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRunCode}
            disabled={!vendorsReady}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5138] px-4 py-1.5 text-xs font-semibold text-[#080a0c] transition-all hover:bg-[#ff6954] active:scale-[0.98] disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Run Code</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#0d1013] px-3.5 py-1.5 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#f5f0e5]/40"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopySource()}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#0d1013] px-3 py-1.5 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#4ade80]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#a39e95]" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadSource}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#0d1013] px-3 py-1.5 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
          >
            <Download className="h-3.5 w-3.5 text-[#a39e95]" aria-hidden="true" />
            <span>Download .html</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace (Desktop) / Tabbed Panels (Mobile) with SINGLE mounted iframe */}
      <div className={isDesktop ? 'grid gap-4 xl:grid-cols-12' : 'space-y-4'}>
        {/* Code Editor Column */}
        {(isDesktop || mobileTab === 'code') && (
          <div className={isDesktop ? 'xl:col-span-5' : ''}>{renderEditorPanel()}</div>
        )}

        {/* Preview + Console Column */}
        <div
          className={
            isDesktop
              ? 'space-y-4 xl:col-span-7'
              : previewVisible || mobileTab === 'console'
                ? 'space-y-4'
                : 'hidden'
          }
        >
          {/* Live Sandboxed Preview (stays mounted on mobile so state & console survive tab switches) */}
          <section
            aria-label="Live sandboxed preview"
            className={`${previewContainerClass} ${!previewVisible ? 'hidden' : ''}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f0e5]/10 bg-[#111519] px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#4ade80]" aria-hidden="true" />
                <span className="font-mono text-xs text-[#f5f0e5]">Live Preview</span>
                <span className="hidden font-mono text-[10px] text-[#a39e95] sm:inline">
                  Sandboxed · Offline
                </span>
              </div>

              <div className="flex items-center gap-2">
                {renderViewportControls()}
                {fullscreen && (
                  <button
                    type="button"
                    onClick={handleRunCode}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#ff5138] px-3 py-1 text-[11px] font-semibold text-[#080a0c]"
                  >
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Run</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFullscreen((prev) => !prev)}
                  aria-label={fullscreen ? 'Exit fullscreen preview' : 'Open fullscreen preview'}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#f5f0e5]/14 bg-[#0d1013] text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
                >
                  {fullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div
              className={`bg-[#080a0c] p-2 sm:p-3 ${
                fullscreen ? 'flex-1 overflow-auto' : 'overflow-x-auto'
              }`}
            >
              <div
                className={`${previewFrameWidthClass} overflow-hidden rounded-xl border border-[#f5f0e5]/14 bg-[#0d1013] transition-[max-width] duration-200 ${
                  fullscreen ? 'h-full' : ''
                }`}
              >
                {vendorsReady && srcDoc ? (
                  <iframe
                    key={iframeKey}
                    ref={iframeRef}
                    title={`${program.title} live preview`}
                    sandbox="allow-scripts allow-forms"
                    referrerPolicy="no-referrer"
                    srcDoc={srcDoc}
                    className={`block w-full border-0 bg-[#0d1013] ${
                      fullscreen ? 'h-full min-h-[75vh]' : 'h-[430px] lg:h-[460px]'
                    }`}
                  />
                ) : (
                  <div className="flex h-[430px] items-center justify-center font-mono text-xs text-[#a39e95]">
                    Loading offline runtime...
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Console Panel */}
          {(isDesktop || mobileTab === 'console') && renderConsolePanel()}
        </div>
      </div>

      {/* Explanation Panel */}
      {(isDesktop || mobileTab === 'explanation') && renderExplanationCard()}
    </div>
  );
};
