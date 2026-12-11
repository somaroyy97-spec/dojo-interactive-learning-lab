import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { SubjectId, SubjectInfo } from '../types/lab';
import { ProgressBar } from './LiquidGlass';
import { MOTION_DURATIONS, MOTION_EASINGS } from '../lib/motion';

const SubjectIllustration: React.FC<{ subjectId: SubjectId }> = ({ subjectId }) => {
  switch (subjectId) {
    case 'c':
      // Terminal symbols, memory blocks, structured calculation lines
      return (
        <svg viewBox="0 0 180 76" fill="none" className="h-full w-full" aria-hidden="true">
          <rect x="8" y="10" width="52" height="32" rx="4" stroke="#f5f0e5" strokeOpacity="0.24" strokeWidth="1.2" />
          <path d="M18 22L24 27L18 32" stroke="#ff5138" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="29" y1="32" x2="46" y2="32" stroke="#f5f0e5" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
          {/* Memory blocks */}
          {[76, 108, 140].map((x, idx) => (
            <g key={x} className="transition-transform duration-300 group-hover:-translate-y-0.5">
              <rect
                x={x}
                y="14"
                width="26"
                height="24"
                rx="3"
                fill={idx === 1 ? '#ff5138' : '#0d1013'}
                fillOpacity={idx === 1 ? '0.18' : '0.8'}
                stroke={idx === 1 ? '#ff5138' : '#f5f0e5'}
                strokeOpacity={idx === 1 ? '0.9' : '0.24'}
                strokeWidth="1.2"
              />
              <text x={x + 13} y="29" textAnchor="middle" fill="#f5f0e5" fontSize="8" fontFamily="JetBrains Mono, monospace">
                0x{idx}4
              </text>
            </g>
          ))}
          <path d="M60 26H76" stroke="#ff5138" strokeOpacity="0.65" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="12" y1="58" x2="164" y2="58" stroke="#f5f0e5" strokeOpacity="0.12" />
          <text x="12" y="68" fill="#a39e95" fontSize="8" fontFamily="JetBrains Mono, monospace">
            sizeof(double) · gcd(a, b)
          </text>
        </svg>
      );

    case 'python':
      // Interconnected data, collections, computational flow
      return (
        <svg viewBox="0 0 180 76" fill="none" className="h-full w-full" aria-hidden="true">
          <path
            d="M28 38 C54 14 78 62 104 38 C124 20 144 20 162 34"
            stroke="#f5f0e5"
            strokeOpacity="0.32"
            strokeWidth="1.4"
          />
          <circle cx="28" cy="38" r="6" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.6" strokeWidth="1.4" />
          <circle cx="66" cy="38" r="6" fill="#ff5138" fillOpacity="0.22" stroke="#ff5138" strokeWidth="1.6" />
          <circle cx="104" cy="38" r="6" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.6" strokeWidth="1.4" />
          <rect x="134" y="21" width="36" height="26" rx="4" fill="#0d1013" stroke="#ff5138" strokeOpacity="0.7" strokeWidth="1.2" />
          <text x="152" y="37" textAnchor="middle" fill="#f5f0e5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            {'{k:v}'}
          </text>
          <text x="12" y="68" fill="#a39e95" fontSize="8" fontFamily="JetBrains Mono, monospace">
            a, b = b, a · nested if/else
          </text>
        </svg>
      );

    case 'dsa':
      // Sorting bars, linked nodes, graph edges
      return (
        <svg viewBox="0 0 180 76" fill="none" className="h-full w-full" aria-hidden="true">
          {[
            { x: 14, h: 18, active: false },
            { x: 30, h: 30, active: false },
            { x: 46, h: 42, active: true },
            { x: 62, h: 24, active: false },
            { x: 78, h: 36, active: false },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={50 - b.h}
              width="11"
              height={b.h}
              rx="2"
              fill={b.active ? '#ff5138' : '#1c2126'}
              stroke={b.active ? '#f5f0e5' : '#f5f0e5'}
              strokeOpacity={b.active ? '0.85' : '0.25'}
              strokeWidth="1.1"
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          ))}
          {/* Linked tree nodes */}
          <line x1="138" y1="18" x2="118" y2="42" stroke="#f5f0e5" strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="138" y1="18" x2="158" y2="42" stroke="#f5f0e5" strokeOpacity="0.3" strokeWidth="1.2" />
          <circle cx="138" cy="18" r="6" fill="#ff5138" fillOpacity="0.22" stroke="#ff5138" strokeWidth="1.5" />
          <circle cx="118" cy="42" r="5.5" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.55" strokeWidth="1.3" />
          <circle cx="158" cy="42" r="5.5" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.55" strokeWidth="1.3" />
          <text x="12" y="68" fill="#a39e95" fontSize="8" fontFamily="JetBrains Mono, monospace">
            O(log n) · LIFO · FIFO
          </text>
        </svg>
      );

    case 'dbms':
      // Relational tables, database cylinder, schema join links
      return (
        <svg viewBox="0 0 180 76" fill="none" className="h-full w-full" aria-hidden="true">
          {/* Cylinder */}
          <ellipse cx="34" cy="19" rx="18" ry="6.5" fill="#ff5138" fillOpacity="0.16" stroke="#ff5138" strokeWidth="1.4" />
          <path d="M16 19V42C16 45.6 24 48.5 34 48.5C44 48.5 52 45.6 52 42V19" stroke="#f5f0e5" strokeOpacity="0.55" strokeWidth="1.3" />
          <path d="M16 31C16 34.6 24 37.5 34 37.5C44 37.5 52 34.6 52 31" stroke="#f5f0e5" strokeOpacity="0.25" strokeWidth="1.1" />
          {/* Join link */}
          <path d="M54 32H84" stroke="#ff5138" strokeDasharray="3 3" strokeWidth="1.4" />
          {/* Relational table */}
          <rect x="86" y="14" width="80" height="36" rx="4" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="86" y1="25" x2="166" y2="25" stroke="#f5f0e5" strokeOpacity="0.2" />
          <line x1="122" y1="14" x2="122" y2="50" stroke="#f5f0e5" strokeOpacity="0.14" />
          <line x1="86" y1="37" x2="166" y2="37" stroke="#f5f0e5" strokeOpacity="0.1" />
          <text x="12" y="68" fill="#a39e95" fontSize="8" fontFamily="JetBrains Mono, monospace">
            STUD_MEMBER ⋈ DEPARTMENT
          </text>
        </svg>
      );

    case 'webdev':
      // Browser viewport frame, DOM tree nodes, responsive Bootstrap columns
      return (
        <svg viewBox="0 0 180 76" fill="none" className="h-full w-full" aria-hidden="true">
          {/* Browser window frame */}
          <rect x="10" y="10" width="90" height="42" rx="4" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="10" y1="20" x2="100" y2="20" stroke="#f5f0e5" strokeOpacity="0.18" />
          <circle cx="17" cy="15" r="1.6" fill="#ff5138" />
          <circle cx="23" cy="15" r="1.6" fill="#f5f0e5" fillOpacity="0.4" />
          <circle cx="29" cy="15" r="1.6" fill="#f5f0e5" fillOpacity="0.25" />
          {/* Responsive layout grid inside viewport */}
          <rect x="16" y="25" width="24" height="21" rx="2" fill="#ff5138" fillOpacity="0.16" stroke="#ff5138" strokeOpacity="0.75" strokeWidth="1" />
          <rect x="44" y="25" width="23" height="9" rx="2" fill="#1c2126" stroke="#f5f0e5" strokeOpacity="0.25" strokeWidth="1" />
          <rect x="71" y="25" width="23" height="9" rx="2" fill="#1c2126" stroke="#f5f0e5" strokeOpacity="0.25" strokeWidth="1" />
          <rect x="44" y="37" width="50" height="9" rx="2" fill="#1c2126" stroke="#f5f0e5" strokeOpacity="0.2" strokeWidth="1" />
          {/* DOM tree nodes on right */}
          <path d="M100 31H118" stroke="#ff5138" strokeOpacity="0.65" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="138" y1="18" x2="122" y2="42" stroke="#f5f0e5" strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="138" y1="18" x2="156" y2="42" stroke="#f5f0e5" strokeOpacity="0.3" strokeWidth="1.2" />
          <rect x="128" y="12" width="20" height="12" rx="2.5" fill="#ff5138" fillOpacity="0.18" stroke="#ff5138" strokeWidth="1.2" />
          <rect x="113" y="37" width="18" height="11" rx="2" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.5" strokeWidth="1.1" />
          <rect x="147" y="37" width="18" height="11" rx="2" fill="#0d1013" stroke="#f5f0e5" strokeOpacity="0.5" strokeWidth="1.1" />
          <text x="12" y="68" fill="#a39e95" fontSize="8" fontFamily="JetBrains Mono, monospace">
            DOM · $() · .row .col-md
          </text>
        </svg>
      );
  }
};

interface SubjectCardProps {
  subject: SubjectInfo;
  programCount: number;
  implementedCount?: number;
  completedCount: number;
  index: number;
  reducedMotion: boolean;
  onSelect: (subjectId: SubjectId) => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  subject,
  programCount,
  implementedCount,
  completedCount,
  index,
  reducedMotion,
  onSelect,
}) => {
  const interactiveCount = implementedCount ?? programCount;
  const pct = interactiveCount > 0 ? Math.round((completedCount / interactiveCount) * 100) : 0;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(subject.id)}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: MOTION_DURATIONS.component,
        delay: reducedMotion ? 0 : index * 0.05,
        ease: MOTION_EASINGS.editorial,
      }}
      className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#ff5138]/60 hover:bg-[#181d22] hover:shadow-[0_20px_44px_-22px_rgba(255,81,56,0.28)] active:scale-[0.99]"
    >
      <div className="w-full">
        {/* Top course code & open arrow */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-wider text-[#ff5138]">
            {subject.courseCode}
          </span>
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f5f0e5]/10 bg-[#0d1013] text-[#a39e95] transition-all duration-200 group-hover:border-[#ff5138]/55 group-hover:text-[#ff5138]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Custom Subject Visual Motif */}
        <div className="mt-3.5 h-20 w-full overflow-hidden rounded-xl border border-[#f5f0e5]/8 bg-[#0d1013]/85 p-1.5">
          <SubjectIllustration subjectId={subject.id} />
        </div>

        <h3 className="mt-4 font-serif text-2xl leading-snug text-[#f5f0e5]">
          {subject.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#a39e95]">{subject.subtitle}</p>
      </div>

      {/* Progress footer */}
      <div className="mt-5 w-full border-t border-[#f5f0e5]/10 pt-3.5">
        <div className="flex items-center justify-between font-mono text-xs tabular-nums">
          <span className="text-[#cfc8ba]">
            {programCount} {subject.id === 'webdev' ? 'assignments' : 'programs'}
          </span>
          <span className="text-[#f5f0e5]">
            {completedCount}/{interactiveCount} · {pct}%
          </span>
        </div>
        <div className="mt-2">
          <ProgressBar
            value={pct}
            label={`${subject.title} completion`}
            heightClass="h-1"
            reducedMotion={reducedMotion}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs font-medium text-[#f5f0e5]/85 transition-colors group-hover:text-[#ff5138]">
          <span>{subject.id === 'webdev' ? 'Open playground' : 'Open laboratory'}</span>
          <span className="font-mono text-[11px] text-[#a39e95]">{subject.referenceLanguage}</span>
        </div>
      </div>
    </motion.button>
  );
};
