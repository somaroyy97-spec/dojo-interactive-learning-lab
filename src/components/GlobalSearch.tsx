import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Clock, Code2, FlaskConical, Search, X } from 'lucide-react';
import type { ProgramDef, SubjectId, SubjectInfo } from '../types/lab';
import { SUBJECTS, getSubjectById } from '../data/subjects';
import { ALL_PROGRAMS } from '../labs/registry';
import { searchCatalog } from '../lib/search';
import { MOTION_SPRINGS } from '../lib/motion';

interface GlobalSearchProps {
  isOpen: boolean;
  reducedMotion: boolean;
  completedIds: string[];
  recentPrograms: ProgramDef[];
  onClose: () => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectProgram: (program: ProgramDef) => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

type SearchResultItem =
  | { type: 'subject'; id: string; subject: SubjectInfo }
  | { type: 'program'; id: string; program: ProgramDef };

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  isOpen,
  reducedMotion,
  completedIds,
  recentPrograms,
  onClose,
  onSelectSubject,
  onSelectProgram,
  returnFocusRef,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const results = useMemo(
    () => searchCatalog(query, SUBJECTS, ALL_PROGRAMS),
    [query]
  );

  const isQueryEmpty = query.trim().length === 0;

  const flatItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];
    if (isQueryEmpty) {
      for (const subject of SUBJECTS) {
        items.push({ type: 'subject', id: `subj-${subject.id}`, subject });
      }
      const starterPrograms =
        recentPrograms.length > 0 ? recentPrograms.slice(0, 5) : ALL_PROGRAMS.slice(0, 5);
      for (const program of starterPrograms) {
        items.push({ type: 'program', id: `prog-${program.id}`, program });
      }
      return items;
    }

    for (const subject of results.subjects) {
      items.push({ type: 'subject', id: `subj-${subject.id}`, subject });
    }
    for (const program of results.programs) {
      items.push({ type: 'program', id: `prog-${program.id}`, program });
    }
    return items;
  }, [isQueryEmpty, recentPrograms, results.programs, results.subjects]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  const activateItem = (item: SearchResultItem) => {
    onClose();
    if (item.type === 'subject') {
      onSelectSubject(item.subject.id);
    } else {
      onSelectProgram(item.program);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = flatItems[activeIndex];
      if (target) activateItem(target);
    }
  };

  const subjectItems = flatItems.filter(
    (item): item is Extract<SearchResultItem, { type: 'subject' }> => item.type === 'subject'
  );
  const programItems = flatItems.filter(
    (item): item is Extract<SearchResultItem, { type: 'program' }> => item.type === 'program'
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="dojo-global-search"
          role="dialog"
          aria-modal="true"
          aria-label="Search DOJO subjects and assignments"
          className="fixed inset-0 z-50 flex items-start justify-center p-3 pt-[max(1rem,env(safe-area-inset-top))] sm:p-6 sm:pt-16"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.08 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080a0c]/75"
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={reducedMotion ? { duration: 0.08 } : MOTION_SPRINGS.drawer}
            className="dojo-liquid-glass-strong relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Search input header */}
            <div className="flex items-center gap-3 border-b border-[#f5f0e5]/12 px-4 py-3.5 sm:px-5">
              <Search className="h-4 w-4 shrink-0 text-[#ff5138]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="searchbox"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={`Search ${SUBJECTS.length} subjects and ${ALL_PROGRAMS.length} assignments...`}
                aria-label="Search subjects and assignments"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#f5f0e5] placeholder-[#a39e95] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#a39e95] transition-colors hover:bg-[#f5f0e5]/10 hover:text-[#f5f0e5]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close global search"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#f5f0e5]/14 bg-[#14181c]/80 text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results list */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4">
              {flatItems.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-[#f5f0e5]">
                    No subjects or assignments match &ldquo;{query.trim()}&rdquo;.
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#a39e95]">
                    Try &ldquo;C&rdquo;, &ldquo;Python&rdquo;, &ldquo;SQL&rdquo;, &ldquo;Bootstrap&rdquo;, &ldquo;jQuery&rdquo;, or &ldquo;Sort&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {subjectItems.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a39e95]">
                        <span>{isQueryEmpty ? 'All Subjects (5)' : `Subjects (${subjectItems.length})`}</span>
                      </div>
                      <ul className="space-y-1">
                        {subjectItems.map((item) => {
                          const flatIdx = flatItems.findIndex((f) => f.id === item.id);
                          const isActive = flatIdx === activeIndex;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIdx)}
                                onClick={() => activateItem(item)}
                                className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                                  isActive
                                    ? 'border border-[#ff5138]/45 bg-[#ff5138]/14 text-[#f5f0e5]'
                                    : 'border border-transparent text-[#f5f0e5]/90 hover:bg-[#f5f0e5]/8'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <FlaskConical
                                    className={`h-4 w-4 shrink-0 ${
                                      isActive ? 'text-[#ff5138]' : 'text-[#a39e95]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="min-w-0">
                                    <span className="block truncate text-sm font-medium">
                                      {item.subject.title}
                                    </span>
                                    <span className="block truncate text-xs text-[#a39e95]">
                                      {item.subject.subtitle}
                                    </span>
                                  </span>
                                </span>
                                <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-[#a39e95]">
                                  <span>{item.subject.courseCode}</span>
                                  <ArrowRight className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {programItems.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#a39e95]">
                        <span className="inline-flex items-center gap-1.5">
                          {isQueryEmpty && recentPrograms.length > 0 && (
                            <Clock className="h-3 w-3 text-[#ff5138]" aria-hidden="true" />
                          )}
                          <span>
                            {isQueryEmpty
                              ? recentPrograms.length > 0
                                ? 'Recently Opened'
                                : 'Featured Assignments'
                              : `Assignments (${programItems.length})`}
                          </span>
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {programItems.map((item) => {
                          const flatIdx = flatItems.findIndex((f) => f.id === item.id);
                          const isActive = flatIdx === activeIndex;
                          const subj = getSubjectById(item.program.subjectId);
                          const isDone = completedIds.includes(item.program.id);
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIdx)}
                                onClick={() => activateItem(item)}
                                className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                                  isActive
                                    ? 'border border-[#ff5138]/45 bg-[#ff5138]/14 text-[#f5f0e5]'
                                    : 'border border-transparent text-[#f5f0e5]/90 hover:bg-[#f5f0e5]/8'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <Code2
                                    className={`h-4 w-4 shrink-0 ${
                                      isActive ? 'text-[#ff5138]' : 'text-[#a39e95]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="min-w-0">
                                    <span className="flex items-center gap-1.5 text-sm font-medium">
                                      <span className="font-mono text-[11px] text-[#ff5138]">
                                        {String(item.program.order).padStart(2, '0')}
                                      </span>
                                      <span className="truncate">{item.program.title}</span>
                                    </span>
                                    <span className="block truncate text-xs text-[#a39e95]">
                                      {subj?.title ?? item.program.subjectId}
                                      {item.program.kind === 'web-playground'
                                        ? ` · ${item.program.category}`
                                        : ` · ${item.program.referenceLanguage}`}
                                    </span>
                                  </span>
                                </span>
                                <span className="flex shrink-0 items-center gap-2">
                                  {isDone && (
                                    <Check
                                      className="h-3.5 w-3.5 text-[#4ade80]"
                                      aria-label="Completed"
                                    />
                                  )}
                                  <span className="font-mono text-[10px] uppercase text-[#a39e95]">
                                    {subj?.shortTitle ?? item.program.subjectId}
                                  </span>
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Subtle keyboard legend footer */}
            <div className="flex items-center justify-between border-t border-[#f5f0e5]/10 bg-[#080a0c]/55 px-4 py-2.5 font-mono text-[10px] text-[#a39e95] sm:px-5">
              <span>
                {isQueryEmpty
                  ? `${SUBJECTS.length} subjects · ${ALL_PROGRAMS.length} interactive assignments`
                  : `${results.totalMatches} match${results.totalMatches === 1 ? '' : 'es'}`}
              </span>
              <span className="hidden sm:inline">↑↓ Navigate · Enter Open · Esc Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
