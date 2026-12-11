export type MotionPreference = 'system' | 'full' | 'reduced';

export interface AppSettingsState {
  motionPreference: MotionPreference;
  hasSeenIntro: boolean;
  libraryCompactView: boolean;
}

export const APP_VERSION = '2.0.0';

const SETTINGS_KEY = 'dojo_learning_lab_settings_v2';

const DEFAULT_SETTINGS: AppSettingsState = {
  motionPreference: 'system',
  hasSeenIntro: false,
  libraryCompactView: false,
};

let memorySettings: AppSettingsState = { ...DEFAULT_SETTINGS };

function sanitizeSettings(raw: unknown): AppSettingsState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_SETTINGS };
  const obj = raw as Record<string, unknown>;
  const motionPreference: MotionPreference =
    obj.motionPreference === 'full' || obj.motionPreference === 'reduced'
      ? obj.motionPreference
      : 'system';
  return {
    motionPreference,
    hasSeenIntro: Boolean(obj.hasSeenIntro),
    libraryCompactView: Boolean(obj.libraryCompactView),
  };
}

export function loadSettings(): AppSettingsState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ...memorySettings };
    }
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = sanitizeSettings(JSON.parse(raw));
    memorySettings = parsed;
    return parsed;
  } catch {
    return { ...memorySettings };
  }
}

export function saveSettings(next: AppSettingsState): AppSettingsState {
  const clean = sanitizeSettings(next);
  memorySettings = clean;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(clean));
    }
  } catch {
    // Safe memory fallback when browser storage is unavailable
  }
  return clean;
}

export function updateSettings(
  current: AppSettingsState,
  patch: Partial<AppSettingsState>
): AppSettingsState {
  return saveSettings({ ...current, ...patch });
}
