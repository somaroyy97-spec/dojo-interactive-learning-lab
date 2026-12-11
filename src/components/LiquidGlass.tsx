import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { MOTION_SPRINGS } from '../lib/motion';

export type GlassVariant = 'default' | 'strong' | 'subtle';
export type GlassShape = 'panel' | 'capsule' | 'card' | 'sheet';

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GlassVariant;
  shape?: GlassShape;
  as?: 'div' | 'nav' | 'section' | 'aside' | 'header';
  children: ReactNode;
}

const VARIANT_CLASSES: Record<GlassVariant, string> = {
  default: 'dojo-liquid-glass',
  strong: 'dojo-liquid-glass-strong',
  subtle: 'dojo-liquid-glass-subtle',
};

const SHAPE_CLASSES: Record<GlassShape, string> = {
  panel: 'rounded-2xl',
  capsule: 'rounded-full',
  card: 'rounded-xl',
  sheet: 'rounded-t-3xl',
};

export const LiquidGlass: React.FC<LiquidGlassProps> = ({
  variant = 'default',
  shape = 'panel',
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}) => {
  return (
    <Tag
      className={`${VARIANT_CLASSES[variant]} ${SHAPE_CLASSES[shape]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'vermilion' | 'glass' | 'ghost';
  size?: 'sm' | 'md';
  children: ReactNode;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  tone = 'glass',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const toneClass =
    tone === 'vermilion'
      ? 'bg-[#ff5138] text-[#080a0c] hover:bg-[#ff6954] border border-[#ff7d68]/40 shadow-[0_10px_28px_-12px_rgba(255,81,56,0.7)]'
      : tone === 'glass'
        ? 'dojo-liquid-glass-subtle text-[#f5f0e5] hover:border-[#f5f0e5]/30 hover:bg-[#1c2126]/80'
        : 'border border-transparent text-[#a39e95] hover:text-[#f5f0e5] hover:bg-[#f5f0e5]/6';
  const sizeClass =
    size === 'sm' ? 'px-3.5 py-2 text-xs min-h-[36px]' : 'px-5 py-2.5 text-sm min-h-[42px]';

  return (
    <button
      className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 ${toneClass} ${sizeClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

interface SegmentedOption<T extends string> {
  id: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  layoutGroupId: string;
  reducedMotion?: boolean;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  layoutGroupId,
  reducedMotion = false,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="dojo-liquid-glass-subtle inline-flex flex-wrap items-center gap-1 rounded-full p-1"
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              active ? 'text-[#080a0c]' : 'text-[#a39e95] hover:text-[#f5f0e5]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutGroupId}
                transition={reducedMotion ? { duration: 0 } : MOTION_SPRINGS.navCapsule}
                className="absolute inset-0 rounded-full bg-[#ff5138]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export const ProgressBar: React.FC<{
  value: number;
  label?: string;
  heightClass?: string;
  reducedMotion?: boolean;
}> = ({ value, label, heightClass = 'h-1.5', reducedMotion = false }) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-label={label ?? 'Completion progress'}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full overflow-hidden rounded-full bg-[#080a0c]/90 ${heightClass}`}
    >
      <motion.div
        initial={false}
        animate={{ width: `${clamped}%` }}
        transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="h-full rounded-full bg-[#ff5138]"
      />
    </div>
  );
};

export const SkeletonLoader: React.FC<{ variant?: 'workspace' | 'library' | 'story' }> = ({
  variant = 'workspace',
}) => {
  return (
    <div
      aria-busy="true"
      aria-label="Loading view"
      className="mx-auto max-w-6xl space-y-5 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="dojo-skeleton-shimmer relative h-7 w-48 overflow-hidden rounded-md bg-[#14181c]" />
      <div className="dojo-skeleton-shimmer relative h-12 w-full max-w-xl overflow-hidden rounded-lg bg-[#14181c]" />
      {variant === 'story' ? (
        <div className="dojo-skeleton-shimmer relative h-[380px] w-full overflow-hidden rounded-2xl border border-[#f5f0e5]/10 bg-[#14181c]" />
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="dojo-skeleton-shimmer relative h-72 overflow-hidden rounded-2xl border border-[#f5f0e5]/10 bg-[#14181c] lg:col-span-5" />
          <div className="dojo-skeleton-shimmer relative h-72 overflow-hidden rounded-2xl border border-[#f5f0e5]/10 bg-[#14181c] lg:col-span-7" />
        </div>
      )}
    </div>
  );
};

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Kept local-only; no external telemetry.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#0d1013] p-6 text-[#f5f0e5]">
          <LiquidGlass variant="strong" shape="panel" className="w-full max-w-md p-6">
            <div className="font-mono text-xs text-[#ff5138]">Recovery Mode</div>
            <h1 className="mt-2 font-serif text-3xl text-[#f5f0e5]">
              Something went wrong while rendering DOJO.
            </h1>
            <p className="mt-2 text-sm text-[#a39e95]">{this.state.message}</p>
            <div className="mt-5 flex gap-3">
              <GlassButton
                tone="vermilion"
                size="sm"
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.hash = '#/';
                }}
              >
                Return home
              </GlassButton>
              <GlassButton
                tone="glass"
                size="sm"
                type="button"
                onClick={() => window.location.reload()}
              >
                Reload app
              </GlassButton>
            </div>
          </LiquidGlass>
        </div>
      );
    }
    return this.props.children;
  }
}
