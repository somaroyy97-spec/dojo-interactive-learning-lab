import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import type { DrawerInfoDestination } from './HamburgerMenu';
import { SUBJECTS } from '../data/subjects';
import { SUBJECT_CHAPTERS } from '../data/chapters';
import { ALL_PROGRAMS, IMPLEMENTED_PROGRAMS } from '../labs/registry';
import { APP_VERSION } from '../lib/settings';
import { GlassButton } from './LiquidGlass';

interface InfoPagesProps {
  page: DrawerInfoDestination;
  onBackHome: () => void;
  onOpenStory: () => void;
  onOpenLabs: () => void;
}

const VERIFIED_BACKGROUND = [
  'BCA student at Brainware University',
  'International Karate Medalist',
  'State Champion',
  '1st Dan Black Belt',
  'District Karate Judge',
];

export const InfoPages: React.FC<InfoPagesProps> = ({
  page,
  onBackHome,
  onOpenStory,
  onOpenLabs,
}) => {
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

      {page === 'about-creator' && (
        <article className="mt-6 space-y-6">
          <header className="border-b border-[#f5f0e5]/12 pb-6">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
              About the Creator
            </div>
            <h1 className="mt-2 font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
              Soma Roy
            </h1>
            <p className="mt-2 font-mono text-xs text-[#a39e95]">
              BCA Student · Brainware University
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-12">
            {/* Illustrative Sumi-e emblem (original SVG, no fake photo) */}
            <div className="overflow-hidden rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] md:col-span-5">
              <svg
                viewBox="0 0 320 320"
                fill="none"
                className="h-full w-full"
                role="img"
                aria-label="Sumi-e crest representing Soma Roy's martial arts discipline and computer science craft"
              >
                <rect width="320" height="320" fill="#0d1013" />
                <circle cx="160" cy="160" r="88" fill="#ff5138" fillOpacity="0.14" />
                <path
                  d="M214 96C244 122 252 168 228 204C204 240 156 254 116 232C76 210 62 160 84 120C102 88 138 72 174 78"
                  stroke="#ff5138"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M134 134 L106 160 L134 186"
                  stroke="#f5f0e5"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M186 134 L214 160 L186 186"
                  stroke="#f5f0e5"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M170 128 L150 192" stroke="#ff5138" strokeWidth="4.5" strokeLinecap="round" />
              </svg>
            </div>

            <div className="space-y-5 md:col-span-7">
              <p className="text-sm leading-relaxed text-[#dfd8ca]">
                DOJO — The Interactive Learning Lab was conceived and created by Soma Roy to bring
                the clarity, structure, and deliberate repetition of karate practice into core
                undergraduate computer science coursework.
              </p>

              <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a39e95]">
                  Verified Background
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[#f5f0e5]">
                  {VERIFIED_BACKGROUND.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5138]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/somaroyy97-spec"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#f5f0e5]/18 bg-[#14181c] px-4 py-2 font-mono text-xs text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/soma-roy009/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#f5f0e5]/18 bg-[#14181c] px-4 py-2 font-mono text-xs text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                </a>
                <GlassButton tone="vermilion" size="sm" type="button" onClick={onOpenStory}>
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read the 5-Chapter Story</span>
                </GlassButton>
              </div>
            </div>
          </div>
        </article>
      )}

      {page === 'academic-references' && (
        <article className="mt-6 space-y-6">
          <header className="border-b border-[#f5f0e5]/12 pb-6">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
              BCA Practical Curriculum Map
            </div>
            <h1 className="mt-2 font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
              Academic References
            </h1>
            <p className="mt-2 text-sm text-[#cfc8ba]">
              All {ALL_PROGRAMS.length} practical assignments ({IMPLEMENTED_PROGRAMS.length}{' '}
              interactive labs &amp; playgrounds) across {SUBJECTS.length} subjects map directly to
              BCA practical coursework.
            </p>
          </header>

          <div className="space-y-4">
            {SUBJECTS.map((subj) => {
              const chapters = SUBJECT_CHAPTERS[subj.id];
              return (
                <section
                  key={subj.id}
                  className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs text-[#ff5138]">{subj.courseCode}</span>
                      <h2 className="mt-0.5 font-serif text-2xl text-[#f5f0e5]">{subj.title}</h2>
                    </div>
                    <span className="font-mono text-xs text-[#a39e95]">{subj.runtimeLabel}</span>
                  </div>
                  <p className="mt-2 text-xs text-[#cfc8ba]">{subj.subtitle}</p>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {chapters.map((ch) => (
                      <div
                        key={ch.id}
                        className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-3.5"
                      >
                        <div className="font-mono text-[11px] text-[#ff5138]">
                          {ch.number} · {ch.programIds.length}{' '}
                          {subj.id === 'webdev' ? 'playgrounds' : 'labs'}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-[#f5f0e5]">{ch.title}</div>
                        <p className="mt-1 text-xs text-[#a39e95]">{ch.objective}</p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </article>
      )}

      {page === 'about-dojo' && (
        <article className="mt-6 space-y-6">
          <header className="border-b border-[#f5f0e5]/12 pb-6">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
              Architecture &amp; Principles · v{APP_VERSION}
            </div>
            <h1 className="mt-2 font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
              About DOJO
            </h1>
            <p className="mt-2 text-sm text-[#cfc8ba]">
              Discipline Meets Code — a local-first, offline-capable interactive learning lab.
            </p>
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
              <h2 className="font-serif text-2xl text-[#f5f0e5]">Honest Execution Model</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cfc8ba]">
                C, Python, and DSA exercises run deterministic TypeScript simulations paired with
                complete, copyable, downloadable reference source code. DBMS exercises run real
                editable SQLite queries locally inside a terminable Web Worker powered by{' '}
                <span className="font-mono text-xs text-[#f5f0e5]">sql.js</span> WebAssembly with a
                4-second timeout guard. Web Development assignments execute real HTML, CSS,
                JavaScript, locally bundled jQuery, and Bootstrap 5 inside a strict CSP-protected
                sandboxed iframe.
              </p>
            </div>

            <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5">
              <h2 className="font-serif text-2xl text-[#f5f0e5]">Privacy &amp; Local-First Design</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#cfc8ba]">
                DOJO requires no sign-up, no external backend, no analytics, and no API keys.
                Progress, saved favorites, recently opened programs, and motion preferences stay
                strictly inside your browser&apos;s local storage.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <GlassButton tone="vermilion" size="sm" type="button" onClick={onOpenLabs}>
              <span>Explore all {SUBJECTS.length} subjects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </GlassButton>
            <GlassButton tone="glass" size="sm" type="button" onClick={onOpenStory}>
              <span>Open Story</span>
            </GlassButton>
          </div>
        </article>
      )}
    </main>
  );
};
