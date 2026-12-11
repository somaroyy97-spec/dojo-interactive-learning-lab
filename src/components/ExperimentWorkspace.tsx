import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  RotateCcw,
  Star,
} from 'lucide-react';
import type {
  ProgramDef,
  SimulationOutput,
  StandardProgramDef,
  SubjectInfo,
} from '../types/lab';
import { OutputRenderer } from './OutputRenderer';
import { DsaStepVisualizer } from './DsaStepVisualizer';
import { BookStackWorkspace, RailwayQueueWorkspace } from './InteractiveStructures';
import { DbmsWorkspace } from './DbmsWorkspace';
import { WebPlayground, type WebPlaygroundMobileTab } from './WebPlayground';
import { SegmentedControl } from './LiquidGlass';
import { MOTION_DURATIONS, MOTION_EASINGS } from '../lib/motion';

type MobileWorkspaceTab = 'input' | 'output' | 'code' | 'explanation';

interface ExperimentWorkspaceProps {
  subject: SubjectInfo;
  subjectPrograms: ProgramDef[];
  program: ProgramDef;
  previousProgram: ProgramDef | null;
  nextProgram: ProgramDef | null;
  completedIds: string[];
  isCompleted: boolean;
  isFavorite: boolean;
  reducedMotion: boolean;
  onBackToSubject: () => void;
  onSelectProgram: (program: ProgramDef) => void;
  onToggleFavorite: (programId: string) => void;
  onMarkCompleted: (programId: string) => void;
  onNotify: (message: string) => void;
}

const MOBILE_TABS: readonly { id: MobileWorkspaceTab; label: string }[] = [
  { id: 'input', label: 'Input' },
  { id: 'output', label: 'Output' },
  { id: 'code', label: 'Code' },
  { id: 'explanation', label: 'Explanation' },
];

const WEB_MOBILE_TABS: readonly { id: WebPlaygroundMobileTab; label: string }[] = [
  { id: 'code', label: 'Code' },
  { id: 'preview', label: 'Preview' },
  { id: 'console', label: 'Console' },
  { id: 'explanation', label: 'Explanation' },
];

function buildDefaultInputs(program: StandardProgramDef): Record<string, string> {
  const initial: Record<string, string> = {};
  for (const field of program.fields) {
    initial[field.key] = field.defaultValue;
  }
  return initial;
}

function getFileExtension(language: ProgramDef['referenceLanguage']): string {
  if (language === 'C') return 'c';
  if (language === 'Python') return 'py';
  if (language === 'HTML/CSS/JS') return 'html';
  return 'sql';
}

function useIsDesktopLayout(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export const ExperimentWorkspace: React.FC<ExperimentWorkspaceProps> = ({
  subject,
  subjectPrograms,
  program,
  previousProgram,
  nextProgram,
  completedIds,
  isCompleted,
  isFavorite,
  reducedMotion,
  onBackToSubject,
  onSelectProgram,
  onToggleFavorite,
  onMarkCompleted,
  onNotify,
}) => {
  const isDesktop = useIsDesktopLayout();
  const isStandardOrSteps = program.kind === 'standard' || program.kind === 'dsa-steps';
  const [inputs, setInputs] = useState<Record<string, string>>(() =>
    isStandardOrSteps ? buildDefaultInputs(program) : {}
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [output, setOutput] = useState<SimulationOutput | null>(null);
  const [showReference, setShowReference] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileTab, setMobileTab] = useState<MobileWorkspaceTab>('input');
  const [webMobileTab, setWebMobileTab] = useState<WebPlaygroundMobileTab>('preview');

  // Reset workspace cleanly whenever switching programs (never auto-credits on open)
  useEffect(() => {
    if (program.kind === 'standard' || program.kind === 'dsa-steps') {
      setInputs(buildDefaultInputs(program));
    } else {
      setInputs({});
    }
    setFieldErrors({});
    setFormError(null);
    setOutput(null);
    setShowReference(false);
    setCopied(false);
    setMobileTab('input');
    setWebMobileTab('preview');
  }, [program]);

  const handleRunStandard = (e: React.FormEvent) => {
    e.preventDefault();
    if (program.kind !== 'standard' && program.kind !== 'dsa-steps') return;
    const result = program.run(inputs);
    if (!result.ok) {
      setFieldErrors(result.fieldErrors);
      setFormError(result.message);
      setOutput(null);
      return;
    }
    setFieldErrors({});
    setFormError(null);
    setOutput(result.output);
    onMarkCompleted(program.id);
    // On mobile, switch straight to Output after a successful run so result is immediately visible
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileTab('output');
    }
  };

  const handleResetStandard = () => {
    if (program.kind !== 'standard' && program.kind !== 'dsa-steps') return;
    setInputs(buildDefaultInputs(program));
    setFieldErrors({});
    setFormError(null);
    setOutput(null);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(program.referenceCode);
      setCopied(true);
      onNotify(`${program.referenceLanguage} reference source copied to clipboard.`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      onNotify('Clipboard access was blocked by the browser.');
    }
  };

  const handleDownloadCode = () => {
    try {
      const ext = getFileExtension(program.referenceLanguage);
      const blob = new Blob([program.referenceCode], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${program.id}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      onNotify(`Downloaded ${program.id}.${ext}`);
    } catch {
      onNotify('Unable to download reference file in this browser.');
    }
  };

  const orderLabel = String(program.order).padStart(2, '0');

  const renderInputForm = () => {
    if (program.kind !== 'standard' && program.kind !== 'dsa-steps') return null;
    return (
      <form
        onSubmit={handleRunStandard}
        noValidate
        className="space-y-4 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5"
      >
        <div className="flex items-center justify-between border-b border-[#f5f0e5]/10 pb-3">
          <h2 className="font-serif text-xl text-[#f5f0e5]">Inputs</h2>
          <span className="font-mono text-[11px] text-[#a39e95]">
            TypeScript Simulation
          </span>
        </div>

        {program.fields.map((field) => {
          const errorMsg = fieldErrors[field.key];
          const inputId = `field-${program.id}-${field.key}`;
          return (
            <div key={field.key}>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor={inputId} className="text-xs font-medium text-[#f5f0e5]">
                  {field.label}
                </label>
                {field.unit && (
                  <span className="font-mono text-[11px] text-[#a39e95]">{field.unit}</span>
                )}
              </div>

              {field.type === 'textarea' ? (
                <textarea
                  id={inputId}
                  rows={4}
                  value={inputs[field.key] ?? ''}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(errorMsg)}
                  aria-describedby={errorMsg ? `${inputId}-err` : undefined}
                  className={`mt-1.5 w-full rounded-xl border bg-[#0d1013] px-3 py-2 text-sm text-[#f5f0e5] placeholder:text-[#a39e95]/70 transition-colors focus:outline-none ${
                    errorMsg
                      ? 'border-[#ff5138]'
                      : 'border-[#f5f0e5]/16 focus:border-[#ff5138]'
                  }`}
                />
              ) : field.type === 'select' && field.options ? (
                <select
                  id={inputId}
                  value={inputs[field.key] ?? field.defaultValue}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#f5f0e5]/16 bg-[#0d1013] px-3 py-2 text-sm text-[#f5f0e5] transition-colors focus:border-[#ff5138] focus:outline-none"
                >
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={inputId}
                  type="text"
                  inputMode={
                    field.type === 'number' || field.type === 'integer' ? 'decimal' : 'text'
                  }
                  value={inputs[field.key] ?? ''}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(errorMsg)}
                  aria-describedby={errorMsg ? `${inputId}-err` : undefined}
                  className={`mt-1.5 w-full rounded-xl border bg-[#0d1013] px-3 py-2 font-mono text-sm text-[#f5f0e5] placeholder:text-[#a39e95]/70 transition-colors focus:outline-none ${
                    errorMsg
                      ? 'border-[#ff5138]'
                      : 'border-[#f5f0e5]/16 focus:border-[#ff5138]'
                  }`}
                />
              )}

              {field.helperText && !errorMsg && (
                <p className="mt-1 text-[11px] text-[#a39e95]">{field.helperText}</p>
              )}
              {errorMsg && (
                <p id={`${inputId}-err`} className="mt-1 text-xs text-[#ff8e7e]">
                  {errorMsg}
                </p>
              )}
            </div>
          );
        })}

        {formError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-[#ff5138]/55 bg-[#ff5138]/12 p-3 text-xs text-[#f5f0e5]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5138]" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="submit"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5138] px-5 py-2 text-xs font-semibold text-[#080a0c] transition-all hover:bg-[#ff6954] active:scale-[0.98]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Run</span>
          </button>
          <button
            type="button"
            onClick={handleResetStandard}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/18 bg-[#0d1013] px-4 py-2 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#f5f0e5]/45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </form>
    );
  };

  const renderOutputPanel = () => {
    if (program.kind !== 'standard' && program.kind !== 'dsa-steps') return null;
    return (
      <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
        <div className="mb-4 flex items-center justify-between border-b border-[#f5f0e5]/10 pb-3">
          <h2 className="font-serif text-xl text-[#f5f0e5]">
            {program.kind === 'dsa-steps' ? 'Interactive Step Trace' : 'Output & Trace'}
          </h2>
          <span className="font-mono text-[11px] text-[#a39e95]">
            {output ? 'Updated' : 'Ready to run'}
          </span>
        </div>

        {!output ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-[#f5f0e5]/14 bg-[#0d1013] p-6 text-center">
            <p className="text-sm font-medium text-[#f5f0e5]">
              Sample inputs are prefilled and ready.
            </p>
            <p className="mt-1 max-w-sm text-xs text-[#a39e95]">
              Edit any value and press Run to compute results, inspect step traces, and record completion.
            </p>
          </div>
        ) : (
          <motion.div
            key={output.headline}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATIONS.component, ease: MOTION_EASINGS.editorial }}
          >
            {program.kind === 'dsa-steps' && output.arraySteps ? (
              <DsaStepVisualizer
                steps={output.arraySteps}
                headline={output.headline}
                summary={output.summary}
                reducedMotion={reducedMotion}
              />
            ) : (
              <OutputRenderer output={output} />
            )}
          </motion.div>
        )}
      </div>
    );
  };

  const renderReferenceCard = (alwaysExpanded: boolean) => (
    <section className="overflow-hidden rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
        {alwaysExpanded ? (
          <h2 className="font-serif text-xl text-[#f5f0e5]">
            Reference Source ({program.referenceLanguage})
          </h2>
        ) : (
          <button
            type="button"
            onClick={() => setShowReference((prev) => !prev)}
            aria-expanded={showReference}
            className="inline-flex cursor-pointer items-center gap-2 text-left text-sm font-semibold text-[#f5f0e5]"
          >
            <span>Reference Source ({program.referenceLanguage})</span>
            {showReference ? (
              <ChevronUp className="h-4 w-4 text-[#a39e95]" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#a39e95]" aria-hidden="true" />
            )}
          </button>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopyCode()}
            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#0d1013] px-3 py-1.5 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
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
            onClick={handleDownloadCode}
            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#0d1013] px-3 py-1.5 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
          >
            <Download className="h-3.5 w-3.5 text-[#a39e95]" aria-hidden="true" />
            <span>.{getFileExtension(program.referenceLanguage)}</span>
          </button>
        </div>
      </div>

      {(alwaysExpanded || showReference) && (
        <div className="border-t border-[#f5f0e5]/10 bg-[#0d1013] p-5">
          <p className="mb-3 text-xs text-[#a39e95]">
            {program.kind === 'dbms-sql'
              ? 'Reference SQLite solution matching the lab manual objective. Executed locally via sql.js WebAssembly.'
              : `Complete ${program.referenceLanguage} reference source for BCA manual study. Interactive controls run a TypeScript simulation of the same algorithm.`}
          </p>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#f5f0e5]">
            <code>{program.referenceCode}</code>
          </pre>
        </div>
      )}
    </section>
  );

  return (
    <main className="dojo-page-bottom-pad mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
      {/* Top breadcrumb bar + sidebar toggle + status + favorite */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-expanded={sidebarOpen}
            aria-label={sidebarOpen ? 'Collapse subject sidebar' : 'Expand subject sidebar'}
            className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-3 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5] lg:inline-flex"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
            ) : (
              <PanelLeftOpen className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
            )}
            <span>{sidebarOpen ? 'Hide list' : 'Show list'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToSubject}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-3.5 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {subject.title} ({subject.courseCode})
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/35 bg-[#4ade80]/10 px-3 py-1 font-mono text-xs text-[#4ade80]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Completed
            </span>
          ) : program.kind === 'web-playground' ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f0e5]/18 bg-[#14181c] px-3 py-1 font-mono text-xs text-[#cfc8ba]">
              Ready to Practice
            </span>
          ) : (
            <span className="hidden text-xs text-[#a39e95] sm:inline">
              Run successfully to mark complete
            </span>
          )}

          <button
            type="button"
            onClick={() => onToggleFavorite(program.id)}
            aria-pressed={isFavorite}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
              isFavorite
                ? 'border-[#ff5138]/60 bg-[#ff5138]/12 text-[#ff5138]'
                : 'border-[#f5f0e5]/16 bg-[#14181c] text-[#f5f0e5] hover:border-[#f5f0e5]/40'
            }`}
          >
            <Star
              className="h-3.5 w-3.5"
              fill={isFavorite ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isFavorite ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-6">
        {/* Desktop Collapsible Subject Sidebar */}
        {sidebarOpen && (
          <aside
            aria-label={`${subject.title} experiments`}
            className="hidden w-64 shrink-0 self-start rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-3.5 lg:sticky lg:top-20 lg:block"
          >
            <div className="border-b border-[#f5f0e5]/10 px-1.5 pb-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#ff5138]">
                {subject.courseCode}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-[#f5f0e5]">
                {subject.title}
              </div>
            </div>
            <ul className="mt-2.5 max-h-[65vh] space-y-1 overflow-y-auto pr-0.5">
              {subjectPrograms.map((item) => {
                const active = item.id === program.id;
                const done = completedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProgram(item)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                        active
                          ? 'border border-[#ff5138]/45 bg-[#ff5138]/14 font-semibold text-[#f5f0e5]'
                          : 'text-[#a39e95] hover:bg-[#1c2126] hover:text-[#f5f0e5]'
                      }`}
                    >
                      <span className="truncate">
                        <span className="mr-1.5 font-mono text-[10px] text-[#ff5138]">
                          {String(item.order).padStart(2, '0')}
                        </span>
                        {item.title}
                      </span>
                      {done && (
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#4ade80]"
                          aria-label="Completed"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}

        {/* Main Workspace Column */}
        <div className="min-w-0 flex-1">
          {/* Header */}
          <header className="border-b border-[#f5f0e5]/12 pb-5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#a39e95]">
              <span className="text-[#ff5138]">
                {subject.courseCode} · {program.kind === 'web-playground' ? 'Lab' : 'Exp'}{' '}
                {orderLabel}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="hidden sm:inline">{subject.runtimeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                {program.kind === 'web-playground'
                  ? program.category
                  : `Reference: ${program.referenceLanguage}`}
              </span>
            </div>
            <h1 className="mt-2 font-serif text-3xl leading-tight text-[#f5f0e5] sm:text-4xl">
              {program.title}
            </h1>
            <p className="mt-2 hidden max-w-3xl text-sm leading-relaxed text-[#cfc8ba] lg:block">
              {program.kind === 'web-playground' ? program.shortDescription : program.conceptNote}
            </p>
          </header>

          {/* Responsive Workspace: single mounted DOM tree (Mobile Tabs < lg, Desktop Split >= lg) */}
          {program.kind === 'web-playground' ? (
            <div className="mt-5">
              {!isDesktop && (
                <div className="mb-4">
                  <SegmentedControl
                    options={WEB_MOBILE_TABS}
                    value={webMobileTab}
                    onChange={setWebMobileTab}
                    ariaLabel="Mobile web playground sections"
                    layoutGroupId={`mobile-web-tabs-${program.id}`}
                    reducedMotion={reducedMotion}
                  />
                </div>
              )}
              <WebPlayground
                program={program}
                isDesktop={isDesktop}
                mobileTab={webMobileTab}
                onSwitchMobileTab={setWebMobileTab}
                onSuccessfulRun={() => onMarkCompleted(program.id)}
                onNotify={onNotify}
              />
            </div>
          ) : !isDesktop ? (
            <div className="mt-5">
              <SegmentedControl
                options={MOBILE_TABS}
                value={mobileTab}
                onChange={setMobileTab}
                ariaLabel="Mobile workspace sections"
                layoutGroupId={`mobile-ws-tabs-${program.id}`}
                reducedMotion={reducedMotion}
              />

              <div className="mt-4">
                {mobileTab === 'input' && (
                  <>
                    {isStandardOrSteps && renderInputForm()}
                    {program.kind === 'dsa-stack' && (
                      <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-4">
                        <BookStackWorkspace
                          onSuccessfulOperation={() => onMarkCompleted(program.id)}
                          reducedMotion={reducedMotion}
                        />
                      </div>
                    )}
                    {program.kind === 'dsa-queue' && (
                      <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-4">
                        <RailwayQueueWorkspace
                          onSuccessfulOperation={() => onMarkCompleted(program.id)}
                          reducedMotion={reducedMotion}
                        />
                      </div>
                    )}
                    {program.kind === 'dbms-sql' && (
                      <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-4">
                        <DbmsWorkspace
                          program={program}
                          onSuccessfulRun={() => onMarkCompleted(program.id)}
                        />
                      </div>
                    )}
                  </>
                )}

                {mobileTab === 'output' && (
                  <>
                    {isStandardOrSteps ? (
                      renderOutputPanel()
                    ) : (
                      <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5 text-sm text-[#cfc8ba]">
                        This lab updates its live visualization directly inside the{' '}
                        <button
                          type="button"
                          onClick={() => setMobileTab('input')}
                          className="cursor-pointer font-semibold text-[#ff5138] underline underline-offset-4"
                        >
                          Input
                        </button>{' '}
                        tab.
                      </div>
                    )}
                  </>
                )}

                {mobileTab === 'code' && renderReferenceCard(true)}

                {mobileTab === 'explanation' && (
                  <div className="space-y-3 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
                    <div className="font-mono text-xs text-[#ff5138]">Concept &amp; Method</div>
                    <p className="text-sm leading-relaxed text-[#dfd8ca]">{program.conceptNote}</p>
                    <p className="text-xs text-[#a39e95]">{program.shortDescription}</p>
                    <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-3.5 font-mono text-xs text-[#a39e95]">
                      Runtime: {subject.runtimeLabel} · Reference: {program.referenceLanguage}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {isStandardOrSteps && (
                <div className="grid gap-6 xl:grid-cols-12">
                  <div className="xl:col-span-5">{renderInputForm()}</div>
                  <div className="xl:col-span-7">{renderOutputPanel()}</div>
                </div>
              )}

              {program.kind === 'dsa-stack' && (
                <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
                  <BookStackWorkspace
                    onSuccessfulOperation={() => onMarkCompleted(program.id)}
                    reducedMotion={reducedMotion}
                  />
                </div>
              )}

              {program.kind === 'dsa-queue' && (
                <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
                  <RailwayQueueWorkspace
                    onSuccessfulOperation={() => onMarkCompleted(program.id)}
                    reducedMotion={reducedMotion}
                  />
                </div>
              )}

              {program.kind === 'dbms-sql' && (
                <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
                  <DbmsWorkspace
                    program={program}
                    onSuccessfulRun={() => onMarkCompleted(program.id)}
                  />
                </div>
              )}

              {renderReferenceCard(false)}
            </div>
          )}

          {/* Previous / Next Program Sequence */}
          <nav
            aria-label="Program sequence navigation"
            className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#f5f0e5]/12 pt-6"
          >
            {previousProgram ? (
              <button
                type="button"
                onClick={() => onSelectProgram(previousProgram)}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-[#f5f0e5]/14 bg-[#14181c] px-4 py-3 text-left text-xs transition-colors hover:border-[#ff5138]"
              >
                <ArrowLeft className="h-4 w-4 text-[#ff5138]" aria-hidden="true" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#a39e95]">
                    Previous
                  </div>
                  <div className="mt-0.5 font-medium text-[#f5f0e5]">{previousProgram.title}</div>
                </div>
              </button>
            ) : (
              <span />
            )}

            {nextProgram ? (
              <button
                type="button"
                onClick={() => onSelectProgram(nextProgram)}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-[#f5f0e5]/14 bg-[#14181c] px-4 py-3 text-right text-xs transition-colors hover:border-[#ff5138]"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#a39e95]">
                    Next
                  </div>
                  <div className="mt-0.5 font-medium text-[#f5f0e5]">{nextProgram.title}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#ff5138]" aria-hidden="true" />
              </button>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>
    </main>
  );
};
