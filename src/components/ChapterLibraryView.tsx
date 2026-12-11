import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  LayoutGrid,
  List,
  Search,
  Star,
} from 'lucide-react';
import type { LabProgressState, ProgramDef, SubjectInfo } from '../types/lab';
import { groupProgramsByChapter } from '../data/chapters';
import { isProgramImplemented } from '../labs/registry';
import { ProgressBar, SegmentedControl } from './LiquidGlass';

type StatusFilter = 'all' | 'remaining' | 'completed' | 'favorites';

interface ChapterLibraryViewProps {
  subject: SubjectInfo;
  programs: ProgramDef[];
  progress: LabProgressState;
  compactView: boolean;
  reducedMotion: boolean;
  onBack: () => void;
  onSelectProgram: (program: ProgramDef) => void;
  onToggleFavorite: (programId: string) => void;
  onToggleCompactView: () => void;
}

const FILTER_OPTIONS: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'remaining', label: 'Remaining' },
  { id: 'completed', label: 'Completed' },
  { id: 'favorites', label: 'Favorites' },
];

export const ChapterLibraryView: React.FC<ChapterLibraryViewProps> = ({
  subject,
  programs,
  progress,
  compactView,
  reducedMotion,
  onBack,
  onSelectProgram,
  onToggleFavorite,
  onToggleCompactView,
}) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});

  const chapterGroups = useMemo(
    () => groupProgramsByChapter(subject.id, programs),
    [subject.id, programs]
  );

  const implementedInSubject = programs.filter(isProgramImplemented).length;
  const completedInSubject = programs.filter(
    (p) => isProgramImplemented(p) && progress.completedIds.includes(p.id)
  ).length;
  const pct =
    implementedInSubject > 0 ? Math.round((completedInSubject / implementedInSubject) * 100) : 0;

  const recentInSubject = useMemo(() => {
    const byId = new Map(programs.map((p) => [p.id, p]));
    return progress.recentProgramIds
      .map((id) => byId.get(id))
      .filter((p): p is ProgramDef => Boolean(p))
      .slice(0, 3);
  }, [programs, progress.recentProgramIds]);

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapterGroups
      .filter((group) => selectedChapterId === 'all' || group.chapter.id === selectedChapterId)
      .map((group) => {
        const matching = group.programs.filter((prog) => {
          const isCompleted = progress.completedIds.includes(prog.id);
          const isFavorite = progress.favoriteIds.includes(prog.id);
          if (statusFilter === 'completed' && !isCompleted) return false;
          if (statusFilter === 'remaining' && isCompleted) return false;
          if (statusFilter === 'favorites' && !isFavorite) return false;

          if (!q) return true;
          return (
            prog.title.toLowerCase().includes(q) ||
            prog.shortDescription.toLowerCase().includes(q) ||
            prog.conceptNote.toLowerCase().includes(q) ||
            group.chapter.title.toLowerCase().includes(q) ||
            String(prog.order).padStart(2, '0').includes(q)
          );
        });
        return { ...group, programs: matching };
      })
      .filter((group) => group.programs.length > 0);
  }, [
    chapterGroups,
    selectedChapterId,
    query,
    statusFilter,
    progress.completedIds,
    progress.favoriteIds,
  ]);

  const totalMatching = filteredChapters.reduce((sum, g) => sum + g.programs.length, 0);

  const toggleChapter = (chapterId: string) => {
    setCollapsedChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  return (
    <main className="dojo-page-bottom-pad mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-3.5 py-1.5 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>All subjects</span>
      </button>

      {/* Subject editorial header */}
      <header className="mt-5 border-b border-[#f5f0e5]/12 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-wide text-[#ff5138]">
              {subject.courseCode} · {subject.runtimeLabel}
            </div>
            <h1 className="mt-2 font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
              {subject.title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#cfc8ba]">{subject.subtitle}</p>
          </div>

          <div className="min-w-[220px] rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-4">
            <div className="flex items-baseline justify-between font-mono text-xs tabular-nums">
              <span className="text-[#a39e95]">Subject Mastery</span>
              <span className="text-[#f5f0e5]">
                {completedInSubject}/{implementedInSubject} ({pct}%)
              </span>
            </div>
            <div className="mt-2.5">
              <ProgressBar
                value={pct}
                label={`${subject.title} completion`}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        </div>

        {/* Recently opened inside this subject */}
        {recentInSubject.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#f5f0e5]/10 bg-[#14181c]/75 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#a39e95]">
              <Clock className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
              Continue in {subject.shortTitle}:
            </span>
            {recentInSubject.map((prog) => (
              <button
                key={prog.id}
                type="button"
                onClick={() => onSelectProgram(prog)}
                className="cursor-pointer rounded-full border border-[#f5f0e5]/14 bg-[#0d1013] px-3 py-1 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]/60"
              >
                {String(prog.order).padStart(2, '0')}. {prog.title}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Search, Status Filter, Chapter Filter & View Toggle */}
      <div className="mt-6 space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a39e95]"
              aria-hidden="true"
            />
            <label htmlFor="chapter-program-search" className="sr-only">
              Search experiments in {subject.title}
            </label>
            <input
              id="chapter-program-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${programs.length} experiments or chapters...`}
              className="w-full rounded-full border border-[#f5f0e5]/16 bg-[#14181c] py-2.5 pl-10 pr-4 text-sm text-[#f5f0e5] placeholder:text-[#a39e95]/75 transition-colors focus:border-[#ff5138] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SegmentedControl
              options={FILTER_OPTIONS}
              value={statusFilter}
              onChange={setStatusFilter}
              ariaLabel="Filter programs by status"
              layoutGroupId={`library-filter-${subject.id}`}
              reducedMotion={reducedMotion}
            />

            <button
              type="button"
              onClick={onToggleCompactView}
              aria-pressed={compactView}
              aria-label={compactView ? 'Switch to chapter cards view' : 'Switch to compact list view'}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#14181c] px-3.5 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]/60"
            >
              {compactView ? (
                <>
                  <LayoutGrid className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                  <span>Cards</span>
                </>
              ) : (
                <>
                  <List className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                  <span>Compact</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Chapter quick filter row */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by chapter">
          <button
            type="button"
            onClick={() => setSelectedChapterId('all')}
            aria-pressed={selectedChapterId === 'all'}
            className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
              selectedChapterId === 'all'
                ? 'border border-[#ff5138]/55 bg-[#ff5138]/16 text-[#f5f0e5]'
                : 'border border-[#f5f0e5]/12 bg-[#14181c] text-[#a39e95] hover:text-[#f5f0e5]'
            }`}
          >
            All Chapters ({chapterGroups.length})
          </button>
          {chapterGroups.map(({ chapter }) => {
            const active = selectedChapterId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setSelectedChapterId(chapter.id)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? 'border border-[#ff5138]/55 bg-[#ff5138]/16 text-[#f5f0e5]'
                    : 'border border-[#f5f0e5]/12 bg-[#14181c] text-[#a39e95] hover:text-[#f5f0e5]'
                }`}
              >
                {chapter.number}: {chapter.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapter-organized Experiment List */}
      {totalMatching === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-8 text-center">
          <p className="text-sm text-[#cfc8ba]">
            No experiments match your current search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setStatusFilter('all');
              setSelectedChapterId('all');
            }}
            className="mt-3 cursor-pointer font-mono text-xs font-semibold text-[#ff5138] underline underline-offset-4 hover:text-[#ff6954]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-7 space-y-5">
          {filteredChapters.map(({ chapter, programs: chapterPrograms }) => {
            const isCollapsed = Boolean(collapsedChapters[chapter.id]);
            const chapterImplementedCount = chapterPrograms.filter(isProgramImplemented).length;
            const chapterCompleted = chapterPrograms.filter(
              (p) => isProgramImplemented(p) && progress.completedIds.includes(p.id)
            ).length;

            return (
              <section
                key={chapter.id}
                aria-labelledby={`chapter-heading-${chapter.id}`}
                className="overflow-hidden rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c]"
              >
                {/* Chapter Header / Accordion Trigger */}
                <button
                  type="button"
                  onClick={() => toggleChapter(chapter.id)}
                  aria-expanded={!isCollapsed}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#1c2126]/65"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#ff5138]">
                      <span>{chapter.number}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#a39e95]">
                        {chapterCompleted}/{chapterImplementedCount} completed
                      </span>
                    </div>
                    <h2
                      id={`chapter-heading-${chapter.id}`}
                      className="mt-1 font-serif text-2xl leading-tight text-[#f5f0e5]"
                    >
                      {chapter.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#a39e95]">{chapter.objective}</p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#f5f0e5]/14 bg-[#0d1013] text-[#a39e95]">
                    {isCollapsed ? (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {/* Experiments inside this chapter */}
                {!isCollapsed && (
                  <div
                    className={`border-t border-[#f5f0e5]/10 bg-[#0d1013]/65 ${
                      compactView ? 'divide-y divide-[#f5f0e5]/8' : 'grid gap-3 p-4 md:grid-cols-2'
                    }`}
                  >
                    {chapterPrograms.map((program) => {
                      const implemented = isProgramImplemented(program);
                      const isCompleted = implemented && progress.completedIds.includes(program.id);
                      const isFavorite = progress.favoriteIds.includes(program.id);
                      const orderLabel = String(program.order).padStart(2, '0');

                      if (compactView) {
                        return (
                          <div
                            key={program.id}
                            className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#14181c]"
                          >
                            <button
                              type="button"
                              onClick={() => onSelectProgram(program)}
                              className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                            >
                              <span className="font-mono text-xs tabular-nums text-[#ff5138]">
                                {orderLabel}
                              </span>
                              <span className="truncate text-sm font-medium text-[#f5f0e5]">
                                {program.title}
                              </span>
                              {isCompleted ? (
                                <Check
                                  className="h-3.5 w-3.5 shrink-0 text-[#4ade80]"
                                  aria-label="Completed"
                                />
                              ) : program.kind === 'web-playground' ? (
                                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#cfc8ba]">
                                  Ready
                                </span>
                              ) : null}
                            </button>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onToggleFavorite(program.id)}
                                aria-label={
                                  isFavorite
                                    ? `Remove ${program.title} from favorites`
                                    : `Add ${program.title} to favorites`
                                }
                                aria-pressed={isFavorite}
                                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                                  isFavorite
                                    ? 'border-[#ff5138]/55 bg-[#ff5138]/12 text-[#ff5138]'
                                    : 'border-[#f5f0e5]/12 text-[#a39e95] hover:text-[#f5f0e5]'
                                }`}
                              >
                                <Star
                                  className="h-3.5 w-3.5"
                                  fill={isFavorite ? 'currentColor' : 'none'}
                                  aria-hidden="true"
                                />
                              </button>
                              <button
                                type="button"
                                onClick={() => onSelectProgram(program)}
                                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-3 text-xs font-medium text-[#f5f0e5] hover:border-[#ff5138]"
                              >
                                <span>Open</span>
                                <ArrowRight className="h-3 w-3 text-[#ff5138]" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        );
                      }

                      const playgroundBadge =
                        program.kind === 'web-playground'
                          ? program.libraries.includes('jquery')
                            ? 'jQuery Playground'
                            : program.libraries.includes('bootstrap')
                              ? 'Bootstrap Playground'
                              : 'Web Playground'
                          : program.kind === 'dbms-sql'
                            ? 'SQLite WASM'
                            : 'Interactive Lab';

                      return (
                        <article
                          key={program.id}
                          className="group flex flex-col justify-between rounded-xl border border-[#f5f0e5]/12 bg-[#14181c] p-4 transition-all hover:border-[#ff5138]/55 hover:bg-[#181e24]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => onSelectProgram(program)}
                              className="flex-1 cursor-pointer text-left"
                            >
                              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                <span className="text-[#ff5138]">
                                  {program.kind === 'web-playground'
                                    ? `Lab ${orderLabel}`
                                    : `Exp ${orderLabel}`}
                                </span>
                                <span className="text-[#a39e95]">· {program.referenceLanguage}</span>
                                {isCompleted ? (
                                  <span className="inline-flex items-center gap-1 text-[#4ade80]">
                                    <Check className="h-3 w-3" aria-hidden="true" />
                                    Completed
                                  </span>
                                ) : program.kind === 'web-playground' ? (
                                  <span className="text-[#cfc8ba]">· Ready to Practice</span>
                                ) : null}
                              </div>
                              <h3 className="mt-1.5 text-base font-semibold text-[#f5f0e5] group-hover:text-white">
                                {program.title}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-[#a39e95]">
                                {program.shortDescription}
                              </p>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleFavorite(program.id)}
                              aria-label={
                                isFavorite
                                  ? `Remove ${program.title} from favorites`
                                  : `Add ${program.title} to favorites`
                              }
                              aria-pressed={isFavorite}
                              className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                                isFavorite
                                  ? 'border-[#ff5138]/55 bg-[#ff5138]/12 text-[#ff5138]'
                                  : 'border-[#f5f0e5]/14 bg-[#0d1013] text-[#a39e95] hover:border-[#f5f0e5]/40 hover:text-[#f5f0e5]'
                              }`}
                            >
                              <Star
                                className="h-4 w-4"
                                fill={isFavorite ? 'currentColor' : 'none'}
                                aria-hidden="true"
                              />
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-[#f5f0e5]/8 pt-3">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#a39e95]">
                              {playgroundBadge}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectProgram(program)}
                              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5f0e5] transition-colors group-hover:text-[#ff5138]"
                            >
                              <span>
                                {program.kind === 'web-playground'
                                  ? 'Open playground'
                                  : 'Open workspace'}
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
};
