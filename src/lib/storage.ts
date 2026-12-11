import type { LabProgressState } from '../types/lab';

const STORAGE_KEY = 'dojo_learning_lab_progress_v1';
const MAX_RECENT = 6;

export interface ExtendedProgressState extends LabProgressState {
  recentProgramIds: string[];
}

const DEFAULT_STATE: LabProgressState & { recentProgramIds: string[] } = {
  completedIds: [],
  favoriteIds: [],
  recentProgramId: null,
  recentProgramIds: [],
  lastUpdatedAt: null,
};

let memoryFallback: LabProgressState & { recentProgramIds: string[] } = { ...DEFAULT_STATE };

function sanitizeState(raw: unknown): LabProgressState & { recentProgramIds: string[] } {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_STATE };
  }
  const obj = raw as Record<string, unknown>;
  const completedIds = Array.isArray(obj.completedIds)
    ? Array.from(new Set(obj.completedIds.filter((x): x is string => typeof x === 'string')))
    : [];
  const favoriteIds = Array.isArray(obj.favoriteIds)
    ? Array.from(new Set(obj.favoriteIds.filter((x): x is string => typeof x === 'string')))
    : [];
  const recentProgramId = typeof obj.recentProgramId === 'string' ? obj.recentProgramId : null;
  const rawRecents = Array.isArray(obj.recentProgramIds)
    ? obj.recentProgramIds.filter((x): x is string => typeof x === 'string')
    : [];
  const mergedRecents = Array.from(
    new Set([...(recentProgramId ? [recentProgramId] : []), ...rawRecents])
  ).slice(0, MAX_RECENT);
  const lastUpdatedAt = typeof obj.lastUpdatedAt === 'string' ? obj.lastUpdatedAt : null;
  return {
    completedIds,
    favoriteIds,
    recentProgramId: recentProgramId ?? mergedRecents[0] ?? null,
    recentProgramIds: mergedRecents,
    lastUpdatedAt,
  };
}

export function loadProgress(): LabProgressState & { recentProgramIds: string[] } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ...memoryFallback };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = sanitizeState(JSON.parse(raw));
    memoryFallback = parsed;
    return parsed;
  } catch {
    return { ...memoryFallback };
  }
}

export function saveProgress(
  next: ExtendedProgressState
): LabProgressState & { recentProgramIds: string[] } {
  const clean = sanitizeState(next);
  memoryFallback = clean;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    }
  } catch {
    // Quota exceeded or storage blocked — memory fallback preserves session state safely.
  }
  return clean;
}

function prependRecent(existing: string[] | undefined, programId: string): string[] {
  return [programId, ...(existing ?? []).filter((id) => id !== programId)].slice(0, MAX_RECENT);
}

export function markProgramCompleted(
  current: ExtendedProgressState,
  programId: string
): LabProgressState & { recentProgramIds: string[] } {
  const completedIds = current.completedIds.includes(programId)
    ? current.completedIds
    : [...current.completedIds, programId];
  return saveProgress({
    ...current,
    completedIds,
    recentProgramId: programId,
    recentProgramIds: prependRecent(current.recentProgramIds, programId),
    lastUpdatedAt: new Date().toISOString(),
  });
}

export function recordProgramVisit(
  current: ExtendedProgressState,
  programId: string
): LabProgressState & { recentProgramIds: string[] } {
  // Records most recent visited lab without granting completion credit.
  const nextRecents = prependRecent(current.recentProgramIds, programId);
  if (
    current.recentProgramId === programId &&
    (current.recentProgramIds ?? [])[0] === programId
  ) {
    return sanitizeState(current);
  }
  return saveProgress({
    ...current,
    recentProgramId: programId,
    recentProgramIds: nextRecents,
    lastUpdatedAt: new Date().toISOString(),
  });
}

export function toggleFavoriteProgram(
  current: ExtendedProgressState,
  programId: string
): LabProgressState & { recentProgramIds: string[] } {
  const exists = current.favoriteIds.includes(programId);
  const favoriteIds = exists
    ? current.favoriteIds.filter((id) => id !== programId)
    : [...current.favoriteIds, programId];
  return saveProgress({
    ...current,
    favoriteIds,
    lastUpdatedAt: new Date().toISOString(),
  });
}

export function clearAllProgress(): LabProgressState & { recentProgramIds: string[] } {
  return saveProgress({ ...DEFAULT_STATE });
}
