import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Play, Search, Star } from 'lucide-react';
import type { LabProgressState, ProgramDef, SubjectId } from '../types/lab';
import { SUBJECTS, getSubjectById } from '../data/subjects';
import {
  ALL_PROGRAMS,
  IMPLEMENTED_PROGRAMS,
  getImplementedProgramsBySubject,
  getProgramById,
  getProgramsBySubject,
  isProgramImplemented,
} from '../labs/registry';
import { SubjectCard } from './SubjectCard';

interface LabsOverviewViewProps {
  progress: LabProgressState;
  reducedMotion: boolean;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenProgram: (program: ProgramDef) => void;
}

export const LabsOverviewView: React.FC<LabsOverviewViewProps> = ({
  progress,
  reducedMotion,
  onSelectSubject,
  onOpenProgram,
}) => {
  const [query, setQuery] = useState('');

  const recentProgram = progress.recentProgramId ? getProgramById(progress.recentProgramId) : null;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_PROGRAMS.filter((prog) => {
      const subj = getSubjectById(prog.subjectId);
      return (
        prog.title.toLowerCase().includes(q) ||
        prog.shortDescription.toLowerCase().includes(q) ||
        prog.conceptNote.toLowerCase().includes(q) ||
        (subj?.title.toLowerCase().includes(q) ?? false) ||
        (subj?.courseCode.toLowerCase().includes(q) ?? false)
      );
    }).slice(0, 10);
  }, [query]);

  return (
    <main className="dojo-page-bottom-pad mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f5f0e5]/12 pb-6">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
            Practice Laboratories · {SUBJECTS.length} Subjects · {IMPLEMENTED_PROGRAMS.length}{' '}
            Interactive Assignments · Ready to Practice
          </div>
          <h1 className="mt-2 font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
            Subject Laboratories
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#cfc8ba]">
            Choose a BCA course track below or search across all {ALL_PROGRAMS.length} interactive C,
            Python, DSA, SQLite, and Web Development playgrounds.
          </p>
        </div>

        {/* Global quick search */}
        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a39e95]"
            aria-hidden="true"
          />
          <label htmlFor="global-lab-search" className="sr-only">
            Search all {ALL_PROGRAMS.length} registered assignments
          </label>
          <input
            id="global-lab-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search all ${ALL_PROGRAMS.length} assignments...`}
            className="w-full rounded-full border border-[#f5f0e5]/16 bg-[#14181c] py-2.5 pl-10 pr-4 text-sm text-[#f5f0e5] placeholder:text-[#a39e95]/75 transition-colors focus:border-[#ff5138] focus:outline-none"
          />
        </div>
      </header>

      {/* Instant cross-subject search matches */}
      {query.trim().length > 0 && (
        <section aria-label="Search results" className="mt-6">
          <div className="mb-3 font-mono text-xs text-[#a39e95]">
            {searchResults.length} match{searchResults.length === 1 ? '' : 'es'} for &ldquo;{query.trim()}&rdquo;
          </div>
          {searchResults.length === 0 ? (
            <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5 text-sm text-[#a39e95]">
              No matching assignments found. Try keywords like factorial, leap year, binary search,
              stack, join, jQuery, Bootstrap, or event delegation.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {searchResults.map((prog) => {
                const subj = getSubjectById(prog.subjectId);
                const implemented = isProgramImplemented(prog);
                const done = implemented && progress.completedIds.includes(prog.id);
                const fav = progress.favoriteIds.includes(prog.id);
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => onOpenProgram(prog)}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-4 text-left transition-colors hover:border-[#ff5138]/60"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span className="text-[#ff5138]">
                          {subj?.courseCode} · {prog.kind === 'web-playground' ? 'Lab' : 'Exp'}{' '}
                          {String(prog.order).padStart(2, '0')}
                        </span>
                        {!done && prog.kind === 'web-playground' && (
                          <span className="text-[#cfc8ba]">· Ready to Practice</span>
                        )}
                        {done && <Check className="h-3 w-3 text-[#4ade80]" aria-label="Completed" />}
                        {fav && (
                          <Star
                            className="h-3 w-3 text-[#ff5138]"
                            fill="currentColor"
                            aria-label="Saved"
                          />
                        )}
                      </div>
                      <div className="mt-1 truncate text-sm font-semibold text-[#f5f0e5]">
                        {prog.title}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-[#a39e95]">
                        {prog.shortDescription}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#ff5138]" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Continue Learning Banner */}
      {recentProgram && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] px-5 py-4">
          <div className="min-w-0">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#ff5138]">
              Continue Learning
            </div>
            <div className="mt-0.5 truncate text-sm font-semibold text-[#f5f0e5]">
              {recentProgram.title}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenProgram(recentProgram)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5138] px-4 py-2 text-xs font-semibold text-[#080a0c] transition-colors hover:bg-[#ff6954]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>
      )}

      {/* Five Distinctive Subject Cards */}
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SUBJECTS.map((subject, idx) => {
          const items = getProgramsBySubject(subject.id);
          const implementedItems = getImplementedProgramsBySubject(subject.id);
          const done = implementedItems.filter((p) => progress.completedIds.includes(p.id)).length;
          return (
            <SubjectCard
              key={subject.id}
              subject={subject}
              programCount={items.length}
              implementedCount={implementedItems.length}
              completedCount={done}
              index={idx}
              reducedMotion={reducedMotion}
              onSelect={onSelectSubject}
            />
          );
        })}
      </div>
    </main>
  );
};
