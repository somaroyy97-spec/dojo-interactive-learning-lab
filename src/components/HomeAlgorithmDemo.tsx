import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { traceBubbleSort } from '../labs/dsaPrograms';
import { GlassButton } from './LiquidGlass';
import { MOTION_SPRINGS } from '../lib/motion';

const DEMO_SAMPLE = [42, 16, 35, 9, 28, 19];

interface HomeAlgorithmDemoProps {
  reducedMotion: boolean;
  onOpenFullDsaLab: () => void;
}

export const HomeAlgorithmDemo: React.FC<HomeAlgorithmDemoProps> = ({
  reducedMotion,
  onOpenFullDsaLab,
}) => {
  const trace = useMemo(() => traceBubbleSort(DEMO_SAMPLE), []);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= trace.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(trace.steps.length - 1, prev + 1));
    }, 780);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, trace.steps.length]);

  const current = trace.steps[stepIdx] ?? trace.steps[0];
  const maxVal = Math.max(...DEMO_SAMPLE);

  return (
    <section
      aria-labelledby="home-algo-demo-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-[#f5f0e5]/12 bg-[#14181c] p-5 sm:p-7">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left editorial explanation */}
          <div className="lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#ff5138]">
              Live Algorithm Preview · BCA39105
            </div>
            <h2
              id="home-algo-demo-heading"
              className="mt-2 font-serif text-3xl leading-tight text-[#f5f0e5] sm:text-4xl"
            >
              Watch every comparison settle into order.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#a39e95]">
              Every DSA lab runs our deterministic TypeScript tracer—never pre-recorded video. Step
              forward, play, or pause through real swaps on [{DEMO_SAMPLE.join(', ')}].
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <GlassButton
                tone="glass"
                size="sm"
                type="button"
                aria-label="Previous demo step"
                disabled={stepIdx === 0}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((p) => Math.max(0, p - 1));
                }}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </GlassButton>
              <GlassButton
                tone="vermilion"
                size="sm"
                type="button"
                aria-label={playing ? 'Pause demo' : 'Play demo'}
                onClick={() => {
                  if (stepIdx >= trace.steps.length - 1) {
                    setStepIdx(0);
                    setPlaying(true);
                  } else {
                    setPlaying((p) => !p);
                  }
                }}
              >
                {playing ? (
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
              </GlassButton>
              <GlassButton
                tone="glass"
                size="sm"
                type="button"
                aria-label="Next demo step"
                disabled={stepIdx >= trace.steps.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((p) => Math.min(trace.steps.length - 1, p + 1));
                }}
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </GlassButton>
              <GlassButton
                tone="ghost"
                size="sm"
                type="button"
                aria-label="Reset demo"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </GlassButton>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenFullDsaLab}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#f5f0e5] underline decoration-[#ff5138] decoration-1 underline-offset-4 transition-colors hover:text-[#ff5138]"
              >
                <span>Open full Bubble Sort workspace with custom inputs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right interactive bar stage */}
          <div className="rounded-xl border border-[#f5f0e5]/10 bg-[#0d1013] p-5 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#f5f0e5]/10 pb-3">
              <div>
                <div className="font-mono text-[11px] tabular-nums text-[#a39e95]">
                  Step {stepIdx + 1} / {trace.steps.length}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#f5f0e5]">{current.title}</div>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[#a39e95]">
                {trace.comparisons} comparisons · {trace.swaps} swaps total
              </span>
            </div>

            <p className="mt-2.5 text-xs text-[#a39e95]">{current.description}</p>

            <div className="mt-6 grid grid-cols-6 items-end gap-2 sm:gap-3">
              {current.values.map((val, idx) => {
                const st = current.cellStates[idx] ?? 'default';
                const num = typeof val === 'number' ? val : 0;
                const pctHeight = Math.max(24, Math.round((num / maxVal) * 124));
                const tone =
                  st === 'swap'
                    ? 'border-[#ff5138] bg-[#ff5138]/25 text-[#f5f0e5]'
                    : st === 'compare'
                      ? 'border-[#fbbf24] bg-[#fbbf24]/18 text-[#f5f0e5]'
                      : st === 'sorted'
                        ? 'border-[#4ade80]/60 bg-[#4ade80]/14 text-[#f5f0e5]'
                        : 'border-[#f5f0e5]/16 bg-[#1c2126] text-[#f5f0e5]';
                const stateLabel =
                  st === 'swap'
                    ? 'Swap'
                    : st === 'compare'
                      ? 'Check'
                      : st === 'sorted'
                        ? 'Done'
                        : '';

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="flex h-36 w-full items-end justify-center">
                      <motion.div
                        layout={!reducedMotion}
                        transition={reducedMotion ? { duration: 0 } : MOTION_SPRINGS.bar}
                        style={{ height: `${pctHeight}px` }}
                        className={`flex w-full max-w-[54px] flex-col items-center justify-between rounded-t-lg border px-1 py-2 font-mono ${tone}`}
                      >
                        <span className="text-xs font-semibold tabular-nums sm:text-sm">{val}</span>
                        {stateLabel && (
                          <span className="text-[9px] tracking-tight opacity-85">{stateLabel}</span>
                        )}
                      </motion.div>
                    </div>
                    <span className="mt-1.5 font-mono text-[10px] tabular-nums text-[#a39e95]">
                      [{idx}]
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
