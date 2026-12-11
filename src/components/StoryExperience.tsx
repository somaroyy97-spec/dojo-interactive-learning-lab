import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { GlassButton, ProgressBar } from './LiquidGlass';
import { MOTION_DURATIONS, MOTION_EASINGS } from '../lib/motion';

interface StoryChapterSpec {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  body: string;
  detailLabel: string;
  codeSnippet?: string;
  verifiedPoints?: string[];
  closingMotto?: string;
}

const CHAPTERS: StoryChapterSpec[] = [
  {
    id: 'discipline',
    number: 'Chapter 01',
    title: 'Discipline',
    subtitle: 'Stillness before motion · Clarity before syntax',
    body: 'Before a single strike is thrown on the dojo floor, stance, breath, and attention are anchored. Programming demands the exact same opening habit: understanding the problem domain, naming inputs clearly, and guarding against invalid state before writing a single line of logic.',
    detailLabel: 'Principle 01 · Focus & Domain Readiness',
    codeSnippet:
      '/* Establish preconditions before computation */\nif (n < 0 || n > 20) {\n    return INVALID_RANGE;\n}',
  },
  {
    id: 'repetition',
    number: 'Chapter 02',
    title: 'Repetition',
    subtitle: 'Repeating a kata maps directly to a programming loop',
    body: 'A kata is practiced pass after pass—never carelessly, always checking an invariant at each beat until form becomes reliable. In C and Python, loops formalize that rhythm: initialize cleanly, repeat one disciplined step, and terminate on an exact condition.',
    detailLabel: 'Principle 02 · Iteration & Accumulation',
    codeSnippet:
      'unsigned long long fact = 1;\nfor (int step = 1; step <= n; step++) {\n    fact *= (unsigned long long)step;\n}',
  },
  {
    id: 'precision',
    number: 'Chapter 03',
    title: 'Precision',
    subtitle: 'Noticing a slip in stance is debugging',
    body: 'Growth happens the instant you spot a heel lifting too early or a block arriving a fraction late. In code, inspecting boundary cases—like checking why century year 1900 is not a leap year while 2000 is—turns subtle logical slips into visible, verifiable rules.',
    detailLabel: 'Principle 03 · Boundary Tracing & Verification',
    codeSnippet:
      'if year % 4 == 0:\n    if year % 100 == 0:\n        is_leap = (year % 400 == 0)\n    else:\n        is_leap = True',
  },
  {
    id: 'structure',
    number: 'Chapter 04',
    title: 'Structure',
    subtitle: 'From isolated movements to algorithmic architecture',
    body: 'Refining one transition at a time reveals how small, ordered steps compose into powerful systems—halving a sorted array with binary search, shifting keys cleanly in insertion sort, managing LIFO stacks, FIFO waiting lists, and relational SQL joins.',
    detailLabel: 'Principle 04 · Algorithmic Reasoning',
    codeSnippet:
      'while (low <= high) {\n    int mid = low + (high - low) / 2;\n    if (arr[mid] == target) return mid;\n}',
  },
  {
    id: 'creator',
    number: 'Chapter 05',
    title: 'The Creator',
    subtitle: 'Soma Roy · Brainware University',
    body: 'DOJO was designed and built by Soma Roy as a local-first interactive study companion for BCA students—bringing the structured habits of competitive martial arts to hands-on C, Python, Data Structures & Algorithms, and SQLite practice.',
    detailLabel: 'Verified Background',
    verifiedPoints: [
      'BCA student at Brainware University',
      'International Karate Medalist',
      'State Champion',
      '1st Dan Black Belt',
      'District Karate Judge',
    ],
    closingMotto: 'Learn. Build. Evolve.',
  },
];

const ChapterArtwork: React.FC<{ index: number; paused: boolean }> = ({ index, paused }) => {
  const animState = paused ? 'paused' : 'running';

  if (index === 0) {
    // Chapter 01 — Discipline: Practitioner preparing before textured vermilion sun
    return (
      <svg
        viewBox="0 0 520 340"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label="Sumi-e illustration of a karate practitioner standing calmly before a vermilion sun"
      >
        <rect width="520" height="340" fill="#0d1013" />
        <circle cx="260" cy="148" r="96" fill="#ff5138" fillOpacity="0.9" />
        <path d="M0 248 L120 184 L218 220 L330 176 L432 214 L520 186 L520 340 L0 340 Z" fill="#14181c" />
        <path
          d="M60 226 C150 208 250 236 370 214 C430 204 480 212 520 206 L520 246 L60 246 Z"
          fill="#f5f0e5"
          fillOpacity="0.09"
          className="dojo-mist-1"
          style={{ animationPlayState: animState }}
        />
        {/* Grounded female karate practitioner seen from behind */}
        <g transform="translate(220 124)">
          <ellipse cx="40" cy="176" rx="44" ry="6" fill="#080a0c" />
          <circle cx="40" cy="24" r="11" fill="#0d1013" />
          <circle cx="43" cy="13" r="6" fill="#080a0c" />
          <path d="M46 18 C54 24 56 38 51 54" stroke="#080a0c" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M22 44 C30 39 50 39 58 44 L72 68 L62 78 L56 70 L58 118 L22 118 L24 70 L18 78 L8 68 Z" fill="#f5f0e5" />
          <path d="M25 118 L55 118 L62 172 L45 172 L40 136 L35 172 L18 172 Z" fill="#d7cfc0" />
          <rect x="23" y="95" width="34" height="8" rx="1.5" fill="#080a0c" />
          <g className="dojo-belt-tail" style={{ animationPlayState: animState }}>
            <path d="M38 102 L24 142 L31 144 L42 104 Z" fill="#080a0c" />
          </g>
          <g className="dojo-belt-tail-secondary" style={{ animationPlayState: animState }}>
            <path d="M42 102 L48 144 L54 143 L46 103 Z" fill="#14181c" />
          </g>
        </g>
      </svg>
    );
  }

  if (index === 1) {
    // Chapter 02 — Repetition: Kata arc transforming into loop orbit
    return (
      <svg
        viewBox="0 0 520 340"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label="Illustration of concentric kata brush arcs transitioning into indexed loop iterations"
      >
        <rect width="520" height="340" fill="#0d1013" />
        <circle cx="260" cy="170" r="118" stroke="#f5f0e5" strokeOpacity="0.1" strokeDasharray="4 6" />
        <path
          d="M326 84C368 118 378 180 346 226C314 272 250 288 200 262C150 236 132 172 158 122C180 80 228 60 274 70"
          stroke="#ff5138"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M304 112C334 136 340 180 318 212C296 244 252 254 218 234C184 214 172 170 192 136C206 110 238 96 268 102"
          stroke="#f5f0e5"
          strokeOpacity="0.72"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {[
          { cx: 274, cy: 70, label: 'init: step = 1' },
          { cx: 346, cy: 226, label: 'body: fact *= step' },
          { cx: 158, cy: 122, label: 'guard: step <= n' },
        ].map((pt, i) => (
          <g key={pt.label}>
            <circle cx={pt.cx} cy={pt.cy} r="5.5" fill={i === 1 ? '#ff5138' : '#f5f0e5'} />
            <text
              x={i === 2 ? pt.cx - 12 : pt.cx + 12}
              y={pt.cy + 4}
              textAnchor={i === 2 ? 'end' : 'start'}
              fill={i === 1 ? '#ff5138' : '#f5f0e5'}
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (index === 2) {
    // Chapter 03 — Precision: Alignment correction -> debugging visualization
    return (
      <svg
        viewBox="0 0 520 340"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label="Debugging alignment grid isolating an off-axis boundary case and bringing it into alignment"
      >
        <rect width="520" height="340" fill="#0d1013" />
        <line x1="260" y1="24" x2="260" y2="316" stroke="#f5f0e5" strokeOpacity="0.16" strokeDasharray="3 5" />
        <line x1="44" y1="170" x2="476" y2="170" stroke="#f5f0e5" strokeOpacity="0.12" />
        {[92, 166, 240, 314, 388].map((x, idx) => {
          const isFault = idx === 2;
          return (
            <g key={x}>
              <rect
                x={x - 24}
                y={isFault ? 102 : 146}
                width="48"
                height="48"
                rx="8"
                fill={isFault ? '#ff5138' : '#181e24'}
                fillOpacity={isFault ? '0.2' : '1'}
                stroke={isFault ? '#ff5138' : '#f5f0e5'}
                strokeOpacity={isFault ? '1' : '0.28'}
                strokeWidth={isFault ? '2' : '1.4'}
              />
              <text
                x={x}
                y={isFault ? 130 : 174}
                textAnchor="middle"
                fill={isFault ? '#ff5138' : '#f5f0e5'}
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                {idx === 2 ? '1900' : idx === 3 ? '2000' : `T${idx + 1}`}
              </text>
            </g>
          );
        })}
        <path d="M240 156 L240 206" stroke="#ff5138" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="216" y="212" width="48" height="48" rx="8" stroke="#4ade80" strokeDasharray="4 3" strokeWidth="1.5" />
        <text x="278" y="240" fill="#4ade80" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          boundary verified
        </text>
      </svg>
    );
  }

  if (index === 3) {
    // Chapter 04 — Structure: Ascending sorting bars + linked graph nodes
    return (
      <svg
        viewBox="0 0 520 340"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label="Illustration of ascending sorted bars and linked binary tree nodes against a vermilion disc"
      >
        <rect width="520" height="340" fill="#0d1013" />
        <circle cx="384" cy="112" r="68" fill="#ff5138" fillOpacity="0.86" />
        {[
          { x: 66, h: 48, active: false },
          { x: 118, h: 76, active: false },
          { x: 170, h: 108, active: false },
          { x: 222, h: 142, active: true },
          { x: 274, h: 174, active: false },
          { x: 326, h: 204, active: false },
        ].map((bar, idx) => (
          <g key={bar.x}>
            <rect
              x={bar.x}
              y={276 - bar.h}
              width="38"
              height={bar.h}
              rx="4"
              fill={bar.active ? '#ff5138' : '#181e24'}
              stroke="#f5f0e5"
              strokeOpacity={bar.active ? '0.92' : '0.28'}
              strokeWidth="1.4"
            />
            <text
              x={bar.x + 19}
              y="296"
              textAnchor="middle"
              fill="#a39e95"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              [{idx}]
            </text>
          </g>
        ))}
        {/* Connected graph nodes above */}
        <line x1="120" y1="70" x2="180" y2="48" stroke="#f5f0e5" strokeOpacity="0.3" />
        <line x1="180" y1="48" x2="240" y2="70" stroke="#f5f0e5" strokeOpacity="0.3" />
        <circle cx="120" cy="70" r="8" fill="#14181c" stroke="#f5f0e5" strokeOpacity="0.55" />
        <circle cx="180" cy="48" r="9" fill="#ff5138" fillOpacity="0.24" stroke="#ff5138" strokeWidth="1.6" />
        <circle cx="240" cy="70" r="8" fill="#14181c" stroke="#f5f0e5" strokeOpacity="0.55" />
      </svg>
    );
  }

  // Chapter 05 — The Creator: Illustrative Sumi-e Crest (not a fake photograph)
  return (
    <svg
      viewBox="0 0 520 340"
      fill="none"
      className="h-full w-full"
      role="img"
      aria-label="Original Japanese ink-print crest uniting a vermilion Enso brush circle, black belt motif, and code chevrons"
    >
      <rect width="520" height="340" fill="#0d1013" />
      <circle cx="260" cy="170" r="108" fill="#ff5138" fillOpacity="0.1" />
      <path
        d="M324 88C362 118 372 174 344 218C316 262 256 278 208 254C160 230 142 170 166 122C186 82 232 62 276 70"
        stroke="#ff5138"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Code chevrons </> */}
      <path d="M226 140 L194 170 L226 200" stroke="#f5f0e5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M294 140 L326 170 L294 200" stroke="#f5f0e5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M272 132 L248 208" stroke="#ff5138" strokeWidth="5.5" strokeLinecap="round" />
      {/* Subtle calligraphy seal */}
      <rect x="372" y="238" width="84" height="28" rx="4" stroke="#ff5138" strokeOpacity="0.55" strokeWidth="1.2" />
      <text x="414" y="256" textAnchor="middle" fill="#ff5138" fontSize="10" fontFamily="JetBrains Mono, monospace">
        SOMA ROY
      </text>
    </svg>
  );
};

interface StoryExperienceProps {
  reducedMotion: boolean;
  onStartPracticing: () => void;
  onSkipToHome: () => void;
}

export const StoryExperience: React.FC<StoryExperienceProps> = ({
  reducedMotion,
  onStartPracticing,
  onSkipToHome,
}) => {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [paused, setPaused] = useState(reducedMotion);

  useEffect(() => {
    setPaused(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setChapterIdx((prev) => Math.min(CHAPTERS.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setChapterIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Escape') {
        onSkipToHome();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onSkipToHome]);

  const chapter = CHAPTERS[chapterIdx];
  const pct = Math.round(((chapterIdx + 1) / CHAPTERS.length) * 100);
  const isFirst = chapterIdx === 0;
  const isLast = chapterIdx === CHAPTERS.length - 1;

  return (
    <main className="dojo-page-bottom-pad mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Story Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f5f0e5]/12 pb-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff5138]">
            The DOJO Story · {chapter.number} of 05
          </div>
          <p className="mt-1 text-xs text-[#a39e95]">
            Use arrow keys or chapter controls below · Never required before entering labs
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/16 bg-[#14181c] px-3.5 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#f5f0e5]/40"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                <span>Resume motion</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#ff5138]" aria-hidden="true" />
                <span>Pause motion</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onSkipToHome}
            className="inline-flex min-h-[38px] cursor-pointer items-center rounded-full border border-[#f5f0e5]/14 px-3.5 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
          >
            Skip to labs
          </button>
        </div>
      </div>

      {/* Chapter Progress Bar & Quick Selectors */}
      <div className="mt-5">
        <ProgressBar
          value={pct}
          label="Story chapter progress"
          heightClass="h-1"
          reducedMotion={reducedMotion}
        />
        <div
          className="mt-3 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Story chapters"
        >
          {CHAPTERS.map((ch, idx) => {
            const active = idx === chapterIdx;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setChapterIdx(idx)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'bg-[#ff5138] font-semibold text-[#080a0c]'
                    : 'border border-[#f5f0e5]/14 bg-[#14181c] text-[#a39e95] hover:text-[#f5f0e5]'
                }`}
              >
                0{idx + 1}. {ch.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Chapter Stage */}
      <AnimatePresence mode="wait">
        <motion.article
          key={chapter.id}
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: MOTION_DURATIONS.page, ease: MOTION_EASINGS.editorial }}
          className="mt-7 grid gap-7 rounded-3xl border border-[#f5f0e5]/12 bg-[#14181c] p-5 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          {/* Original Illustrative Artwork */}
          <div className="overflow-hidden rounded-2xl border border-[#f5f0e5]/12 bg-[#0d1013] lg:col-span-6">
            <div className="aspect-[520/340] w-full">
              <ChapterArtwork index={chapterIdx} paused={paused} />
            </div>
          </div>

          {/* Editorial Copy & Proof */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="font-mono text-xs text-[#ff5138]">{chapter.number}</div>
            <h1 className="font-serif text-4xl leading-none text-[#f5f0e5] sm:text-5xl">
              {chapter.title}
            </h1>
            <p className="font-mono text-xs text-[#a39e95]">{chapter.subtitle}</p>
            <p className="text-sm leading-relaxed text-[#dfd8ca] sm:text-[15px]">{chapter.body}</p>

            {chapter.codeSnippet && (
              <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
                <div className="mb-2 font-mono text-[11px] text-[#a39e95]">
                  {chapter.detailLabel}
                </div>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#f5f0e5]">
                  <code>{chapter.codeSnippet}</code>
                </pre>
              </div>
            )}

            {chapter.verifiedPoints && (
              <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
                <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a39e95]">
                  {chapter.detailLabel}
                </div>
                <ul className="space-y-1.5 text-sm text-[#f5f0e5]">
                  {chapter.verifiedPoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5138]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-3 border-t border-[#f5f0e5]/10 pt-3 font-mono text-xs">
                  <a
                    href="https://github.com/somaroyy97-spec"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#f5f0e5] hover:text-[#ff5138]"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/soma-roy009/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#f5f0e5] hover:text-[#ff5138]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {chapter.closingMotto && (
              <div className="pt-1 font-serif text-3xl italic text-[#ff5138]">
                {chapter.closingMotto}
              </div>
            )}
          </div>
        </motion.article>
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          {!isFirst && (
            <GlassButton
              tone="glass"
              size="sm"
              type="button"
              onClick={() => setChapterIdx((prev) => Math.max(0, prev - 1))}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </GlassButton>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isLast ? (
            <>
              <GlassButton
                tone="glass"
                size="sm"
                type="button"
                onClick={() => setChapterIdx(0)}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay</span>
              </GlassButton>
              <GlassButton
                tone="vermilion"
                type="button"
                onClick={onStartPracticing}
              >
                <span>Start Practicing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </GlassButton>
            </>
          ) : (
            <GlassButton
              tone="vermilion"
              type="button"
              onClick={() => setChapterIdx((prev) => Math.min(CHAPTERS.length - 1, prev + 1))}
            >
              <span>Next chapter</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlassButton>
          )}
        </div>
      </div>
    </main>
  );
};
