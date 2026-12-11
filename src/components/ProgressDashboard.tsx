import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Play,
  Star,
  Trash2,
} from 'lucide-react';
import type { LabProgressState, ProgramDef, SubjectId } from '../types/lab';
import { SUBJECTS, getSubjectById } from '../data/subjects';
import {
  ALL_PROGRAMS,
  IMPLEMENTED_PROGRAMS,
  getImplementedProgramsBySubject,
  getProgramById,
  isProgramImplemented,
} from '../labs/registry';
import { GlassButton, LiquidGlass, ProgressBar } from './LiquidGlass';

interface ProgressDashboardProps {
  progress: LabProgressState;
  initialFocus?: 'overview' | 'favorites';
  reducedMotion: boolean;
  onBackHome: () => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenProgram: (program: ProgramDef) => void;
  onResetAllProgress: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  progress,
  initialFocus = 'overview',
  reducedMotion,
  onBackHome,
  onSelectSubject,
  onOpenProgram,
  onResetAllProgress,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const totalRegisteredCount = ALL_PROGRAMS.length;
  const totalInteractiveCount = IMPLEMENTED_PROGRAMS.length;
  const completedCount = progress.completedIds.filter((id) => {
    const prog = getProgramById(id);
    return prog ? isProgramImplemented(prog) : false;
  }).length;
  const overallPct =
    totalInteractiveCount > 0 ? Math.round((completedCount / totalInteractiveCount) * 100) : 0;

  const recentPrograms = progress.recentProgramIds
    .map((id) => getProgramById(id))
    .filter((p): p is ProgramDef => Boolean(p));

  const latestProgram = recentPrograms[0] ?? null;

  const favoritePrograms = progress.favoriteIds
    .map((id) => getProgramById(id))
    .filter((p): p is ProgramDef => Boolean(p));

  return (
    <main className="dojo-page-bottom-pad mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-3.5 py-1.5 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to home</span>
      </button>

      {/* Editorial Header */}
      <header className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#f5f0e5]/12 pb-6">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
            {initialFocus === 'favorites' ? 'Saved Programs & Progress' : 'Local Progress Ledger'}
          </div>
          <h1 className="mt-2 font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
            {initialFocus === 'favorites' ? 'Saved Programs' : 'Your Progress'}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#cfc8ba]">
            Recorded locally on this device only after a successful program execution. Opening a lab
            without running it never awards completion credit.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#ff5138]/45 bg-[#ff5138]/10 px-4 py-2 text-xs font-medium text-[#ff8e7e] transition-colors hover:bg-[#ff5138]/20 hover:text-[#f5f0e5]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset progress</span>
        </button>
      </header>

      {/* Accurate Metric Summary Row */}
      <section className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Progress summary metrics">
        <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#a39e95]">
            Completed Interactive Labs
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#f5f0e5]">
            {completedCount}
            <span className="text-lg font-normal text-[#a39e95]"> / {totalInteractiveCount}</span>
          </div>
          <div className="mt-3">
            <ProgressBar value={overallPct} label="Overall lab completion" reducedMotion={reducedMotion} />
          </div>
        </div>

        <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#a39e95]">
            Overall Completion
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#ff5138]">
            {overallPct}%
          </div>
          <p className="mt-2 text-xs text-[#a39e95]">
            {totalRegisteredCount} interactive assignments ready across {SUBJECTS.length} subjects
          </p>
        </div>

        <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#a39e95]">
            Saved Favorites
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#f5f0e5]">
            {favoritePrograms.length}
          </div>
          <p className="mt-2 text-xs text-[#a39e95]">
            {recentPrograms.length} recently opened experiment{recentPrograms.length === 1 ? '' : 's'} tracked locally
          </p>
        </div>
      </section>

      {/* Resume Last Program */}
      {latestProgram && (
        <section
          aria-label="Resume last program"
          className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#ff5138]/35 bg-[#14181c] p-5"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#ff5138]">
              Resume Most Recent
            </div>
            <div className="mt-1 font-serif text-2xl text-[#f5f0e5]">{latestProgram.title}</div>
            <div className="mt-0.5 font-mono text-xs text-[#a39e95]">
              {getSubjectById(latestProgram.subjectId)?.courseCode} ·{' '}
              {getSubjectById(latestProgram.subjectId)?.title}
            </div>
          </div>
          <GlassButton tone="vermilion" size="sm" type="button" onClick={() => onOpenProgram(latestProgram)}>
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open workspace</span>
          </GlassButton>
        </section>
      )}

      {/* Saved Favorites (promoted higher if user opened Saved Programs directly) */}
      <section
        id="saved-programs-section"
        aria-labelledby="saved-programs-heading"
        className="mt-8"
      >
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4 text-[#ff5138]" aria-hidden="true" />
          <h2 id="saved-programs-heading" className="font-serif text-2xl text-[#f5f0e5]">
            Saved Programs ({favoritePrograms.length})
          </h2>
        </div>

        {favoritePrograms.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-6 text-sm text-[#a39e95]">
            No saved programs yet. Star any lab experiment inside a subject library or workspace to pin it here.
          </div>
        ) : (
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {favoritePrograms.map((prog) => {
              const subj = getSubjectById(prog.subjectId);
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => onOpenProgram(prog)}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-4 text-left transition-colors hover:border-[#ff5138]/55"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="text-[#ff5138]">
                        {subj?.courseCode} · {prog.kind === 'web-playground' ? 'Lab' : 'Exp'}{' '}
                        {String(prog.order).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-[#f5f0e5]">
                      {prog.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#a39e95]" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Recently Opened Programs */}
      <section aria-labelledby="recent-programs-heading" className="mt-8">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#ff5138]" aria-hidden="true" />
          <h2 id="recent-programs-heading" className="font-serif text-2xl text-[#f5f0e5]">
            Recently Opened
          </h2>
        </div>

        {recentPrograms.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-6 text-sm text-[#a39e95]">
            Open any lab workspace to build your quick-resume history.
          </div>
        ) : (
          <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {recentPrograms.map((prog) => {
              const subj = getSubjectById(prog.subjectId);
              const done = progress.completedIds.includes(prog.id);
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => onOpenProgram(prog)}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-4 text-left transition-colors hover:border-[#ff5138]/55"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="text-[#ff5138]">{subj?.shortTitle}</span>
                      {done ? (
                        <span className="text-[#4ade80]">· Completed</span>
                      ) : prog.kind === 'web-playground' ? (
                        <span className="text-[#cfc8ba]">· Ready to Practice</span>
                      ) : null}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-medium text-[#f5f0e5]">
                      {prog.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#a39e95]" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Subject Breakdown */}
      <section aria-labelledby="subject-breakdown-heading" className="mt-8">
        <h2 id="subject-breakdown-heading" className="font-serif text-2xl text-[#f5f0e5]">
          Completion by Subject
        </h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {SUBJECTS.map((subject) => {
            const implementedItems = getImplementedProgramsBySubject(subject.id);
            const done = implementedItems.filter((p) => progress.completedIds.includes(p.id)).length;
            const pct =
              implementedItems.length > 0 ? Math.round((done / implementedItems.length) * 100) : 0;

            return (
              <div
                key={subject.id}
                className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-[#ff5138]">{subject.courseCode}</div>
                    <h3 className="mt-1 font-serif text-2xl text-[#f5f0e5]">{subject.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectSubject(subject.id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#f5f0e5]/14 bg-[#0d1013] px-3 py-1 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
                  >
                    <span>Open</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex justify-between font-mono text-xs tabular-nums text-[#a39e95]">
                    <span>
                      {done} of {implementedItems.length} completed
                    </span>
                    <span className="text-[#f5f0e5]">{pct}%</span>
                  </div>
                  <ProgressBar
                    value={pct}
                    label={`${subject.title} completion`}
                    reducedMotion={reducedMotion}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Confirmation dialog for resetting progress */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080a0c]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-progress-title"
        >
          <LiquidGlass variant="strong" shape="panel" className="w-full max-w-md p-6">
            <h2 id="reset-progress-title" className="font-serif text-2xl text-[#f5f0e5]">
              Reset all local progress?
            </h2>
            <p className="mt-2 text-sm text-[#cfc8ba]">
              This clears all {completedCount} completed records, {favoritePrograms.length} saved
              favorites, and your recently opened history stored on this device. This action cannot
              be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <GlassButton
                tone="glass"
                size="sm"
                type="button"
                onClick={() => setConfirmOpen(false)}
              >
                Cancel
              </GlassButton>
              <GlassButton
                tone="vermilion"
                size="sm"
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmOpen(false);
                }}
              >
                Yes, reset everything
              </GlassButton>
            </div>
          </LiquidGlass>
        </div>
      )}
    </main>
  );
};
