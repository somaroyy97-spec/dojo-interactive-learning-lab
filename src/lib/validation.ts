import type { ValidationResult } from '../types/lab';

export function parseFiniteNumber(
  raw: string | undefined,
  label: string,
  options?: { min?: number; max?: number; allowZero?: boolean }
): ValidationResult<number> {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} is out of numeric range.` };
  }
  if (options?.allowZero === false && value === 0) {
    return { ok: false, error: `${label} cannot be zero.` };
  }
  if (options?.min !== undefined && value < options.min) {
    return { ok: false, error: `${label} must be at least ${options.min}.` };
  }
  if (options?.max !== undefined && value > options.max) {
    return { ok: false, error: `${label} must be at most ${options.max}.` };
  }
  return { ok: true, value };
}

export function parseIntegerInRange(
  raw: string | undefined,
  label: string,
  min: number,
  max: number
): ValidationResult<number> {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^[+-]?\d+$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a whole integer.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value)) {
    return { ok: false, error: `${label} is outside safe integer range.` };
  }
  if (value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

export function parseIntegerList(
  raw: string | undefined,
  label: string,
  options: { minItems: number; maxItems: number; minValue?: number; maxValue?: number }
): ValidationResult<number[]> {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    return { ok: false, error: `${label} cannot be empty. Enter comma- or space-separated integers.` };
  }
  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  if (tokens.length < options.minItems) {
    return { ok: false, error: `Enter at least ${options.minItems} integer(s) for ${label}.` };
  }
  if (tokens.length > options.maxItems) {
    return { ok: false, error: `Limit ${label} to at most ${options.maxItems} integers for clear tracing.` };
  }

  const parsed: number[] = [];
  const minVal = options.minValue ?? -1_000_000;
  const maxVal = options.maxValue ?? 1_000_000;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (!/^[+-]?\d+$/.test(token)) {
      return {
        ok: false,
        error: `Item #${i + 1} ("${token}") is not a valid integer.`,
      };
    }
    const num = Number(token);
    if (!Number.isSafeInteger(num) || num < minVal || num > maxVal) {
      return {
        ok: false,
        error: `Item #${i + 1} (${token}) must be between ${minVal} and ${maxVal}.`,
      };
    }
    parsed.push(num);
  }

  return { ok: true, value: parsed };
}

export function parseNonEmptyText(
  raw: string | undefined,
  label: string,
  maxLength = 500
): ValidationResult<string> {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    return { ok: false, error: `${label} cannot be blank.` };
  }
  if (trimmed.length > maxLength) {
    return { ok: false, error: `${label} must be ${maxLength} characters or fewer.` };
  }
  return { ok: true, value: trimmed };
}

export function formatNum(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return 'Overflow';
  if (Object.is(value, -0)) return '0';
  const rounded = Number(value.toFixed(maxDecimals));
  return rounded.toLocaleString('en-IN', {
    maximumFractionDigits: maxDecimals,
  });
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
