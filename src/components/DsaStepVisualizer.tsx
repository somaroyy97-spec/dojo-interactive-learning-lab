import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { ArrayCellState, ArrayStep } from '../types/lab';
import { MOTION_SPRINGS } from '../lib/motion';

interface DsaStepVisualizerProps {
  steps: ArrayStep[];
  headline: string;
  summary: string;
  reducedMotion?: boolean;
}

type PlaybackSpeed = 0.5 | 1 | 1.5 | 2;
const SPEED_OPTIONS: PlaybackSpeed[] = [0.5, 1, 1.5, 2];

const CELL_STYLES: Record<ArrayCellState, { box: string; bar: string; tag: string }> = {
  default: {
    box: 'border-[#f5f0e5]/16 bg-[#14181c] text-[#f5f0e5]',
    bar: 'border-[#f5f0e5]/20 bg-[#1c2126]',
    tag: '',
  },
  active: {
    box: 'border-[#f5f0e5]/75 bg-[#1c2126] text-[#f5f0e5]',
    bar: 'border-[#f5f0e5]/70 bg-[#25282c]',
    tag: 'Active',
  },
  compare: {
    box: 'border-[#fbbf24] bg-[#fbbf24]/14 text-[#f5f0e5]',
    bar: 'border-[#fbbf24] bg-[#fbbf24]/25',
    tag: 'Compare',
  },
  swap: {
    box: 'border-[#ff5138] bg-[#ff5138]/18 text-[#f5f0e5]',
    bar: 'border-[#ff5138] bg-[#ff5138]/35',
    tag: 'Shift/Swap',
  },
  found: {
    box: 'border-[#4ade80] bg-[#4ade80]/18 text-[#f5f0e5]',
    bar: 'border-[#4ade80] bg-[#4ade80]/30',
    tag: 'Found',
  },
  duplicate: {
    box: 'border-[#ff5138] bg-[#ff5138]/20 text-[#f5f0e5]',
    bar: 'border-[#ff5138] bg-[#ff5138]/30',
    tag: 'Duplicate',
  },
  sorted: {
    box: 'border-[#4ade80]/55 bg-[#4ade80]/10 text-[#f5f0e5]',
    bar: 'border-[#4ade80]/60 bg-[#4ade80]/20',
    tag: 'Settled',
  },
  inserted: {
    box: 'border-[#4ade80] bg-[#4ade80]/20 text-[#f5f0e5]',
    bar: 'border-[#4ade80] bg-[#4ade80]/30',
    tag: 'Inserted',
  },
  deleted: {
    box: 'border-[#ff5138] bg-[#ff5138]/18 text-[#ff8e7e] line-through',
    bar: 'border-[#ff5138]/60 bg-[#ff5138]/15',
    tag: 'Removed',
  },
  discarded: {
    box: 'border-[#f5f0e5]/8 bg-[#0b0e11] text-[#6d685f]',
    bar: 'border-[#f5f0e5]/8 bg-[#101418]',
    tag: 'Pruned',
  },
  key: {
    box: 'border-[#ff5138] bg-[#ff5138]/22 text-[#f5f0e5]',
    bar: 'border-[#ff5138] bg-[#ff5138]/38',
    tag: 'Key',
  },
};

export const DsaStepVisualizer: React.FC<DsaStepVisualizerProps> = ({
  steps,
  headline,
  summary,
  reducedMotion = false,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const intervalMs = Math.round(900 / speed);
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length, speed]);

  const current = steps[stepIndex] ?? steps[0];
  if (!current) return null;

  const numericValues = current.values.filter((v): v is number => typeof v === 'number');
  const maxAbs = Math.max(1, ...numericValues.map((v) => Math.abs(v)));

  return (
    <div className="space-y-4">
      {/* Outcome summary */}
      <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff5138]">
          Computed Outcome
        </div>
        <div className="mt-1 font-serif text-2xl leading-snug text-[#f5f0e5]">{headline}</div>
        <p className="mt-1 text-sm text-[#cfc8ba]">{summary}</p>
      </div>

      {/* Interactive step stage */}
      <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f5f0e5]/10 pb-3.5">
          <div>
            <div className="font-mono text-xs tabular-nums text-[#a39e95]">
              Step {stepIndex + 1} of {steps.length}
              {current.highlightNote ? ` · ${current.highlightNote}` : ''}
            </div>
            <h3 className="mt-0.5 font-serif text-xl text-[#f5f0e5]">{current.title}</h3>
          </div>

          {/* Playback controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIndex((prev) => Math.max(0, prev - 1));
              }}
              disabled={stepIndex === 0}
              aria-label="Previous step"
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#f5f0e5]/16 bg-[#14181c] px-3 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#f5f0e5]/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (stepIndex >= steps.length - 1) {
                  setStepIndex(0);
                  setIsPlaying(true);
                } else {
                  setIsPlaying((prev) => !prev);
                }
              }}
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5138] px-4 text-xs font-semibold text-[#080a0c] transition-colors hover:bg-[#ff6954]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
              }}
              disabled={stepIndex >= steps.length - 1}
              aria-label="Next step"
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#f5f0e5]/16 bg-[#14181c] px-3 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#f5f0e5]/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStepIndex(0);
              }}
              aria-label="Reset trace to step 1"
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[#f5f0e5]/14 bg-[#14181c] px-3 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Speed selector + step narrative */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-[#cfc8ba]">{current.description}</p>
          <div className="flex items-center gap-1" role="group" aria-label="Playback speed">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[#a39e95]">
              Speed
            </span>
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSpeed(opt)}
                aria-pressed={speed === opt}
                className={`cursor-pointer rounded-full px-2 py-0.5 font-mono text-[11px] transition-colors ${
                  speed === opt
                    ? 'bg-[#ff5138] font-semibold text-[#080a0c]'
                    : 'border border-[#f5f0e5]/14 bg-[#14181c] text-[#a39e95] hover:text-[#f5f0e5]'
                }`}
              >
                {opt}x
              </button>
            ))}
          </div>
        </div>

        {/* Visual array cells + smooth animated bars */}
        <div className="mt-5 overflow-x-auto pb-2">
          <div className="flex min-w-fit items-end gap-2.5 pt-4">
            {current.values.map((val, idx) => {
              const state = current.cellStates[idx] ?? 'default';
              const style = CELL_STYLES[state];
              const pointersHere = (current.pointers ?? []).filter((p) => p.index === idx);
              const barHeight =
                typeof val === 'number'
                  ? Math.max(22, Math.round((Math.abs(val) / maxAbs) * 90))
                  : 28;

              return (
                <div key={idx} className="flex min-w-[62px] flex-col items-center">
                  {/* Proportional magnitude bar */}
                  <div className="flex h-24 w-full items-end justify-center pb-2">
                    <motion.div
                      animate={{ height: barHeight }}
                      transition={reducedMotion ? { duration: 0 } : MOTION_SPRINGS.bar}
                      className={`w-7 rounded-t-md border ${style.bar}`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Array cell */}
                  <div
                    className={`flex w-full flex-col items-center justify-center rounded-lg border px-2 py-2 font-mono transition-colors ${style.box}`}
                  >
                    <span className="text-sm font-semibold tabular-nums">{val}</span>
                    {style.tag && (
                      <span className="mt-0.5 text-[10px] tracking-tight opacity-90">
                        {style.tag}
                      </span>
                    )}
                  </div>

                  {/* Index label */}
                  <span className="mt-1.5 font-mono text-[11px] tabular-nums text-[#a39e95]">
                    [{idx}]
                  </span>

                  {/* Active pointer markers */}
                  <div className="mt-1 flex min-h-[18px] flex-wrap justify-center gap-1">
                    {pointersHere.map((ptr) => (
                      <span
                        key={ptr.label}
                        className="font-mono text-[10px] font-semibold text-[#ff5138]"
                      >
                        ▲ {ptr.label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step scrubber slider */}
        {steps.length > 1 && (
          <div className="mt-3 flex items-center gap-3 border-t border-[#f5f0e5]/10 pt-3">
            <label htmlFor="dsa-step-scrubber" className="font-mono text-xs text-[#a39e95]">
              Timeline
            </label>
            <input
              id="dsa-step-scrubber"
              type="range"
              min={0}
              max={steps.length - 1}
              value={stepIndex}
              onChange={(e) => {
                setIsPlaying(false);
                setStepIndex(Number(e.target.value));
              }}
              className="h-1.5 flex-1 cursor-pointer accent-[#ff5138]"
            />
            <span className="font-mono text-xs tabular-nums text-[#a39e95]">
              {stepIndex + 1}/{steps.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
