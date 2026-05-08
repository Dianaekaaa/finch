import type { FinchState, SavedPattern, ThemeMode } from "./types";
import { INITIAL_STATE } from "./types";

const STATE_KEY = "finch.state.v1";
const PATTERNS_KEY = "finch.patterns.v1";
const THEME_KEY = "finch.theme.v1";

export function loadState(): FinchState {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<FinchState>;
    return { ...INITIAL_STATE, ...parsed };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveState(state: FinchState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch {
    /* quota exceeded; ignore */
  }
}

export function loadPatterns(): SavedPattern[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PATTERNS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSavedPattern);
  } catch {
    return [];
  }
}

export function savePatterns(patterns: SavedPattern[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PATTERNS_KEY, JSON.stringify(patterns));
  } catch {
    /* ignore */
  }
}

export function loadTheme(): ThemeMode {
  if (typeof window === "undefined") return "system";
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (raw === "light" || raw === "dark" || raw === "system") return raw;
  } catch {
    /* ignore */
  }
  return "system";
}

export function saveTheme(mode: ThemeMode): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_KEY, mode);
  } catch {
    /* ignore */
  }
}

function isSavedPattern(value: unknown): value is SavedPattern {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    typeof v.name === "string" &&
    typeof v.pattern === "string" &&
    typeof v.flags === "string" &&
    typeof v.test === "string" &&
    typeof v.updatedAt === "number"
  );
}

export function newPatternId(): string {
  return `pat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
