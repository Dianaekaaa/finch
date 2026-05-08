// Public types shared across finch components and hooks.

export type RegexFlag = "g" | "i" | "m" | "s" | "u" | "y";

export const ALL_FLAGS: RegexFlag[] = ["g", "i", "m", "s", "u", "y"];

export interface FlagDoc {
  flag: RegexFlag;
  name: string;
  blurb: string;
}

export const FLAG_DOCS: FlagDoc[] = [
  { flag: "g", name: "global", blurb: "Find all matches; without it, only the first match is returned." },
  { flag: "i", name: "ignore case", blurb: "Case-insensitive matching: /a/i matches A and a." },
  { flag: "m", name: "multiline", blurb: "^ and $ match start/end of every line, not just the whole string." },
  { flag: "s", name: "dotAll", blurb: ". matches newline characters." },
  { flag: "u", name: "unicode", blurb: "Treat pattern as a sequence of Unicode code points." },
  { flag: "y", name: "sticky", blurb: "Matches only at the regex.lastIndex position. Implies non-global." },
];

export interface NamedGroup {
  name: string;
  value: string;
}

export interface MatchInfo {
  index: number;
  end: number;
  match: string;
  groups: (string | undefined)[];
  namedGroups: NamedGroup[];
}

export interface RegexEvaluation {
  ok: boolean;
  /** Compiled flags string actually used (e.g. "gi"). */
  flags: string;
  /** Empty when ok=false; populated even with no matches when ok=true. */
  matches: MatchInfo[];
  /** Set when the regex is invalid; describes the SyntaxError from JS. */
  error?: string;
  /** Total ms spent running the test. */
  durationMs: number;
}

export interface SavedPattern {
  id: string;
  name: string;
  pattern: string;
  flags: string;
  test: string;
  replace?: string;
  updatedAt: number;
}

export interface SamplePattern {
  id: string;
  category: "string" | "web" | "format" | "code";
  name: string;
  pattern: string;
  flags: string;
  test: string;
  replace?: string;
  description: string;
}

export type ThemeMode = "light" | "dark" | "system";

export interface FinchState {
  pattern: string;
  flags: string;
  test: string;
  replace: string;
  /** When true, MatchTable shows the substitute output instead of capture groups. */
  substituteMode: boolean;
}

export const INITIAL_STATE: FinchState = {
  pattern: "",
  flags: "g",
  test: "",
  replace: "",
  substituteMode: false,
};
